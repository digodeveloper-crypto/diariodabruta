// Um aparelho de teste: o cliente de sincronização de verdade, com banco local em arquivo,
// fila de envio e rede própria, que o teste corta e religa por comando (spec, seções 4 e 13).
//
// É o que os cenários S usam: dois destes no mesmo processo, ligados ao Supabase e ao
// serviço de sincronização locais. Os testes G continuam falando o protocolo direto
// (support/sincronizacao.ts): lá interessa o que o servidor entrega, e não o que um
// aparelho bem-comportado guarda.
//
// O que este arquivo segue é o contrato da spec, e não um detalhe de quem o implementa:
//   - a operação da fila tem os campos da seção 4 (`op_id`, `table`, `id`, `kind`,
//     `base_version`, `values`, `old`);
//   - toda escrita sobe por `sync_apply`, com a entrada e a saída da seção 8.2;
//   - recusa temporária mantém a operação na fila; recusa definitiva tira e guarda em
//     `local_refused_op`.
// O relógio do aparelho não entra em nenhuma decisão.
import { randomUUID } from 'node:crypto';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PowerSyncDatabase, Schema, Table, column, type CrudEntry } from '@powersync/node';
import { apiUrl, publicHeaders, sessionHeaders, syncUrl, type Session } from './ambiente.ts';
import { Network } from './rede.ts';

// ---------------------------------------------------------------------------
// O contrato de `sync_apply` (spec, seção 8.2)
// ---------------------------------------------------------------------------

export type OpKind = 'create' | 'update' | 'delete' | 'restore';

/** Uma operação da fila de envio (spec, seção 4). */
export type Op = {
  op_id: string;
  table: string;
  id: string;
  kind: OpKind;
  base_version: number;
  values: Record<string, unknown>;
  old: Record<string, unknown>;
};

/** O resultado de uma operação (spec, seção 8.2). */
export type OpResult = {
  op_id: string;
  status: 'applied' | 'noop' | 'refused';
  error_code: string | null;
  temporary: boolean;
  row_version: number | null;
};

type Fetcher = (
  url: string,
  init: { method: string; headers: Record<string, string>; body: string },
) => Promise<Response>;

export type SyncApplyResponse = {
  /** Estado HTTP da resposta. */
  status: number;
  /** Uma linha por operação, na mesma ordem. Vazio quando a chamada inteira foi recusada. */
  results: OpResult[];
};

/**
 * Chama `sync_apply` com a sessão dada. Sem sessão, o pedido vai só com a chave pública.
 * `fetcher` é a rede por onde o pedido sai; por padrão, a da máquina, sem corte.
 */
export async function syncApply(
  token: string | null,
  ops: readonly Op[],
  fetcher: Fetcher = (url, init) => fetch(url, init),
): Promise<SyncApplyResponse> {
  const response = await fetcher(`${apiUrl}/functions/v1/sync_apply`, {
    method: 'POST',
    headers: {
      ...(token === null ? publicHeaders() : sessionHeaders(token)),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ device_hash: null, ops }),
  });
  const body = (await response.json().catch(() => null)) as { results?: OpResult[] } | null;
  return { status: response.status, results: Array.isArray(body?.results) ? body.results : [] };
}

// ---------------------------------------------------------------------------
// O banco local
// ---------------------------------------------------------------------------

// Tabelas que os cenários S usam, com as colunas que eles leem e gravam. As tabelas do
// servidor têm mais colunas; o aparelho de teste ignora o que não está aqui.
// Tabela nova num cenário: acrescente aqui, com `SYNCED` se o aparelho grava nela.
const SYNCED = { trackPrevious: { onlyWhenChanged: true }, trackMetadata: true } as const;

export const LOCAL_SCHEMA = new Schema({
  vehicle: new Table({ owner_id: column.text, row_version: column.integer }),
  record: new Table(
    {
      vehicle_id: column.text,
      author_id: column.text,
      nature: column.text,
      sheet_type: column.text,
      item_text: column.text,
      row_version: column.integer,
      created_at: column.text,
      updated_at: column.text,
    },
    SYNCED,
  ),
  record_edit: new Table({
    record_id: column.text,
    vehicle_id: column.text,
    edited_by: column.text,
    edited_at: column.text,
    kind: column.text,
    changes: column.text,
    result_version: column.integer,
  }),
  // Só local (spec, seção 3.7): operações recusadas em definitivo.
  local_refused_op: new Table(
    {
      op_id: column.text,
      vehicle_id: column.text,
      table: column.text,
      kind: column.text,
      payload: column.text,
      error_code: column.text,
      refused_at: column.text,
    },
    { localOnly: true },
  ),
});

const NAME = /^[a-z][a-z0-9_]*$/;

function quoted(name: string): string {
  if (!NAME.test(name)) throw new Error(`Nome de tabela ou coluna inesperado no teste: ${name}`);
  return `"${name}"`;
}

const KIND_OF: Record<string, OpKind> = { PUT: 'create', PATCH: 'update', DELETE: 'delete' };

/** Monta a operação da spec a partir de um item da fila do cliente de sincronização. */
function toOp(entry: CrudEntry): Op {
  const kind = KIND_OF[entry.op];
  if (kind === undefined) throw new Error(`Operação desconhecida na fila: ${entry.op}`);
  if (!entry.metadata) {
    throw new Error(`A alteração de ${entry.table} ${entry.id} foi gravada fora de createRow e updateRow.`);
  }
  // `op_id` e `base_version` foram guardados junto com a alteração, na hora em que ela foi
  // feita: o reenvio usa o mesmo `op_id`, mesmo depois de fechar e reabrir o banco.
  const meta = JSON.parse(entry.metadata) as { op_id: string; base_version: number };
  const values = kind === 'delete' ? {} : { ...(entry.opData ?? {}) };
  const old: Record<string, unknown> = {};
  if (kind === 'update') {
    for (const key of Object.keys(values)) old[key] = entry.previousValues?.[key] ?? null;
  }
  return { op_id: meta.op_id, table: entry.table, id: entry.id, kind, base_version: meta.base_version, values, old };
}

/** Uma resposta de `sync_apply` que o aparelho recebeu. */
export type Delivery = { ops: Op[]; results: OpResult[] };

export type DeviceOptions = {
  /** Nome para as mensagens de erro: "A", "B". */
  name: string;
  session: Session;
};

export class Device {
  readonly name: string;
  readonly session: Session;
  readonly network = new Network();
  /** Tudo o que este aparelho já recebeu de resposta de `sync_apply`, na ordem. */
  readonly deliveries: Delivery[] = [];

  #dir: string;
  #file: string;
  #db: PowerSyncDatabase | null = null;

  constructor(options: DeviceOptions) {
    this.name = options.name;
    this.session = options.session;
    this.#dir = mkdtempSync(join(tmpdir(), 'ddb-s-'));
    // O cliente de sincronização trava a sincronização por nome de arquivo, dentro do
    // processo: dois aparelhos com o mesmo nome de arquivo não sincronizam ao mesmo tempo,
    // mesmo em pastas diferentes. Cada aparelho de teste tem o seu.
    this.#file = `aparelho-${randomUUID()}.db`;
  }

  /** O banco local aberto. */
  get db(): PowerSyncDatabase {
    if (this.#db === null) throw new Error(`O banco local do aparelho ${this.name} está fechado.`);
    return this.#db;
  }

  /** Abre o banco local e liga a sincronização. Com a rede cortada, ele fica tentando. */
  async open(): Promise<void> {
    if (this.#db !== null) return;
    const db = new PowerSyncDatabase({
      schema: LOCAL_SCHEMA,
      database: { dbFilename: this.#file, dbLocation: this.#dir, implementation: { type: 'node:sqlite' } },
      remoteOptions: { dispatcher: this.network },
    });
    await db.init();
    this.#db = db;
    // Não espera a conexão: sem rede ela não vem, e o banco local já serve.
    void db
      .connect(
        {
          fetchCredentials: async () => ({ endpoint: syncUrl, token: this.session.token }),
          uploadData: async () => this.#upload(db),
        },
        // Nos testes, a nova tentativa é rápida. No app, a espera cresce (spec, seção 4).
        { retryDelayMs: 500, crudUploadThrottleMs: 100 },
      )
      .catch(() => undefined);
  }

  /** Encerra o banco local. O arquivo fica: `open` reabre o mesmo banco, com a fila. */
  async close(): Promise<void> {
    const db = this.#db;
    if (db === null) return;
    this.#db = null;
    await db.close();
  }

  /** Encerra e apaga tudo deste aparelho. */
  async destroy(): Promise<void> {
    await this.close();
    await this.network.destroy();
    rmSync(this.#dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  }

  /** Quantas alterações esperam envio. */
  async pending(): Promise<number> {
    return (await this.db.getUploadQueueStats()).count;
  }

  /** As operações que esperam envio, como subiriam, na ordem da fila. */
  async queue(): Promise<Op[]> {
    const batch = await this.db.getCrudBatch(1000);
    return (batch?.crud ?? []).map(toOp);
  }

  /** Uma linha do banco local, ou null. */
  async row<T extends Record<string, unknown>>(table: string, id: string): Promise<T | null> {
    return await this.db.getOptional<T>(`SELECT * FROM ${quoted(table)} WHERE id = ?`, [id]);
  }

  /**
   * Cria uma linha no banco local. Vira uma operação `create` na fila, com `base_version` zero.
   * Devolve o `op_id`.
   */
  async createRow(table: string, id: string, values: Record<string, string | number | null>): Promise<string> {
    const opId = randomUUID();
    const columns = Object.keys(values);
    await this.db.execute(
      `INSERT INTO ${quoted(table)} (id, ${columns.map(quoted).join(', ')}, _metadata)
       VALUES (?, ${columns.map(() => '?').join(', ')}, ?)`,
      [id, ...columns.map((name) => values[name]), JSON.stringify({ op_id: opId, base_version: 0 })],
    );
    return opId;
  }

  /**
   * Edita uma linha no banco local. Vira uma operação `update` na fila, só com as colunas que
   * mudaram, o valor anterior de cada uma em `old` e, em `base_version`, o último
   * `row_version` que o aparelho recebeu do servidor para a linha. Devolve o `op_id`.
   */
  async updateRow(table: string, id: string, values: Record<string, string | number | null>): Promise<string> {
    const opId = randomUUID();
    const columns = Object.keys(values);
    await this.db.writeTransaction(async (tx) => {
      const current = await tx.getOptional<{ row_version: number | null }>(
        `SELECT row_version FROM ${quoted(table)} WHERE id = ?`,
        [id],
      );
      if (current === null) throw new Error(`O aparelho ${this.name} não tem a linha ${id} de ${table}.`);
      await tx.execute(
        `UPDATE ${quoted(table)} SET ${columns.map((name) => `${quoted(name)} = ?`).join(', ')}, _metadata = ?
         WHERE id = ?`,
        [
          ...columns.map((name) => values[name]),
          JSON.stringify({ op_id: opId, base_version: current.row_version ?? 0 }),
          id,
        ],
      );
    });
    return opId;
  }

  // O conector de envio: leva a alteração mais antiga da fila a `sync_apply`.
  async #upload(db: PowerSyncDatabase): Promise<void> {
    const transaction = await db.getNextCrudTransaction();
    if (transaction === null) return;
    const ops = transaction.crud.map(toOp);

    const response = await syncApply(this.session.token, ops, (url, init) => this.network.fetch(url, init));
    if (response.status !== 200) {
      // Chamada inteira recusada (sem sessão, limite, servidor fora): fica na fila.
      throw new Error(`sync_apply respondeu HTTP ${response.status}; a fila do aparelho ${this.name} espera.`);
    }
    const { results } = response;
    if (results.length !== ops.length || results.some((result, index) => result.op_id !== ops[index]?.op_id)) {
      throw new Error('sync_apply não devolveu uma linha por operação, na mesma ordem.');
    }
    this.deliveries.push({ ops, results });

    // Recusa temporária: fica na fila e sobe de novo, com os mesmos `op_id`.
    if (results.some((result) => result.status === 'refused' && result.temporary)) {
      throw new Error(`sync_apply recusou por ora; a fila do aparelho ${this.name} espera.`);
    }
    // Recusa definitiva: sai da fila e fica guardada para o usuário ver.
    for (const [index, result] of results.entries()) {
      if (result.status !== 'refused') continue;
      const op = ops[index] as Op;
      await db.execute(
        `INSERT INTO local_refused_op (id, op_id, vehicle_id, "table", kind, payload, error_code, refused_at)
         VALUES (uuid(), ?, ?, ?, ?, ?, ?, datetime('now'))`,
        [
          op.op_id,
          typeof op.values.vehicle_id === 'string' ? op.values.vehicle_id : null,
          op.table,
          op.kind,
          JSON.stringify(op),
          result.error_code,
        ],
      );
    }
    await transaction.complete();
  }
}

/** Abre um aparelho de teste já ligado. */
export async function openDevice(options: DeviceOptions): Promise<Device> {
  const device = new Device(options);
  await device.open();
  return device;
}

/**
 * Espera uma condição ficar verdadeira, olhando de tempos em tempos. Serve para o que chega
 * pela rede: o teste diz o que espera, e não quanto tempo dormir.
 */
export async function until<T>(
  what: string,
  check: () => Promise<T | null | undefined | false> | T | null | undefined | false,
  timeoutMs = 20_000,
): Promise<T> {
  const deadline = Date.now() + timeoutMs;
  for (;;) {
    const value = await check();
    if (value !== null && value !== undefined && value !== false) return value;
    if (Date.now() > deadline) throw new Error(`Não aconteceu em ${timeoutMs} ms: ${what}.`);
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
}
