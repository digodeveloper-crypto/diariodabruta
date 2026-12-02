// Monta a imagem do serviço web (PLT-02) com o Docker desta máquina.
//
//   pnpm build:image                      imagem diariodabruta-web:local
//   pnpm build:image --tag nome:marca     com outro nome (o do registro de imagens, na publicação)
//
// A imagem sai sempre para linux/amd64, que é o que o Cloud Run roda.
import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const publicDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repoDir = resolve(publicDir, '..', '..');

const tagIndex = process.argv.indexOf('--tag');
const tag = tagIndex < 0 ? 'diariodabruta-web:local' : process.argv[tagIndex + 1];
if (!tag || !/^[a-z0-9][a-z0-9._/:-]*$/.test(tag)) {
  console.error('Use --tag com o nome da imagem, por exemplo: --tag diariodabruta-web:local');
  process.exit(1);
}

const result = spawnSync(
  'docker',
  ['build', '--platform', 'linux/amd64', '--file', resolve(publicDir, 'Dockerfile'), '--tag', tag, repoDir],
  { stdio: 'inherit' },
);
if (result.status !== 0) {
  console.error(result.error ? `Não consegui rodar o Docker: ${result.error.message}` : 'A montagem da imagem falhou.');
  process.exit(1);
}
console.log(`Imagem pronta: ${tag}`);
