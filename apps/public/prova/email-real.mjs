// CÓDIGO DE PROVA da B3f (PLT-07). Não integrar no ramo principal.
//
// Manda um e-mail de teste pelo fornecedor configurado em ~/.diariodabruta/email.env,
// pela mesma interface única das funções. Antes: `pnpm local:down` e `pnpm local:up --vaga N`,
// para o ambiente ler o arquivo. O destino é EMAIL_TEST_TO, do mesmo arquivo.
// Mostra só o nome do fornecedor e o id do envio; nunca a chave.
// Uso: node apps/public/prova/email-real.mjs
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const env = Object.fromEntries(
  readFileSync(join(repoRoot, 'supabase', '.env'), 'utf8')
    .split(/\r?\n/)
    .map((line) => /^([A-Z][A-Z0-9_]*)=(.*)$/.exec(line.trim()))
    .filter(Boolean)
    .map((m) => [m[1], m[2]]),
);
const API = `http://127.0.0.1:${env.DDB_API_PORT}`;

const session = await fetch(`${API}/auth/v1/token?grant_type=password`, {
  method: 'POST',
  headers: { apikey: env.DDB_PUBLISHABLE_KEY, 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'rafael@diariodabruta.test', password: env.DDB_TEST_PASSWORD }),
});
if (!session.ok) throw new Error(`login: ${session.status}`);
const { access_token } = await session.json();

const response = await fetch(`${API}/functions/v1/prova_email_send`, {
  method: 'POST',
  headers: { Authorization: `Bearer ${access_token}`, 'Content-Type': 'application/json' },
  body: '{}',
});
const body = await response.json();
console.log(response.ok ? `Enviado por ${body.provider}, id ${body.id}.` : `Falhou: ${response.status} ${body.error}.`);
process.exitCode = response.ok ? 0 : 1;
