// CÓDIGO DE PROVA da B3a (PLT-10), não integrar.
//
// O cliente Android na prova: o app montado, instalado num emulador próprio (`ddb-b3a`), que
// a prova dirige pelo adb. A rede é cortada pelo modo avião do aparelho.
//   node prova/android.mjs --criar    cria o emulador (da imagem já instalada) e liga
//   node prova/android.mjs --ligar    liga o emulador que já existe
//   node prova/android.mjs --apagar   desliga e apaga o emulador
// Só toca no emulador desta prova: tudo vai com `-s emulator-<porta>` ou com o nome dele.
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { APP_ID, AVD, EMULATOR_PORT } from './ambiente.mjs';

const IMAGE = 'system-images;android-36;google_apis;x86_64';
const SERIAL = `emulator-${EMULATOR_PORT}`;
const windows = process.platform === 'win32';

function sdk(...parts) {
  const home = process.env.ANDROID_HOME;
  if (!home) throw new Error('Falta ANDROID_HOME (pasta do SDK do Android).');
  return join(home, ...parts);
}

const adbPath = () => sdk('platform-tools', windows ? 'adb.exe' : 'adb');

/** Roda o adb no emulador da prova e devolve a saída. */
export function adb(args, { allowFailure = false } = {}) {
  const result = spawnSync(adbPath(), ['-s', SERIAL, ...args], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  if (result.status !== 0 && !allowFailure) {
    throw new Error(`adb ${args.join(' ')} falhou: ${(result.stderr || result.stdout).trim()}`);
  }
  return result.stdout ?? '';
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function emulatorOnline() {
  const list = spawnSync(adbPath(), ['devices'], { encoding: 'utf8' }).stdout ?? '';
  return list.split(/\r?\n/).some((line) => line.startsWith(`${SERIAL}\t`) && line.endsWith('device'));
}

function avdExists() {
  const list = spawnSync(sdk('emulator', windows ? 'emulator.exe' : 'emulator'), ['-list-avds'], { encoding: 'utf8' });
  return (list.stdout ?? '').split(/\r?\n/).includes(AVD);
}

function createAvd() {
  if (avdExists()) return;
  const javaHome = process.env.DDB_JAVA_HOME ?? 'C:\\Ferramentas\\jdk-17';
  const tool = sdk('cmdline-tools', 'latest', 'bin', windows ? 'avdmanager.bat' : 'avdmanager');
  // A imagem já está instalada na máquina: nada é baixado aqui. "no" responde à pergunta do
  // perfil de hardware sob medida.
  const result = spawnSync(`"${tool}" create avd -n ${AVD} -k "${IMAGE}" -d pixel_6`, {
    input: 'no\n',
    encoding: 'utf8',
    shell: true,
    env: { ...process.env, JAVA_HOME: javaHome },
  });
  if (result.status !== 0 || !avdExists()) {
    throw new Error(`Não criei o emulador ${AVD}: ${(result.stderr || result.stdout).trim()}`);
  }
}

async function boot({ window = false } = {}) {
  if (emulatorOnline()) return;
  if (!avdExists()) throw new Error(`O emulador ${AVD} não existe. Rode \`node prova/android.mjs --criar\`.`);
  const args = ['-avd', AVD, '-port', String(EMULATOR_PORT), '-no-snapshot', '-no-boot-anim', '-no-audio'];
  if (!window) args.push('-no-window');
  spawn(sdk('emulator', windows ? 'emulator.exe' : 'emulator'), args, { detached: true, stdio: 'ignore' }).unref();
  const deadline = Date.now() + 300_000;
  for (;;) {
    if (emulatorOnline() && adb(['shell', 'getprop', 'sys.boot_completed'], { allowFailure: true }).trim() === '1') break;
    if (Date.now() > deadline) throw new Error(`O emulador ${AVD} não ligou em 5 minutos.`);
    await sleep(2000);
  }
  // Sem teclado na tela: o toque da prova não cai em cima dele.
  adb(['shell', 'settings', 'put', 'secure', 'show_ime_with_hard_keyboard', '0']);
}

function removeAvd() {
  if (emulatorOnline()) {
    adb(['emu', 'kill'], { allowFailure: true });
  }
  const javaHome = process.env.DDB_JAVA_HOME ?? 'C:\\Ferramentas\\jdk-17';
  const tool = sdk('cmdline-tools', 'latest', 'bin', windows ? 'avdmanager.bat' : 'avdmanager');
  // O emulador leva um instante para soltar os arquivos depois de desligar. Medido na prova:
  // apagado cedo demais, ele some da lista e a pasta de dados fica, e a criação seguinte
  // falha. Por isso a pasta de dados deste emulador também é conferida e apagada.
  const dataDir = join(process.env.ANDROID_AVD_HOME ?? join(homedir(), '.android', 'avd'), `${AVD}.avd`);
  const left = () => avdExists() || existsSync(dataDir);
  for (let attempt = 0; attempt < 15 && left(); attempt += 1) {
    if (avdExists()) {
      spawnSync(`"${tool}" delete avd -n ${AVD}`, { shell: true, encoding: 'utf8', env: { ...process.env, JAVA_HOME: javaHome } });
    }
    try {
      rmSync(dataDir, { recursive: true, force: true });
    } catch {
      // Arquivo ainda preso pelo emulador: a próxima volta tenta de novo.
    }
    if (left()) spawnSync(process.execPath, ['-e', 'setTimeout(() => {}, 2000)']);
  }
  if (left()) throw new Error(`Não apaguei o emulador ${AVD}.`);
}

const unescapeXml = (text) =>
  text
    .replaceAll('&quot;', '"')
    .replaceAll('&apos;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&#10;', '\n')
    .replaceAll('&amp;', '&');

/** Os elementos da tela que têm identificador de teste, com texto e posição. */
function screen() {
  const xml = adb(['exec-out', 'uiautomator', 'dump', '/dev/tty'], { allowFailure: true });
  const nodes = new Map();
  for (const [tag] of xml.matchAll(/<node [^>]*>/g)) {
    // O valor vem entre aspas simples quando o texto tem aspas duplas (o estado é um JSON).
    const attribute = (name) => {
      const match = new RegExp(` ${name}=(?:"([^"]*)"|'([^']*)')`).exec(tag);
      return match?.[1] ?? match?.[2] ?? '';
    };
    const id = attribute('resource-id');
    if (id === '') continue;
    const bounds = /\[(\d+),(\d+)\]\[(\d+),(\d+)\]/.exec(attribute('bounds'));
    nodes.set(id, {
      text: unescapeXml(attribute('text')),
      x: bounds ? Math.round((Number(bounds[1]) + Number(bounds[3])) / 2) : 0,
      y: bounds ? Math.round((Number(bounds[2]) + Number(bounds[4])) / 2) : 0,
    });
  }
  // Emulador recém-ligado às vezes avisa que a interface do sistema demorou: manda esperar.
  const wait = nodes.get('android:id/aerr_wait');
  if (wait) adb(['shell', 'input', 'tap', String(wait.x), String(wait.y)]);
  return nodes;
}

/** A rede que o aparelho está usando, pelo próprio sistema: "none" quando não há nenhuma. */
function activeNetwork() {
  return /Active default network: (\S+)/.exec(adb(['shell', 'dumpsys', 'connectivity']))?.[1] ?? 'none';
}

// Com o emulador carregado, a leitura da tela às vezes volta vazia: tenta de novo por um tempo.
async function tap(testId) {
  const deadline = Date.now() + 20_000;
  for (;;) {
    const node = screen().get(testId);
    if (node) {
      adb(['shell', 'input', 'tap', String(node.x), String(node.y)]);
      return;
    }
    if (Date.now() > deadline) throw new Error(`Não achei "${testId}" na tela do Android.`);
    await sleep(500);
  }
}

/** O cliente Android da prova, com a mesma forma do cliente da web. */
export const android = {
  name: 'Android',
  install(apk) {
    if (!existsSync(apk)) throw new Error(`Falta o app montado em ${apk}. Rode \`node prova/montar.mjs --android\`.`);
    // Só Wi-Fi. Medido na prova: no emulador, a interface da rede móvel guarda o endereço no
    // modo avião, a conexão aberta por ela não cai e o app segue achando que tem sinal. Pela
    // Wi-Fi o endereço some no corte e a conexão cai em poucos segundos.
    adb(['shell', 'svc', 'data', 'disable']);
    adb(['install', '-r', apk]);
    // Banco local zerado: a prova parte de um app recém-instalado.
    adb(['shell', 'pm', 'clear', APP_ID]);
  },
  open() {
    adb(['shell', 'monkey', '-p', APP_ID, '-c', 'android.intent.category.LAUNCHER', '1']);
  },
  /** Encerra o app e abre de novo: o banco local é fechado e reaberto. */
  async reopen() {
    adb(['shell', 'am', 'force-stop', APP_ID]);
    await sleep(1000);
    this.open();
  },
  text: async (testId) => screen().get(testId)?.text ?? null,
  /** Digita no campo. Só letras, números e hífen: é o que o `input text` do adb leva sem tropeçar. */
  async type(testId, text) {
    if (!/^[a-z0-9-]+$/i.test(text)) throw new Error(`Texto fora do que a prova digita no Android: ${text}`);
    // Medido na prova: com o emulador carregado, o campo perde letras do que o adb digita.
    // Por isso confere o que ficou no campo e, se não bater, apaga e digita de novo.
    for (let attempt = 0; attempt < 4; attempt += 1) {
      await tap(testId);
      await sleep(500);
      adb(['shell', 'input', 'text', text]);
      const deadline = Date.now() + 5000;
      let shown;
      do {
        await sleep(500);
        shown = screen().get(testId)?.text ?? '';
      } while (shown !== text && Date.now() < deadline);
      if (shown === text) return;
      adb(['shell', 'input', 'keyevent', 'KEYCODE_MOVE_END']);
      adb(['shell', 'input', 'keyevent', ...Array(Math.max(shown.length, text.length) + 2).fill('KEYCODE_DEL')]);
    }
    throw new Error(`O campo "${testId}" do Android não ficou com o texto "${text}".`);
  },
  click: (testId) => tap(testId),
  /** Corta a rede do aparelho inteiro: modo avião. Só volta quando o aparelho está sem rede. */
  async cutNetwork() {
    adb(['shell', 'cmd', 'connectivity', 'airplane-mode', 'enable']);
    const deadline = Date.now() + 30_000;
    while (activeNetwork() !== 'none') {
      if (Date.now() > deadline) throw new Error('O modo avião não tirou a rede do emulador.');
      await sleep(500);
    }
  },
  async restoreNetwork() {
    adb(['shell', 'cmd', 'connectivity', 'airplane-mode', 'disable']);
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = new Set(process.argv.slice(2));
  if (args.has('--apagar')) {
    removeAvd();
    console.log(`Emulador ${AVD} desligado e apagado.`);
  } else if (args.has('--criar') || args.has('--ligar')) {
    if (args.has('--criar')) createAvd();
    await boot({ window: args.has('--janela') });
    console.log(`Emulador ${AVD} no ar em ${SERIAL}.`);
  } else {
    console.log('Uso: node prova/android.mjs --criar | --ligar | --apagar  (com --janela, o emulador abre com janela)');
  }
}
