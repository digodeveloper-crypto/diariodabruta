// Prova que a verificação de segredos barra de verdade. Roda num repositório temporário
// fora do projeto, com credenciais claramente falsas montadas em tempo de execução
// (nenhuma delas existe em arquivo versionado). O repositório temporário é apagado no fim.
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createEngine } from '@secretlint/node';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'diariodabruta-selftest-'));

// O esquema é montado em partes para o próprio arquivo não casar com o padrão que ele testa.
const PG = ['postgre', 'sql://'].join('');

const FALSE_CREDENTIALS = {
  'token do GitHub': `GITHUB_TOKEN=ghp_${'FAKE'.repeat(9)}`,
  'par de chaves da AWS': `AWS_ACCESS_KEY_ID=AKIA${'QWER'.repeat(4)}
AWS_SECRET_ACCESS_KEY=${['wJalrXUtnF', 'EMI/K7MDEN', 'G/bPxRfiCY', 'ABCDEFGHIJ'].join('')}`,
  'JWT (chave de serviço do Supabase)': `key = eyJ${'FAKE'.repeat(5)}.eyJ${'FAKE'.repeat(5)}.${'FAKE'.repeat(5)}`,
  'chave de API do Google': `GOOGLE_KEY=AIza${'FAKE'.repeat(8)}FAK`,
  'senha com espaços em volta do igual': `const senha = '${'falsa'.repeat(4)}';`,
  'api_key em YAML': `api_key: '${'falsa'.repeat(4)}'`,
  'password em JSON': `{"password": "${'falsa'.repeat(4)}"}`,
  'endereço de banco com senha': `DATABASE_URL=${PG}admin:${'falsa'.repeat(3)}@localhost:5432/teste`,
};

const sh = (args, opts = {}) =>
  spawnSync('git', args, { cwd: tmp, encoding: 'utf8', ...opts });

let failures = 0;
const expect = (label, cond) => {
  console.log(`${cond ? 'OK     ' : 'FALHOU '} ${label}`);
  if (!cond) failures += 1;
};
const hasCommits = () => sh(['rev-parse', '--verify', '-q', 'HEAD']).status === 0;

try {
  execFileSync('git', ['init', '-q', '-b', 'main', tmp]);
  sh(['config', 'user.name', 'selftest']);
  sh(['config', 'user.email', 'selftest@example.invalid']);
  sh(['config', 'core.hooksPath', join(repo, '.githooks')]);
  copyFileSync(join(repo, '.secretlintrc.json'), join(tmp, '.secretlintrc.json'));

  // Controle: arquivo limpo passa.
  writeFileSync(join(tmp, 'limpo.txt'), 'nada secreto aqui\n');
  sh(['add', 'limpo.txt']);
  expect('arquivo limpo é aceito', sh(['commit', '-q', '-m', 'limpo']).status === 0);

  // Credenciais falsas no conteúdo.
  for (const [nome, linha] of Object.entries(FALSE_CREDENTIALS)) {
    writeFileSync(join(tmp, 'segredo.txt'), `${linha}\n`);
    sh(['add', 'segredo.txt']);
    const before = sh(['rev-parse', 'HEAD']).stdout;
    const r = sh(['commit', '-q', '-m', 'tentativa']);
    expect(`commit com ${nome} é barrado`, r.status !== 0 && sh(['rev-parse', 'HEAD']).stdout === before);
    sh(['reset', '-q']);
    rmSync(join(tmp, 'segredo.txt'));
  }

  // Credencial falsa só na mensagem.
  writeFileSync(join(tmp, 'outro.txt'), 'conteúdo limpo\n');
  sh(['add', 'outro.txt']);
  const msg = sh(['commit', '-q', '-m', `mensagem com ghp_${'FAKE'.repeat(9)}`]);
  expect('commit com credencial na mensagem é barrado', msg.status !== 0);
  sh(['reset', '-q']);

  // Arquivo proibido pelo nome.
  writeFileSync(join(tmp, '.env'), 'QUALQUER=coisa\n');
  sh(['add', '-f', '.env']);
  expect('commit de arquivo .env é barrado', sh(['commit', '-q', '-m', 'env']).status !== 0);
  sh(['reset', '-q']);

  expect('histórico do teste tem só o commit limpo', sh(['rev-list', '--count', 'HEAD']).stdout.trim() === '1' && hasCommits());
} finally {
  rmSync(tmp, { recursive: true, force: true });
}


// Cada padrão próprio, sozinho (sem o conjunto recomendado), com casos positivos e negativos.
const custom = JSON.parse(readFileSync(join(repo, '.secretlintrc.json'), 'utf8')).rules.filter(
  (r) => r.id === '@secretlint/secretlint-rule-pattern',
);
const engine = await createEngine({
  cwd: repo,
  configFileJSON: { rules: custom },
  formatter: 'stylish',
  color: false,
});
const flagged = async (texto) => !(await engine.executeOnContent({ content: texto, filePath: 'caso.txt' })).ok;
const f = (n) => 'falsa'.repeat(n);
const dot = '.';
const CASES = [
  ['JWT com pontos', `eyJ${'a'.repeat(12)}${dot}eyJ${'b'.repeat(12)}${dot}${'c'.repeat(12)}`, true],
  ['JWT sem pontos (falso positivo antigo)', `eyJ${'a'.repeat(12)}Z eyJ${'b'.repeat(12)}Z${'c'.repeat(12)}`, false],
  ['endereço de banco com senha', `${PG}usuario:${f(3)}@servidor/banco`, true],
  ['endereço de banco sem senha', `${PG}usuario@servidor/banco`, false],
  ['chave de API do Google', `AIza${'Q'.repeat(35)}`, true],
  ['prefixo AIza curto demais', `AIza${'Q'.repeat(10)}`, false],
  ['senha colada ao igual', `senha='${f(4)}'`, true],
  ['senha com espaços em volta do igual', `const senha = '${f(4)}';`, true],
  ['api_key com dois-pontos e espaço', `api_key: '${f(4)}'`, true],
  ['password em JSON', `{"password": "${f(4)}"}`, true],
  ['senha curta demais', "senha = 'abc'", false],
  ['texto sem segredo', 'a senha é pedida na tela de entrada', false],
];
for (const [nome, texto, esperado] of CASES) {
  expect(`padrão próprio: ${nome} ${esperado ? 'é barrado' : 'passa'}`, (await flagged(texto)) === esperado);
}

console.log(failures === 0 ? '\nVerificação de segredos: autoteste passou.' : `\n${failures} falha(s).`);
process.exit(failures === 0 ? 0 : 1);
