// CÓDIGO DE PROVA da B3a (PLT-10), não integrar.
//
// Mede conexões longas contra a montagem de medição (montagem.mjs), local ou no Cloud Run.
//
//   node sync/prova/medir.mjs --alvo local|nuvem [--minutos 130] [--validade 21600]
//                             [--diretas 3] [--aparelhos http,ws]
//       Conexões longas. Abre conexões diretas (o protocolo do serviço, sem biblioteca) e
//       clientes de sincronização de verdade (um por jeito de conectar) e deixa abertos pelo
//       tempo pedido. Anota quanto cada conexão durou, como acabou, quanto o cliente levou
//       para voltar e quanto tempo ficou sem receber o contador.
//
//   node sync/prova/medir.mjs --alvo local|nuvem --simultaneas 50,100,200,220
//       Conexões ao mesmo tempo. Em cada degrau abre N conexões diretas, espera o contador
//       chegar a todas e anota quantas abriram, quantas foram recusadas e com que resposta.
//
// O resultado vai para sync/prova/saida/ (fora do git). A saída não leva chave nem sessão.
// Este arquivo só mede: nada aqui escreve resultado que não tenha sido observado.
import { createHmac, randomUUID } from 'node:crypto';
import { appendFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PowerSyncDatabase, Schema, SyncStreamConnectionMethod, Table, column } from '@powersync/node';
import { TICK_SECONDS, loadState, outDir } from './montagem.mjs';

function option(name, fallback) {
  const index = process.argv.indexOf(name);
  return index < 0 ? fallback : (process.argv[index + 1] ?? fallback);
}

const targetName = option('--alvo', null);
const state = loadState();
const target = targetName === 'local' ? state?.local : targetName === 'nuvem' ? state?.nuvem : null;
if (!target?.url || !state?.jwtKey) {
  console.error('Uso: node sync/prova/medir.mjs --alvo local|nuvem ...  (antes, suba a montagem com montagem.mjs)');
  process.exit(1);
}
const url = target.url;
const tokenSeconds = Number(option('--validade', '21600'));

mkdirSync(outDir, { recursive: true });
const stamp = new Date().toISOString().replaceAll(':', '').slice(0, 15);
const mode = process.argv.includes('--simultaneas') ? 'simultaneas' : 'longas';
const eventsFile = join(outDir, `medicao-${targetName}-${mode}-${stamp}.jsonl`);
const summaryFile = join(outDir, `medicao-${targetName}-${mode}-${stamp}-resumo.json`);

/** Anota um acontecimento, com a hora em que foi visto. */
function note(event) {
  appendFileSync(eventsFile, `${JSON.stringify({ at: new Date().toISOString(), ...event })}\n`);
}

const b64 = (value) => Buffer.from(value).toString('base64url');

/** Uma sessão para a montagem de medição, assinada com a chave sorteada para ela. */
function token(subject, seconds = tokenSeconds) {
  const now = Math.floor(Date.now() / 1000);
  const head = b64(JSON.stringify({ alg: 'HS256', typ: 'JWT', kid: 'medicao' }));
  const body = b64(JSON.stringify({ sub: subject, aud: 'medicao', iat: now, exp: now + seconds }));
  const signature = createHmac('sha256', Buffer.from(state.jwtKey, 'base64url')).update(`${head}.${body}`).digest('base64url');
  return `${head}.${body}.${signature}`;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const seconds = (ms) => Math.round(ms / 100) / 10;

function errorText(error) {
  const cause = error?.cause;
  return [error?.name, error?.message, cause?.code, cause?.message].filter(Boolean).join(' | ');
}

/**
 * Abre uma conexão direta e lê até ela acabar ou até `signal` mandar parar.
 * `onTick` recebe cada valor do contador que chega e se ele veio depois do primeiro ponto
 * de controle (`live`), e diz se conta como avanço novo: a conexão recém-aberta recebe
 * primeiro os valores antigos.
 */
async function directConnection(subject, signal, onTick) {
  const opened = performance.now();
  const result = {
    status: null,
    firstCheckpointMs: null,
    ticks: 0,
    keepAlives: 0,
    maxTickGapMs: 0,
    tokenExpired: false,
    endedBy: null,
    durationMs: 0,
  };
  let lastTick = null;
  try {
    const response = await fetch(`${url}/sync/stream`, {
      method: 'POST',
      signal,
      headers: { 'Content-Type': 'application/json', Authorization: `Token ${token(subject)}` },
      body: JSON.stringify({
        buckets: [],
        include_checksum: true,
        raw_data: true,
        client_id: subject,
        parameters: {},
        streams: { include_defaults: true, subscriptions: [] },
      }),
    });
    result.status = response.status;
    if (!response.ok || response.body === null) {
      result.endedBy = `recusada: ${(await response.text().catch(() => '')).slice(0, 200)}`;
    } else {
      const decoder = new TextDecoder();
      let buffer = '';
      for await (const chunk of response.body) {
        buffer += decoder.decode(chunk, { stream: true });
        let end = buffer.indexOf('\n');
        while (end >= 0) {
          const text = buffer.slice(0, end).trim();
          buffer = buffer.slice(end + 1);
          end = buffer.indexOf('\n');
          if (text.length === 0) continue;
          const line = JSON.parse(text);
          if (line.checkpoint_complete !== undefined && result.firstCheckpointMs === null) {
            result.firstCheckpointMs = Math.round(performance.now() - opened);
          }
          if (line.token_expires_in !== undefined) {
            result.keepAlives += 1;
            if (line.token_expires_in === 0) result.tokenExpired = true;
          }
          for (const op of line.data?.data ?? []) {
            if (op.object_type !== 'tick' || !op.data) continue;
            if (!onTick(JSON.parse(op.data).n, result.firstCheckpointMs !== null)) continue;
            const now = performance.now();
            if (lastTick !== null) result.maxTickGapMs = Math.max(result.maxTickGapMs, Math.round(now - lastTick));
            lastTick = now;
            result.ticks += 1;
          }
        }
      }
      result.endedBy = result.tokenExpired ? 'o servidor fechou: a sessão venceu' : 'o servidor fechou';
    }
  } catch (error) {
    result.endedBy = signal.aborted ? 'a medição encerrou' : `erro: ${errorText(error)}`;
  }
  result.durationMs = Math.round(performance.now() - opened);
  return result;
}

// ---------------------------------------------------------------------------
// Conexões longas
// ---------------------------------------------------------------------------

/** Mantém uma conexão direta aberta até o fim da medição, reabrindo quando ela acaba. */
async function directLoop(index, signal, report) {
  const name = `direta-${index}`;
  const connections = [];
  let lastTickAt = null;
  let highest = -1;
  const gapsOnReopen = [];
  while (!signal.aborted) {
    let first = true;
    const result = await directConnection(name, signal, (n, live) => {
      if (n <= highest) return false;
      highest = n;
      // Na primeira conexão, o que vem antes do ponto de controle é o que já existia.
      if (!live && lastTickAt === null) return false;
      const now = performance.now();
      if (first && lastTickAt !== null) gapsOnReopen.push(Math.round(now - lastTickAt));
      first = false;
      lastTickAt = now;
      return true;
    });
    connections.push(result);
    note({ who: name, event: 'conexão acabou', ...result });
    if (!signal.aborted) await sleep(1000);
  }
  report[name] = {
    conexoes: connections.map((c) => ({
      durou_s: seconds(c.durationMs),
      acabou: c.endedBy,
      resposta: c.status,
      avancos_recebidos: c.ticks,
      maior_espera_entre_avancos_s: seconds(c.maxTickGapMs),
      primeiro_ponto_de_controle_ms: c.firstCheckpointMs,
    })),
    // Do último avanço na conexão que acabou ao primeiro avanço novo na conexão seguinte.
    // Abaixo do intervalo do contador, a troca não perdeu avanço.
    espera_pelo_avanco_seguinte_na_troca_s: gapsOnReopen.map(seconds),
  };
}

const LOCAL_SCHEMA = new Schema({ tick: new Table({ n: column.integer, at: column.text }) });

/** Um cliente de sincronização de verdade, que reconecta por conta própria. */
async function deviceLoop(method, signal, report) {
  const name = `aparelho-${method}`;
  const dir = mkdtempSync(join(tmpdir(), 'ddb-b3a-medicao-'));
  const db = new PowerSyncDatabase({
    schema: LOCAL_SCHEMA,
    // O cliente trava a sincronização por nome de arquivo, dentro do processo.
    database: { dbFilename: `${name}-${randomUUID()}.db`, dbLocation: dir, implementation: { type: 'node:sqlite' } },
  });
  await db.init();

  const drops = [];
  let connected = false;
  let droppedAt = null;
  let everConnected = false;
  const stop = db.registerListener({
    statusChanged: (status) => {
      if (status.connected === connected) return;
      connected = status.connected;
      const now = performance.now();
      if (!connected) {
        droppedAt = now;
        note({ who: name, event: 'caiu' });
      } else {
        if (droppedAt !== null) drops.push(Math.round(now - droppedAt));
        note({ who: name, event: everConnected ? 'voltou' : 'conectou', depois_de_ms: droppedAt === null ? null : Math.round(now - droppedAt) });
        droppedAt = null;
        everConnected = true;
      }
    },
  });

  let fetched = 0;
  void db
    .connect(
      {
        fetchCredentials: async () => {
          fetched += 1;
          return { endpoint: url, token: token(name) };
        },
        uploadData: async () => undefined,
      },
      { connectionMethod: method === 'ws' ? SyncStreamConnectionMethod.WEB_SOCKET : SyncStreamConnectionMethod.HTTP },
    )
    .catch((error) => note({ who: name, event: 'erro ao conectar', error: errorText(error) }));

  // O contador no banco local: cada avanço que chega, com a espera desde o anterior.
  let lastN = null;
  let lastAt = null;
  let ticks = 0;
  let skipped = 0;
  const waits = [];
  while (!signal.aborted) {
    const row = await db.getOptional('SELECT n FROM tick WHERE id = ?', ['relogio']).catch(() => null);
    if (row && row.n !== lastN) {
      const now = performance.now();
      if (lastN !== null) {
        waits.push(Math.round(now - lastAt));
        skipped += row.n - lastN - 1;
      }
      ticks += 1;
      lastN = row.n;
      lastAt = now;
    }
    await sleep(250);
  }
  stop();
  await db.close().catch(() => undefined);
  rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });

  const long = waits.filter((wait) => wait > 2 * TICK_SECONDS * 1000);
  report[name] = {
    jeito_de_conectar: method === 'ws' ? 'WebSocket' : 'HTTP',
    avancos_vistos: ticks,
    // Avanços que o banco local nunca mostrou: chegaram juntos com o seguinte.
    avancos_pulados: skipped,
    maior_espera_entre_avancos_s: seconds(Math.max(0, ...waits)),
    esperas_acima_do_dobro_do_intervalo_s: long.map(seconds),
    quedas: drops.length,
    tempo_fora_em_cada_queda_s: drops.map(seconds),
    pedidos_de_sessao: fetched,
  };
}

async function longConnections() {
  const minutes = Number(option('--minutos', '130'));
  const directs = Number(option('--diretas', '3'));
  const methods = option('--aparelhos', 'http,ws').split(',').filter(Boolean);
  const abort = new AbortController();
  const report = {};
  console.log(`Conexões longas contra ${targetName}: ${minutes} min, sessão de ${tokenSeconds} s, ${directs} diretas, aparelhos: ${methods.join(', ') || 'nenhum'}.`);
  note({ event: 'início', alvo: targetName, minutos: minutes, validade_s: tokenSeconds, diretas: directs, aparelhos: methods });

  const work = [
    ...Array.from({ length: directs }, (_, index) => directLoop(index + 1, abort.signal, report)),
    ...methods.map((method) => deviceLoop(method, abort.signal, report)),
  ];
  const started = performance.now();
  const total = minutes * 60_000;
  while (performance.now() - started < total) {
    await sleep(Math.min(60_000, total - (performance.now() - started)));
    console.log(`  ${Math.round((performance.now() - started) / 60_000)} min`);
  }
  abort.abort();
  await Promise.all(work);
  return { modo: 'conexões longas', minutos: minutes, validade_da_sessao_s: tokenSeconds, intervalo_do_contador_s: TICK_SECONDS, resultado: report };
}

// ---------------------------------------------------------------------------
// Conexões ao mesmo tempo
// ---------------------------------------------------------------------------

async function simultaneous() {
  const steps = option('--simultaneas', '').split(',').map(Number).filter((n) => n > 0);
  const report = [];
  for (const count of steps) {
    console.log(`Degrau de ${count} conexões ao mesmo tempo...`);
    const abort = new AbortController();
    const ticks = Array.from({ length: count }, () => 0);
    const highest = Array.from({ length: count }, () => -1);
    const over = Array.from({ length: count }, () => false);
    const opened = performance.now();
    const running = ticks.map((_, index) =>
      directConnection(`simultanea-${count}-${index}`, abort.signal, (n, live) => {
        if (n <= highest[index]) return false;
        highest[index] = n;
        if (!live) return false;
        ticks[index] += 1;
        return true;
      }).finally(() => {
        over[index] = true;
      }),
    );
    // Espera o contador avançar três vezes em toda conexão que continua aberta.
    const deadline = performance.now() + 60_000 + 4 * TICK_SECONDS * 1000;
    while (performance.now() < deadline && ticks.some((seen, index) => seen < 3 && !over[index])) await sleep(500);
    const waitedMs = Math.round(performance.now() - opened);
    const withData = ticks.filter((seen) => seen >= 3).length;
    abort.abort();
    const results = await Promise.all(running);
    const refused = results.filter((r) => r.status !== 200);
    const checkpoints = results.map((r) => r.firstCheckpointMs).filter((ms) => ms !== null).sort((a, b) => a - b);
    const step = {
      pedidas: count,
      receberam_tres_avancos: withData,
      recusadas: refused.length,
      respostas_das_recusadas: [...new Set(refused.map((r) => `${r.status ?? 'sem resposta'}: ${r.endedBy}`))].slice(0, 5),
      primeiro_ponto_de_controle_ms: checkpoints.length
        ? { mediana: checkpoints[Math.floor(checkpoints.length / 2)], maior: checkpoints.at(-1) }
        : null,
      esperou_s: seconds(waitedMs),
    };
    note({ event: 'degrau', ...step });
    report.push(step);
    console.log(`  ${withData} de ${count} receberam o contador; ${refused.length} recusadas.`);
    await sleep(5000);
  }
  return { modo: 'conexões ao mesmo tempo', intervalo_do_contador_s: TICK_SECONDS, degraus: report };
}

const summary = {
  alvo: targetName,
  // Só o tipo do endereço: o endereço da nuvem fica em saida/medicao.json.
  endereco: url.startsWith('https://') ? 'https (Cloud Run)' : url,
  comecou: new Date().toISOString(),
  ...(mode === 'simultaneas' ? await simultaneous() : await longConnections()),
  terminou: new Date().toISOString(),
};
writeFileSync(summaryFile, `${JSON.stringify(summary, null, 2)}\n`);
console.log(JSON.stringify(summary, null, 2));
console.log(`\nAcontecimentos: ${eventsFile}\nResumo: ${summaryFile}`);
process.exit(0);
