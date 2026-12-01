// CÓDIGO DE PROVA da B3a (PLT-10), não integrar.
//
// A prova entre o app Android e o app da web, com a rede cortada por comando:
//   1. S1, do Android para a web: o Android cria um registro sem sinal, encerra e reabre, e
//      religa; o registro aparece na web com o mesmo `id` e versão 1.
//   2. S1, da web para o Android: o contrário.
//   3. S2: os dois, sem rede, trocam o mesmo campo do mesmo registro; o Android religa
//      primeiro, a web depois. Vale o valor da web, e o do Android fica guardado como conflito.
// Cada passo confere o que os dois apps mostram e o que o servidor tem.
//
// Como repetir, do zero (a saída não leva chave, senha nem sessão):
//   na raiz da cópia de trabalho:
//     pnpm install --frozen-lockfile
//     pnpm local:up --vaga 1
//     pnpm local:reset
//     docker restart supabase_edge_runtime_diariodabruta-s1   (a função volta a ler o banco novo)
//     pnpm test:s                                             (S1 e S2 com dois clientes no mesmo processo)
//   em apps/mobile:
//     node prova/montar.mjs             (app da web e APK de prova; o Android leva uns 8 min)
//     node prova/android.mjs --criar    (emulador ddb-b3a, em emulator-5580, sem janela)
//     node prova/provar.mjs             (esta prova, uns 2 min)
//   ao terminar:
//     node prova/android.mjs --apagar
//     pnpm local:down --apagar-dados    (na raiz)
// Portas da prova, além das da vaga 1: 56491 a 56494.
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { signIn } from '../../../e2e/support/ambiente.ts';
import {
  createTestVehicle,
  removeTestVehicle,
  serverRecordCount,
  serverRecordEdits,
  serverRecords,
} from '../../../e2e/support/cenario.ts';
import { loadLocal, outDir, ports } from './ambiente.mjs';
import { android, emulatorOnline } from './android.mjs';
import { openBrowser, serveStatic } from './navegador.mjs';
import { Relay } from './repasse.mjs';

const WAIT_MS = 90_000;

async function until(what, check) {
  const deadline = Date.now() + WAIT_MS;
  let last;
  for (;;) {
    try {
      const value = await check();
      if (value) return value;
    } catch (error) {
      last = error;
    }
    if (Date.now() > deadline) {
      throw new Error(`Não aconteceu em ${WAIT_MS / 1000} s: ${what}.${last ? ` Último erro: ${last.message}` : ''}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
}

/** O estado que o app mostra, ou null se a tela ainda não abriu o banco local. */
async function state(client) {
  const text = await client.text('estado');
  if (text === null || text === '') return null;
  try {
    return JSON.parse(text);
  } catch {
    // A tela foi lida no meio de uma troca: a próxima leitura vem inteira.
    return null;
  }
}

const record = (snapshot, id) => snapshot?.registros.find((row) => row.id === id) ?? null;

// Cada linha traz o tempo que o passo levou, contado do passo anterior, com o comando de
// cortar ou religar a rede incluído: é a medição da prova.
let mark = performance.now();

function step(title) {
  console.log(`\n${title}`);
  mark = performance.now();
}

function ok(text) {
  const now = performance.now();
  console.log(`  ok  ${text}  [${((now - mark) / 1000).toFixed(1)} s]`);
  mark = now;
}

/**
 * S1 entre dois apps: `from` cria sem rede, encerra e reabre, religa; o registro chega a `to`.
 * Devolve o `id` do registro.
 */
async function s1(from, to, vehicleId, text) {
  const before = serverRecordCount(vehicleId);
  const known = new Set((await state(from)).registros.map((row) => row.id));

  await from.cutNetwork();
  await until(`${from.name} ficar sem sinal`, async () => (await state(from))?.conectado === false);
  ok(`${from.name} sem sinal`);

  await from.type('texto', text);
  await from.click('criar');
  const created = await until(`o registro aparecer no ${from.name}`, async () => {
    const snapshot = await state(from);
    const row = snapshot?.registros.find((item) => !known.has(item.id) && item.texto === text);
    return row && snapshot.pendentes === 1 ? row : null;
  });
  assert.equal(created.versao, null, 'o registro ainda não tem versão do servidor');
  assert.equal(serverRecordCount(vehicleId), before, 'nada chegou ao servidor sem rede');
  ok(`${from.name} criou o registro ${created.id} no banco local; 1 na fila; servidor sem a linha`);

  await from.reopen();
  await until(`o ${from.name} reabrir com o registro e a fila`, async () => {
    const snapshot = await state(from);
    return snapshot !== null && record(snapshot, created.id)?.texto === text && snapshot.pendentes === 1;
  });
  assert.equal((await state(from)).entregas.length, 0, 'app recém-aberto, nenhuma entrega ainda');
  assert.equal(serverRecordCount(vehicleId), before, 'nada chegou ao servidor sem rede');
  assert.equal(record(await state(to), created.id), null, `o registro não está no ${to.name}`);
  ok(`${from.name} encerrado e reaberto sem sinal: registro e fila continuam lá`);

  await from.restoreNetwork();
  await until(`a fila do ${from.name} esvaziar`, async () => {
    const snapshot = await state(from);
    return snapshot?.pendentes === 0 && record(snapshot, created.id)?.versao === 1;
  });
  const deliveries = (await state(from)).entregas;
  assert.equal(deliveries.length, 1, 'a operação subiu uma vez');
  assert.deepEqual(
    { status: deliveries[0].status, error_code: deliveries[0].error_code, row_version: deliveries[0].row_version },
    { status: 'applied', error_code: null, row_version: 1 },
  );
  ok(`${from.name} religou: a operação subiu uma vez por sync_apply (applied, versão 1)`);

  await until(`o registro chegar ao ${to.name}`, async () => record(await state(to), created.id)?.versao === 1);
  assert.equal(record(await state(to), created.id).texto, text);
  assert.deepEqual(serverRecords(created.id), [{ id: created.id, row_version: 1, item_text: text }]);
  assert.equal(serverRecordCount(vehicleId), before + 1, 'uma linha nova no servidor, e só uma');
  ok(`${to.name} mostra o registro com o mesmo id e versão 1; o servidor tem uma linha só`);
  return created.id;
}

/** S2: `a` e `b` trocam o mesmo campo sem rede; `a` religa primeiro. */
async function s2(a, b, recordId, original, textA, textB) {
  await a.cutNetwork();
  await b.cutNetwork();
  for (const client of [a, b]) {
    await until(`${client.name} ficar sem sinal`, async () => (await state(client))?.conectado === false);
  }
  ok(`${a.name} e ${b.name} sem sinal`);

  for (const [client, text] of [
    [a, textA],
    [b, textB],
  ]) {
    await client.type('texto', text);
    await client.click(`editar-${recordId}`);
    await until(`o ${client.name} guardar a troca`, async () => {
      const snapshot = await state(client);
      return record(snapshot, recordId)?.texto === text && snapshot.pendentes === 1;
    });
  }
  assert.deepEqual(serverRecords(recordId), [{ id: recordId, row_version: 1, item_text: original }]);
  ok(`cada um trocou o texto no banco local (${a.name}: "${textA}", ${b.name}: "${textB}"); servidor intacto`);

  await a.restoreNetwork();
  await until(`a fila do ${a.name} esvaziar`, async () => (await state(a))?.pendentes === 0);
  assert.deepEqual(serverRecords(recordId), [{ id: recordId, row_version: 2, item_text: textA }]);
  const waiting = await state(b);
  assert.equal(record(waiting, recordId).texto, textB);
  assert.equal(waiting.pendentes, 1);
  ok(`${a.name} religou primeiro: o servidor ficou com "${textA}" na versão 2; ${b.name} segue sem rede`);

  await b.restoreNetwork();
  await until(`a fila do ${b.name} esvaziar`, async () => (await state(b))?.pendentes === 0);
  assert.deepEqual(serverRecords(recordId), [{ id: recordId, row_version: 3, item_text: textB }]);
  ok(`${b.name} religou depois: vale "${textB}", versão 3`);

  const conflict = { item_text: { lost: textA, kept: textB } };
  const conflicts = serverRecordEdits(recordId).filter((row) => row.kind === 'conflict');
  assert.equal(conflicts.length, 1);
  assert.deepEqual(conflicts[0].changes, conflict);
  for (const client of [a, b]) {
    await until(`o ${client.name} mostrar o valor final e o conflito`, async () => {
      const snapshot = await state(client);
      const row = record(snapshot, recordId);
      return row?.versao === 3 && row.texto === textB && snapshot.conflitos.some((item) => item.registro === recordId);
    });
    const shown = (await state(client)).conflitos.filter((item) => item.registro === recordId);
    assert.deepEqual(shown, [{ registro: recordId, mudancas: conflict }]);
  }
  ok(`os dois mostram "${textB}" e o conflito guardado: perdeu "${textA}", ficou "${textB}"`);
}

const env = loadLocal();
const p = ports(env);
if (!emulatorOnline()) {
  console.error('O emulador da prova não está no ar. Rode `node prova/android.mjs --criar` (ou `--ligar`).');
  process.exit(1);
}

const owner = await signIn('marcos');
const vehicleId = createTestVehicle(owner);
const apiRelay = new Relay(p.webApi, p.api);
const syncRelay = new Relay(p.webSync, p.sync);
let site = null;
let page = null;
let failed = false;

try {
  await apiRelay.start();
  await syncRelay.start();
  // O servidor do app da web não passa pelos repasses: ele faz o papel do app já instalado.
  site = await serveStatic(join(outDir, 'web'), p.webApp);
  page = await openBrowser(p.browser);
  const appUrl = `http://127.0.0.1:${p.webApp}/`;

  const web = {
    name: 'Web',
    text: page.text,
    type: page.type,
    click: page.click,
    async cutNetwork() {
      apiRelay.cut();
      syncRelay.cut();
    },
    async restoreNetwork() {
      apiRelay.restore();
      syncRelay.restore();
    },
    /** Recarregar a página encerra o app e abre de novo; o banco local fica no navegador. */
    reopen: () => page.goto(appUrl),
  };

  step('Preparo: veículo de teste no servidor, app instalado no Android, app aberto na web');
  await android.restoreNetwork();
  android.install(join(outDir, 'prova-b3a.apk'));
  android.open();
  await page.goto(appUrl);
  for (const client of [android, web]) {
    await until(`o ${client.name} sincronizar o veículo de teste`, async () => {
      const snapshot = await state(client);
      if (snapshot?.veiculo && snapshot.veiculo !== vehicleId) {
        throw new Error('A conta de teste tem outro veículo. Rode `pnpm local:reset` e tente de novo.');
      }
      return snapshot?.conectado === true && snapshot.veiculo === vehicleId;
    });
    ok(`${client.name} com sinal e com o veículo de teste`);
  }

  step('1. S1, do Android para a web');
  const first = await s1(android, web, vehicleId, 'criado-no-android');

  step('2. S1, da web para o Android');
  await s1(web, android, vehicleId, 'criado-na-web');

  step('3. S2: os dois trocam o mesmo campo sem rede; o Android religa primeiro');
  await s2(android, web, first, 'criado-no-android', 'valor-do-android', 'valor-da-web');

  assert.equal((await state(android)).recusadas, 0);
  assert.equal((await state(web)).recusadas, 0);
  console.log('\nPROVA PASSOU: S1 nas duas direções e S2, entre o app Android e o app da web.');
} catch (error) {
  failed = true;
  console.error(`\nPROVA FALHOU: ${error.message}`);
  if (page !== null && page.consoleLines.length > 0) {
    console.error('Avisos e erros da página da web:');
    // Com a rede cortada, "Failed to fetch" é esperado: é a sincronização tentando de novo.
    for (const line of page.consoleLines.slice(-5)) console.error(`  ${line.split('\n')[0]}`);
  }
} finally {
  await android.restoreNetwork().catch(() => undefined);
  await page?.close().catch(() => undefined);
  await site?.stop();
  await apiRelay.stop();
  await syncRelay.stop();
  removeTestVehicle(vehicleId);
}
process.exit(failed ? 1 : 0);
