// pnpm local:up — sobe o ambiente local inteiro com um comando:
// Supabase (banco, login, API, arquivos, funções, caixa de e-mails), migrações,
// serviço de sincronização e os dados de teste.
//
// Pode rodar de novo à vontade: o que já está no ar fica como está.
// Opções: --vaga N       (0 a 9; para mais de uma cópia do repositório no ar na mesma máquina)
//         --sem-dados    (não cria os dados de teste)
import {
  emailEnv,
  ensureEnv,
  fail,
  publicSummary,
  requireDocker,
  seedTestData,
  startSync,
  step,
  supabase,
} from './lib.mjs';

const args = process.argv.slice(2);
let slot;
let seed = true;
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--vaga') slot = args[(i += 1)];
  else if (args[i] === '--sem-dados') seed = false;
  else fail(`Opção desconhecida: ${args[i]}. Use --vaga N ou --sem-dados.`);
}

requireDocker();
const { env, created } = ensureEnv({ slot });
if (created) step('Segredos deste ambiente gerados em supabase/ (fora do git).');

step('Subindo o Supabase (na primeira vez baixa as imagens e demora alguns minutos)...');
// PROVA B3f: o envio de e-mail das funções vem de fora do repositório (ver emailEnv).
supabase(['start'], { env: { ...env, ...emailEnv(env) } });

// `--include-all`: tarefas paralelas integram migrações fora da ordem dos números.
step('Aplicando as migrações...');
supabase(['migration', 'up', '--include-all'], { env });

step('Subindo o serviço de sincronização...');
startSync(env);

if (seed) {
  step('Criando os dados de teste...');
  const output = seedTestData(env);
  if (output) console.log(output.replace(/^/gm, '  '));
}

console.log(`\nAmbiente local no ar.\n${publicSummary(env)}`);
console.log('\nChaves e senhas ficam em supabase/.env (fora do git). Para parar: pnpm local:down.');
