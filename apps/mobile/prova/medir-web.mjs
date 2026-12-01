// Prova B3b (descartável): mede o banco local na web, num navegador de verdade.
//
// Antes: `pnpm prova:exportar` (gera dist/). Depois, em apps/mobile:
//   node prova/medir-web.mjs                         os cenários padrão, no Chrome instalado
//   node prova/medir-web.mjs --cenarios basico,abas  só alguns
//   node prova/medir-web.mjs --vfs IDBBatchAtomicVFS,OPFSCoopSyncVFS
//   node prova/medir-web.mjs --navegador msedge | firefox | webkit
//   node prova/medir-web.mjs --rodadas 3             repetições do cenário basico
//   node prova/medir-web.mjs --visivel               mostra as janelas
// Cenários padrão: basico, tela, cifra, chave, abas, sair, chavedisco. Fora do padrão: sinc, que
// precisa do ambiente local no ar (`pnpm local:up --vaga 2`, na raiz).
// Firefox e WebKit são as versões de teste do Playwright: baixe com `pnpm prova:navegadores`.
// O resultado sai na tela e em .medicoes/<navegador>-<cenários>.json. Nenhuma chave, senha ou
// sessão é impressa nem gravada.
//
// O cenário `abas` abre três abas no mesmo instante com o banco ainda por criar, três vezes:
// com o SDK puro cifrado, com o SDK puro sem cifra e com a trava de abertura (`trava=1`, em
// src/prova/banco.web.ts). O resto do cenário roda com a trava ligada.
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { servir } from './servir.mjs';

const AQUI = fileURLToPath(new URL('.', import.meta.url));
const SAIDA = resolve(AQUI, '..', '.medicoes');
const PORTA = 8097;
const BASE = `http://127.0.0.1:${PORTA}`;
const MARCADOR = 'MARCADOR-B3B-TEXTO-CLARO-7f3a';
const CABECALHO = 'SQLite format 3';

function opcao(nome, padrao) {
  const i = process.argv.indexOf(`--${nome}`);
  return i > 0 ? process.argv[i + 1] : padrao;
}
const NAVEGADOR = opcao('navegador', 'chrome');
const CENARIOS = opcao('cenarios', 'basico,tela,cifra,chave,abas,sair,chavedisco').split(',');
const VFS = opcao('vfs', 'IDBBatchAtomicVFS,OPFSCoopSyncVFS,OPFSWriteAheadVFS,SimpleOpfsVFS').split(',');
const RODADAS = Number(opcao('rodadas', '3'));
const VISIVEL = process.argv.includes('--visivel');
const ESPERA = 30_000;

if (NAVEGADOR === 'firefox' || NAVEGADOR === 'webkit') {
  process.env.PLAYWRIGHT_BROWSERS_PATH ??= resolve(AQUI, '..', '.navegadores');
}
// Só depois de apontar a pasta dos navegadores de teste: a biblioteca lê a variável ao carregar.
const { chromium, firefox, webkit } = await import('playwright-core');

const motor = NAVEGADOR === 'firefox' ? firefox : NAVEGADOR === 'webkit' ? webkit : chromium;
const opcoesDeAbertura = {
  headless: !VISIVEL,
  ...(NAVEGADOR === 'chrome' || NAVEGADOR === 'msedge' ? { channel: NAVEGADOR } : {}),
};
const EH_CHROMIUM = motor === chromium;

const mediana = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  return s.length === 0 ? null : s[Math.floor(s.length / 2)];
};
const ms = (x) => (x === null || x === undefined ? null : Math.round(x * 10) / 10);
const pausa = (t) => new Promise((r) => setTimeout(r, t));
/** Espera a promessa até o prazo; se não voltar, devolve o texto de aviso. */
const comPrazo = (promessa, prazo, aviso) =>
  Promise.race([promessa, pausa(prazo).then(() => aviso)]);

function endereco(parametros) {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(parametros)) if (v !== undefined && v !== null) q.set(k, String(v));
  return `${BASE}/?${q}`;
}

/** Abre a tela de prova numa aba nova e espera ela ficar pronta, falhar ou travar. */
async function abrir(contexto, parametros, { espera = ESPERA } = {}) {
  const pagina = await contexto.newPage();
  const erros = [];
  pagina.on('pageerror', (e) => erros.push(String(e.message).slice(0, 300)));
  pagina.on('console', (m) => {
    if (m.type() === 'error') erros.push(m.text().slice(0, 300));
  });
  const t0 = Date.now();
  await pagina.goto(endereco(parametros));
  const estado = await Promise.race([
    pagina.getByTestId('total').waitFor({ timeout: espera }).then(() => 'pronta'),
    pagina.getByTestId('erro').waitFor({ timeout: espera }).then(() => 'erro'),
  ]).catch(() => 'travou');
  const prontaMs = Date.now() - t0;
  let mensagem;
  if (estado === 'erro') mensagem = (await pagina.getByTestId('erro').textContent())?.slice(0, 300);
  return { pagina, estado, prontaMs, mensagem, erros };
}

// Direto do banco: o número da tela começa em 0 até a primeira consulta voltar.
const total = (pagina) => pagina.evaluate(async () => (await globalThis.__prova.db.get('SELECT count(*) AS n FROM prova_nota')).n);

async function esperarTotal(pagina, alvo, espera = 15_000) {
  try {
    await pagina.waitForFunction(
      (n) => document.querySelector('[data-testid="total"]')?.textContent === String(n),
      alvo,
      { timeout: espera },
    );
    return true;
  } catch {
    return false;
  }
}

const tempos = (pagina) =>
  pagina.evaluate(() => ({ chave: globalThis.__prova.tempoChaveMs, abrir: globalThis.__prova.tempoAbrirMs }));

/** Grava `n` notas, cada uma na sua transação. Devolve o tempo e os erros, sem lançar. */
function gravarSoltas(pagina, n, texto = 'solta') {
  return pagina.evaluate(
    async ([quantas, base]) => {
      const { db, origem } = globalThis.__prova;
      const t0 = performance.now();
      let erros = 0;
      let primeiroErro;
      for (let i = 0; i < quantas; i++) {
        try {
          await db.execute('INSERT INTO prova_nota (id, texto, origem, criado_em) VALUES (uuid(), ?, ?, ?)', [
            `${base} ${i}`,
            origem,
            new Date().toISOString(),
          ]);
        } catch (e) {
          erros++;
          primeiroErro ??= String(e?.message ?? e).slice(0, 200);
        }
      }
      return { ms: performance.now() - t0, erros, primeiroErro };
    },
    [n, texto],
  );
}

function gravarJuntas(pagina, n, texto = 'junta') {
  return pagina.evaluate(
    async ([quantas, base]) => {
      const { db, origem } = globalThis.__prova;
      const t0 = performance.now();
      await db.writeTransaction(async (tx) => {
        for (let i = 0; i < quantas; i++) {
          await tx.execute('INSERT INTO prova_nota (id, texto, origem, criado_em) VALUES (uuid(), ?, ?, ?)', [
            `${base} ${i}`,
            origem,
            new Date().toISOString(),
          ]);
        }
      });
      return performance.now() - t0;
    },
    [n, texto],
  );
}

/** Sai do app sem fechar a aba: derruba os workers e deixa uma página vazia da mesma origem. */
async function esvaziar(pagina) {
  await pagina.goto(`${BASE}/vazio.html`);
  await pausa(300);
}

/** Lê tudo o que o navegador guardou para a origem e procura o texto claro e o cabeçalho do SQLite. */
function varrerArmazenamento(pagina) {
  return pagina.evaluate(
    async ([marcador, cabecalho]) => {
      const alvoM = new TextEncoder().encode(marcador);
      const alvoC = new TextEncoder().encode(cabecalho);
      const contem = (bytes, alvo) => {
        fora: for (let i = 0; i + alvo.length <= bytes.length; i++) {
          for (let j = 0; j < alvo.length; j++) if (bytes[i + j] !== alvo[j]) continue fora;
          return true;
        }
        return false;
      };
      const r = { idb: [], opfs: [], bytes: 0, achouMarcador: false, achouCabecalho: false, erros: [] };
      const olhar = (bytes) => {
        r.bytes += bytes.length;
        if (!r.achouMarcador && contem(bytes, alvoM)) r.achouMarcador = true;
        if (!r.achouCabecalho && contem(bytes, alvoC)) r.achouCabecalho = true;
      };
      const andar = (valor, fundo = 0) => {
        if (valor === null || valor === undefined || fundo > 6) return;
        if (valor instanceof ArrayBuffer) olhar(new Uint8Array(valor));
        else if (ArrayBuffer.isView(valor)) olhar(new Uint8Array(valor.buffer, valor.byteOffset, valor.byteLength));
        else if (typeof valor === 'string') olhar(new TextEncoder().encode(valor));
        else if (Array.isArray(valor)) for (const v of valor) andar(v, fundo + 1);
        else if (typeof valor === 'object' && !(valor instanceof CryptoKey))
          for (const v of Object.values(valor)) andar(v, fundo + 1);
      };

      const bancos = indexedDB.databases ? await indexedDB.databases() : [];
      for (const { name } of bancos) {
        const idb = await new Promise((ok, falha) => {
          const req = indexedDB.open(name);
          req.onsuccess = () => ok(req.result);
          req.onerror = () => falha(req.error);
        });
        let registros = 0;
        for (const gaveta of Array.from(idb.objectStoreNames)) {
          await new Promise((ok, falha) => {
            const cursor = idb.transaction(gaveta, 'readonly').objectStore(gaveta).openCursor();
            cursor.onerror = () => falha(cursor.error);
            cursor.onsuccess = () => {
              const c = cursor.result;
              if (!c) return ok();
              registros++;
              andar(c.key);
              andar(c.value);
              c.continue();
            };
          });
        }
        r.idb.push({ nome: name, gavetas: Array.from(idb.objectStoreNames), registros });
        idb.close();
      }

      const pasta = async (dir, caminho) => {
        for await (const [nome, item] of dir.entries()) {
          if (item.kind === 'directory') await pasta(item, `${caminho}${nome}/`);
          else {
            try {
              const arquivo = await item.getFile();
              olhar(new Uint8Array(await arquivo.arrayBuffer()));
              r.opfs.push({ nome: `${caminho}${nome}`, bytes: arquivo.size });
            } catch (e) {
              r.erros.push(`${caminho}${nome}: ${e?.name ?? e}`);
            }
          }
        }
      };
      try {
        await pasta(await navigator.storage.getDirectory(), '/');
      } catch (e) {
        r.erros.push(`opfs: ${e?.name ?? e}`);
      }
      return r;
    },
    [MARCADOR, CABECALHO],
  );
}

/** Procura uma sequência de bytes em todos os arquivos de uma pasta do disco. */
function procurarNoDisco(pasta, alvos, filtro = () => true) {
  const achou = Object.fromEntries(Object.keys(alvos).map((k) => [k, false]));
  let arquivos = 0;
  let bytes = 0;
  const andar = (dir) => {
    for (const nome of readdirSync(dir)) {
      const caminho = join(dir, nome);
      let info;
      try {
        info = statSync(caminho);
      } catch {
        continue;
      }
      if (info.isDirectory()) andar(caminho);
      else if (info.size <= 64 * 1024 * 1024 && filtro(caminho)) {
        let conteudo;
        try {
          conteudo = readFileSync(caminho);
        } catch {
          continue;
        }
        arquivos++;
        bytes += conteudo.length;
        for (const [k, alvo] of Object.entries(alvos)) if (!achou[k] && conteudo.includes(alvo)) achou[k] = true;
      }
    }
  };
  andar(pasta);
  return { arquivos, bytes, ...achou };
}

async function alvosDoNavegador(contexto, pagina) {
  if (!EH_CHROMIUM) return null;
  const cdp = await contexto.newCDPSession(pagina);
  const { targetInfos } = await cdp.send('Target.getTargets');
  await cdp.detach();
  const conta = (tipo) => targetInfos.filter((t) => t.type === tipo).length;
  return { workersCompartilhados: conta('shared_worker'), workersDedicados: conta('worker') };
}

const travas = (pagina) =>
  pagina.evaluate(async () => {
    const q = await navigator.locks.query();
    return { seguradas: (q.held ?? []).map((l) => l.name).sort(), naFila: (q.pending ?? []).length };
  });

// ---------------------------------------------------------------------------------------
// Cenários
// ---------------------------------------------------------------------------------------

/** Abre, grava pela tela, lê pela tela, mede carga e confere que o dado fica depois de recarregar. */
async function cenarioBasico(navegador, vfs, cifra) {
  const rodadas = [];
  for (let r = 0; r < RODADAS; r++) {
    const contexto = await navegador.newContext();
    const res = {};
    try {
      const a = await abrir(contexto, { vfs, cifra, banco: 'basico' });
      res.estado = a.estado;
      if (a.estado !== 'pronta') {
        res.mensagem = a.mensagem ?? a.erros[0];
        rodadas.push(res);
        continue;
      }
      res.frioProntaMs = a.prontaMs;
      const t = await tempos(a.pagina);
      res.frioChaveMs = t.chave;
      res.frioAbrirMs = t.abrir;

      // Pela tela, como uma pessoa faria.
      await a.pagina.getByTestId('campo').fill('primeira nota');
      await a.pagina.getByTestId('gravar').click();
      res.gravouPelaTela = await esperarTotal(a.pagina, 1);
      res.leuPelaTela = (await a.pagina.getByTestId('nota').first().textContent())?.includes('primeira nota') ?? false;

      res.mil1TransacaoMs = await gravarJuntas(a.pagina, 1000);
      const soltas = await gravarSoltas(a.pagina, 100);
      res.cem100TransacoesMs = soltas.ms;
      res.errosGravando = soltas.erros;
      res.lerTudoMs = await a.pagina.evaluate(async () => {
        const t0 = performance.now();
        const linhas = await globalThis.__prova.db.getAll('SELECT * FROM prova_nota');
        return { ms: performance.now() - t0, linhas: linhas.length };
      });
      res.buscaMs = await a.pagina.evaluate(async () => {
        const t0 = performance.now();
        await globalThis.__prova.db.getAll("SELECT * FROM prova_nota WHERE texto LIKE '%junta 99%'");
        return performance.now() - t0;
      });

      const t0 = Date.now();
      await a.pagina.reload();
      await a.pagina.getByTestId('total').waitFor({ timeout: ESPERA });
      res.mornoProntaMs = Date.now() - t0;
      const t2 = await tempos(a.pagina);
      res.mornoChaveMs = t2.chave;
      res.mornoAbrirMs = t2.abrir;
      res.ficouDepoisDeRecarregar = await esperarTotal(a.pagina, 1101);
      res.errosDeConsole = a.erros.slice(0, 3);
    } catch (e) {
      res.falha = String(e?.message ?? e).slice(0, 300);
    } finally {
      await contexto.close();
    }
    rodadas.push(res);
  }
  const boas = rodadas.filter((x) => x.estado === 'pronta' && !x.falha);
  const med = (campo) => ms(mediana(boas.map((x) => x[campo]).filter((v) => typeof v === 'number')));
  return {
    vfs,
    cifra,
    rodadas: rodadas.length,
    rodadasBoas: boas.length,
    problema: rodadas.find((x) => x.estado !== 'pronta' || x.falha) ?? null,
    gravouPelaTela: boas.length > 0 && boas.every((x) => x.gravouPelaTela),
    leuPelaTela: boas.length > 0 && boas.every((x) => x.leuPelaTela),
    ficouDepoisDeRecarregar: boas.length > 0 && boas.every((x) => x.ficouDepoisDeRecarregar),
    frioProntaMs: med('frioProntaMs'),
    frioChaveMs: med('frioChaveMs'),
    frioAbrirMs: med('frioAbrirMs'),
    mornoProntaMs: med('mornoProntaMs'),
    mornoChaveMs: med('mornoChaveMs'),
    mornoAbrirMs: med('mornoAbrirMs'),
    mil1TransacaoMs: med('mil1TransacaoMs'),
    cem100TransacoesMs: med('cem100TransacoesMs'),
    lerTudoMs: ms(mediana(boas.map((x) => x.lerTudoMs?.ms).filter((v) => typeof v === 'number'))),
    buscaMs: med('buscaMs'),
    errosDeConsole: boas.flatMap((x) => x.errosDeConsole ?? []).slice(0, 3),
  };
}

/** O botão "Medir" da própria tela: o mesmo código e o mesmo toque que o roteiro do Android usa. */
async function cenarioTela(navegador, vfs) {
  const rodadas = [];
  for (let r = 0; r < RODADAS; r++) {
    const contexto = await navegador.newContext();
    try {
      const a = await abrir(contexto, { vfs, cifra: 1, banco: 'tela' });
      if (a.estado !== 'pronta') {
        rodadas.push({ estado: a.estado, mensagem: a.mensagem ?? a.erros[0] });
        continue;
      }
      const frio = await tempos(a.pagina);
      await a.pagina.getByTestId('medir').click();
      await a.pagina.waitForFunction(
        () => document.querySelector('[data-testid="medicao"]')?.textContent?.startsWith('mil='),
        null,
        { timeout: 120_000 },
      );
      const texto = await a.pagina.getByTestId('medicao').textContent();
      const medicao = Object.fromEntries([...texto.matchAll(/(\w+)=(\d+)/g)].map((x) => [x[1], Number(x[2])]));
      await a.pagina.reload();
      await a.pagina.getByTestId('total').waitFor({ timeout: ESPERA });
      const morno = await tempos(a.pagina);
      rodadas.push({ estado: 'pronta', frio, morno, medicao, ficou: await esperarTotal(a.pagina, 1100) });
    } catch (e) {
      rodadas.push({ estado: 'falha', mensagem: String(e?.message ?? e).slice(0, 300) });
    } finally {
      await contexto.close();
    }
  }
  const boas = rodadas.filter((x) => x.estado === 'pronta');
  const med = (f) => ms(mediana(boas.map(f).filter((v) => typeof v === 'number')));
  return {
    vfs,
    cifra: 1,
    rodadasBoas: boas.length,
    problema: rodadas.find((x) => x.estado !== 'pronta') ?? null,
    frioChaveMs: med((x) => x.frio.chave),
    frioAbrirMs: med((x) => x.frio.abrir),
    mornoChaveMs: med((x) => x.morno.chave),
    mornoAbrirMs: med((x) => x.morno.abrir),
    mil1TransacaoMs: med((x) => x.medicao.mil),
    cem100TransacoesMs: med((x) => x.medicao.cem),
    lerTudoMs: med((x) => x.medicao.ler),
    buscaMs: med((x) => x.medicao.busca),
    linhasLidas: med((x) => x.medicao.linhas),
    ficouDepoisDeRecarregar: boas.length > 0 && boas.every((x) => x.ficou),
  };
}

/** O que fica guardado: com cifra o texto não pode aparecer; sem cifra tem de aparecer (controle). */
async function cenarioCifra(vfs, cifra) {
  const perfil = mkdtempSync(join(SAIDA, 'perfil-'));
  const res = { vfs, cifra };
  let contexto;
  try {
    contexto = await motor.launchPersistentContext(perfil, opcoesDeAbertura);
    const a = await abrir(contexto, { vfs, cifra, banco: 'cifra' });
    res.estado = a.estado;
    if (a.estado !== 'pronta') {
      res.mensagem = a.mensagem ?? a.erros[0];
      return res;
    }
    await a.pagina.getByTestId('campo').fill(MARCADOR);
    await a.pagina.getByTestId('gravar').click();
    await esperarTotal(a.pagina, 1);
    await gravarJuntas(a.pagina, 200, MARCADOR);
    await esvaziar(a.pagina);
    const v = await varrerArmazenamento(a.pagina);
    res.naPagina = {
      bytesLidos: v.bytes,
      bancosIndexedDB: v.idb.map((b) => `${b.nome} (${b.registros})`),
      arquivosOPFS: v.opfs.map((f) => `${f.nome} (${f.bytes})`),
      achouTextoClaro: v.achouMarcador,
      achouCabecalhoSQLite: v.achouCabecalho,
      erros: v.erros,
    };
  } catch (e) {
    res.falha = String(e?.message ?? e).slice(0, 300);
  } finally {
    await contexto?.close();
  }
  try {
    await pausa(500);
    // O texto claro é procurado no perfil inteiro. O cabeçalho do SQLite, só nas pastas de
    // armazenamento do site: o próprio navegador guarda bancos SQLite dele no perfil.
    const d = procurarNoDisco(perfil, { textoClaro: Buffer.from(MARCADOR, 'utf8') });
    const c = procurarNoDisco(perfil, { cabecalho: Buffer.from(CABECALHO, 'utf8') }, (caminho) => /IndexedDB|File System|storage[\\/]default/i.test(caminho));
    res.noDisco = {
      arquivos: d.arquivos,
      bytes: d.bytes,
      achouTextoClaro: d.textoClaro,
      arquivosDoSite: c.arquivos,
      achouCabecalhoSQLiteNosArquivosDoSite: c.cabecalho,
    };
  } catch (e) {
    res.noDisco = { falha: String(e?.message ?? e).slice(0, 200) };
  }
  rmSync(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
  return res;
}

/** Chave errada, chave faltando e chave sobrando: o que a pessoa vê e se o dado sobrevive. */
async function cenarioChave(navegador, vfs) {
  const res = { vfs };
  const resumo = (a) => ({ estado: a.estado, mensagem: a.mensagem ?? null, prontaMs: a.prontaMs });
  let contexto = await navegador.newContext();
  try {
    const a = await abrir(contexto, { vfs, cifra: 1, banco: 'chave' });
    if (a.estado !== 'pronta') return { ...res, cifradoNaoAbriu: resumo(a) };
    await gravarJuntas(a.pagina, 5);
    await a.pagina.close();

    const errada = await abrir(contexto, { vfs, cifra: 'errada', banco: 'chave' }, { espera: 15_000 });
    res.cifradoComChaveErrada = resumo(errada);
    await errada.pagina.close();

    const sem = await abrir(contexto, { vfs, cifra: 0, banco: 'chave' }, { espera: 15_000 });
    res.cifradoSemChave = resumo(sem);
    await sem.pagina.close();

    const certa = await abrir(contexto, { vfs, cifra: 1, banco: 'chave' });
    res.depoisChaveCerta = { ...resumo(certa), total: certa.estado === 'pronta' ? await total(certa.pagina) : null };
    await certa.pagina.close();
  } catch (e) {
    res.falha = String(e?.message ?? e).slice(0, 300);
  } finally {
    await contexto.close();
  }

  contexto = await navegador.newContext();
  try {
    const a = await abrir(contexto, { vfs, cifra: 0, banco: 'chave' });
    if (a.estado === 'pronta') {
      await gravarJuntas(a.pagina, 5);
      await a.pagina.close();
      const com = await abrir(contexto, { vfs, cifra: 1, banco: 'chave' }, { espera: 15_000 });
      res.semCifraAbertoComChave = resumo(com);
      await com.pagina.close();
    }
  } catch (e) {
    res.falha2 = String(e?.message ?? e).slice(0, 300);
  } finally {
    await contexto.close();
  }
  return res;
}

/** Várias abas no mesmo banco. `multiabas`: undefined (padrão do SDK), 1 ou 0. */
async function cenarioAbas(navegador, vfs, multiabas) {
  const res = { vfs, multiabas: multiabas ?? 'padrão' };

  // 1. Três abas abertas no mesmo instante, no primeiro uso (nem chave nem arquivo existem).
  //    Cinco tentativas de cada jeito: o SDK puro com cifra, o SDK puro sem cifra, e com cifra
  //    mais a trava de abertura (uma aba por vez). Conta quantas das 15 abas abriram, e se
  //    recarregar conserta as que falharam.
  const primeiroUso = async (extra) => {
    const r = { abasQueAbriram: 0, de: 0, mensagem: null, recargaConsertou: null };
    for (let i = 0; i < 5; i++) {
      const c = await navegador.newContext();
      try {
        const q = { vfs, banco: 'abas', multiabas, ...extra };
        const tres = await Promise.all([abrir(c, q), abrir(c, q), abrir(c, q)]);
        r.de += 3;
        r.abasQueAbriram += tres.filter((t) => t.estado === 'pronta').length;
        for (const t of tres.filter((x) => x.estado !== 'pronta')) {
          r.mensagem ??= t.estado === 'erro' ? t.mensagem : t.estado;
          await t.pagina.reload();
          const voltou = await t.pagina.getByTestId('total').waitFor({ timeout: 15_000 }).then(() => true, () => false);
          r.recargaConsertou = (r.recargaConsertou ?? true) && voltou;
        }
      } finally {
        await c.close();
      }
    }
    return r;
  };
  try {
    res.primeiroUsoJuntas = {
      cifradoSdkPuro: await primeiroUso({ cifra: 1 }),
      semCifraSdkPuro: await primeiroUso({ cifra: 0 }),
      cifradoComTravaDeAbertura: await primeiroUso({ cifra: 1, trava: 1 }),
    };
  } catch (e) {
    res.primeiroUsoJuntas = { falha: String(e?.message ?? e).slice(0, 300) };
  }

  // O resto do cenário usa a trava de abertura, para as três abas entrarem.
  const parametros = { vfs, cifra: 1, banco: 'abas', multiabas, trava: 1 };
  const contexto = await navegador.newContext();
  try {
    const juntas = await Promise.all([abrir(contexto, parametros), abrir(contexto, parametros), abrir(contexto, parametros)]);
    res.aberturaSimultanea = juntas.map((j) => j.estado + (j.mensagem ? `: ${j.mensagem}` : ''));
    if (juntas.some((j) => j.estado !== 'pronta')) {
      res.errosDeConsole = juntas.flatMap((j) => j.erros).slice(0, 4);
      return res;
    }
    const [A, B, C] = juntas.map((j) => j.pagina);
    res.alvos = await alvosDoNavegador(contexto, A);
    res.travas = await travas(A);

    // 2. A grava pela tela; B e C mostram sem recarregar.
    await A.getByTestId('campo').fill('da aba A');
    await A.getByTestId('gravar').click();
    res.outraAbaViu = (await esperarTotal(B, 1)) && (await esperarTotal(C, 1));

    // 3. Quanto demora para a outra aba mostrar (20 gravações, uma por vez).
    const atrasos = [];
    for (let i = 0; i < 20; i++) {
      const alvo = 2 + i;
      const viu = B.evaluate(
        (n) =>
          new Promise((ok) => {
            const no = document.querySelector('[data-testid="total"]');
            const confere = () => {
              if (no.textContent === String(n)) {
                observador.disconnect();
                ok(performance.timeOrigin + performance.now());
              }
            };
            const observador = new MutationObserver(confere);
            observador.observe(no, { childList: true, characterData: true, subtree: true });
            confere();
          }),
        alvo,
      );
      const gravou = await A.evaluate(async () => {
        const { db, origem } = globalThis.__prova;
        const t0 = performance.timeOrigin + performance.now();
        await db.execute('INSERT INTO prova_nota (id, texto, origem, criado_em) VALUES (uuid(), ?, ?, ?)', [
          'atraso',
          origem,
          new Date().toISOString(),
        ]);
        return t0;
      });
      const quando = await Promise.race([viu, pausa(10_000).then(() => null)]);
      if (quando === null) {
        res.atrasoFalhou = `a aba B não mostrou a gravação ${i + 1} em 10 s`;
        break;
      }
      atrasos.push(quando - gravou);
    }
    res.atrasoEntreAbasMs = { mediana: ms(mediana(atrasos)), maior: ms(Math.max(...atrasos)), medidas: atrasos.length };
    const base = await total(A);

    // 4. As três abas gravando ao mesmo tempo, 200 notas cada, uma transação por nota.
    const t0 = Date.now();
    const disputas = await Promise.all([gravarSoltas(A, 200, 'A'), gravarSoltas(B, 200, 'B'), gravarSoltas(C, 200, 'C')]);
    res.disputa = {
      ms: Date.now() - t0,
      erros: disputas.map((d) => d.erros),
      primeiroErro: disputas.find((d) => d.primeiroErro)?.primeiroErro ?? null,
      totalEsperado: base + 600,
      todasChegaram: (await Promise.all([A, B, C].map((p) => esperarTotal(p, base + 600)))).every(Boolean),
      totais: await Promise.all([A, B, C].map(total)),
    };

    // 5. A segura uma transação de escrita por 2 s; B tenta gravar no meio.
    const longa = A.evaluate(async () => {
      const { db, origem } = globalThis.__prova;
      await db.writeTransaction(async (tx) => {
        await tx.execute('INSERT INTO prova_nota (id, texto, origem, criado_em) VALUES (uuid(), ?, ?, ?)', ['longa 1', origem, '']);
        await new Promise((r) => setTimeout(r, 2000));
        await tx.execute('INSERT INTO prova_nota (id, texto, origem, criado_em) VALUES (uuid(), ?, ?, ?)', ['longa 2', origem, '']);
      });
    });
    await pausa(300);
    const noMeio = await gravarSoltas(B, 1, 'no meio');
    await longa;
    res.transacaoLonga = { outraAbaEsperouMs: ms(noMeio.ms), erros: noMeio.erros, primeiroErro: noMeio.primeiroErro ?? null };
    const depois = base + 603;
    res.transacaoLonga.todasChegaram = (await Promise.all([A, B, C].map((p) => esperarTotal(p, depois)))).every(Boolean);

    // 6. Fecha a primeira aba; as outras continuam; uma aba nova vê tudo.
    await A.close();
    await pausa(500);
    const semA = await gravarSoltas(B, 10, 'sem A');
    res.fechouPrimeiraAba = {
      outraGravou: semA.erros === 0,
      primeiroErro: semA.primeiroErro ?? null,
      gravarDezMs: ms(semA.ms),
      terceiraViu: await esperarTotal(C, depois + 10),
    };
    const D = await abrir(contexto, parametros);
    res.fechouPrimeiraAba.abaNova = D.estado;
    res.fechouPrimeiraAba.abaNovaTotal = D.estado === 'pronta' ? await total(D.pagina) : null;
    res.fechouPrimeiraAba.totalEsperado = depois + 10;

    // 7. Recarrega uma aba enquanto a outra grava.
    const gravando = gravarSoltas(B, 200, 'recarga');
    await pausa(100);
    await C.reload();
    const voltou = await C.getByTestId('total').waitFor({ timeout: ESPERA }).then(() => true, () => false);
    const g = await gravando;
    res.recarregouDuranteGravacao = {
      voltou,
      errosDeQuemGravava: g.erros,
      primeiroErro: g.primeiroErro ?? null,
      todasChegaram: voltou && (await esperarTotal(C, depois + 210)) && (await esperarTotal(B, depois + 210)),
    };
    res.integridade = await B.evaluate(async () => (await globalThis.__prova.db.get('PRAGMA integrity_check')).integrity_check);
    res.errosDeConsole = juntas.flatMap((j) => j.erros).slice(0, 4);
  } catch (e) {
    res.falha = String(e?.message ?? e).slice(0, 300);
  } finally {
    await contexto.close();
  }
  return res;
}

/** Sair da conta: limpar as tabelas, apagar os arquivos e o que acontece se só a chave some. */
async function cenarioSair(navegador, vfs) {
  const res = { vfs };
  const parametros = { vfs, cifra: 1, banco: 'sair' };
  const apagarTudo = (pagina) =>
    pagina.evaluate(async () => {
      const r = { idb: [], opfs: [], ms: 0 };
      const t0 = performance.now();
      for (const { name } of await indexedDB.databases()) {
        r.idb.push(
          await new Promise((ok) => {
            const req = indexedDB.deleteDatabase(name);
            const relogio = setTimeout(() => ok(`${name}: não apagou em 5 s`), 5000);
            req.onsuccess = () => (clearTimeout(relogio), ok(`${name}: apagado`));
            req.onerror = () => (clearTimeout(relogio), ok(`${name}: erro ${req.error?.name}`));
            req.onblocked = () => r.idb.push(`${name}: bloqueado por outra aba`);
          }),
        );
      }
      try {
        const raiz = await navigator.storage.getDirectory();
        for await (const [nome] of raiz.entries()) {
          try {
            await raiz.removeEntry(nome, { recursive: true });
            r.opfs.push(`${nome}: apagado`);
          } catch (e) {
            r.opfs.push(`${nome}: erro ${e?.name}`);
          }
        }
      } catch (e) {
        r.opfs.push(`erro ${e?.name}`);
      }
      r.ms = performance.now() - t0;
      return r;
    });

  // 0. Sem cifra, para dar para ler: depois da limpeza do SDK, o texto apagado ainda está no arquivo?
  let contexto = await navegador.newContext();
  try {
    const a = await abrir(contexto, { vfs, cifra: 0, banco: 'sair-claro' });
    if (a.estado === 'pronta') {
      await gravarJuntas(a.pagina, 200, MARCADOR);
      await a.pagina.evaluate(() => globalThis.__prova.db.disconnectAndClear());
      const restou = await total(a.pagina);
      await esvaziar(a.pagina);
      const v = await varrerArmazenamento(a.pagina);
      res.limparPeloSdkSemCifra = { linhasDepois: restou, textoApagadoAindaNoArquivo: v.achouMarcador, bytesLidos: v.bytes };
    }
  } catch (e) {
    res.falha0 = String(e?.message ?? e).slice(0, 300);
  } finally {
    await contexto.close();
  }

  contexto = await navegador.newContext();
  try {
    const a = await abrir(contexto, parametros);
    const b = await abrir(contexto, parametros);
    if (a.estado !== 'pronta' || b.estado !== 'pronta') return { ...res, naoAbriu: [a.estado, b.estado] };
    await gravarJuntas(a.pagina, 50);
    await esperarTotal(b.pagina, 50);

    // 1. Limpeza do SDK numa aba; a outra continua aberta.
    const t0 = Date.now();
    await a.pagina.evaluate(() => globalThis.__prova.db.disconnectAndClear());
    res.limparPeloSdk = { ms: Date.now() - t0, outraAbaZerou: await esperarTotal(b.pagina, 0) };

    // 2. Apagar os arquivos com a outra aba ainda aberta no app.
    await gravarJuntas(b.pagina, 50);
    await esvaziar(a.pagina);
    res.apagarComOutraAbaAberta = await apagarTudo(a.pagina);
    res.apagarComOutraAbaAberta.ms = ms(res.apagarComOutraAbaAberta.ms);
    const g = await gravarSoltas(b.pagina, 1, 'depois de apagar').catch((e) => ({ erros: 1, primeiroErro: String(e?.message ?? e).slice(0, 200) }));
    res.apagarComOutraAbaAberta.outraAbaDepois = g.erros === 0 ? 'continuou gravando' : `erro: ${g.primeiroErro}`;

    // 3. Apagar os arquivos com todas as abas fora do app.
    await esvaziar(b.pagina);
    res.apagarSemAbasAbertas = await apagarTudo(a.pagina);
    res.apagarSemAbasAbertas.ms = ms(res.apagarSemAbasAbertas.ms);
    const sobrou = await varrerArmazenamento(a.pagina);
    res.apagarSemAbasAbertas.sobrou = { indexedDB: sobrou.idb.map((x) => x.nome), opfs: sobrou.opfs.map((x) => x.nome) };
    await b.pagina.close();
    const novo = await abrir(contexto, parametros);
    res.apagarSemAbasAbertas.reabriu = novo.estado;
    res.apagarSemAbasAbertas.totalAoReabrir = novo.estado === 'pronta' ? await total(novo.pagina) : null;
  } catch (e) {
    res.falha = String(e?.message ?? e).slice(0, 300);
  } finally {
    await contexto.close();
  }

  // 3b. Saída combinada: as duas abas fecham o banco sem sair da página e uma delas apaga os arquivos.
  contexto = await navegador.newContext();
  try {
    const a = await abrir(contexto, parametros);
    const b = await abrir(contexto, parametros);
    if (a.estado === 'pronta' && b.estado === 'pronta') {
      await gravarJuntas(a.pagina, 50);
      await esperarTotal(b.pagina, 50);
      const fechar = (pagina) =>
        comPrazo(
          pagina.evaluate(() => globalThis.__prova.db.close()).then(
            () => 'fechou',
            (e) => `erro: ${String(e?.message ?? e).slice(0, 200)}`,
          ),
          10_000,
          'não fechou em 10 s',
        );
      const fechouB = await fechar(b.pagina);
      const fechouA = await fechar(a.pagina);
      const apagou = await apagarTudo(a.pagina);
      // Só os nomes: abrir um banco com o apagamento ainda pendente deixaria a página esperando.
      const sobrou = await comPrazo(
        a.pagina.evaluate(async () => {
          const nomes = (await indexedDB.databases()).map((d) => d.name);
          try {
            const raiz = await navigator.storage.getDirectory();
            for await (const [nome] of raiz.entries()) nomes.push(nome);
          } catch {
            // sem OPFS neste navegador
          }
          return nomes;
        }),
        10_000,
        'não respondeu em 10 s',
      );
      res.saidaCombinada = { fechouA, fechouB, idb: apagou.idb, opfs: apagou.opfs, ms: ms(apagou.ms), sobrou };
    }
  } catch (e) {
    res.falha3 = String(e?.message ?? e).slice(0, 300);
  } finally {
    await contexto.close();
  }

  // 4. Some só a chave e o arquivo cifrado fica.
  contexto = await navegador.newContext();
  try {
    const a = await abrir(contexto, parametros);
    if (a.estado === 'pronta') {
      await gravarJuntas(a.pagina, 5);
      await esvaziar(a.pagina);
      await a.pagina.evaluate(
        () =>
          new Promise((ok) => {
            const req = indexedDB.deleteDatabase('ddb-prova-chaves');
            req.onsuccess = req.onerror = req.onblocked = () => ok();
          }),
      );
      const de_novo = await abrir(contexto, parametros, { espera: 15_000 });
      res.soAChaveApagada = { estado: de_novo.estado, mensagem: de_novo.mensagem ?? null };
    }
  } catch (e) {
    res.falha2 = String(e?.message ?? e).slice(0, 300);
  } finally {
    await contexto.close();
  }
  return res;
}

/** A chave "não extraível" do WebCrypto guardada no IndexedDB: o JavaScript não lê; e o disco? */
async function cenarioChaveNoDisco() {
  const perfil = mkdtempSync(join(SAIDA, 'perfil-'));
  const bruta = randomBytes(32);
  const res = {};
  let contexto;
  try {
    contexto = await motor.launchPersistentContext(perfil, opcoesDeAbertura);
    const pagina = await contexto.newPage();
    await pagina.goto(`${BASE}/vazio.html`);
    res.naPagina = await pagina.evaluate(async (bytes) => {
      const chave = await crypto.subtle.importKey('raw', new Uint8Array(bytes), { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
      const idb = await new Promise((ok, falha) => {
        const req = indexedDB.open('teste-chave-no-disco', 1);
        req.onupgradeneeded = () => req.result.createObjectStore('g');
        req.onsuccess = () => ok(req.result);
        req.onerror = () => falha(req.error);
      });
      await new Promise((ok, falha) => {
        const t = idb.transaction('g', 'readwrite');
        t.objectStore('g').put(chave, 'k');
        t.oncomplete = () => ok();
        t.onerror = () => falha(t.error);
      });
      const lida = await new Promise((ok) => {
        const req = idb.transaction('g', 'readonly').objectStore('g').get('k');
        req.onsuccess = () => ok(req.result);
      });
      idb.close();
      let exportou;
      try {
        await crypto.subtle.exportKey('raw', lida);
        exportou = 'exportou';
      } catch (e) {
        exportou = `recusou (${e?.name})`;
      }
      return { extraivel: lida.extractable, exportarPeloJavaScript: exportou };
    }, Array.from(bruta));
    await pausa(1500);
  } catch (e) {
    res.falha = String(e?.message ?? e).slice(0, 300);
  } finally {
    await contexto?.close();
  }
  try {
    await pausa(500);
    const d = procurarNoDisco(perfil, { chave: bruta });
    res.noDisco = { arquivos: d.arquivos, bytes: d.bytes, achouOsBytesDaChave: d.chave };
  } catch (e) {
    res.noDisco = { falha: String(e?.message ?? e).slice(0, 200) };
  }
  // Apaga o banco das chaves pela página, fecha o navegador e procura de novo.
  try {
    contexto = await motor.launchPersistentContext(perfil, opcoesDeAbertura);
    const pagina = await contexto.newPage();
    await pagina.goto(`${BASE}/vazio.html`);
    await pagina.evaluate(
      () =>
        new Promise((ok) => {
          const req = indexedDB.deleteDatabase('teste-chave-no-disco');
          req.onsuccess = req.onerror = req.onblocked = () => ok();
        }),
    );
    await pausa(1500);
    await contexto.close();
    await pausa(500);
    res.noDiscoDepoisDeApagar = { achouOsBytesDaChave: procurarNoDisco(perfil, { chave: bruta }).chave };
  } catch (e) {
    res.noDiscoDepoisDeApagar = { falha: String(e?.message ?? e).slice(0, 200) };
  }
  rmSync(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
  return res;
}

/** A descida da sincronização chegando ao banco cifrado, com duas abas. Precisa do ambiente local. */
async function cenarioSinc(navegador, vfs) {
  const res = { vfs };
  const { readEnv, psql } = await import('../../../supabase/scripts/lib.mjs');
  const env = readEnv();
  if (env === null || !env.DDB_SYNC_PORT) return { ...res, pulado: 'ambiente local fora do ar (pnpm local:up --vaga 2)' };
  const api = `http://127.0.0.1:${env.DDB_API_PORT}`;
  const servico = `http://127.0.0.1:${env.DDB_SYNC_PORT}`;
  const email = 'rafael@diariodabruta.test';
  const entrada = await fetch(`${api}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: { apikey: env.DDB_PUBLISHABLE_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: env.DDB_TEST_PASSWORD }),
  });
  if (!entrada.ok) return { ...res, pulado: `a conta de teste não entrou (HTTP ${entrada.status})` };
  const sessao = (await entrada.json()).access_token;
  const nomeNoServidor = () => psql(`select display_name from public.profile where email = '${email}';`, { env }).stdout.trim();
  const original = nomeNoServidor();
  const perfil = (pagina) => pagina.getByTestId('perfil').textContent();
  const esperarPerfil = async (pagina, nome, espera = 20_000, t0 = Date.now()) => {
    try {
      await pagina.waitForFunction((n) => document.querySelector('[data-testid="perfil"]')?.textContent === n, nome, { timeout: espera, polling: 50 });
      return Date.now() - t0;
    } catch {
      return null;
    }
  };
  const conectar = async (pagina) => {
    await pagina.getByTestId('endereco').fill(servico);
    await pagina.getByTestId('sessao').fill(sessao);
    await pagina.getByTestId('conectar').click();
  };

  const parametros = { vfs, cifra: 1, banco: 'sinc' };
  const contexto = await navegador.newContext();
  try {
    const a = await abrir(contexto, parametros);
    const b = await abrir(contexto, parametros);
    if (a.estado !== 'pronta' || b.estado !== 'pronta') return { ...res, naoAbriu: [a.estado, b.estado] };
    res.antes = { perfilA: await perfil(a.pagina), perfilB: await perfil(b.pagina) };

    // 1. Só a aba A conecta.
    await conectar(a.pagina);
    res.soAConectou = {
      perfilChegouEmAMs: await esperarPerfil(a.pagina, original),
      perfilApareceuEmBMs: await esperarPerfil(b.pagina, original),
      estadoEmA: await a.pagina.getByTestId('estado').textContent(),
      estadoEmB: await b.pagina.getByTestId('estado').textContent(),
      alvos: await alvosDoNavegador(contexto, a.pagina),
    };

    // 2. As duas conectadas; muda o nome no servidor; as duas mostram.
    await conectar(b.pagina);
    await pausa(1500);
    res.asDuasConectadas = {
      estadoEmA: await a.pagina.getByTestId('estado').textContent(),
      estadoEmB: await b.pagina.getByTestId('estado').textContent(),
      alvos: await alvosDoNavegador(contexto, a.pagina),
    };
    const nome1 = 'Rafael prova 1';
    // O relógio começa antes do comando no banco do servidor, então o tempo inclui o comando.
    const t1 = Date.now();
    psql(`update public.profile set display_name = '${nome1}', row_version = row_version + 1, updated_at = now() where email = '${email}';`, { env });
    res.asDuasConectadas.comandoNoServidorMs = Date.now() - t1;
    const [ma, mb] = await Promise.all([esperarPerfil(a.pagina, nome1, 20_000, t1), esperarPerfil(b.pagina, nome1, 20_000, t1)]);
    res.asDuasConectadas.mudancaChegouEmAMs = ma;
    res.asDuasConectadas.mudancaChegouEmBMs = mb;

    // 3. Fecha a aba que conectou primeiro; a outra continua recebendo.
    await a.pagina.close();
    await pausa(1500);
    const nome2 = 'Rafael prova 2';
    const t2 = Date.now();
    psql(`update public.profile set display_name = '${nome2}', row_version = row_version + 1, updated_at = now() where email = '${email}';`, { env });
    res.fechouAPrimeira = {
      mudancaChegouEmBMs: await esperarPerfil(b.pagina, nome2, 20_000, t2),
      estadoEmB: await b.pagina.getByTestId('estado').textContent(),
    };

    // 4. Aba nova, sem conectar: lê do banco o que já desceu.
    const c = await abrir(contexto, parametros);
    res.abaNovaSemConectar =
      c.estado === 'pronta'
        ? { mostrouOPerfilQueJaDesceu: (await esperarPerfil(c.pagina, nome2, 5000)) !== null, estado: await c.pagina.getByTestId('estado').textContent() }
        : { estado: c.estado };
    res.errosDeConsole = [...a.erros, ...b.erros].filter((e) => !e.includes(sessao)).slice(0, 4);
  } catch (e) {
    res.falha = String(e?.message ?? e).replaceAll(sessao, '***').slice(0, 300);
  } finally {
    psql(`update public.profile set display_name = '${original.replaceAll("'", "''")}', row_version = row_version + 1, updated_at = now() where email = '${email}';`, { env });
    await contexto.close();
  }
  return res;
}

// ---------------------------------------------------------------------------------------

mkdirSync(SAIDA, { recursive: true });
const servidor = await servir(PORTA);
// Página vazia da mesma origem, para olhar e apagar o armazenamento sem o app aberto.
const ouvintes = servidor.listeners('request');
servidor.removeAllListeners('request');
servidor.on('request', (pedido, resposta) => {
  if (pedido.url?.startsWith('/vazio.html')) {
    resposta.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end('<!doctype html><title>vazio</title>');
    return;
  }
  for (const o of ouvintes) o.call(servidor, pedido, resposta);
});

const navegador = await motor.launch(opcoesDeAbertura);
const resultado = {
  navegador: `${NAVEGADOR} ${navegador.version()}`,
  quando: new Date().toISOString(),
  rodadas: RODADAS,
};
console.log(`Navegador: ${resultado.navegador}`);

async function rodar(nome, lista) {
  if (!CENARIOS.includes(nome)) return;
  resultado[nome] = [];
  for (const [rotulo, fazer] of lista) {
    process.stdout.write(`  ${nome} ${rotulo} ... `);
    const t0 = Date.now();
    let r;
    try {
      r = await fazer();
    } catch (e) {
      r = { falha: String(e?.message ?? e).slice(0, 300) };
    }
    resultado[nome].push(r);
    console.log(`${((Date.now() - t0) / 1000).toFixed(1)} s`);
    console.log(JSON.stringify(r, null, 1).replace(/^/gm, '    '));
  }
}

try {
  await rodar('basico', VFS.flatMap((v) => [1, 0].map((c) => [`${v} cifra=${c}`, () => cenarioBasico(navegador, v, c)])));
  await rodar('tela', VFS.map((v) => [v, () => cenarioTela(navegador, v)]));
  await rodar('cifra', VFS.flatMap((v) => [1, 0].map((c) => [`${v} cifra=${c}`, () => cenarioCifra(v, c)])));
  await rodar('chave', VFS.map((v) => [v, () => cenarioChave(navegador, v)]));
  await rodar('abas', VFS.flatMap((v) => [undefined, 0].map((m) => [`${v} multiabas=${m ?? 'padrão'}`, () => cenarioAbas(navegador, v, m)])));
  await rodar('sair', VFS.map((v) => [v, () => cenarioSair(navegador, v)]));
  await rodar('chavedisco', [['chave não extraível', () => cenarioChaveNoDisco()]]);
  await rodar('sinc', VFS.map((v) => [v, () => cenarioSinc(navegador, v)]));
} finally {
  await navegador.close();
  servidor.close();
  const arquivo = join(SAIDA, `${NAVEGADOR}-${CENARIOS.join('+')}.json`);
  writeFileSync(arquivo, JSON.stringify(resultado, null, 2));
  console.log(`Resultado em ${arquivo}`);
}
