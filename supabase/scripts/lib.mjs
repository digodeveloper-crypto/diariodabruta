// Peças comuns dos comandos do ambiente local (pnpm local:up, local:down, local:reset, local:status).
//
// Regra que este arquivo guarda: nenhum segredo vai para a tela nem para arquivo versionado.
// Os segredos nascem aleatórios em supabase/.env (fora do git) e a saída das ferramentas
// passa por `redact` antes de ser mostrada.
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash, createHmac, generateKeyPairSync, pbkdf2Sync, randomBytes, randomUUID } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const repoRoot = resolve(here, '..', '..');
export const envPath = join(repoRoot, 'supabase', '.env');
const examplePath = join(repoRoot, 'supabase', '.env.example');
// Chave que assina as sessões do login local. Fora do git (supabase/.gitignore).
export const signingKeysPath = join(repoRoot, 'supabase', 'signing_keys.json');
const composeFile = join(repoRoot, 'sync', 'docker-compose.yml');

// Faixa de portas própria, fora da padrão do Supabase (543xx), para conviver com outro
// projeto Supabase na mesma máquina. Cada vaga (DDB_SLOT) desloca tudo em 100.
const PORT_BASE = 56300;
const PORT_OFFSETS = {
  DDB_SHADOW_PORT: 20,
  DDB_API_PORT: 21,
  DDB_DB_PORT: 22,
  DDB_MAIL_PORT: 24,
  DDB_SYNC_PORT: 80,
  DDB_INSPECTOR_PORT: 83,
};
const MAX_SLOT = 9;

// Segredos gerados na primeira subida. Em hexadecimal ou base64url: cabem em endereço e em SQL sem escape.
// Sem eles a CLI usaria as chaves de demonstração, que são iguais em toda máquina.
const SECRETS = {
  DDB_JWT_SECRET: () => randomBytes(48).toString('base64url'),
  DDB_PUBLISHABLE_KEY: () => `sb_publishable_${randomBytes(24).toString('base64url')}`,
  DDB_SECRET_KEY: () => `sb_secret_${randomBytes(32).toString('base64url')}`,
  DDB_SYNC_DB_PASSWORD: () => randomBytes(32).toString('hex'),
  DDB_SYNC_STORAGE_PASSWORD: () => randomBytes(32).toString('hex'),
  DDB_TEST_PASSWORD: () => randomBytes(18).toString('base64url'),
};

export function fail(message) {
  console.error(`\n${message}`);
  process.exit(1);
}

function parseEnv(text) {
  const out = {};
  for (const line of text.split(/\r?\n/)) {
    const m = /^([A-Z][A-Z0-9_]*)=(.*)$/.exec(line.trim());
    if (m) out[m[1]] = m[2];
  }
  return out;
}

/**
 * Lê supabase/.env sem criar nada. Devolve null se o ambiente nunca subiu nesta cópia.
 * @returns {Record<string, string> | null}
 */
export function readEnv() {
  if (!existsSync(envPath)) return null;
  return parseEnv(readFileSync(envPath, 'utf8'));
}

// Garante supabase/.env completo: mantém o que já existe, gera o segredo que faltar e
// recalcula o que deriva da vaga (nome do projeto e portas).
export function ensureEnv({ slot: slotArg } = {}) {
  const current = readEnv() ?? {};
  const slotText = slotArg ?? process.env.DDB_SLOT ?? current.DDB_SLOT ?? '0';
  const slot = Number(slotText);
  if (!Number.isInteger(slot) || slot < 0 || slot > MAX_SLOT) {
    fail(`DDB_SLOT inválido: use um número inteiro de 0 a ${MAX_SLOT}.`);
  }
  if (current.DDB_SLOT !== undefined && Number(current.DDB_SLOT) !== slot) {
    fail(
      `Esta cópia já tem ambiente na vaga ${current.DDB_SLOT}. Para trocar de vaga, rode ` +
        '`pnpm local:down --apagar-dados`, apague supabase/.env e suba de novo.',
    );
  }

  const env = { DDB_SLOT: String(slot) };
  env.DDB_PROJECT_ID = slot === 0 ? 'diariodabruta' : `diariodabruta-s${slot}`;
  for (const [key, offset] of Object.entries(PORT_OFFSETS)) {
    env[key] = String(PORT_BASE + slot * 100 + offset);
  }
  let created = false;
  for (const [key, make] of Object.entries(SECRETS)) {
    if (current[key]) {
      env[key] = current[key];
    } else {
      env[key] = make();
      created = true;
    }
  }

  // Escreve seguindo a ordem e os comentários do modelo versionado.
  const lines = readFileSync(examplePath, 'utf8')
    .split(/\r?\n/)
    .map((line) => {
      const m = /^([A-Z][A-Z0-9_]*)=/.exec(line);
      if (!m) return line;
      if (env[m[1]] === undefined) fail(`supabase/.env.example tem uma chave que o ambiente não conhece: ${m[1]}.`);
      return `${m[1]}=${env[m[1]]}`;
    });
  const written = parseEnv(lines.join('\n'));
  for (const key of Object.keys(env)) {
    if (written[key] === undefined) fail(`Falta a chave ${key} em supabase/.env.example.`);
  }
  const text = lines.join('\n');
  if (!existsSync(envPath) || readFileSync(envPath, 'utf8') !== text) {
    writeFileSync(envPath, text, { mode: 0o600 });
  }
  if (ensureSigningKeys()) created = true;
  return { env, created };
}

// Garante supabase/signing_keys.json: a chave privada (ES256) com que o login local assina
// as sessões. Sem ela a CLI assina com uma chave de demonstração embutida, igual em toda
// máquina, e qualquer pessoa conseguiria forjar a sessão de uma conta.
function ensureSigningKeys() {
  if (existsSync(signingKeysPath)) return false;
  const { privateKey } = generateKeyPairSync('ec', { namedCurve: 'P-256' });
  const jwk = {
    ...privateKey.export({ format: 'jwk' }),
    kid: randomUUID(),
    use: 'sig',
    key_ops: ['sign', 'verify'],
    alg: 'ES256',
    ext: true,
  };
  writeFileSync(signingKeysPath, `${JSON.stringify([jwk], null, 2)}\n`, { mode: 0o600 });
  return true;
}

// Nomes que o Docker dá às peças do ambiente desta vaga.
export function names(env) {
  const id = env.DDB_PROJECT_ID;
  return {
    dbContainer: `supabase_db_${id}`,
    network: `supabase_network_${id}`,
    syncProject: `${id}-sync`,
  };
}

// PROVA B3f: configuração do envio de e-mail das funções. A chave do fornecedor fica em
// ~/.diariodabruta/email.env, fora de qualquer repositório, com as linhas
// EMAIL_DRIVER, EMAIL_API_KEY, EMAIL_FROM, EMAIL_FROM_NAME e, se quiser, EMAIL_TEST_TO.
// Sem o arquivo, as funções entregam na caixa de e-mails local (D-022).
export const emailEnvPath = join(homedir(), '.diariodabruta', 'email.env');

export function emailEnv(env) {
  const file = existsSync(emailEnvPath) ? parseEnv(readFileSync(emailEnvPath, 'utf8')) : {};
  return {
    DDB_EMAIL_DRIVER: file.EMAIL_DRIVER || 'local',
    DDB_EMAIL_API_KEY: file.EMAIL_API_KEY || '',
    DDB_EMAIL_FROM: file.EMAIL_FROM || 'nao-responda@diariodabruta.test',
    DDB_EMAIL_FROM_NAME: file.EMAIL_FROM_NAME || 'Diário da Bruta',
    DDB_EMAIL_TEST_TO: file.EMAIL_TEST_TO || '',
    // Caixa de e-mails local, pela rede do Docker.
    DDB_EMAIL_LOCAL_URL: `http://supabase_inbucket_${env.DDB_PROJECT_ID}:8025`,
  };
}

// Tira da saída das ferramentas tudo o que é ou parece segredo.
export function redact(text, env = {}) {
  let out = String(text);
  if (env.DDB_EMAIL_API_KEY) out = out.split(env.DDB_EMAIL_API_KEY).join('<chave do e-mail>');
  for (const key of Object.keys(SECRETS)) {
    if (env[key]) out = out.split(env[key]).join(`<${key}>`);
  }
  return out
    .replace(/eyJ[A-Za-z0-9_-]{6,}\.[A-Za-z0-9_-]{6,}\.[A-Za-z0-9_-]{6,}/g, '<chave>')
    .replace(/\bsb_(secret|publishable)_[A-Za-z0-9_-]+/g, '<chave>')
    .replace(/(\b[a-z][a-z0-9+.-]*:\/\/[^:\s/@]+:)[^@\s]+@/gi, '$1<senha>@')
    .replace(/^(.*(?:key|secret|password|token)\b[^:=\n]*[:=]\s*)\S.*$/gim, '$1<oculto>');
}

function processEnv(env) {
  return { ...process.env, ...env };
}

function runCaptured(command, args, { env, input, allowFail = false, label }) {
  const result = spawnSync(command, args, {
    cwd: repoRoot,
    env: processEnv(env),
    input,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    windowsHide: true,
  });
  if (result.error) fail(`Não consegui rodar ${label}: ${result.error.message}`);
  if (result.status !== 0 && !allowFail) {
    const output = redact(`${result.stdout}\n${result.stderr}`, env).trim();
    fail(`${label} falhou (código ${result.status}).\n${output}`);
  }
  return result;
}

const require = createRequire(import.meta.url);
function supabaseBin() {
  const pkgPath = require.resolve('supabase/package.json');
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
  const bin = typeof pkg.bin === 'string' ? pkg.bin : pkg.bin.supabase;
  return join(dirname(pkgPath), bin);
}

// CLI do Supabase, na versão fixada no repositório. A saída nunca vai direto para a tela:
// `supabase start` e `supabase status` imprimem as chaves do ambiente.
export function supabase(args, { env, allowFail = false } = {}) {
  return runCaptured(process.execPath, [supabaseBin(), ...args], {
    env,
    allowFail,
    label: `supabase ${args[0]}`,
  });
}

export function docker(args, { env, input, allowFail = false } = {}) {
  return runCaptured('docker', args, { env, input, allowFail, label: `docker ${args[0]}` });
}

export function compose(args, { env, allowFail = false } = {}) {
  const { syncProject } = names(env);
  return runCaptured('docker', ['compose', '-p', syncProject, '-f', composeFile, ...args], {
    env,
    allowFail,
    label: `docker compose ${args[0]}`,
  });
}

export function requireDocker() {
  try {
    execFileSync('docker', ['info', '--format', '{{.ServerVersion}}'], { stdio: 'pipe', windowsHide: true });
  } catch {
    fail('O Docker não respondeu. Abra o Docker Desktop, espere ele ligar e rode de novo.');
  }
}

/**
 * SQL com a credencial de administração do banco local, por dentro do contêiner (sem senha na linha de comando).
 * @param {string} sql
 * @param {{ env: Record<string, string>, allowFail?: boolean }} options
 */
export function psql(sql, { env, allowFail = false } = {}) {
  const { dbContainer } = names(env);
  return docker(
    ['exec', '-i', dbContainer, 'psql', '-U', 'postgres', '-d', 'postgres', '-v', 'ON_ERROR_STOP=1', '-qAt'],
    { env, input: sql, allowFail },
  );
}

// Forma em que o Postgres guarda uma senha (SCRAM-SHA-256). Com ela a senha em si nunca
// chega ao banco em texto, nem aparece em registro de comando.
function scramVerifier(password) {
  const salt = randomBytes(16);
  const iterations = 4096;
  const salted = pbkdf2Sync(password, salt, iterations, 32, 'sha256');
  const clientKey = createHmac('sha256', salted).update('Client Key').digest();
  const storedKey = createHash('sha256').update(clientKey).digest('base64');
  const serverKey = createHmac('sha256', salted).update('Server Key').digest('base64');
  return ['SCRAM-SHA-256$', iterations, ':', salt.toString('base64'), '$', storedKey, ':', serverKey].join('');
}

// Sobe o serviço de sincronização e espera ficar saudável. Antes, dá ao papel dele no banco
// a senha deste ambiente: a migração cria o papel sem senha.
export function startSync(env) {
  const verifier = scramVerifier(env.DDB_SYNC_DB_PASSWORD);
  psql(`alter role powersync_role with password '${verifier}';`, { env });
  compose(['up', '--detach', '--wait', '--wait-timeout', '180'], { env });
}

// Cria os dados de teste (spec, seção 13). Pode rodar de novo sem duplicar nada.
export function seedTestData(env) {
  const result = spawnSync(process.execPath, [join(repoRoot, 'e2e', 'seed', 'semear.ts')], {
    cwd: repoRoot,
    encoding: 'utf8',
    windowsHide: true,
  });
  const output = redact(`${result.stdout ?? ''}${result.stderr ?? ''}`, env).trim();
  if (result.status !== 0) fail(`Os dados de teste não foram criados.\n${output}`);
  return output;
}

export function step(text) {
  console.log(`• ${text}`);
}

export function publicSummary(env) {
  const host = '127.0.0.1';
  return [
    `  Projeto         ${env.DDB_PROJECT_ID} (vaga ${env.DDB_SLOT})`,
    `  API             http://${host}:${env.DDB_API_PORT}`,
    `  Banco           ${host}:${env.DDB_DB_PORT}`,
    `  Sincronização   http://${host}:${env.DDB_SYNC_PORT}`,
    `  E-mails         http://${host}:${env.DDB_MAIL_PORT}`,
  ].join('\n');
}
