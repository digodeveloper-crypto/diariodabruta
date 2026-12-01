// Prova B3e (descartável): mede se e quando uma notificação local agendada toca, em cada situação.
//
// Antes: emulador `ddb-` no ar e o app de prova instalado (package test.diariodabruta.provab3e).
//   node prova/medir-notificacao.mjs --aparelho emulator-5572 fundo recentes ...
//   node prova/medir-notificacao.mjs --aparelho emulator-5572 --lista
// Como mede: o roteiro lê a hora do aparelho, pede ao app (por link) que agende para "agora + N s",
// coloca o aparelho na situação e espera. A hora em que tocou é a do evento `notification_enqueue`
// do sistema (logcat -b events), que o sistema grava quando a notificação é postada. O atraso é
// essa hora menos a hora marcada, as duas no relógio do aparelho. O resultado vai para
// .medicoes/resultados.jsonl, uma linha por rodada. O roteiro se recusa a rodar fora de emulador `ddb-`.
import { appendFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { criaAparelho, pausa, PACOTE } from './adb.mjs';

const AQUI = fileURLToPath(new URL('.', import.meta.url));
const SAIDA = resolve(AQUI, '..', '.medicoes');
mkdirSync(SAIDA, { recursive: true });

function opcao(nome, padrao) {
  const i = process.argv.indexOf(`--${nome}`);
  return i > 0 ? process.argv[i + 1] : padrao;
}
const SERIAL = opcao('aparelho', 'emulator-5572');
const a = criaAparelho(SERIAL);
if (!SERIAL.startsWith('emulator-') || !a.nome().startsWith('ddb-')) {
  throw new Error(`Só rodo em emulador ddb-. ${SERIAL} é "${a.nome()}".`);
}

// ---------- situações do aparelho ----------
const notificacao = (liga) =>
  a.sh(`pm ${liga ? 'grant' : 'revoke'} ${PACOTE} android.permission.POST_NOTIFICATIONS`);
// Com `--sem-alarme-declarado` o app não declara a permissão de alarme exato: não há o que ligar ou desligar.
const SEM_ALARME_DECLARADO = process.argv.includes('--sem-alarme-declarado');
const alarmeExato = (liga) =>
  SEM_ALARME_DECLARADO ? '' : a.sh(`appops set ${PACOTE} SCHEDULE_EXACT_ALARM ${liga ? 'allow' : 'deny'}`);
const tomada = (ligada) => a.sh(ligada ? 'dumpsys battery reset' : 'dumpsys battery unplug');
const economia = (liga) => a.sh(`settings put global low_power ${liga ? 1 : 0}`);
const soneca = (liga) => a.sh(liga ? 'dumpsys deviceidle force-idle' : 'dumpsys deviceidle unforce');
const faixa = (nome) => a.sh(`am set-standby-bucket ${PACOTE} ${nome}`);
const inativo = (liga) => a.sh(`am set-inactive ${PACOTE} ${liga}`);
const estadoDoze = () => a.sh('dumpsys deviceidle get deep').trim();
const bateriaDoSistema = () => a.sh('settings get global low_power').trim();
const faixaAtual = () => a.sh(`am get-standby-bucket ${PACOTE}`).trim();

function limpaTudo() {
  soneca(false);
  inativo(false);
  faixa('active');
  economia(false);
  tomada(true);
  notificacao(true);
  alarmeExato(true);
  a.sh('cmd notification cancel_all', { tolera: true });
  a.sh(`am force-stop ${PACOTE}`, { tolera: true });
}

// ---------- uma rodada ----------
function eventosPostados() {
  const bruto = a.adb(['logcat', '-b', 'events', '-d', '-v', 'epoch'], { tolera: true });
  const lista = [];
  for (const linha of bruto.split(/\r?\n/)) {
    const m = /^\s*(\d+\.\d+)\s.*notification_enqueue: \[\d+,\d+,([^,]+),\d+,([^,]+),/.exec(linha);
    if (m && m[2] === PACOTE) lista.push({ quando: Math.round(Number(m[1]) * 1000), id: m[3] });
  }
  return lista;
}

function idsAgendados() {
  const bruto = a.adb(['logcat', '-d', '-v', 'epoch', '-s', 'ReactNativeJS:V'], { tolera: true });
  const ids = new Map();
  for (const m of bruto.matchAll(/B3E agendada etiqueta=(\S+) entrega=(\S+) alvo=(\d+) id=(\S+)/g)) {
    ids.set(m[4], { etiqueta: m[1], entrega: m[2], alvo: Number(m[3]) });
  }
  return ids;
}

/** O alarme que o sistema guardou para o app: janela, motivo do alarme exato e marcas. */
function alarmeNoSistema() {
  const linhas = a.sh('dumpsys alarm', { tolera: true }).split(/\r?\n/);
  const achadas = [];
  linhas.forEach((l, i) => {
    if (l.includes('Alarm{') && l.includes(PACOTE) && l.includes('RTC_WAKEUP')) {
      const t = (linhas[i + 2] ?? '').trim();
      if (t.includes('window=')) achadas.push(t.replace(/^type=RTC_WAKEUP origWhen=\S+ \S+ /, ''));
    }
  });
  return [...new Set(achadas)].slice(0, 3);
}

/**
 * Agenda `etiquetas` (lista de {s, entrega}) por link, deixa o aparelho na situação (`preparo`) e espera.
 * Devolve, por notificação, se tocou e o atraso em ms.
 */
async function rodada(nome, { alvos, preparo, esperaMaxS = 120, antes, depois, notas = '' }) {
  a.adb(['logcat', '-c'], { tolera: true });
  a.adb(['logcat', '-b', 'events', '-c'], { tolera: true });
  a.sh('cmd notification cancel_all', { tolera: true });
  a.sh(`am force-stop ${PACOTE}`, { tolera: true });
  // Limpa os dados do app: as notificações agendadas ficam gravadas no app e voltam sozinhas na próxima abertura.
  a.sh(`pm clear ${PACOTE}`);
  notificacao(true);
  await pausa(800);
  if (antes) await antes();
  const inicio = a.agora();
  const marcados = alvos.map((x, i) => ({ ...x, etiqueta: `${nome}-${i}`, alvo: inicio + x.s * 1000 }));
  for (const m of marcados) {
    a.sh(
      `am start -W -a android.intent.action.VIEW -d 'ddbb3e://agendar?alvo=${m.alvo}&etiqueta=${m.etiqueta}&entrega=${m.entrega ?? 'bestEffort'}' ${PACOTE}`,
    );
    await pausa(2500);
  }
  const lidos = idsAgendados();
  for (const m of marcados) m.id = [...lidos].find(([, v]) => v.etiqueta === m.etiqueta)?.[0];
  const alarme = alarmeNoSistema();
  const pidAntes = a.sh(`pidof ${PACOTE}`, { tolera: true }).trim();
  let situacao = {};
  if (preparo) situacao = (await preparo(marcados)) ?? {};
  const limite = Math.max(...marcados.map((m) => m.alvo)) + esperaMaxS * 1000;
  let achados = [];
  for (;;) {
    let agora;
    try {
      agora = a.agora();
      achados = eventosPostados();
    } catch {
      await pausa(3000);
      continue;
    }
    const meus = marcados.filter((m) => m.id && achados.some((p) => p.id === m.id));
    if (meus.length >= marcados.length || agora > limite) break;
    await pausa(3000);
  }
  const resultado = marcados.map((m) => {
    const quando = achados.find((p) => p.id === m.id)?.quando;
    return {
      etiqueta: m.etiqueta,
      entrega: m.entrega ?? 'bestEffort',
      segundos: m.s,
      tocou: quando !== undefined,
      atrasoMs: quando !== undefined ? quando - m.alvo : null,
    };
  });
  if (depois) await depois();
  const linha = {
    quando: new Date().toISOString(),
    cenario: nome,
    aparelho: a.nome(),
    sistema: a.sh('getprop ro.build.version.release').trim(),
    api: a.sh('getprop ro.build.version.sdk').trim(),
    apk: SEM_ALARME_DECLARADO ? 'B (sem permissão de alarme exato declarada)' : 'A (com permissão declarada)',
    notas,
    pidAntes,
    alarme,
    ...situacao,
    resultado,
    idsLidos: lidos.size,
  };
  appendFileSync(join(SAIDA, 'resultados.jsonl'), `${JSON.stringify(linha)}\n`);
  console.log(JSON.stringify(linha, null, 1));
  return linha;
}

// ---------- formas de "fechar o app" ----------
async function paraRecentes() {
  a.sh('input keyevent KEYCODE_HOME');
  await pausa(1000);
  a.sh('input keyevent KEYCODE_APP_SWITCH');
  await pausa(1800);
  a.sh('input swipe 540 1250 540 150 180');
  await pausa(1500);
  if (a.vivo()) {
    // Segunda tentativa: o cartão do app às vezes fica um pouco acima do centro.
    a.sh('input swipe 540 1000 540 100 180');
    await pausa(1500);
  }
  a.sh('input keyevent KEYCODE_HOME');
  await pausa(800);
  return { vivoDepois: a.vivo(), paradoDepois: a.parado() };
}
async function paraSegundoPlano() {
  a.sh('input keyevent KEYCODE_HOME');
  await pausa(1500);
  return { vivoDepois: a.vivo(), paradoDepois: a.parado() };
}
async function paraForcarParada() {
  a.sh(`am force-stop ${PACOTE}`);
  await pausa(1000);
  return { vivoDepois: a.vivo(), paradoDepois: a.parado() };
}

async function reiniciar() {
  a.adb(['reboot']);
  await pausa(8000);
  a.adb(['wait-for-device']);
  await a.esperaBoot();
  await pausa(5000);
  return { reiniciou: true };
}

// ---------- os cenários ----------
// Cada cenário é uma rodada. `ajustes` liga/desliga situações antes e desfaz depois.
const aposSoneca = async () => {
  const r = await paraRecentes();
  soneca(true);
  await pausa(1500);
  return { ...r, sonecaDepoisDeForcar: estadoDoze() };
};
const aposEspera = async () => {
  const r = await paraRecentes();
  inativo(true);
  await pausa(1000);
  return { ...r, faixaDepois: faixaAtual() };
};
/** Põe o app numa faixa de espera depois de fechado (abrir o app o devolve à faixa ativa). */
const aposFaixa = (nome) => async () => {
  const r = await paraRecentes();
  faixa(nome);
  await pausa(1000);
  return { ...r, faixaDepois: faixaAtual() };
};

/** Monta um cenário: `desligado` lista o que ficar fora do normal (tomada, alarme exato, economia, faixa). */
function cenario(nome, { alvos, preparo, esperaMaxS, tira = [], notas }) {
  return () =>
    rodada(nome, {
      alvos,
      preparo,
      esperaMaxS,
      notas,
      antes: () => {
        if (tira.includes('tomada')) tomada(false);
        if (tira.includes('alarme-exato')) alarmeExato(false);
        if (tira.includes('notificacao')) notificacao(false);
        if (tira.includes('economia')) economia(true);
      },
      depois: () => {
        soneca(false);
        inativo(false);
        faixa('active');
        economia(false);
        tomada(true);
        alarmeExato(true);
        notificacao(true);
      },
    });
}

const RELOGIO = 'alarmClock';
const CENARIOS = {
  // Situação do app, com todas as permissões dadas.
  fundo: cenario('fundo', { alvos: [{ s: 45 }], preparo: paraSegundoPlano, esperaMaxS: 60 }),
  recentes: cenario('recentes', { alvos: [{ s: 45 }], preparo: paraRecentes, esperaMaxS: 60 }),
  'forcar-parada': cenario('forcar-parada', { alvos: [{ s: 45 }], preparo: paraForcarParada, esperaMaxS: 90 }),
  'reiniciar-antes': cenario('reiniciar-antes', {
    alvos: [{ s: 240 }],
    preparo: async () => ({ ...(await paraRecentes()), ...(await reiniciar()) }),
    esperaMaxS: 480,
    notas: 'aparelho reiniciado com o alvo ainda no futuro',
  }),
  'reiniciar-durante': cenario('reiniciar-durante', {
    alvos: [{ s: 25 }],
    preparo: async () => ({ ...(await paraRecentes()), ...(await reiniciar()) }),
    esperaMaxS: 240,
    notas: 'o alvo passou com o aparelho desligado',
  }),
  // Permissões, com o app fechado pelas recentes.
  'sem-notificacao': cenario('sem-notificacao', {
    alvos: [{ s: 45 }], preparo: paraRecentes, esperaMaxS: 60, tira: ['notificacao'],
  }),
  'sem-alarme-exato': cenario('sem-alarme-exato', {
    alvos: [{ s: 45 }], preparo: paraRecentes, esperaMaxS: 900, tira: ['alarme-exato'],
  }),
  'relogio-com-alarme-exato': cenario('relogio-com-alarme-exato', {
    alvos: [{ s: 45, entrega: RELOGIO }], preparo: paraRecentes, esperaMaxS: 60,
  }),
  'relogio-sem-alarme-exato': cenario('relogio-sem-alarme-exato', {
    alvos: [{ s: 45, entrega: RELOGIO }], preparo: paraRecentes, esperaMaxS: 900, tira: ['alarme-exato'],
  }),
  // Economia do Android forçada por adb, com o app fechado pelas recentes.
  soneca: cenario('soneca', {
    alvos: [{ s: 120 }], preparo: aposSoneca, esperaMaxS: 240, tira: ['tomada'],
  }),
  'soneca-sem-alarme-exato': cenario('soneca-sem-alarme-exato', {
    alvos: [{ s: 120 }], preparo: aposSoneca, esperaMaxS: 900, tira: ['tomada', 'alarme-exato'],
  }),
  'soneca-dois': cenario('soneca-dois', {
    alvos: [{ s: 90 }, { s: 150 }], preparo: aposSoneca, esperaMaxS: 600, tira: ['tomada'],
  }),
  'soneca-dois-sem-alarme-exato': cenario('soneca-dois-sem-alarme-exato', {
    alvos: [{ s: 90 }, { s: 150 }], preparo: aposSoneca, esperaMaxS: 1200, tira: ['tomada', 'alarme-exato'],
  }),
  'soneca-tres-sem-alarme-exato': cenario('soneca-tres-sem-alarme-exato', {
    alvos: [{ s: 90 }, { s: 270 }, { s: 450 }], preparo: aposSoneca, esperaMaxS: 1500, tira: ['tomada', 'alarme-exato'],
  }),
  'soneca-tres': cenario('soneca-tres', {
    alvos: [{ s: 90 }, { s: 270 }, { s: 450 }], preparo: aposSoneca, esperaMaxS: 300, tira: ['tomada'],
  }),
  espera: cenario('espera', {
    alvos: [{ s: 90 }], preparo: aposEspera, esperaMaxS: 240, tira: ['tomada'],
  }),
  'espera-restrita': cenario('espera-restrita', {
    alvos: [{ s: 90 }], preparo: aposFaixa('restricted'), esperaMaxS: 600, tira: ['tomada'],
  }),
  'espera-restrita-sem-alarme-exato': cenario('espera-restrita-sem-alarme-exato', {
    alvos: [{ s: 90 }], preparo: aposFaixa('restricted'), esperaMaxS: 1200, tira: ['tomada', 'alarme-exato'],
  }),
  'economia-do-sistema': cenario('economia-do-sistema', {
    alvos: [{ s: 60 }],
    preparo: async () => ({ ...(await paraRecentes()), economiaLigada: bateriaDoSistema() }),
    esperaMaxS: 120,
    tira: ['tomada', 'economia'],
  }),
  'economia-do-sistema-sem-alarme-exato': cenario('economia-do-sistema-sem-alarme-exato', {
    alvos: [{ s: 60 }],
    preparo: async () => ({ ...(await paraRecentes()), economiaLigada: bateriaDoSistema() }),
    esperaMaxS: 300,
    tira: ['tomada', 'economia', 'alarme-exato'],
  }),
};

if (process.argv.includes('--lista')) {
  console.log(Object.keys(CENARIOS).join('\n'));
  process.exit(0);
}
const pedidos = process.argv.slice(2).filter((x, i, v) => !x.startsWith('--') && v[i - 1] !== '--aparelho');
limpaTudo();
for (const nome of pedidos) {
  if (!CENARIOS[nome]) throw new Error(`Cenário desconhecido: ${nome}`);
  console.log(`\n=== ${nome} ===`);
  await CENARIOS[nome]();
  limpaTudo();
}
