// CÓDIGO DE PROVA da B3f (DEF-03, PLT-07). Não integrar no ramo principal.
//
// Peças comuns das funções da prova: banco, sessão, resumos, configuração, limite de
// tentativas por endereço e respostas HTTP. Banco e sessão seguem o desenho da prova B3a.
import postgres from 'npm:postgres@3.4.10';

export type Sql = ReturnType<typeof postgres>;
export type Tx = Parameters<Parameters<Sql['begin']>[0]>[0];

export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// ---------------------------------------------------------------------------
// Respostas. Códigos de erro da seção 8.1 da spec. As páginas públicas chamam de outra
// origem, por isso as respostas levam CORS; nada de cookie nem credencial do navegador.
// ---------------------------------------------------------------------------

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'authorization, content-type',
  'Access-Control-Max-Age': '600',
};

const STATUS: Record<string, number> = {
  unauthenticated: 401,
  rate_limited: 429,
  unavailable: 503,
  invalid: 400,
  not_allowed: 403,
  not_found: 404,
  expired: 410,
  conflict_state: 409,
};

export const ok = (body: unknown) =>
  new Response(JSON.stringify(body), {
    status: 200,
    headers: { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

export const error = (code: string) =>
  new Response(JSON.stringify({ error: code }), {
    status: STATUS[code] ?? 400,
    headers: { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

/** Trata o pré-voo do navegador e só aceita POST com corpo JSON (o código vai no corpo). */
export async function readJson(request: Request): Promise<Response | Record<string, unknown>> {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (request.method !== 'POST') return error('invalid');
  try {
    const body = await request.json();
    if (typeof body !== 'object' || body === null || Array.isArray(body)) return error('invalid');
    return body as Record<string, unknown>;
  } catch {
    return error('invalid');
  }
}

// ---------------------------------------------------------------------------
// Banco: conexão direta, cada transação baixa para `service_role` (como na B3a).
// O nome do contêiner do banco tem sublinhado e a resolução do driver o recusa: o endereço
// é resolvido antes pela rede do Deno.
// ---------------------------------------------------------------------------

let pool: Sql | null = null;

export async function database(): Promise<Sql> {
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

export async function transaction<T>(work: (tx: Tx) => Promise<T>): Promise<T> {
  const sql = await database();
  return (await sql.begin(async (tx) => {
    await tx`set local role service_role`;
    return await work(tx);
  })) as T;
}

// ---------------------------------------------------------------------------
// Configuração: chave ausente faz a função falhar com `unavailable` (spec, seção 16).
// ---------------------------------------------------------------------------

export class Unavailable extends Error {}

export async function configNumber(tx: Tx, table: 'config_public' | 'config_private', key: string): Promise<number> {
  const rows = table === 'config_public'
    ? await tx`select value from public.config_public where key = ${key}`
    : await tx`select value from public.config_private where key = ${key}`;
  const value = rows[0]?.value;
  if (typeof value !== 'number') throw new Unavailable(`config ${key}`);
  return value;
}

// ---------------------------------------------------------------------------
// Resumos.
// ---------------------------------------------------------------------------

export async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

/** Endereço de rede de quem chama, como o gateway repassa. */
export function clientAddress(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for') ?? '';
  return forwarded.split(',')[0].trim() || request.headers.get('x-real-ip') || 'desconhecido';
}

/** Resumo de rede e navegador (OFI-11): só o SHA-256 vai para o banco. */
export const networkBrowserHash = (request: Request) =>
  sha256Hex(`${clientAddress(request)}|${request.headers.get('user-agent') ?? ''}`);

/** O código do link: 32 bytes aleatórios (256 bits), em base64url. */
export function newLinkCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/** Formato do código aceito pelas funções públicas: base64url de 32 bytes. */
export const LINK_CODE = /^[A-Za-z0-9_-]{43}$/;

// ---------------------------------------------------------------------------
// Limite de tentativas de código de link por endereço (seção 8.6), janela de uma hora.
// Conta toda chamada às funções públicas, certa ou errada. A chave guarda só o resumo do endereço.
// ---------------------------------------------------------------------------

export async function linkAttemptAllowed(request: Request): Promise<boolean> {
  const key = `link_attempt:${await sha256Hex(clientAddress(request))}`;
  return await transaction(async (tx) => {
    const limit = await configNumber(tx, 'config_private', 'rl_link_attempts_per_hour');
    const rows = await tx`
      insert into public.rate_counter (key, window_start, count)
      values (${key}, date_trunc('hour', now()), 1)
      on conflict (key, window_start)
      do update set count = public.rate_counter.count + 1, updated_at = now()
      returning count`;
    return rows[0].count <= limit;
  });
}

// ---------------------------------------------------------------------------
// Sessão: confere a assinatura com as chaves públicas do login deste ambiente (como na B3a).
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

/** Devolve o id da conta da sessão, ou null se não há sessão válida. */
export async function accountOf(request: Request): Promise<string | null> {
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
    if (typeof claims.exp !== 'number' || claims.exp * 1000 <= Date.now()) return null;
    const audience = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
    if (!audience.includes('authenticated') || claims.role !== 'authenticated') return null;
    if (typeof claims.sub !== 'string' || !UUID.test(claims.sub)) return null;
    return claims.sub;
  } catch {
    return null;
  }
}

/** Envolve a função: erro de configuração vira `unavailable`; nada do pedido vai para o registro. */
export function serve(handler: (request: Request) => Promise<Response>) {
  Deno.serve(async (request) => {
    try {
      return await handler(request);
    } catch (e) {
      // Só o tipo do erro: a mensagem pode trazer valores da chamada.
      console.error(`falha: ${e instanceof Error ? e.constructor.name : 'desconhecida'}`);
      return error('unavailable');
    }
  });
}
