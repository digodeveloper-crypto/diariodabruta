// Extrai de CHANGELOG.md a seção da versão pedida (GIT-07). Falha se a versão não estiver
// registrada: sem registro do que mudou, não há versão.
//   node scripts/release-notes.mjs v0.1.0
import { readFileSync } from 'node:fs';

const tag = process.argv[2] ?? '';
const version = tag.replace(/^v/, '');
if (!/^\d+\.\d+\.\d+$/.test(version)) {
  console.error(`Versão inválida: "${tag}". Use o formato v0.1.0.`);
  process.exit(2);
}

const lines = readFileSync(new URL('../CHANGELOG.md', import.meta.url), 'utf8').split(/\r?\n/);
const start = lines.findIndex((l) => l.startsWith(`## [${version}]`));
if (start === -1) {
  console.error(`CHANGELOG.md não tem a seção "## [${version}]". Registre o que mudou antes de criar a marca.`);
  process.exit(1);
}
let end = lines.findIndex((l, i) => i > start && l.startsWith('## '));
if (end === -1) end = lines.length;

const body = lines.slice(start + 1, end).join('\n').trim();
if (!body) {
  console.error(`A seção "## [${version}]" está vazia.`);
  process.exit(1);
}
console.log(body);
