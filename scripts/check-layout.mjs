// Confere a estrutura do repositório (spec, seção 2) e que a documentação mora só em doc/.
import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';

const root = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
process.chdir(root);

const REQUIRED_DIRS = [
  'apps/mobile',
  'apps/public',
  'packages/core',
  'packages/content',
  'packages/texts',
  'supabase',
  'sync',
  'e2e',
  'doc',
];
// Pastas de documentos que não existem neste projeto: a única é doc/.
const OTHER_DOC_DIRS = /(^|\/)(docs|documentos?|documentation|documentacao|documents?|wiki)(\/|$)/i;

const problems = [];

for (const dir of REQUIRED_DIRS) {
  if (!existsSync(dir) || !statSync(dir).isDirectory()) problems.push(`Falta a pasta ${dir}/.`);
}

const files = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], {
  encoding: 'utf8',
  maxBuffer: 256 * 1024 * 1024,
})
  .split('\0')
  .filter(Boolean);

for (const file of files) {
  if (OTHER_DOC_DIRS.test(file)) {
    problems.push(`${file}: documentos só ficam em doc/.`);
  }
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Estrutura conferida: ${REQUIRED_DIRS.length} pastas da spec presentes, documentos só em doc/.`);
