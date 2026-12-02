// content:check (spec, seção 5.7). Lê os arquivos, o git e as migrações e roda os 11 passos de check.ts.
// Uso: pnpm --filter @diariodabruta/content content:check [--strict]
// --strict, para a esteira de versão: passo pendente (10 antes da C5, 11 antes da F1-02) também falha.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { check_passed, format_report, run_content_check } from './check.ts';
import { CONTENT_FILES } from './validate.ts';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const read_json = (path) => JSON.parse(readFileSync(path, 'utf8'));

const files = Object.fromEntries(CONTENT_FILES.map((file) => [file, read_json(join(here, file))]));
const texts = read_json(join(root, 'packages', 'texts', 'baseline.json'));

// Versão da baseline (BAS-10): resumo dos arquivos que vão para o banco (doc/decisoes.md, D-095).
const NOT_LOADED = new Set(['coverage_tests.json', 'normalize_cases.json']);
const hash = createHash('sha256');
for (const file of CONTENT_FILES) {
  if (!NOT_LOADED.has(file)) hash.update(`${file}\n${JSON.stringify(files[file])}\n`);
}
const baseline_version = hash.digest('hex').slice(0, 12);

function git(args) {
  return execFileSync('git', args, { cwd: here, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
}

// Commit de cada `approved_by` preenchido, na ordem do arquivo (passo 10).
function approvals_of(file) {
  const lines = readFileSync(join(here, file), 'utf8').split('\n');
  const origins = [];
  lines.forEach((line, index) => {
    if (!/"approved_by":\s*"/.test(line)) return;
    try {
      const blame = git(['blame', '--line-porcelain', '-L', `${index + 1},${index + 1}`, '--', file]);
      const commit = blame.slice(0, 40);
      if (/^0+$/.test(commit)) {
        origins.push({ commit: null, agent: false });
        return;
      }
      const message = git(['log', '-1', '--format=%B', commit]);
      origins.push({ commit, agent: /^co-authored-by:/im.test(message) });
    } catch {
      origins.push({ commit: null, agent: false });
    }
  });
  return origins;
}

const migrations_dir = join(root, 'supabase', 'migrations');
const migrations = existsSync(migrations_dir)
  ? readdirSync(migrations_dir)
      .filter((name) => name.endsWith('.sql'))
      .sort()
      .map((name) => ({ name, sql: readFileSync(join(migrations_dir, name), 'utf8') }))
  : [];

const result = run_content_check({
  files,
  texts,
  approvals: { 'intervals.json': approvals_of('intervals.json'), 'inspections.json': approvals_of('inspections.json') },
  migrations,
  baseline_version,
});

const strict = process.argv.includes('--strict');
console.log(format_report(result));
const passed = check_passed(result, strict);
console.log(`\n${passed ? 'content:check passou' : 'content:check falhou'}${strict ? ' (modo estrito)' : ''}.`);
process.exitCode = passed ? 0 : 1;
