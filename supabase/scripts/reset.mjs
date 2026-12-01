// pnpm local:reset — recria o banco local do zero: apaga os dados locais, aplica todas as
// migrações de novo, zera o estado da sincronização e recria os dados de teste.
//
// É o jeito de conferir que as migrações montam o banco inteiro a partir de nada.
// Só mexe no ambiente local desta cópia. Opção: --sem-dados (não cria os dados de teste).
import {
  compose,
  fail,
  publicSummary,
  readEnv,
  requireDocker,
  seedTestData,
  startSync,
  step,
  supabase,
} from './lib.mjs';

const args = process.argv.slice(2);
const seed = !args.includes('--sem-dados');
const unknown = args.filter((arg) => arg !== '--sem-dados');
if (unknown.length > 0) fail(`Opção desconhecida: ${unknown[0]}. Use --sem-dados ou nada.`);

const env = readEnv();
if (env === null) fail('Este ambiente nunca subiu nesta cópia. Rode `pnpm local:up`.');

requireDocker();

// A sincronização guarda a posição em que parou de ler o banco. Banco novo, estado novo.
step('Parando a sincronização e apagando o estado dela...');
compose(['down', '--volumes'], { env });

step('Recriando o banco e aplicando as migrações...');
supabase(['db', 'reset', '--no-seed'], { env });

step('Subindo o serviço de sincronização...');
startSync(env);

if (seed) {
  step('Criando os dados de teste...');
  const output = seedTestData(env);
  if (output) console.log(output.replace(/^/gm, '  '));
}

console.log(`\nBanco local recriado.\n${publicSummary(env)}`);
