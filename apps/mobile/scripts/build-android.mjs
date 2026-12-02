// Monta o arquivo Android instalável (PLT-02): build local, sem loja.
//
//   pnpm build:android                  todas as arquiteturas do projeto gerado
//   pnpm build:android --abi x86_64     só as pedidas, separadas por vírgula (x86_64 é a do emulador de PC)
//
// Precisa de ANDROID_HOME (SDK do Android), de JAVA_HOME com o JDK 17 (ou DDB_JAVA_HOME, se o
// JAVA_HOME da máquina for outro) e da chave de assinatura, que mora FORA do repositório e
// chega por variável de ambiente (doc/decisoes.md, D-055):
//   DDB_ANDROID_KEYSTORE            caminho do arquivo da chave
//   DDB_ANDROID_KEY_ALIAS           nome da chave dentro do arquivo
//   DDB_ANDROID_KEYSTORE_PASSWORD   senha do arquivo e da chave
// A senha nunca vai por argumento nem aparece na saída: as ferramentas a leem da variável.
//
// O que o comando faz: gera a pasta android/ (descartável, fora do git), monta o pacote de
// lançamento, troca a assinatura provisória do projeto gerado pela da chave informada e só
// entrega o arquivo depois de conferir que a assinatura é a dessa chave, que o pacote está
// alinhado e que o app não libera tráfego sem criptografia nem pode ser depurado.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const windows = process.platform === 'win32';
const appDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const androidDir = join(appDir, 'android');
const outDir = join(appDir, 'dist', 'android');
const PASSWORD_VAR = 'DDB_ANDROID_KEYSTORE_PASSWORD';

function fail(text) {
  console.error(text);
  process.exit(1);
}

function option(name) {
  const index = process.argv.indexOf(name);
  return index < 0 ? null : (process.argv[index + 1] ?? null);
}

/** Roda um comando e devolve a saída. Com `show`, a saída vai direto para a tela. */
function run(command, args, { cwd = appDir, env = process.env, show = false, shell = false } = {}) {
  // Pelo shell o comando vai numa linha só. Só passa por ele o que não tem espaço nem valor de
  // fora: comandos fixos e o --abi, que já foi conferido.
  const result = spawnSync(shell ? [command, ...args].join(' ') : command, shell ? [] : args, {
    cwd,
    env,
    shell,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    stdio: show ? 'inherit' : 'pipe',
    windowsHide: true,
  });
  if (result.status !== 0) {
    const output = show ? '' : `\n${`${result.stdout ?? ''}${result.stderr ?? ''}`.trim()}`;
    fail(`Falhou: ${command} ${args[0] ?? ''}${result.error ? ` (${result.error.message})` : ''}${output}`);
  }
  return result.stdout ?? '';
}

// ---------------------------------------------------------------------------
// O que a máquina precisa ter
// ---------------------------------------------------------------------------

const sdkDir = process.env.ANDROID_HOME;
if (!sdkDir || !existsSync(sdkDir)) fail('Falta ANDROID_HOME (pasta do SDK do Android).');

const javaHome = process.env.DDB_JAVA_HOME ?? process.env.JAVA_HOME;
const javaBin = (name) => join(javaHome ?? '', 'bin', windows ? `${name}.exe` : name);
if (!javaHome || !existsSync(javaBin('java'))) fail('Falta o JDK 17: aponte JAVA_HOME (ou DDB_JAVA_HOME) para ele.');

/** A pasta de ferramentas de build mais nova do SDK: é dela o assinador e o leitor de pacote. */
function buildTools() {
  const base = join(sdkDir, 'build-tools');
  const versions = existsSync(base) ? readdirSync(base).filter((name) => /^\d+(\.\d+)*$/.test(name)) : [];
  if (versions.length === 0) fail('O SDK do Android não tem build-tools instalado.');
  versions.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  return join(base, versions.at(-1));
}
const toolsDir = buildTools();
const apksignerJar = join(toolsDir, 'lib', 'apksigner.jar');
const aapt2 = join(toolsDir, windows ? 'aapt2.exe' : 'aapt2');
const zipalign = join(toolsDir, windows ? 'zipalign.exe' : 'zipalign');
if (!existsSync(apksignerJar) || !existsSync(aapt2) || !existsSync(zipalign)) fail(`Faltam ferramentas em ${toolsDir}.`);

// ---------------------------------------------------------------------------
// A chave de assinatura
// ---------------------------------------------------------------------------

const keystore = process.env.DDB_ANDROID_KEYSTORE ? resolve(process.env.DDB_ANDROID_KEYSTORE) : null;
const keyAlias = process.env.DDB_ANDROID_KEY_ALIAS;
if (!keystore || !keyAlias || !process.env[PASSWORD_VAR]) {
  fail(`Falta a chave de assinatura: defina DDB_ANDROID_KEYSTORE, DDB_ANDROID_KEY_ALIAS e ${PASSWORD_VAR}.`);
}
if (!existsSync(keystore)) fail('O arquivo de DDB_ANDROID_KEYSTORE não existe.');

const repoDir = run('git', ['rev-parse', '--show-toplevel']).trim();
const fromRepo = relative(resolve(repoDir), keystore);
if (fromRepo !== '' && !fromRepo.startsWith('..') && !/^[a-z]:/i.test(fromRepo)) {
  fail('A chave de assinatura está dentro do repositório. Ela mora fora dele (doc/decisoes.md, D-055).');
}

/** A impressão digital SHA-256 do certificado da chave informada, sem separadores. */
function keystoreFingerprint() {
  // Saída em inglês em qualquer máquina, para a leitura abaixo não depender do idioma.
  const listing = run(javaBin('keytool'), ['-J-Duser.language=en', '-list', '-v', '-keystore', keystore, '-alias', keyAlias, '-storepass:env', PASSWORD_VAR]);
  const match = /SHA-?256\)?:\s*([0-9A-F:]{95})/i.exec(listing);
  if (!match) fail('Não li a impressão digital da chave de assinatura.');
  return match[1].replaceAll(':', '').toLowerCase();
}
const expectedFingerprint = keystoreFingerprint();

// ---------------------------------------------------------------------------
// A configuração do app
// ---------------------------------------------------------------------------

const expoEnv = { ...process.env, CI: '1', EXPO_NO_TELEMETRY: '1' };
const expo = (args, options) => run('pnpm', ['exec', 'expo', ...args], { shell: windows, env: expoEnv, ...options });

const configText = expo(['config', '--json']);
const config = JSON.parse(configText.slice(configText.indexOf('{')));
const appId = config.android?.package;
if (!appId) fail('Falta o identificador do app Android (expo.android.package) na configuração do app.');
if (!/^\d+\.\d+\.\d+$/.test(config.version ?? '')) fail('Falta a versão do app (expo.version) na configuração do app.');

const abis = option('--abi');
if (abis !== null && !/^[a-z0-9_-]+(,[a-z0-9_-]+)*$/.test(abis)) fail('Use --abi com nomes separados por vírgula, por exemplo: --abi arm64-v8a,x86_64');

// ---------------------------------------------------------------------------
// Montagem
// ---------------------------------------------------------------------------

console.log(`Montando ${appId} ${config.version} (${abis ?? 'todas as arquiteturas'})...`);
expo(['prebuild', '--platform', 'android', '--no-install', '--clean'], { show: true });

const gradleArgs = ['assembleRelease', '--console=plain', '--no-daemon'];
if (abis !== null) gradleArgs.push(`-PreactNativeArchitectures=${abis}`);
run(windows ? '.\\gradlew.bat' : './gradlew', gradleArgs, {
  cwd: androidDir,
  show: true,
  shell: windows,
  env: { ...expoEnv, JAVA_HOME: javaHome, NODE_ENV: 'production' },
});

const built = join(androidDir, 'app', 'build', 'outputs', 'apk', 'release', 'app-release.apk');
if (!existsSync(built)) fail(`O Gradle terminou, mas não achei ${built}.`);

// ---------------------------------------------------------------------------
// Assinatura e conferência
// ---------------------------------------------------------------------------

mkdirSync(outDir, { recursive: true });
const apk = join(outDir, `diariodabruta-${config.version}.apk`);
rmSync(apk, { force: true });
rmSync(`${apk}.idsig`, { force: true });

const apksigner = (args) => run(javaBin('java'), ['-jar', apksignerJar, ...args]);
// O projeto gerado assina o pacote de lançamento com uma chave provisória pública. Assinar de
// novo troca essa assinatura inteira pela da chave informada.
apksigner([
  'sign',
  '--ks', keystore,
  '--ks-key-alias', keyAlias,
  '--ks-pass', `env:${PASSWORD_VAR}`,
  '--key-pass', `env:${PASSWORD_VAR}`,
  '--out', apk,
  built,
]);
rmSync(`${apk}.idsig`, { force: true });

// Cada versão do assinador escreve a linha do certificado de um jeito ("Signer #1 ...",
// "V3.0 Signer: ..."): vale o conjunto de certificados que aparecem, que tem de ser um só.
const verified = apksigner(['verify', '--print-certs', apk]);
const signers = [...new Set([...verified.matchAll(/certificate SHA-256 digest: ([0-9a-f]{64})/g)].map((match) => match[1]))];
if (signers.length !== 1 || signers[0] !== expectedFingerprint) {
  rmSync(apk, { force: true });
  fail('A assinatura do arquivo gerado não é só a da chave informada. Nada foi entregue.');
}

// O Gradle já entrega o pacote alinhado e assinar não desalinha; aqui só se confere, com
// página de 16 KiB para as bibliotecas nativas.
const aligned = spawnSync(zipalign, ['-c', '-P', '16', '4', apk], { encoding: 'utf8', windowsHide: true });
if (aligned.status !== 0) {
  rmSync(apk, { force: true });
  fail('O arquivo gerado não está alinhado (zipalign). Nada foi entregue.');
}

const manifest = run(aapt2, ['dump', 'xmltree', '--file', 'AndroidManifest.xml', apk]);
if (/usesCleartextTraffic\([^)]*\)=true/.test(manifest)) {
  rmSync(apk, { force: true });
  fail('O app montado libera tráfego sem criptografia (usesCleartextTraffic). Nada foi entregue.');
}
if (/debuggable\([^)]*\)=true/.test(manifest)) {
  rmSync(apk, { force: true });
  fail('O app montado pode ser depurado (debuggable). Nada foi entregue.');
}
const manifestId = /package="([^"]+)"/.exec(manifest)?.[1];
if (manifestId !== appId) {
  rmSync(apk, { force: true });
  fail(`O identificador do arquivo gerado (${manifestId}) não é o da configuração (${appId}). Nada foi entregue.`);
}

// O pacote assinado com a chave provisória não fica para trás.
rmSync(built, { force: true });

const megabytes = (statSync(apk).size / (1024 * 1024)).toFixed(1);
console.log(`Arquivo Android pronto: ${apk} (${megabytes} MB)`);
console.log(`Identificador: ${appId}  Versão: ${config.version}`);
console.log(`Assinado pelo certificado SHA-256 ${signers[0]}`);
