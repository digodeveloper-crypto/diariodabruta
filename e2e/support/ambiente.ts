// Acesso ao ambiente local no ar, para os dados de teste e os testes G.
//
// Endereços e chaves vêm de supabase/.env (fora do git), que `pnpm local:up` gera.
// Nada daqui imprime chave, senha ou sessão.
import { psql, readEnv } from '../../supabase/scripts/lib.mjs';
import { persona, type Persona } from '../seed/personas.ts';

const REQUIRED = [
  'DDB_PROJECT_ID',
  'DDB_API_PORT',
  'DDB_SYNC_PORT',
  'DDB_PUBLISHABLE_KEY',
  'DDB_SECRET_KEY',
  'DDB_TEST_PASSWORD',
] as const;

type Env = Record<string, string>;

function loadEnv(): Env {
  const env = readEnv();
  const missing = env === null ? [...REQUIRED] : REQUIRED.filter((key) => !env[key]);
  if (env === null || missing.length > 0) {
    throw new Error(
      `O ambiente local não está preparado (falta ${missing.join(', ')} em supabase/.env). Rode \`pnpm local:up\`.`,
    );
  }
  return env;
}

const env = loadEnv();

function need(key: (typeof REQUIRED)[number]): string {
  const value = env[key];
  if (!value) throw new Error(`Falta ${key} em supabase/.env.`);
  return value;
}

export const apiUrl = `http://127.0.0.1:${need('DDB_API_PORT')}`;
export const syncUrl = `http://127.0.0.1:${need('DDB_SYNC_PORT')}`;

/** Cabeçalhos do app sem sessão: só a chave pública. */
export function publicHeaders(): Record<string, string> {
  return { apikey: need('DDB_PUBLISHABLE_KEY') };
}

/** Cabeçalhos do app com a sessão de uma conta. */
export function sessionHeaders(token: string): Record<string, string> {
  return { apikey: need('DDB_PUBLISHABLE_KEY'), Authorization: `Bearer ${token}` };
}

/** Cabeçalhos do servidor (credencial de serviço). Só para preparar dados de teste. */
export function serviceHeaders(): Record<string, string> {
  const key = need('DDB_SECRET_KEY');
  return { apikey: key, Authorization: `Bearer ${key}` };
}

export function testPassword(): string {
  return need('DDB_TEST_PASSWORD');
}

export type Session = {
  persona: Persona;
  /** `profile.id`, igual ao id do usuário na autenticação. */
  id: string;
  /** Sessão de acesso. Nunca imprima. */
  token: string;
};

/** Entra com e-mail e senha de teste, como as jornadas fazem (spec, seção 13). */
export async function signIn(key: Persona['key']): Promise<Session> {
  const who = persona(key);
  const response = await fetch(`${apiUrl}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: { ...publicHeaders(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: who.email, password: testPassword() }),
  });
  if (!response.ok) {
    throw new Error(
      `A conta de teste de ${who.name} não entrou (HTTP ${response.status}). Rode \`pnpm local:up\` para criar as contas.`,
    );
  }
  const body = (await response.json()) as { access_token?: string; user?: { id?: string } };
  if (!body.access_token || !body.user?.id) {
    throw new Error(`O login de ${who.name} respondeu sem sessão.`);
  }
  return { persona: who, id: body.user.id, token: body.access_token };
}

/**
 * Roda SQL no banco local com a credencial de administração, por dentro do contêiner.
 * Devolve a saída em texto. Só para os testes de estrutura, que leem o catálogo do banco.
 */
export function adminSql(sql: string): string {
  const result = psql(sql, { env, allowFail: true });
  if (result.status !== 0) {
    throw new Error(`O banco local recusou a consulta do teste: ${String(result.stderr).trim()}`);
  }
  return String(result.stdout).trim();
}

/**
 * Roda SQL cuja única saída é uma célula em JSON (por exemplo, um `json_agg`) e a interpreta.
 * Comandos sem saída antes e depois da consulta (como `begin` e `rollback`) são aceitos.
 */
export function adminJson<T>(sql: string): T {
  const output = adminSql(sql);
  if (output.length === 0) throw new Error('A consulta do teste não devolveu nada.');
  return JSON.parse(output) as T;
}
