// CÓDIGO DE PROVA da B4 (PLT-02), não integrar.
//
// Confere que o arquivo Android montado por `pnpm build:android` instala e abre num emulador
// próprio (`ddb-b4`), criado da imagem de sistema já instalada na máquina. Em apps/mobile:
//   node prova/emulator.mjs --criar              cria o emulador e liga (com --janela, mostra a janela)
//   node prova/emulator.mjs --conferir <arquivo> instala, abre, grava uma nota, fecha e abre de novo
//   node prova/emulator.mjs --apagar             desliga, apaga e confere que a pasta de dados sumiu
// Só toca no emulador desta prova: tudo vai com `-s emulator-<porta>` ou com o nome dele.
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';

const AVD = 'ddb-b4';
const PORT = 5590;
const SERIAL = `emulator-${PORT}`;
const IMAGE = 'system-images;android-36;google_apis;x86_64';
const APP_ID = 'test.diariodabruta.provab4';
const windows = process.platform === 'win32';

function sdk(...parts) {
  const home = process.env.ANDROID_HOME;
  if (!home) throw new Error('Falta ANDROID_HOME (pasta do SDK do Android).');
  return join(home, ...parts);
}
const adbPath = () => sdk('platform-tools', windows ? 'adb.exe' : 'adb');
const emulatorPath = () => sdk('emulator', windows ? 'emulator.exe' : 'emulator');
const javaEnv = () => ({ ...process.env, JAVA_HOME: process.env.DDB_JAVA_HOME ?? process.env.JAVA_HOME });
const avdmanager = () => sdk('cmdline-tools', 'latest', 'bin', windows ? 'avdmanager.bat' : 'avdmanager');
const dataDir = () => join(process.env.ANDROID_AVD_HOME ?? join(homedir(), '.android', 'avd'), `${AVD}.avd`);
const iniFile = () => dataDir().replace(/\.avd$/, '.ini');

function adb(args, { allowFailure = false } = {}) {
  const result = spawnSync(adbPath(), ['-s', SERIAL, ...args], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  if (result.status !== 0 && !allowFailure) {
    throw new Error(`adb ${args.join(' ')} falhou: ${(result.stderr || result.stdout).trim()}`);
  }
  return result.stdout ?? '';
}
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

function online() {
  const list = spawnSync(adbPath(), ['devices'], { encoding: 'utf8' }).stdout ?? '';
  return list.split(/\r?\n/).some((line) => line.startsWith(`${SERIAL}\t`) && line.endsWith('device'));
}
function avdExists() {
  const list = spawnSync(emulatorPath(), ['-list-avds'], { encoding: 'utf8' });
  return (list.stdout ?? '').split(/\r?\n/).includes(AVD);
}

function create() {
  if (avdExists()) return;
  // A imagem já está instalada: nada é baixado. "no" responde à pergunta do perfil sob medida.
  const result = spawnSync(`"${avdmanager()}" create avd -n ${AVD} -k "${IMAGE}" -d pixel_6`, {
    input: 'no\n',
    encoding: 'utf8',
    shell: true,
    env: javaEnv(),
  });
  if (result.status !== 0 || !avdExists()) {
    throw new Error(`Não criei o emulador ${AVD}: ${(result.stderr || result.stdout).trim()}`);
  }
}

async function boot(window) {
  if (online()) return;
  const args = ['-avd', AVD, '-port', String(PORT), '-no-snapshot', '-no-boot-anim', '-no-audio'];
  if (!window) args.push('-no-window');
  spawn(emulatorPath(), args, { detached: true, stdio: 'ignore' }).unref();
  const deadline = Date.now() + 300_000;
  for (;;) {
    if (online() && adb(['shell', 'getprop', 'sys.boot_completed'], { allowFailure: true }).trim() === '1') break;
    if (Date.now() > deadline) throw new Error(`O emulador ${AVD} não ligou em 5 minutos.`);
    await sleep(2000);
  }
  adb(['shell', 'settings', 'put', 'secure', 'show_ime_with_hard_keyboard', '0']);
}

async function remove() {
  if (online()) adb(['emu', 'kill'], { allowFailure: true });
  // O emulador leva um instante para soltar os arquivos (D-033): tenta até a pasta sumir.
  const left = () => avdExists() || existsSync(dataDir()) || existsSync(iniFile());
  for (let attempt = 0; attempt < 20 && left(); attempt += 1) {
    if (avdExists()) spawnSync(`"${avdmanager()}" delete avd -n ${AVD}`, { shell: true, encoding: 'utf8', env: javaEnv() });
    try {
      rmSync(dataDir(), { recursive: true, force: true });
      rmSync(iniFile(), { force: true });
    } catch {
      // Arquivo ainda preso pelo emulador: a próxima volta tenta de novo.
    }
    if (left()) await sleep(2000);
  }
  if (left()) throw new Error(`Não apaguei o emulador ${AVD}.`);
}

/** Os elementos da tela que têm identificador de teste, com texto e posição. */
function screen() {
  const xml = adb(['exec-out', 'uiautomator', 'dump', '/dev/tty'], { allowFailure: true });
  const nodes = new Map();
  for (const [tag] of xml.matchAll(/<node [^>]*>/g)) {
    const attribute = (name) => {
      const match = new RegExp(` ${name}=(?:"([^"]*)"|'([^']*)')`).exec(tag);
      return match?.[1] ?? match?.[2] ?? '';
    };
    const id = attribute('resource-id');
    if (id === '') continue;
    const bounds = /\[(\d+),(\d+)\]\[(\d+),(\d+)\]/.exec(attribute('bounds'));
    nodes.set(id, {
      text: attribute('text'),
      x: bounds ? Math.round((Number(bounds[1]) + Number(bounds[3])) / 2) : 0,
      y: bounds ? Math.round((Number(bounds[2]) + Number(bounds[4])) / 2) : 0,
    });
  }
  // Emulador recém-ligado às vezes avisa que a interface do sistema demorou: manda esperar.
  const wait = nodes.get('android:id/aerr_wait');
  if (wait) adb(['shell', 'input', 'tap', String(wait.x), String(wait.y)]);
  return nodes;
}

/** Espera o elemento aparecer com o texto pedido (ou com qualquer texto) e devolve o texto. */
async function waitFor(testId, expected, timeout = 90_000) {
  const deadline = Date.now() + timeout;
  let seen;
  for (;;) {
    const nodes = screen();
    const failure = nodes.get('erro');
    if (failure) throw new Error(`O app mostrou erro: ${failure.text}`);
    seen = nodes.get(testId)?.text;
    if (seen !== undefined && (expected === undefined || seen === expected)) return seen;
    if (Date.now() > deadline) throw new Error(`Esperava "${testId}"${expected === undefined ? '' : ` = "${expected}"`}, vi "${seen}".`);
    await sleep(1000);
  }
}

async function tap(testId) {
  await waitFor(testId);
  const node = screen().get(testId);
  adb(['shell', 'input', 'tap', String(node.x), String(node.y)]);
}

const open = () => adb(['shell', 'monkey', '-p', APP_ID, '-c', 'android.intent.category.LAUNCHER', '1']);

async function check(apk) {
  if (!apk || !existsSync(apk)) throw new Error('Informe o arquivo montado: --conferir <arquivo .apk>.');
  if (!online()) throw new Error(`O emulador ${AVD} não está ligado. Rode --criar antes.`);
  const result = {};
  adb(['uninstall', APP_ID], { allowFailure: true });
  result.instalacao = adb(['install', resolve(apk)]).trim().split(/\r?\n/).at(-1);
  const info = adb(['shell', 'dumpsys', 'package', APP_ID]);
  result.versao = /versionName=(\S+)/.exec(info)?.[1];
  // O que o sistema diz do app instalado: se ele pode ser depurado e se libera tráfego sem criptografia.
  const flags = /^\s*flags=\[(.*)\]/m.exec(info)?.[1] ?? '';
  result.depuravel = flags.includes('DEBUGGABLE');
  result.trafegoSemCriptografia = /usesCleartextTraffic=true/.test(info) || flags.includes('USES_CLEARTEXT_TRAFFIC');

  open();
  result.plataforma = await waitFor('plataforma');
  result.motor = await waitFor('motor');
  result.cifrado = await waitFor('cifrado');
  result.totalAoAbrir = await waitFor('total', '0');
  await tap('gravar');
  result.totalDepoisDeGravar = await waitFor('total', '1');

  adb(['shell', 'am', 'force-stop', APP_ID]);
  await sleep(1000);
  open();
  result.totalDepoisDeReabrir = await waitFor('total', '1');
  result.processoVivo = adb(['shell', 'pidof', APP_ID], { allowFailure: true }).trim() !== '';
  console.log(JSON.stringify(result, null, 2));
  if (result.depuravel || result.trafegoSemCriptografia || result.plataforma !== 'android' || !result.processoVivo) {
    throw new Error('O app instalado não está como a prova espera.');
  }
  console.log('Arquivo Android instalado e aberto no emulador: OK.');
}

const args = process.argv.slice(2);
try {
  if (args.includes('--apagar')) {
    await remove();
    console.log(`Emulador ${AVD} desligado e apagado; a pasta de dados ${dataDir()} não existe mais.`);
  } else if (args.includes('--criar')) {
    create();
    await boot(args.includes('--janela'));
    console.log(`Emulador ${AVD} no ar em ${SERIAL}.`);
  } else if (args.includes('--conferir')) {
    await check(args[args.indexOf('--conferir') + 1]);
  } else {
    console.log('Uso: node prova/emulator.mjs --criar [--janela] | --conferir <arquivo .apk> | --apagar');
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
