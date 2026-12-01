// Verificação de segredos (GIT-08). Usa o secretlint como biblioteca e lê o conteúdo
// que vai de fato para o commit (o índice do git), não o que está solto na pasta.
//
//   node scripts/check-secrets.mjs --staged          arquivos preparados para commit (gancho pre-commit)
//   node scripts/check-secrets.mjs --message <arq>   mensagem de commit (gancho commit-msg)
//   node scripts/check-secrets.mjs --all             todos os arquivos versionáveis da pasta (esteira local e de versão)
//
// Sai com 1 se achar algo. Nunca imprime o valor do segredo.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createEngine } from '@secretlint/node';

const FORBIDDEN_PATHS = [
  [/(^|\/)\.env(\.(?!example$).+)?$/, 'arquivo de ambiente (.env); só .env.example entra'],
  [/\.(pem|key|p12|pfx|jks|keystore|mobileprovision)$/i, 'arquivo de chave ou certificado'],
  [/(^|\/)google-services\.json$/, 'configuração de serviço do Google'],
  [/(^|\/)GoogleService-Info\.plist$/, 'configuração de serviço do Google'],
  [/(^|\/)service-account[^/]*\.json$/i, 'credencial de conta de serviço'],
  [/^\.overclock-app\//, 'pasta do ambiente dos agentes'],
  [/^\.claude\//, 'pasta do ambiente dos agentes'],
  [/(^|\/)node_modules\//, 'dependências instaladas'],
  [/\.(apk|aab|ipa)$/i, 'pacote de app gerado'],
  [/\.(log|tmp)$/i, 'arquivo temporário ou de registro'],
  [/\.(db|sqlite|sqlite3)(-shm|-wal)?$/i, 'banco local gerado'],
];

const MAX_BYTES = 2 * 1024 * 1024;

const git = (args, opts = {}) =>
  execFileSync('git', args, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, ...opts });
const gitBuf = (args) => execFileSync('git', args, { maxBuffer: 256 * 1024 * 1024 });

const root = git(['rev-parse', '--show-toplevel']).trim();
process.chdir(root);

const mode = process.argv[2];
const arg = process.argv[3];

const engine = await createEngine({
  cwd: root,
  configFilePath: '.secretlintrc.json',
  formatter: 'stylish',
  color: false,
  maskSecrets: true,
});

const problems = [];

function checkPath(path) {
  for (const [re, why] of FORBIDDEN_PATHS) {
    if (re.test(path)) {
      problems.push(`${path}: não pode ser versionado (${why}).`);
      return false;
    }
  }
  return true;
}

async function scan(path, buf) {
  if (buf.length > MAX_BYTES || buf.includes(0)) return; // binário ou grande demais
  const { ok, output } = await engine.executeOnContent({ content: buf.toString('utf8'), filePath: path });
  if (!ok) problems.push(output.trim());
}

if (mode === '--staged') {
  const list = git(['diff', '--cached', '--name-only', '--diff-filter=ACMR', '-z'])
    .split('\0')
    .filter(Boolean);
  for (const path of list) {
    if (!checkPath(path)) continue;
    await scan(path, gitBuf(['show', `:${path}`]));
  }
} else if (mode === '--all') {
  const list = git(['ls-files', '-z', '--cached', '--others', '--exclude-standard'])
    .split('\0')
    .filter(Boolean);
  for (const path of list) {
    if (!checkPath(path)) continue;
    let buf;
    try {
      buf = readFileSync(path);
    } catch {
      continue; // versionado mas apagado da pasta
    }
    await scan(path, buf);
  }
} else if (mode === '--message' && arg) {
  const text = readFileSync(arg, 'utf8')
    .split('\n')
    .filter((l) => !l.startsWith('#'))
    .join('\n');
  await scan('mensagem-de-commit.txt', Buffer.from(text));
} else {
  console.error('Uso: check-secrets.mjs --staged | --all | --message <arquivo>');
  process.exit(2);
}

if (problems.length > 0) {
  console.error('\nVerificação de segredos: BARRADO.\n');
  console.error(problems.join('\n\n'));
  console.error('\nTire a credencial ou o arquivo do commit. Nada foi gravado no histórico.');
  process.exit(1);
}
console.log('Verificação de segredos: nada encontrado.');
