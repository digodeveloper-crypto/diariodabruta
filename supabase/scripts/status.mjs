// pnpm local:status — diz o que está no ar, sem mostrar chave nem senha.
import { docker, names, publicSummary, readEnv, requireDocker, supabase } from './lib.mjs';

const env = readEnv();
if (env === null) {
  console.log('Este ambiente nunca subiu nesta cópia. Rode `pnpm local:up`.');
  process.exit(0);
}

requireDocker();

function running(filter) {
  const result = docker(['ps', '--filter', filter, '--format', '{{.Names}}\t{{.Status}}'], { env, allowFail: true });
  return String(result.stdout)
    .split(/\r?\n/)
    .filter((line) => line.length > 0)
    .map((line) => line.split('\t'));
}

async function answers(url, headers = {}) {
  try {
    const response = await fetch(url, { headers, signal: AbortSignal.timeout(5000) });
    await response.arrayBuffer();
    return response.ok;
  } catch {
    return false;
  }
}

const { network, syncProject } = names(env);
const containers = [
  ...running(`network=${network}`),
  ...running(`label=com.docker.compose.project=${syncProject}`),
];
const unique = [...new Map(containers).entries()].sort(([a], [b]) => a.localeCompare(b));

console.log(publicSummary(env));
console.log('');
if (unique.length === 0) {
  console.log('Nada no ar. Rode `pnpm local:up`.');
  process.exit(0);
}
for (const [name, state] of unique) console.log(`  ${name.padEnd(42)} ${state}`);

const host = '127.0.0.1';
const checks = [
  ['Login', await answers(`http://${host}:${env.DDB_API_PORT}/auth/v1/health`, { apikey: env.DDB_PUBLISHABLE_KEY })],
  ['Sincronização', await answers(`http://${host}:${env.DDB_SYNC_PORT}/probes/liveness`)],
];
console.log('');
for (const [label, ok] of checks) console.log(`  ${label.padEnd(15)} ${ok ? 'responde' : 'NÃO responde'}`);

const migrations = supabase(['migration', 'list', '--local'], { env, allowFail: true });
if (migrations.status === 0) {
  try {
    const list = JSON.parse(migrations.stdout);
    const rows = Array.isArray(list) ? list : (list.migrations ?? []);
    const pending = rows.filter((row) => row.local && !row.remote).map((row) => row.local);
    console.log(`  ${'Migrações'.padEnd(15)} ${rows.length} no total, ${pending.length} por aplicar`);
  } catch {
    // Formato de saída inesperado: o resto do resumo continua valendo.
  }
}

if (checks.some(([, ok]) => !ok)) process.exit(1);
