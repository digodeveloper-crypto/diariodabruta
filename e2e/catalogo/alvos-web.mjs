// Inspeção automática do catálogo na web (PLT-13, PLT-15, DSG-15; spec, seção 13, condições de aparelho).
//
//   EXPO_PUBLIC_CATALOGO=1 pnpm build:web      exporta o app com o catálogo
//   pnpm --filter @diariodabruta/e2e test:alvos
//
// Abre cada seção do catálogo no Chromium, em claro e escuro, com a fonte em 100%, 130% e 200% e em tela de
// 360 dp (e 320 dp), e confere: alvo de toque de 48 × 48 dp ou mais, 8 dp entre alvos (ou borda comum), nada
// rolando para o lado, nome para leitor de tela em todo alvo, palavra partida no meio e texto cortado (DESIGN 9.1
// e 9.2: o texto quebra entre palavras, nunca dentro delas, e só o apelido acima de duas linhas e os títulos do
// cabeçalho levam reticências), e a casca de navegação com as cinco posições no terço de baixo. Falha com a lista
// do que está errado. `--capturas <pasta>` guarda uma imagem de cada tela.
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { homedir } from 'node:os';
import { chromium } from 'playwright-core';
import { alvosColados, alvosPequenos, foraDoTercoDeBaixo } from './regras-de-alvos.mjs';
import { subirServidor } from './servidor.mjs';

const SECOES = [
  'cores', 'tipografia', 'icones', 'carro', 'botoes', 'campos', 'escolhas', 'selos', 'listas',
  'navegacao', 'sobreposicao', 'palco', 'dados', 'voz', 'lancar', 'checklist', 'estados', 'apelidos',
];

// Combinações: modo, fonte do sistema (1 = 100%) e largura da tela em dp.
const COMBINACOES = [
  { modo: 'claro', fonte: 1, largura: 360 },
  { modo: 'escuro', fonte: 1, largura: 360 },
  { modo: 'claro', fonte: 1.3, largura: 360 },
  { modo: 'claro', fonte: 2, largura: 360 },
  { modo: 'escuro', fonte: 2, largura: 360 },
  { modo: 'claro', fonte: 1, largura: 320 },
  { modo: 'claro', fonte: 2, largura: 320 },
];

const argumentos = process.argv.slice(2);
const pastaDeCapturas = argumentos.includes('--capturas') ? resolve(argumentos[argumentos.indexOf('--capturas') + 1] ?? 'capturas') : null;
const filtro = argumentos.includes('--secao') ? argumentos[argumentos.indexOf('--secao') + 1] : null;
if (pastaDeCapturas) mkdirSync(pastaDeCapturas, { recursive: true });

/** Roda dentro da página: lista os alvos de toque e o que mais a inspeção precisa. */
function coletar() {
  const vistos = (el) => {
    const r = el.getBoundingClientRect();
    const estilo = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && estilo.visibility !== 'hidden' && estilo.display !== 'none';
  };
  const seletor = '[role=button],[role=link],[role=tab],[role=checkbox],[role=radio],[role=switch],a[href],button,input,textarea,[tabindex="0"]';
  const nomeDe = (el) => {
    const rotulo = el.getAttribute('aria-label');
    if (rotulo) return rotulo;
    const texto = (el.innerText || '').trim().replace(/\s+/g, ' ');
    if (texto) return texto;
    const interno = el.querySelector('[aria-label]');
    return interno ? interno.getAttribute('aria-label') : '';
  };
  const alvos = [];
  for (const el of document.querySelectorAll(seletor)) {
    if (!vistos(el)) continue;
    if (el.getAttribute('aria-hidden') === 'true') continue;
    // O contêiner que rola não é alvo, mesmo focável.
    if (el.scrollHeight > el.clientHeight + 2 && getComputedStyle(el).overflowY !== 'visible' && el.getAttribute('data-testid')) continue;
    const r = el.getBoundingClientRect();
    alvos.push({
      nome: nomeDe(el) || `[sem nome] ${el.tagName.toLowerCase()}`,
      semNome: !nomeDe(el),
      x: r.x + window.scrollX,
      y: r.y + window.scrollY,
      largura: r.width,
      altura: r.height,
      papel: el.getAttribute('role') ?? el.tagName.toLowerCase(),
    });
  }
  const larguraDoPapel = document.documentElement.clientWidth;
  return { alvos, rolaParaOLado: document.documentElement.scrollWidth > larguraDoPapel + 1, larguraDoPapel };
}

/**
 * O Chromium que já está na máquina (a inspeção não baixa navegador): o da variável DDB_CHROMIUM, o mais novo
 * da pasta do Playwright ou o Chrome instalado. A versão exata do Playwright não importa para estas conferências.
 */
function acharNavegador() {
  if (process.env.DDB_CHROMIUM && existsSync(process.env.DDB_CHROMIUM)) return process.env.DDB_CHROMIUM;
  const pasta = process.env.PLAYWRIGHT_BROWSERS_PATH ?? join(homedir(), 'AppData', 'Local', 'ms-playwright');
  if (existsSync(pasta)) {
    const versoes = readdirSync(pasta).filter((nome) => /^chromium-\d+$/.test(nome)).sort((a, b) => Number(b.split('-')[1]) - Number(a.split('-')[1]));
    for (const versao of versoes) {
      const exe = join(pasta, versao, 'chrome-win64', 'chrome.exe');
      if (existsSync(exe)) return exe;
    }
  }
  const instalado = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'];
  const achado = instalado.find((c) => existsSync(c));
  if (achado) return achado;
  throw new Error('Sem Chromium na máquina. Aponte DDB_CHROMIUM para um chrome.exe.');
}

/**
 * Roda dentro da página: acha palavra partida no meio e texto cortado.
 * - Palavra partida: o retângulo da palavra (Range.getClientRects) aparece em duas linhas. Palavra com hífen ou barra
 *   pode quebrar ali, e não conta.
 * - Texto cortado: elemento com texto próprio e `overflow` escondido cujo conteúdo é maior que a caixa, fora dos que
 *   podem levar reticências (testID começando com "truncavel": apelido do topo e títulos do cabeçalho).
 */
function conferirTexto() {
  const problemas = [];
  const visivel = (el) => {
    const r = el.getBoundingClientRect();
    const estilo = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && estilo.visibility !== 'hidden' && estilo.display !== 'none' && estilo.opacity !== '0';
  };
  const andar = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (andar.nextNode()) {
    const no = andar.currentNode;
    const pai = no.parentElement;
    if (!pai || !visivel(pai) || pai.closest('[aria-hidden="true"]')) continue;
    for (const m of no.textContent.matchAll(/\S+/g)) {
      if (/[-/]/.test(m[0])) continue;
      const faixa = document.createRange();
      faixa.setStart(no, m.index);
      faixa.setEnd(no, m.index + m[0].length);
      const linhas = new Set([...faixa.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top)));
      if (linhas.size > 1) problemas.push(`palavra partida no meio: "${m[0]}"`);
    }
  }
  for (const el of document.querySelectorAll('div, span')) {
    const proprio = [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim() !== '');
    if (!proprio || !visivel(el) || el.closest('[aria-hidden="true"]') || el.closest('[data-testid^="truncavel"]')) continue;
    const estilo = getComputedStyle(el);
    const escondido = estilo.overflowX !== 'visible' || estilo.overflowY !== 'visible' || estilo.webkitLineClamp !== 'none';
    if (escondido && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1)) {
      problemas.push(`texto cortado: "${el.innerText.trim().replace(/\s+/g, ' ').slice(0, 40)}"`);
    }
    // Texto que passa da caixa de um contêiner que corta o que sobra (overflow escondido), como o botão Lançar.
    const caixa = el.getBoundingClientRect();
    for (let pai = el.parentElement; pai && pai !== document.body; pai = pai.parentElement) {
      const e = getComputedStyle(pai);
      if (e.overflowX === 'visible' && e.overflowY === 'visible') continue;
      if (/(auto|scroll)/.test(e.overflowX + e.overflowY)) break; // quem rola mostra o resto rolando
      const limite = pai.getBoundingClientRect();
      if (caixa.left < limite.left - 1 || caixa.right > limite.right + 1 || caixa.top < limite.top - 1 || caixa.bottom > limite.bottom + 1) {
        problemas.push(`texto cortado pelo contêiner: "${el.innerText.trim().replace(/\s+/g, ' ').slice(0, 40)}"`);
        break;
      }
    }
  }
  return [...new Set(problemas)];
}

const servidor = await subirServidor();
const navegador = await chromium.launch({ executablePath: acharNavegador() });
const falhas = [];
let paginas = 0;

try {
  for (const combinacao of COMBINACOES) {
    const contexto = await navegador.newContext({
      viewport: { width: combinacao.largura, height: 800 },
      colorScheme: combinacao.modo === 'escuro' ? 'dark' : 'light',
      deviceScaleFactor: 1,
    });
    const pagina = await contexto.newPage();
    const erros = [];
    pagina.on('pageerror', (e) => erros.push(String(e)));
    for (const secao of SECOES) {
      if (filtro && secao !== filtro) continue;
      const rotulo = `${secao} · ${combinacao.modo} · fonte ${Math.round(combinacao.fonte * 100)}% · ${combinacao.largura} dp`;
      const url = `${servidor.url}/catalogo?secao=${secao}&modo=${combinacao.modo}&fonte=${combinacao.fonte}`;
      await pagina.goto(url);
      await pagina.waitForSelector(`[data-testid="secao-${secao}"]`, { timeout: 20000 });
      await pagina.evaluate(() => document.fonts.ready);
      await pagina.waitForTimeout(150);
      const { alvos, rolaParaOLado } = await pagina.evaluate(coletar);
      paginas += 1;

      const problemas = [];
      problemas.push(...alvosPequenos(alvos));
      problemas.push(...alvosColados(alvos));
      for (const alvo of alvos) if (alvo.semNome) problemas.push(`${alvo.nome}: alvo sem nome para leitor de tela`);
      if (rolaParaOLado) problemas.push('a página rola para o lado');
      problemas.push(...(await pagina.evaluate(conferirTexto)));
      for (const erro of erros.splice(0)) problemas.push(`erro na página: ${erro}`);
      for (const problema of problemas) falhas.push(`${rotulo}: ${problema}`);

      if (pastaDeCapturas) {
        const nome = `${secao}-${combinacao.modo}-${Math.round(combinacao.fonte * 100)}-${combinacao.largura}.png`;
        // A tela rola por dentro do catálogo: cresce a janela até caber tudo para a imagem sair inteira.
        const altura = await pagina.evaluate(() => document.querySelector('[data-testid="catalogo"]')?.scrollHeight ?? 800);
        await pagina.setViewportSize({ width: combinacao.largura, height: Math.min(Math.max(altura + 60, 800), 12000) });
        await pagina.waitForTimeout(100);
        await pagina.screenshot({ path: join(pastaDeCapturas, nome) });
        await pagina.setViewportSize({ width: combinacao.largura, height: 800 });
      }
    }

    // A casca de navegação: cinco posições, no terço de baixo, e cada uma leva à sua aba.
    // O app de verdade só muda de fonte com a do sistema (no Android); na web a casca roda em 100%.
    if (!filtro && combinacao.fonte === 1) {
      const rotulo = `casca · ${combinacao.modo} · ${combinacao.largura} dp`;
      await pagina.goto(`${servidor.url}/?modo=${combinacao.modo}`);
      await pagina.waitForSelector('[role=tab]', { timeout: 20000 });
      const abas = await pagina.evaluate(() => {
        const out = [];
        for (const el of document.querySelectorAll('[role=tab]')) {
          const r = el.getBoundingClientRect();
          out.push({ nome: el.getAttribute('aria-label') ?? '', x: r.x, y: r.y, largura: r.width, altura: r.height, selecionada: el.getAttribute('aria-selected') === 'true' });
        }
        return out;
      });
      if (abas.length !== 5) falhas.push(`${rotulo}: ${abas.length} posições na barra, esperado 5`);
      if (abas.map((a) => a.nome).join('|') !== 'Carro|Histórico|Lançar|Viagens|Conta') falhas.push(`${rotulo}: ordem da barra ${abas.map((a) => a.nome).join(', ')}`);
      if (abas[0] && !abas[0].selecionada) falhas.push(`${rotulo}: a aba Carro não abre selecionada`);
      for (const aba of abas) {
        const problema = foraDoTercoDeBaixo(aba, 800);
        if (problema) falhas.push(`${rotulo}: ${problema}`);
      }
      falhas.push(...(await pagina.evaluate(conferirTexto)).map((p) => `${rotulo}: ${p}`));
      falhas.push(...alvosPequenos(abas).map((p) => `${rotulo}: ${p}`));
      falhas.push(...alvosColados(abas).map((p) => `${rotulo}: ${p}`));
      for (const [indice, nome] of [[1, '/historico'], [3, '/viagens'], [4, '/conta'], [0, '/']]) {
        await pagina.locator('[role=tab]').nth(indice).click();
        await pagina.waitForTimeout(150);
        if (new URL(pagina.url()).pathname !== nome) falhas.push(`${rotulo}: a aba ${indice + 1} não abriu ${nome} (abriu ${new URL(pagina.url()).pathname})`);
      }
      if (pastaDeCapturas) await pagina.screenshot({ path: join(pastaDeCapturas, `casca-${combinacao.modo}-${combinacao.largura}.png`) });
      paginas += 1;
    }
    await contexto.close();
  }
} finally {
  await navegador.close();
  await servidor.fechar();
}

if (falhas.length > 0) {
  console.error(`Alvos de toque: ${falhas.length} problema(s) em ${paginas} telas.\n${falhas.join('\n')}`);
  process.exit(1);
}
console.log(`Alvos de toque: ${paginas} telas conferidas na web, sem problemas.`);
