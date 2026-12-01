// CÓDIGO DE PROVA da B3a (PLT-10), não integrar.
//
// A montagem da medição de conexões longas: o serviço de sincronização (a mesma imagem do
// ambiente local) com um banco de medição ao lado, na mesma instância. O banco avança um
// contador de tempos em tempos; cada avanço tem de chegar por toda conexão aberta.
//
// A mesma descrição serve para a cópia local (Docker) e para o Cloud Run:
//   node sync/prova/montagem.mjs --local           sobe a cópia local em 127.0.0.1
//   node sync/prova/montagem.mjs --local-apagar    apaga a cópia local
//   node sync/prova/montagem.mjs --manifesto       escreve o que seria criado no Cloud Run; não fala com a nuvem
//   node sync/prova/montagem.mjs --publicar --projeto <id> [--regiao <região>]
//   node sync/prova/montagem.mjs --apagar   --projeto <id> [--regiao <região>]
//
// `--publicar` e `--apagar` usam o `gcloud` já instalado e com o login do responsável. Este
// arquivo não instala nada, não faz login e não cria projeto: quem faz isso é o responsável.
// A chave e a senha da montagem são sorteadas aqui e ficam em saida/ (fora do git). Nenhum
// comando as imprime.
import { spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const outDir = join(here, 'saida');
const stateFile = join(outDir, 'medicao.json');

// As mesmas imagens do ambiente local (D-019), fixadas pelo resumo.
const SYNC_IMAGE = 'journeyapps/powersync-service';
const SYNC_DIGEST = 'sha256:4c6c2c4312e7339206dfbc5cc385ae2a6e29e2908fa0b2a2d669f07f3c959635';
const DB_IMAGE = 'postgres';
const DB_DIGEST = 'sha256:f9cf3e1f0066f0eb0c48707d864f0ac5941e9ff454a072077d97a4d278d07d73';

export const SERVICE = 'ddb-b3a-medicao';
const DEFAULT_REGION = 'southamerica-east1';
/** Porta da cópia local, ao lado das outras portas da prova (56491 a 56494). */
export const LOCAL_PORT = 56495;
/** De quanto em quanto tempo o contador avança. */
export const TICK_SECONDS = 10;

const LOCAL_DB = `${SERVICE}-banco`;
const LOCAL_SYNC = `${SERVICE}-sincronizacao`;

// O banco de medição: grava o SQL de criação, liga o avanço do contador e sobe o Postgres
// com replicação lógica. O contador só anda depois que a tabela existe.
const DB_SCRIPT = [
  'printf "%s" "$PROVA_SQL" > /docker-entrypoint-initdb.d/prova.sql',
  '(while true; do psql -U postgres -q -c "update tick set n = n + 1, at = now()" >/dev/null 2>&1; sleep "$PROVA_TICK_S"; done) &',
  'exec docker-entrypoint.sh postgres -c wal_level=logical',
].join('\n');

export function loadState() {
  if (!existsSync(stateFile)) return null;
  return JSON.parse(readFileSync(stateFile, 'utf8'));
}

function saveState(state) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(stateFile, `${JSON.stringify(state, null, 2)}\n`);
}

/** A chave das sessões e a senha do banco desta montagem. Sorteadas uma vez. */
function secrets() {
  const state = loadState() ?? {};
  if (!state.jwtKey || !state.dbPassword) {
    state.jwtKey = randomBytes(32).toString('base64url');
    state.dbPassword = randomBytes(24).toString('base64url');
    saveState(state);
  }
  return state;
}

function containers(state) {
  const file = (name) => readFileSync(join(here, name));
  return {
    db: {
      env: {
        POSTGRES_PASSWORD: state.dbPassword,
        PROVA_SQL: file('banco.sql').toString('utf8'),
        PROVA_TICK_S: String(TICK_SECONDS),
      },
      command: ['sh', '-c', DB_SCRIPT],
    },
    sync: {
      env: {
        POWERSYNC_CONFIG_B64: file('servico.yaml').toString('base64'),
        POWERSYNC_SYNC_CONFIG_B64: file('conjuntos.yaml').toString('base64'),
        PS_DB_PASSWORD: state.dbPassword,
        PS_JWT_KEY: state.jwtKey,
        NODE_OPTIONS: '--max-old-space-size=800',
      },
      args: ['start', '-r', 'unified'],
    },
  };
}

function fail(text) {
  console.error(text);
  process.exit(1);
}

/** Roda um comando sem mostrar o que ele recebe: os valores sorteados vão por argumento. */
function run(command, args, { allowFailure = false, shell = false } = {}) {
  const result = spawnSync(command, args, { encoding: 'utf8', shell, windowsHide: true });
  if (result.status !== 0 && !allowFailure) {
    const state = loadState() ?? {};
    let output = `${result.stdout ?? ''}${result.stderr ?? ''}${result.error?.message ?? ''}`;
    for (const secret of [state.jwtKey, state.dbPassword]) {
      if (secret) output = output.replaceAll(secret, '***');
    }
    fail(`Falhou: ${command} ${args[0] ?? ''}\n${output.trim()}`);
  }
  return (result.stdout ?? '').trim();
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitUntil(what, check, timeoutMs = 120_000) {
  const deadline = Date.now() + timeoutMs;
  for (;;) {
    if (await check()) return;
    if (Date.now() > deadline) fail(`Não aconteceu em ${timeoutMs / 1000} s: ${what}.`);
    await sleep(1000);
  }
}

// ---------------------------------------------------------------------------
// Cópia local
// ---------------------------------------------------------------------------

function localDown() {
  run('docker', ['rm', '--force', '--volumes', LOCAL_SYNC, LOCAL_DB], { allowFailure: true });
}

async function localUp() {
  const state = secrets();
  const { db, sync } = containers(state);
  const envArgs = (env) => Object.entries(env).flatMap(([name, value]) => ['--env', `${name}=${value}`]);
  localDown();
  // Os dois contêineres dividem a rede, como numa instância do Cloud Run: o serviço fala
  // com o banco em 127.0.0.1. Só a porta do serviço sai, e só na própria máquina.
  run('docker', [
    'run', '--detach', '--name', LOCAL_DB,
    '--publish', `127.0.0.1:${LOCAL_PORT}:8080`,
    ...envArgs(db.env),
    '--entrypoint', db.command[0],
    `${DB_IMAGE}@${DB_DIGEST}`,
    ...db.command.slice(1),
  ]);
  await waitUntil('o banco de medição aceitar conexão', () => {
    const ready = spawnSync('docker', ['exec', LOCAL_DB, 'pg_isready', '-h', '127.0.0.1', '-q'], { windowsHide: true });
    return ready.status === 0;
  });
  run('docker', [
    'run', '--detach', '--name', LOCAL_SYNC,
    '--network', `container:${LOCAL_DB}`,
    ...envArgs(sync.env),
    `${SYNC_IMAGE}@${SYNC_DIGEST}`,
    ...sync.args,
  ]);
  const url = `http://127.0.0.1:${LOCAL_PORT}`;
  await waitUntil('o serviço de sincronização responder', async () => {
    try {
      return (await fetch(`${url}/probes/liveness`)).ok;
    } catch {
      return false;
    }
  });
  saveState({ ...loadState(), local: { url } });
  console.log(`Cópia local da medição no ar em ${url}`);
}

// ---------------------------------------------------------------------------
// Cloud Run
// ---------------------------------------------------------------------------

/** O serviço do Cloud Run, com os dois contêineres na mesma instância. */
function manifest(state) {
  const { db, sync } = containers(state);
  const envList = (env) => Object.entries(env).map(([name, value]) => ({ name, value }));
  return {
    apiVersion: 'serving.knative.dev/v1',
    kind: 'Service',
    metadata: { name: SERVICE, annotations: { 'run.googleapis.com/ingress': 'all' } },
    spec: {
      template: {
        metadata: {
          annotations: {
            // Uma instância só, sempre ligada: o serviço roda no modo unificado, em que a
            // mesma instância lê o banco e atende os aparelhos.
            'autoscaling.knative.dev/minScale': '1',
            'autoscaling.knative.dev/maxScale': '1',
            // Processador fora dos pedidos também: a leitura do banco corre em segundo plano.
            'run.googleapis.com/cpu-throttling': 'false',
            'run.googleapis.com/execution-environment': 'gen2',
            'run.googleapis.com/container-dependencies': JSON.stringify({ sincronizacao: ['banco'] }),
          },
        },
        spec: {
          // Os dois no teto do Cloud Run: é o que a medição quer ver.
          timeoutSeconds: 3600,
          containerConcurrency: 1000,
          containers: [
            {
              name: 'sincronizacao',
              image: `docker.io/${SYNC_IMAGE}@${SYNC_DIGEST}`,
              args: sync.args,
              ports: [{ containerPort: 8080 }],
              env: envList(sync.env),
              resources: { limits: { cpu: '1', memory: '1Gi' } },
            },
            {
              name: 'banco',
              image: `docker.io/library/${DB_IMAGE}@${DB_DIGEST}`,
              command: db.command.slice(0, 2),
              args: db.command.slice(2),
              env: envList(db.env),
              resources: { limits: { cpu: '1', memory: '1Gi' } },
              startupProbe: { tcpSocket: { port: 5432 }, periodSeconds: 3, timeoutSeconds: 2, failureThreshold: 60 },
            },
          ],
        },
      },
    },
  };
}

function writeManifest() {
  const state = secrets();
  const path = join(outDir, 'cloud-run.yaml');
  // JSON é YAML válido: o `gcloud` lê do mesmo jeito.
  writeFileSync(path, `${JSON.stringify(manifest(state), null, 2)}\n`);
  return path;
}

function option(name) {
  const index = process.argv.indexOf(name);
  return index < 0 ? null : (process.argv[index + 1] ?? null);
}

function target() {
  const project = option('--projeto');
  if (!project) fail('Falta --projeto <id do projeto do Google Cloud>.');
  return { project, region: option('--regiao') ?? DEFAULT_REGION };
}

function gcloud(args, options) {
  return run('gcloud', args, { shell: process.platform === 'win32', ...options });
}

function publish() {
  const { project, region } = target();
  const path = writeManifest();
  const where = ['--project', project, '--region', region];
  gcloud(['services', 'enable', 'run.googleapis.com', '--project', project]);
  gcloud(['run', 'services', 'replace', `"${path}"`, ...where]);
  // Aberto sem login do Google, como ficará o serviço de verdade: quem barra é a sessão,
  // conferida pelo próprio serviço de sincronização.
  gcloud(['run', 'services', 'add-iam-policy-binding', SERVICE, ...where, '--member=allUsers', '--role=roles/run.invoker']);
  const url = gcloud(['run', 'services', 'describe', SERVICE, ...where, '--format=value(status.url)']);
  if (!url.startsWith('https://')) fail('O serviço subiu, mas não achei o endereço dele.');
  saveState({ ...loadState(), nuvem: { url, project, region } });
  console.log(`Serviço de medição no ar em ${url}\nApague ao terminar: node sync/prova/montagem.mjs --apagar --projeto ${project} --regiao ${region}`);
}

function remove() {
  const { project, region } = target();
  gcloud(['run', 'services', 'delete', SERVICE, '--project', project, '--region', region, '--quiet']);
  const state = loadState() ?? {};
  delete state.nuvem;
  saveState(state);
  console.log(`Serviço ${SERVICE} apagado do projeto ${project} (${region}).`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = new Set(process.argv.slice(2));
  if (args.has('--local')) await localUp();
  else if (args.has('--local-apagar')) {
    localDown();
    console.log('Cópia local da medição apagada.');
  } else if (args.has('--manifesto')) {
    const path = writeManifest();
    console.log(`Escrevi ${path} (fora do git). Nada foi criado na nuvem.`);
  } else if (args.has('--publicar')) publish();
  else if (args.has('--apagar')) remove();
  else {
    console.log('Uso: node sync/prova/montagem.mjs --local | --local-apagar | --manifesto | --publicar --projeto <id> | --apagar --projeto <id>');
  }
}
