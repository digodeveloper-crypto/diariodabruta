// CÓDIGO DE PROVA da B3a (PLT-10), não integrar.
//
// Endereços e conta de teste da prova, lidos de supabase/.env (fora do git), que
// `pnpm local:up` gera. Nada daqui imprime chave, senha ou sessão.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readEnv } from '../../../supabase/scripts/lib.mjs';

export const appDir = join(dirname(fileURLToPath(import.meta.url)), '..');
export const outDir = join(appDir, 'prova', 'saida');

const REQUIRED = ['DDB_SLOT', 'DDB_API_PORT', 'DDB_SYNC_PORT', 'DDB_PUBLISHABLE_KEY', 'DDB_TEST_PASSWORD'];

export function loadLocal() {
  const env = readEnv();
  const missing = env === null ? REQUIRED : REQUIRED.filter((key) => !env[key]);
  if (env === null || missing.length > 0) {
    throw new Error(`O ambiente local não está preparado (falta ${missing.join(', ')} em supabase/.env). Rode \`pnpm local:up\`.`);
  }
  return env;
}

// Conta de teste da prova: a mesma dos cenários S (e2e/s), fora das contas do teste G2.
export const TEST_EMAIL = 'marcos@diariodabruta.test';
export const APP_ID = 'test.diariodabruta.provab3a';
// Emulador da prova, numa porta de console longe da padrão (5554), que outro projeto usa.
export const AVD = 'ddb-b3a';
export const EMULATOR_PORT = 5580;

/** Portas da prova, na faixa da vaga do ambiente local: não disputam com outra vaga. */
export function ports(env) {
  const base = 56300 + Number(env.DDB_SLOT) * 100;
  return {
    api: Number(env.DDB_API_PORT),
    sync: Number(env.DDB_SYNC_PORT),
    // Repasses por onde o app da web fala com a API e com a sincronização; a prova corta os dois.
    webApi: base + 91,
    webSync: base + 92,
    // Onde a prova serve o app da web e onde controla o navegador.
    webApp: base + 93,
    browser: base + 94,
  };
}

/** Variáveis que entram no app na hora de montar. */
export function appEnv(env) {
  const p = ports(env);
  return {
    EXPO_PUBLIC_PROVA_API_PORT: String(p.api),
    EXPO_PUBLIC_PROVA_SYNC_PORT: String(p.sync),
    EXPO_PUBLIC_PROVA_WEB_API_PORT: String(p.webApi),
    EXPO_PUBLIC_PROVA_WEB_SYNC_PORT: String(p.webSync),
    EXPO_PUBLIC_PROVA_PUBLISHABLE_KEY: env.DDB_PUBLISHABLE_KEY,
    EXPO_PUBLIC_PROVA_EMAIL: TEST_EMAIL,
    EXPO_PUBLIC_PROVA_PASSWORD: env.DDB_TEST_PASSWORD,
  };
}
