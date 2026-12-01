// CÓDIGO DE PROVA da B3a (PLT-10). Não integrar no ramo principal.
//
// `sync_apply` mínima: só o que os cenários S1 e S2 da spec (seção 4) pedem. A função
// completa (seção 8.2, regras R1 a R17) é da B7. O que esta prova tem do contrato:
//   - entrada `{ device_hash, ops }` e saída `{ results }`, uma linha por operação, na ordem;
//   - cada operação na própria transação, com a linha travada;
//   - idempotência por `op_id`, em `sync_op`;
//   - `create` e `update` de `record`, com R1 a R4, R9 e R13;
//   - conflito (R3) guardado em `record_edit`, com `kind = conflict`.
// O que fica fora: as outras tabelas, `delete` e `restore`, limites de plano, convidados,
// trava do veículo, limite de operações por lote e limite de chamadas.
//
// Nada aqui lê o relógio do aparelho: a ordem é a de chegada, e as datas são do banco.
import postgres from 'npm:postgres@3.4.10';

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

type Result = {
  op_id: string;
  status: 'applied' | 'noop' | 'refused';
  error_code: string | null;
  temporary: boolean;
  row_version: number | null;
};

type Op = {
  op_id: string;
  table: string;
  id: string;
  kind: string;
  base_version: number;
  values: Record<string, Json>;
  old: Record<string, Json>;
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Colunas de `record` que o aparelho pode gravar, na prova.
const CREATE_COLUMNS = ['vehicle_id', 'nature', 'sheet_type', 'item_text'];
// Na prova, só `item_text` é editável: basta para S2.
const UPDATE_COLUMNS = ['item_text'];
const NATURES = ['install', 'replace', 'inspect', 'repair', 'remove'];
const SHEET_TYPES = ['fluid', 'wear_part', 'tire', 'suspension', 'electrical', 'accessory', 'service'];

// Conexão direta ao Postgres. Cada transação baixa para o papel `service_role`, de modo
// que a função só alcança o que a migração liberou para ele, tabela por tabela.
//
// O endereço é resolvido antes, com a rede do próprio Deno: no ambiente local o nome do
// banco tem sublinhado (`supabase_db_<projeto>`), e a resolução de nomes que o driver usa
// recusa esse nome (medido na prova: `getaddrinfo ENOTFOUND`).
let pool: ReturnType<typeof postgres> | null = null;

async function database(): Promise<ReturnType<typeof postgres>> {
  if (pool !== null) return pool;
  const url = new URL(Deno.env.get('SUPABASE_DB_URL')!);
  const port = Number(url.port || 5432);
  const probe = await Deno.connect({ hostname: url.hostname, port });
  const host = (probe.remoteAddr as Deno.NetAddr).hostname;
  probe.close();
  pool = postgres({
    host,
    port,
    database: url.pathname.slice(1),
    username: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    max: 4,
    idle_timeout: 20,
    prepare: false,
  });
  return pool;
}

const applied = (op_id: string, row_version: number): Result => ({
  op_id,
  status: 'applied',
  error_code: null,
  temporary: false,
  row_version,
});
const noop = (op_id: string, row_version: number | null): Result => ({
  op_id,
  status: 'noop',
  error_code: null,
  temporary: false,
  row_version,
});
const refused = (op_id: string, error_code: string, temporary = false): Result => ({
  op_id,
  status: 'refused',
  error_code,
  temporary,
  row_version: null,
});

// ---------------------------------------------------------------------------
// Sessão: confere a assinatura com as chaves públicas do login deste ambiente.
// ---------------------------------------------------------------------------

type Jwk = JsonWebKey & { kid?: string };
let jwks: { keys: Jwk[]; at: number } | null = null;

async function publicKeys(force: boolean): Promise<Jwk[]> {
  if (!force && jwks && Date.now() - jwks.at < 10 * 60_000) return jwks.keys;
  const response = await fetch(`${Deno.env.get('SUPABASE_URL')}/auth/v1/.well-known/jwks.json`);
  if (!response.ok) throw new Error(`jwks: ${response.status}`);
  const body = (await response.json()) as { keys: Jwk[] };
  jwks = { keys: body.keys, at: Date.now() };
  return body.keys;
}

const fromBase64Url = (text: string): Uint8Array =>
  Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

/** Devolve o id da conta da sessão, ou null se a sessão não vale. */
async function accountOf(request: Request): Promise<string | null> {
  const header = request.headers.get('authorization') ?? '';
  const token = /^Bearer\s+(.+)$/i.exec(header)?.[1];
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    const head = JSON.parse(new TextDecoder().decode(fromBase64Url(parts[0]))) as { alg?: string; kid?: string };
    const claims = JSON.parse(new TextDecoder().decode(fromBase64Url(parts[1]))) as {
      sub?: string;
      exp?: number;
      aud?: string | string[];
      role?: string;
    };
    if (head.alg !== 'ES256') return null;
    let key = (await publicKeys(false)).find((k) => k.kid === head.kid);
    if (!key) key = (await publicKeys(true)).find((k) => k.kid === head.kid);
    if (!key) return null;
    const cryptoKey = await crypto.subtle.importKey('jwk', key, { name: 'ECDSA', namedCurve: 'P-256' }, false, [
      'verify',
    ]);
    const valid = await crypto.subtle.verify(
      { name: 'ECDSA', hash: 'SHA-256' },
      cryptoKey,
      fromBase64Url(parts[2]),
      new TextEncoder().encode(`${parts[0]}.${parts[1]}`),
    );
    if (!valid) return null;
    // A validade é conferida com o relógio do servidor.
    if (typeof claims.exp !== 'number' || claims.exp * 1000 <= Date.now()) return null;
    const audience = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
    if (!audience.includes('authenticated') || claims.role !== 'authenticated') return null;
    if (typeof claims.sub !== 'string' || !UUID.test(claims.sub)) return null;
    return claims.sub;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Uma operação, na própria transação.
// ---------------------------------------------------------------------------

const isObject = (value: unknown): value is Record<string, Json> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function parseOp(raw: unknown): Op | null {
  if (!isObject(raw)) return null;
  const { op_id, table, id, kind, base_version } = raw;
  if (typeof op_id !== 'string' || !UUID.test(op_id)) return null;
  if (typeof table !== 'string' || typeof kind !== 'string') return null;
  if (typeof id !== 'string' || !UUID.test(id)) return null;
  if (typeof base_version !== 'number' || !Number.isInteger(base_version) || base_version < 0) return null;
  return {
    op_id,
    table,
    id,
    kind,
    base_version,
    values: isObject(raw.values) ? raw.values : {},
    old: isObject(raw.old) ? raw.old : {},
  };
}

const isText = (value: Json | undefined): value is string | null => value === null || typeof value === 'string';

async function applyOp(account: string, op: Op): Promise<Result> {
  const sql = await database();
  return await sql.begin(async (tx) => {
    await tx`set local role service_role`;

    // 1. Idempotência: operação já vista devolve o resultado guardado.
    const seen = await tx<{ result: Result }[]>`select result from public.sync_op where op_id = ${op.op_id}`;
    if (seen.length > 0) return seen[0].result;

    const result = await decide(tx, account, op);

    // 10. Guarda o resultado. Recusa temporária não é guardada: o aparelho reenvia.
    if (!result.temporary) {
      await tx`
        insert into public.sync_op (op_id, profile_id, result)
        values (${op.op_id}, ${account}, ${tx.json(result)})
      `;
    }
    return result;
  }) as Result;
}

async function decide(tx: postgres.TransactionSql, account: string, op: Op): Promise<Result> {
  // 2. Tabela. A prova só conhece `record`.
  if (op.table !== 'record') return refused(op.op_id, 'not_allowed');
  if (op.kind !== 'create' && op.kind !== 'update') return refused(op.op_id, 'invalid');

  if (op.kind === 'create') {
    const columns = Object.keys(op.values);
    if (columns.some((column) => !CREATE_COLUMNS.includes(column))) return refused(op.op_id, 'invalid');
    const vehicleId = op.values.vehicle_id;
    if (typeof vehicleId !== 'string' || !UUID.test(vehicleId)) return refused(op.op_id, 'invalid');
    const itemText = op.values.item_text ?? null;
    if (!isText(itemText)) return refused(op.op_id, 'invalid');
    const { nature, sheet_type: sheetType } = op.values;
    if (typeof nature !== 'string' || !NATURES.includes(nature)) return refused(op.op_id, 'invalid');
    if (typeof sheetType !== 'string' || !SHEET_TYPES.includes(sheetType)) return refused(op.op_id, 'invalid');

    // 3. Acesso: na prova, só o dono do veículo.
    const vehicle = await tx<{ owner_id: string }[]>`select owner_id from public.vehicle where id = ${vehicleId}`;
    if (vehicle.length === 0) return refused(op.op_id, 'parent_refused');
    if (vehicle[0].owner_id !== account) return refused(op.op_id, 'not_allowed');

    // R9: `id` de aparelho que já existe, vindo de outra operação.
    const inserted = await tx<{ row_version: number }[]>`
      insert into public.record (id, vehicle_id, author_id, nature, sheet_type, item_text)
      values (${op.id}, ${vehicleId}, ${account}, ${nature}, ${sheetType}, ${itemText})
      on conflict (id) do nothing
      returning row_version
    `;
    if (inserted.length === 0) return refused(op.op_id, 'invalid');
    return applied(op.op_id, inserted[0].row_version);
  }

  // update
  const columns = Object.keys(op.values);
  if (columns.length === 0 || columns.some((column) => !UPDATE_COLUMNS.includes(column))) {
    return refused(op.op_id, 'invalid');
  }
  if (!isText(op.values.item_text)) return refused(op.op_id, 'invalid');

  const rows = await tx<{ row_version: number; vehicle_id: string; item_text: string | null; owner_id: string }[]>`
    select r.row_version, r.vehicle_id, r.item_text, v.owner_id
    from public.record r
    join public.vehicle v on v.id = r.vehicle_id
    where r.id = ${op.id}
    for update of r
  `;
  // R13: linha que não existe.
  if (rows.length === 0) return noop(op.op_id, null);
  const row = rows[0];
  if (row.owner_id !== account) return refused(op.op_id, 'not_allowed');
  if (op.base_version > row.row_version) return refused(op.op_id, 'invalid');

  const incoming = op.values.item_text as string | null;
  const server = row.item_text;
  const old = op.old.item_text ?? null;

  // R4: o valor novo já é o do servidor.
  if (incoming === server) return noop(op.op_id, row.row_version);

  // R1: edição em sequência. R2: outro aparelho não mexeu nesta coluna. R3: conflito, vale o que chegou agora.
  const conflict = op.base_version < row.row_version && server !== old;

  const updated = await tx<{ row_version: number }[]>`
    update public.record
    set item_text = ${incoming}, updated_at = now(), row_version = row_version + 1
    where id = ${op.id}
    returning row_version
  `;
  const version = updated[0].row_version;
  const changes = conflict
    ? { item_text: { lost: server, kept: incoming } }
    : { item_text: { old: server, new: incoming } };
  await tx`
    insert into public.record_edit (record_id, vehicle_id, edited_by, kind, changes, result_version)
    values (${op.id}, ${row.vehicle_id}, ${account}, ${conflict ? 'conflict' : 'edit'}, ${tx.json(changes)}, ${version})
  `;
  return applied(op.op_id, version);
}

// ---------------------------------------------------------------------------
// Entrada
// ---------------------------------------------------------------------------

const json = (status: number, body: unknown): Response =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

Deno.serve(async (request) => {
  if (request.method !== 'POST') return json(405, { error_code: 'invalid' });

  const account = await accountOf(request);
  if (account === null) return json(401, { error_code: 'unauthenticated', temporary: true });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(400, { error_code: 'invalid' });
  }
  if (!isObject(body) || !Array.isArray(body.ops)) return json(400, { error_code: 'invalid' });

  const results: Result[] = [];
  let broken = false;
  for (const raw of body.ops as unknown[]) {
    const op = parseOp(raw);
    if (op === null) {
      const opId = isObject(raw) && typeof raw.op_id === 'string' ? raw.op_id : '';
      results.push(refused(opId, 'invalid'));
      continue;
    }
    // Erro inesperado: `unavailable` para esta operação e para as seguintes do lote.
    if (broken) {
      results.push(refused(op.op_id, 'unavailable', true));
      continue;
    }
    try {
      results.push(await applyOp(account, op));
    } catch (error) {
      console.error('sync_apply: erro inesperado', (error as Error).message);
      broken = true;
      results.push(refused(op.op_id, 'unavailable', true));
    }
  }
  return json(200, { results });
});
