// CÓDIGO DE PROVA da B3a (PLT-10), não integrar.
//
// O que a prova exercita do desenho da spec (seções 4 e 8.2):
//   - o app nunca grava direto no servidor: cada alteração local vira uma operação da fila,
//     com `op_id`, `base_version`, `values` e `old`, e sobe por `sync_apply`;
//   - o `op_id` e a `base_version` nascem junto com a alteração e ficam guardados com ela:
//     o reenvio usa o mesmo `op_id`, mesmo depois de fechar e reabrir o app;
//   - o relógio do aparelho não entra em nenhuma decisão.
import type { CommonPowerSyncDatabase, CrudEntry, PowerSyncBackendConnector } from '@powersync/common';
import { apiUrl, publishableKey, syncUrl, testEmail, testPassword } from './ambiente';

type OpKind = 'create' | 'update' | 'delete';

type Op = {
  op_id: string;
  table: string;
  id: string;
  kind: OpKind;
  base_version: number;
  values: Record<string, unknown>;
  old: Record<string, unknown>;
};

type OpResult = {
  op_id: string;
  status: 'applied' | 'noop' | 'refused';
  error_code: string | null;
  temporary: boolean;
  row_version: number | null;
};

/** Uma resposta de `sync_apply` que este app recebeu desde que abriu. */
export type Delivery = { op_id: string; status: string; error_code: string | null; row_version: number | null };

const KIND_OF: Record<string, OpKind> = { PUT: 'create', PATCH: 'update', DELETE: 'delete' };

function toOp(entry: CrudEntry): Op {
  const kind = KIND_OF[entry.op];
  if (kind === undefined) throw new Error(`Operação desconhecida na fila: ${entry.op}`);
  if (!entry.metadata) throw new Error(`Alteração de ${entry.table} gravada sem os dados da operação.`);
  const meta = JSON.parse(entry.metadata) as { op_id: string; base_version: number };
  const values = kind === 'delete' ? {} : { ...(entry.opData ?? {}) };
  const old: Record<string, unknown> = {};
  if (kind === 'update') {
    for (const key of Object.keys(values)) old[key] = entry.previousValues?.[key] ?? null;
  }
  return { op_id: meta.op_id, table: entry.table, id: entry.id, kind, base_version: meta.base_version, values, old };
}

// Todo pedido do app tem prazo para a resposta chegar. No Android, o pedido HTTP do React
// Native não tem prazo por padrão. Visto na prova (D-033): o login feito logo depois de religar
// ficou sem resposta e sem erro, e a sincronização ficou 90 s esperando por ele, sem tentar de
// novo. O número é da prova, não é regra.
const REQUEST_TIMEOUT_MS = 8_000;

async function request(what: string, url: string, init: RequestInit): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } catch (error) {
    if (controller.signal.aborted) {
      console.warn(`[prova] pedido sem resposta em ${REQUEST_TIMEOUT_MS / 1000} s: ${what}`);
      throw new Error(`Sem resposta em ${REQUEST_TIMEOUT_MS / 1000} s: ${what}.`);
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

// A sessão fica só na memória: sem rede o app abre e mostra o banco local do mesmo jeito,
// e entra de novo quando a rede volta.
let session: { token: string; expiresAt: number } | null = null;

async function sessionToken(): Promise<string> {
  if (session !== null && session.expiresAt - Date.now() > 60_000) return session.token;
  const response = await request('login', `${apiUrl}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: { apikey: publishableKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: testEmail, password: testPassword }),
  });
  if (!response.ok) throw new Error(`A conta de teste não entrou (HTTP ${response.status}).`);
  const body = (await response.json()) as { access_token?: string; expires_in?: number };
  if (!body.access_token) throw new Error('O login respondeu sem sessão.');
  session = { token: body.access_token, expiresAt: Date.now() + (body.expires_in ?? 3600) * 1000 };
  return session.token;
}

/** Liga a sincronização. Não espera a conexão: sem rede ela não vem, e o banco local já serve. */
export function connect(db: CommonPowerSyncDatabase, onDelivery: (delivery: Delivery[]) => void): void {
  const connector: PowerSyncBackendConnector = {
    fetchCredentials: async () => ({ endpoint: syncUrl, token: await sessionToken() }),
    uploadData: async () => {
      const transaction = await db.getNextCrudTransaction();
      if (transaction === null) return;
      const ops = transaction.crud.map(toOp);

      const response = await request('sync_apply', `${apiUrl}/functions/v1/sync_apply`, {
        method: 'POST',
        headers: {
          apikey: publishableKey,
          Authorization: `Bearer ${await sessionToken()}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ device_hash: null, ops }),
      });
      // Chamada inteira recusada (sem sessão, limite, servidor fora): fica na fila.
      if (response.status !== 200) throw new Error(`sync_apply respondeu HTTP ${response.status}.`);
      const body = (await response.json()) as { results?: OpResult[] };
      const results = Array.isArray(body.results) ? body.results : [];
      if (results.length !== ops.length || results.some((result, index) => result.op_id !== ops[index]?.op_id)) {
        throw new Error('sync_apply não devolveu uma linha por operação, na mesma ordem.');
      }
      onDelivery(
        results.map(({ op_id, status, error_code, row_version }) => ({ op_id, status, error_code, row_version })),
      );

      // Recusa temporária: fica na fila e sobe de novo, com os mesmos `op_id`.
      if (results.some((result) => result.status === 'refused' && result.temporary)) {
        throw new Error('sync_apply recusou por ora.');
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
    },
  };
  // Na prova, a nova tentativa é rápida. No app, a espera cresce (spec, seção 4).
  void db.connect(connector, { retryDelayMs: 1000, crudUploadThrottleMs: 200 }).catch(() => undefined);
}

/** Cria um registro no banco local. Vira uma operação `create` na fila, com `base_version` zero. */
export async function createRecord(db: CommonPowerSyncDatabase, vehicleId: string, text: string): Promise<void> {
  await db.execute(
    `INSERT INTO record (id, vehicle_id, nature, sheet_type, item_text, _metadata)
     VALUES (uuid(), ?, 'replace', 'fluid', ?, json_object('op_id', uuid(), 'base_version', 0))`,
    [vehicleId, text],
  );
}

/**
 * Edita o texto de um registro no banco local. Vira uma operação `update` na fila, com o
 * último `row_version` que o app recebeu do servidor para a linha em `base_version`.
 */
export async function editRecord(db: CommonPowerSyncDatabase, id: string, text: string): Promise<void> {
  await db.writeTransaction(async (tx) => {
    const current = await tx.getOptional<{ row_version: number | null }>(
      'SELECT row_version FROM record WHERE id = ?',
      [id],
    );
    if (current === null) return;
    await tx.execute(
      `UPDATE record SET item_text = ?, _metadata = json_object('op_id', uuid(), 'base_version', ?) WHERE id = ?`,
      [text, current.row_version ?? 0, id],
    );
  });
}

export type Snapshot = {
  /** A sincronização está ligada ao serviço agora. */
  conectado: boolean;
  /** Alterações que esperam envio. */
  pendentes: number;
  veiculo: string | null;
  registros: { id: string; versao: number | null; texto: string | null }[];
  conflitos: { registro: string; mudancas: unknown }[];
  recusadas: number;
  entregas: Delivery[];
};

/** O que a tela mostra, lido do banco local. */
export async function snapshot(db: CommonPowerSyncDatabase, deliveries: Delivery[]): Promise<Snapshot> {
  const vehicle = await db.getOptional<{ id: string }>('SELECT id FROM vehicle ORDER BY id LIMIT 1');
  const records = await db.getAll<{ id: string; row_version: number | null; item_text: string | null }>(
    'SELECT id, row_version, item_text FROM record ORDER BY id',
  );
  const conflicts = await db.getAll<{ record_id: string; changes: string }>(
    `SELECT record_id, changes FROM record_edit WHERE kind = 'conflict' ORDER BY record_id, result_version`,
  );
  const refused = await db.get<{ total: number }>('SELECT count(*) AS total FROM local_refused_op');
  return {
    conectado: db.currentStatus.connected,
    pendentes: (await db.getUploadQueueStats()).count,
    veiculo: vehicle?.id ?? null,
    registros: records.map((row) => ({ id: row.id, versao: row.row_version, texto: row.item_text })),
    conflitos: conflicts.map((row) => ({ registro: row.record_id, mudancas: JSON.parse(row.changes) as unknown })),
    recusadas: refused.total,
    entregas: deliveries,
  };
}
