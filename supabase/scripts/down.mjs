// pnpm local:down — para o ambiente local. Os dados ficam guardados para a próxima subida.
//
// Opção: --apagar-dados   apaga também o banco, os arquivos e o estado da sincronização
//                         deste ambiente local. Não tem volta; os segredos de supabase/ ficam.
import { compose, fail, readEnv, requireDocker, step, supabase } from './lib.mjs';

const args = process.argv.slice(2);
const wipe = args.includes('--apagar-dados');
const unknown = args.filter((arg) => arg !== '--apagar-dados');
if (unknown.length > 0) fail(`Opção desconhecida: ${unknown[0]}. Use --apagar-dados ou nada.`);

const env = readEnv();
if (env === null) {
  console.log('Este ambiente nunca subiu nesta cópia: nada a parar.');
  process.exit(0);
}

requireDocker();

step('Parando o serviço de sincronização...');
compose(wipe ? ['down', '--volumes'] : ['down'], { env });

step(wipe ? 'Parando o Supabase e apagando os dados locais...' : 'Parando o Supabase...');
supabase(wipe ? ['stop', '--no-backup'] : ['stop'], { env });

console.log(wipe ? '\nAmbiente parado e dados locais apagados.' : '\nAmbiente parado. Os dados ficaram guardados.');
