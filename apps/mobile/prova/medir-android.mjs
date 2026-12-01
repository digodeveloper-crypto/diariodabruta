// Prova B3b (descartável): mexe na tela de prova dentro do emulador Android e mede.
//
// Antes: emulador `ddb-` no ar e o app instalado (ver o roteiro na entrega ao QA). Em apps/mobile:
//   node prova/medir-android.mjs                       no emulador-5570
//   node prova/medir-android.mjs --aparelho emulator-5570 --rodadas 3
// A tela é lida pela árvore de acessibilidade (uiautomator): o `testID` de cada elemento
// aparece como `resource-id`. O arquivo do banco é lido com `adb root`, que só existe em
// emulador. O roteiro se recusa a rodar em aparelho que não seja um emulador `ddb-`.
// Nenhuma chave é lida, impressa nem gravada.
import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = fileURLToPath(new URL('.', import.meta.url));
const SAIDA = resolve(AQUI, '..', '.medicoes');
const PACOTE = 'test.diariodabruta.provab3b';
const MARCADOR = 'MARCADOR-B3B-TEXTO-CLARO-7f3a';
const CABECALHO = 'SQLite format 3';

function opcao(nome, padrao) {
  const i = process.argv.indexOf(`--${nome}`);
  return i > 0 ? process.argv[i + 1] : padrao;
}
const APARELHO = opcao('aparelho', 'emulator-5570');
const RODADAS = Number(opcao('rodadas', '3'));

const sdk = process.env.ANDROID_HOME ?? process.env.ANDROID_SDK_ROOT;
if (!sdk) throw new Error('Falta ANDROID_HOME.');
const ADB = join(sdk, 'platform-tools', process.platform === 'win32' ? 'adb.exe' : 'adb');

/** Roda o adb no aparelho da prova. Devolve a saída como texto, ou como bytes se pedido. */
function adb(argumentos, { bytes = false, tolera = false } = {}) {
  const feito = spawnSync(ADB, ['-s', APARELHO, ...argumentos], {
    encoding: bytes ? 'buffer' : 'utf8',
    maxBuffer: 256 * 1024 * 1024,
  });
  if (feito.status !== 0 && !tolera) {
    throw new Error(`adb ${argumentos.join(' ')}: ${String(feito.stderr).slice(0, 300)}`);
  }
  return feito.stdout;
}
const pausa = (t) => new Promise((r) => setTimeout(r, t));
const mediana = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  return s.length === 0 ? null : s[Math.floor(s.length / 2)];
};

const nomeDoEmulador = adb(['emu', 'avd', 'name']).split(/\r?\n/)[0].trim();
if (!APARELHO.startsWith('emulator-') || !nomeDoEmulador.startsWith('ddb-')) {
  throw new Error(`Só rodo em emulador ddb-. ${APARELHO} é "${nomeDoEmulador}".`);
}

/** Lê a tela: um mapa de `testID` para a lista de elementos com texto e posição. */
async function tela() {
  for (let tentativa = 0; tentativa < 8; tentativa++) {
    const xml = adb(['exec-out', 'uiautomator', 'dump', '/dev/tty'], { tolera: true });
    if (xml.includes('<hierarchy')) {
      const mapa = new Map();
      for (const no of xml.matchAll(/<node [^>]*>/g)) {
        const id = /resource-id="([^"]*)"/.exec(no[0])?.[1];
        if (!id) continue;
        const texto = /text="([^"]*)"/.exec(no[0])?.[1] ?? '';
        const b = /bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/.exec(no[0]);
        const item = {
          texto: texto.replace(/&#10;/g, '\n').replace(/&amp;/g, '&'),
          x: b ? (Number(b[1]) + Number(b[3])) / 2 : 0,
          y: b ? (Number(b[2]) + Number(b[4])) / 2 : 0,
        };
        mapa.set(id, [...(mapa.get(id) ?? []), item]);
      }
      return mapa;
    }
    await pausa(500);
  }
  throw new Error('Não consegui ler a tela.');
}

const ler = async (id) => (await tela()).get(id)?.[0]?.texto;

/** Espera o elemento `id` ter um texto que passe no teste. Devolve o texto ou null. */
async function esperar(id, teste, espera = 60_000) {
  const fim = Date.now() + espera;
  while (Date.now() < fim) {
    const texto = (await tela()).get(id)?.[0]?.texto;
    if (texto !== undefined && teste(texto)) return texto;
    await pausa(300);
  }
  return null;
}

async function tocar(id) {
  const alvo = (await tela()).get(id)?.[0];
  if (!alvo) throw new Error(`Não achei "${id}" na tela.`);
  adb(['shell', 'input', 'tap', String(Math.round(alvo.x)), String(Math.round(alvo.y))]);
}

/** Abre o app do zero e espera a tela de prova. Devolve os tempos que a tela mostra. */
async function abrirApp() {
  const saida = adb(['shell', 'am', 'start', '-W', '-n', `${PACOTE}/.MainActivity`]);
  const atividadeMs = Number(/TotalTime: (\d+)/.exec(saida)?.[1] ?? NaN);
  const pronta = await esperar('total', () => true, 60_000);
  if (pronta === null) {
    const t = await tela();
    throw new Error(`A tela não ficou pronta. Erro na tela: ${t.get('erro')?.[0]?.texto ?? 'nenhum'}`);
  }
  const tempos = /(\d+) ms \+ (\d+) ms/.exec((await ler('tempos')) ?? '');
  return { atividadeMs, chaveMs: Number(tempos?.[1]), abrirMs: Number(tempos?.[2]) };
}

const fecharApp = () => adb(['shell', 'am', 'force-stop', PACOTE]);

console.log(`Aparelho: ${APARELHO} (${nomeDoEmulador}), Android ${adb(['shell', 'getprop', 'ro.build.version.release']).trim()}`);
const resultado = {
  quando: new Date().toISOString(),
  aparelho: `${nomeDoEmulador} (emulador x86_64, Android ${adb(['shell', 'getprop', 'ro.build.version.release']).trim()})`,
  app: adb(['shell', 'dumpsys', 'package', PACOTE]).match(/versionName=\S+/)?.[0] ?? 'não instalado',
};

// 1. Primeiro uso: banco e chave nascem agora.
adb(['shell', 'pm', 'clear', PACOTE]);
const frio = await abrirApp();
resultado.tela = {
  plataforma: await ler('plataforma'),
  motor: await ler('motor'),
  cifrado: await ler('cifrado'),
  sqlite: await esperar('versao', (t) => t !== '', 10_000),
  totalNoPrimeiroUso: await ler('total'),
};

// 2. Gravar pela tela e ler pela tela.
await tocar('campo');
adb(['shell', 'input', 'text', MARCADOR]);
await tocar('gravar');
const depoisDeUma = await esperar('total', (t) => t === '1', 15_000);
const notaNaLista = (await tela()).get('nota')?.[0]?.texto ?? null;
await tocar('gravar-cem');
const depoisDeCem = await esperar('total', (t) => t === '101', 30_000);
resultado.gravarELer = {
  gravouUmaPelaTela: depoisDeUma === '1',
  leuPelaTela: notaNaLista?.includes(MARCADOR) ?? false,
  gravouCemPelaTela: depoisDeCem === '101',
  cemNumaTransacao: await ler('ultima'),
};

// 3. Fechar o app à força e abrir de novo: os dados continuam lá?
fecharApp();
const morno = await abrirApp();
resultado.fechouEAbriu = { total: await esperar('total', (t) => t === '101', 15_000), esperado: '101' };

// 4. O arquivo do banco, como está gravado no aparelho.
adb(['root'], { tolera: true });
await pausa(3000);
adb(['wait-for-device']);
const arquivos = adb(['shell', `find /data/data/${PACOTE} -type f`]).split(/\r?\n/).filter(Boolean);
const doBanco = arquivos.filter((a) => /prova-b3b\.db/.test(a));
const pacoteInteiro = adb(['exec-out', `tar -c -C /data/data/${PACOTE} . 2>/dev/null`], { bytes: true, tolera: true });
resultado.arquivo = {
  arquivosDoBanco: doBanco.map((a) => a.replace(`/data/data/${PACOTE}/`, '')),
  comecoDoArquivo: doBanco
    .filter((a) => a.endsWith('.db'))
    .map((a) => (adb(['exec-out', `head -c 16 ${a}`], { bytes: true }).toString('latin1').startsWith(CABECALHO) ? 'cabeçalho do SQLite (texto claro)' : 'não é o cabeçalho do SQLite')),
  bytesLidosDaPastaDoApp: pacoteInteiro.length,
  achouTextoClaroNaPastaDoApp: pacoteInteiro.includes(Buffer.from(MARCADOR)),
  achouCabecalhoSQLiteNaPastaDoApp: pacoteInteiro.includes(Buffer.from(CABECALHO)),
  ondeFicaAChave: arquivos
    .filter((a) => /shared_prefs/.test(a))
    .map((a) => a.replace(`/data/data/${PACOTE}/`, '')),
};

// 5. Tempos: primeiro uso (frio) e abertura seguinte (morno), mais a medição que a própria tela faz.
const rodadas = [];
for (let r = 0; r < RODADAS; r++) {
  fecharApp();
  adb(['shell', 'pm', 'clear', PACOTE]);
  const f = await abrirApp();
  await tocar('medir');
  const medicao = await esperar('medicao', (t) => t.startsWith('mil='), 120_000);
  const m = Object.fromEntries([...(medicao ?? '').matchAll(/(\w+)=(\d+)/g)].map((x) => [x[1], Number(x[2])]));
  fecharApp();
  const q = await abrirApp();
  const total = await esperar('total', (t) => t === '1100', 15_000);
  rodadas.push({ frio: f, morno: q, medicao: m, ficouDepoisDeFechar: total === '1100' });
  console.log(`  rodada ${r + 1}: ${JSON.stringify(rodadas.at(-1))}`);
}
const med = (f) => mediana(rodadas.map(f).filter((x) => Number.isFinite(x)));
resultado.tempos = {
  rodadas: RODADAS,
  primeiraAberturaDoRoteiro: { frio, morno },
  frioAtividadeMs: med((x) => x.frio.atividadeMs),
  frioChaveMs: med((x) => x.frio.chaveMs),
  frioAbrirMs: med((x) => x.frio.abrirMs),
  mornoAtividadeMs: med((x) => x.morno.atividadeMs),
  mornoChaveMs: med((x) => x.morno.chaveMs),
  mornoAbrirMs: med((x) => x.morno.abrirMs),
  mil1TransacaoMs: med((x) => x.medicao.mil),
  cem100TransacoesMs: med((x) => x.medicao.cem),
  lerTudoMs: med((x) => x.medicao.ler),
  buscaMs: med((x) => x.medicao.busca),
  linhasLidas: med((x) => x.medicao.linhas),
  ficouDepoisDeFecharEmTodas: rodadas.every((x) => x.ficouDepoisDeFechar),
};
fecharApp();

mkdirSync(SAIDA, { recursive: true });
const destino = join(SAIDA, 'android.json');
writeFileSync(destino, `${JSON.stringify({ ...resultado, rodadasCruas: rodadas }, null, 1)}\n`);
console.log(JSON.stringify(resultado, null, 1));
console.log(`Resultado em ${destino}`);
