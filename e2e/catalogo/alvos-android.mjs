// Inspeção automática do catálogo no Android (PLT-13, PLT-15, DSG-15; spec, seção 13, condições de aparelho).
//
//   EXPO_PUBLIC_CATALOGO=1 pnpm build:android --abi x86_64        (chave de depuração, ver D-055)
//   pnpm --filter @diariodabruta/e2e test:alvos:android
//
// Usa o emulador `ddb-b5` (nunca outro), com a tela em 360 dp, e roda cada seção do catálogo em claro e escuro
// e com a fonte do sistema em 100% e 200%. Lê a árvore de vistas do aparelho com `uiautomator dump`, rola a tela
// por partes e aplica as mesmas regras da web (regras-de-alvos.mjs): alvo de 48 × 48 dp ou mais, 8 dp entre alvos
// ou borda comum, nome para leitor de tela em todo alvo. Falha com a lista do que está errado.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { alvosColados, alvosPequenos } from './regras-de-alvos.mjs';

const NOME_DO_EMULADOR = 'ddb-b5';
const PACOTE = 'br.com.diariodabruta.app';
const LARGURA_PX = 1080;
const ALTURA_PX = 2400;
const DENSIDADE = 480; // 1080 px / (480 / 160) = 360 dp
const MARGEM_DE_CIMA_PX = 140; // barra de status
const MARGEM_DE_BAIXO_PX = 140; // barra de navegação por gestos

const SECOES = [
  'cores', 'tipografia', 'icones', 'carro', 'botoes', 'campos', 'escolhas', 'selos', 'listas',
  'navegacao', 'sobreposicao', 'palco', 'dados', 'voz', 'lancar', 'checklist', 'estados', 'apelidos',
];
const COMBINACOES = [
  { modo: 'claro', fonte: 1 },
  { modo: 'escuro', fonte: 1 },
  { modo: 'claro', fonte: 2 },
];

const argumentos = process.argv.slice(2);
const filtro = argumentos.includes('--secao') ? argumentos[argumentos.indexOf('--secao') + 1] : null;
const pastaDeCapturas = argumentos.includes('--capturas') ? resolve(argumentos[argumentos.indexOf('--capturas') + 1] ?? 'capturas') : null;
if (pastaDeCapturas) mkdirSync(pastaDeCapturas, { recursive: true });

const sdk = process.env.ANDROID_HOME;
const adbExe = process.env.ADB ?? (sdk ? join(sdk, 'platform-tools', process.platform === 'win32' ? 'adb.exe' : 'adb') : 'adb');

function adb(serial, ...args) {
  return execFileSync(adbExe, ['-s', serial, ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
}

/** O aparelho do emulador ddb-b5. Os emuladores de outros projetos nunca são tocados. */
function acharEmulador() {
  const lista = execFileSync(adbExe, ['devices'], { encoding: 'utf8' })
    .split('\n')
    .map((l) => l.split('\t')[0]?.trim())
    .filter((s) => s && s.startsWith('emulator-'));
  for (const serial of lista) {
    const nome = adb(serial, 'emu', 'avd', 'name').split(/\r?\n/)[0]?.trim();
    if (nome === NOME_DO_EMULADOR) return serial;
  }
  throw new Error(`O emulador ${NOME_DO_EMULADOR} não está ligado. Crie e ligue: avdmanager create avd -n ${NOME_DO_EMULADOR} ... e emulator -avd ${NOME_DO_EMULADOR}`);
}

function acharApk() {
  const pasta = resolve(import.meta.dirname, '..', '..', 'apps', 'mobile', 'dist', 'android');
  const arquivos = existsSync(pasta) ? readdirSync(pasta).filter((n) => n.endsWith('.apk')) : [];
  if (arquivos.length === 0) throw new Error('Falta o APK em apps/mobile/dist/android. Rode: EXPO_PUBLIC_CATALOGO=1 pnpm build:android --abi x86_64');
  return join(pasta, arquivos[0]);
}

// ---------------------------------------------------------------------------
// Árvore de vistas
// ---------------------------------------------------------------------------

/** Lê o XML do uiautomator e devolve a árvore de nós. */
function lerArvore(xml) {
  const raiz = { filhos: [] };
  const pilha = [raiz];
  for (const m of xml.matchAll(/<node ([^>]*?)(\/?)>|<\/node>/g)) {
    if (m[0] === '</node>') {
      pilha.pop();
      continue;
    }
    const atributos = {};
    // O uiautomator troca as aspas do valor por apóstrofos quando o texto tem aspas (Lift de 2").
    for (const a of m[1].matchAll(/([\w-]+)=(?:"([^"]*)"|'([^']*)')/g)) atributos[a[1]] = a[2] ?? a[3] ?? '';
    const caixa = /\[(\d+),(\d+)\]\[(\d+),(\d+)\]/.exec(atributos.bounds ?? '');
    const no = {
      ...atributos,
      x1: Number(caixa?.[1] ?? 0),
      y1: Number(caixa?.[2] ?? 0),
      x2: Number(caixa?.[3] ?? 0),
      y2: Number(caixa?.[4] ?? 0),
      filhos: [],
    };
    pilha.at(-1).filhos.push(no);
    if (m[2] !== '/') pilha.push(no);
  }
  return raiz;
}

function descendentes(no) {
  return no.filhos.flatMap((f) => [f, ...descendentes(f)]);
}

function nomeDo(no) {
  if (no['content-desc']) return no['content-desc'];
  if (no.text) return no.text;
  for (const filho of descendentes(no)) {
    if (filho['content-desc']) return filho['content-desc'];
    if (filho.text) return filho.text;
  }
  return '';
}

function ehAlvo(no) {
  return no.clickable === 'true' || no.class === 'android.widget.EditText' || no.checkable === 'true';
}

const paraDp = (px) => (px * 160) / DENSIDADE;

function coletar(raiz) {
  const alvos = [];
  const semNome = [];
  for (const no of descendentes(raiz)) {
    if (!ehAlvo(no)) continue;
    // Alvo cortado pela borda da tela tem tamanho enganoso: fica para a próxima rolagem.
    // A barra de status, em cima, e a de navegação, embaixo, cortam o que passa por baixo delas.
    if (no.y1 < MARGEM_DE_CIMA_PX || no.y2 > ALTURA_PX - MARGEM_DE_BAIXO_PX || no.x1 < 0 || no.x2 > LARGURA_PX) continue;
    const nome = nomeDo(no);
    const alvo = { nome: nome || `[sem nome] ${no.class} em ${Math.round(paraDp(no.x1))},${Math.round(paraDp(no.y1))}`, x: paraDp(no.x1), y: paraDp(no.y1), largura: paraDp(no.x2 - no.x1), altura: paraDp(no.y2 - no.y1) };
    alvos.push(alvo);
    if (!nome) semNome.push(alvo.nome);
  }
  return { alvos, semNome };
}

function dump(serial) {
  adb(serial, 'shell', 'uiautomator', 'dump', '/sdcard/ddb-ui.xml');
  return adb(serial, 'exec-out', 'cat', '/sdcard/ddb-ui.xml');
}

function dormir(ms) {
  spawnSync(process.execPath, ['-e', `setTimeout(()=>{}, ${ms})`]);
}

// ---------------------------------------------------------------------------
// Roteiro
// ---------------------------------------------------------------------------

const serial = acharEmulador();
const apk = acharApk();
console.log(`Emulador ${NOME_DO_EMULADOR} (${serial}); instalando ${apk}`);
adb(serial, 'install', '-r', apk);
adb(serial, 'shell', 'wm', 'size', `${LARGURA_PX}x${ALTURA_PX}`);
adb(serial, 'shell', 'wm', 'density', String(DENSIDADE));
adb(serial, 'shell', 'settings', 'put', 'global', 'window_animation_scale', '0');
adb(serial, 'shell', 'settings', 'put', 'global', 'transition_animation_scale', '0');
adb(serial, 'shell', 'settings', 'put', 'global', 'animator_duration_scale', '0');

const falhas = [];
let telas = 0;

try {
  for (const combinacao of COMBINACOES) {
    adb(serial, 'shell', 'cmd', 'uimode', 'night', combinacao.modo === 'escuro' ? 'yes' : 'no');
    adb(serial, 'shell', 'settings', 'put', 'system', 'font_scale', String(combinacao.fonte));
    for (const secao of SECOES) {
      if (filtro && secao !== filtro) continue;
      const rotulo = `${secao} · ${combinacao.modo} · fonte ${Math.round(combinacao.fonte * 100)}% · 360 dp`;
      adb(serial, 'shell', 'am', 'force-stop', PACOTE);
      adb(serial, 'shell', 'am', 'start', '-a', 'android.intent.action.VIEW', '-d', `'diariodabruta://catalogo?secao=${secao}'`, PACOTE);

      // Espera o catálogo aparecer (as fontes e o pacote levam um instante). Com fonte grande os controles do topo
      // ocupam a tela inteira, então a seção só aparece depois de rolar: a espera é pelo catálogo, não pela seção.
      let xml = '';
      for (let tentativa = 0; tentativa < 15; tentativa++) {
        dormir(1000);
        xml = dump(serial);
        if (xml.includes('resource-id="catalogo"')) break;
      }
      if (!xml.includes('resource-id="catalogo"')) {
        falhas.push(`${rotulo}: o catálogo não abriu`);
        continue;
      }
      telas += 1;
      let achouASecao = xml.includes(`secao-${secao}`);

      // Rola por partes até o fim, conferindo o que cada parte mostra.
      const vistos = new Set();
      for (let parte = 0; parte < 40; parte++) {
        const arvore = lerArvore(xml);
        const { alvos, semNome } = coletar(arvore);
        // Com --capturas, a árvore de vistas de uma tela com alvo sem nome fica guardada para quem for corrigir.
        if (pastaDeCapturas && semNome.length > 0) {
          writeFileSync(join(pastaDeCapturas, `android-${secao}-${combinacao.modo}-${Math.round(combinacao.fonte * 100)}-parte${parte}.xml`), xml);
        }
        const problemas = [...alvosPequenos(alvos), ...alvosColados(alvos), ...semNome.map((n) => `${n}: alvo sem nome para leitor de tela`)];
        for (const problema of problemas) {
          const chave = `${rotulo}: ${problema}`;
          if (!vistos.has(chave)) {
            vistos.add(chave);
            falhas.push(chave);
          }
        }
        if (pastaDeCapturas && parte === 0) {
          const png = execFileSync(adbExe, ['-s', serial, 'exec-out', 'screencap', '-p'], { maxBuffer: 64 * 1024 * 1024 });
          writeFileSync(join(pastaDeCapturas, `android-${secao}-${combinacao.modo}-${Math.round(combinacao.fonte * 100)}.png`), png);
        }
        const antes = xml;
        adb(serial, 'shell', 'input', 'swipe', '540', '1900', '540', '700', '300');
        dormir(500);
        xml = dump(serial);
        if (xml.includes(`secao-${secao}`)) achouASecao = true;
        // Acabou quando a tela deixa de mudar.
        if (xml.replace(/\s+/g, '') === antes.replace(/\s+/g, '')) break;
      }
      if (!achouASecao) falhas.push(`${rotulo}: a seção não apareceu na tela`);
    }
  }
} finally {
  // Devolve o emulador ao normal.
  adb(serial, 'shell', 'wm', 'size', 'reset');
  adb(serial, 'shell', 'wm', 'density', 'reset');
  adb(serial, 'shell', 'settings', 'put', 'system', 'font_scale', '1.0');
  adb(serial, 'shell', 'cmd', 'uimode', 'night', 'no');
}

if (falhas.length > 0) {
  console.error(`Alvos de toque no Android: ${falhas.length} problema(s) em ${telas} telas.\n${falhas.join('\n')}`);
  process.exit(1);
}
console.log(`Alvos de toque no Android: ${telas} telas conferidas, sem problemas.`);
