// O tema contra o doc/DESIGN.md: tokens de cor (2.2), contraste (2.3), escala tipográfica (3.2) e regras de fonte grande (9).
import { describe, expect, it } from 'vitest';
import { lerDesign, linhasDaTabela } from '../teste/design';
import { cores } from './cores';
import { colunasDoPar, colunasDosTerrenos, escalaDoRotuloDaBarra, larguraDoPalco, modoDoPalco } from './escala-fonte';
import { COMBINACOES, estilos, familia } from './tipografia';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { RAIZ } from '../teste/design';

const design = lerDesign();

describe('tokens de cor', () => {
  const linhas = linhasDaTabela(design, '### 2.2 Tokens do tema', '### 2.3').filter((l) => l[0] !== 'Token');

  it('o DESIGN tem 26 tokens', () => {
    expect(linhas).toHaveLength(26);
  });

  it.each(linhas)('%s tem o valor do DESIGN nos dois modos', (token, _uso, claro, escuro) => {
    const esperado = (valor: string | undefined) => (valor === 'nenhum' ? null : valor);
    const aplicado = cores as unknown as Record<'claro' | 'escuro', Record<string, string | null>>;
    expect(aplicado.claro[token!], `${token} claro`).toBe(esperado(claro));
    expect(aplicado.escuro[token!], `${token} escuro`).toBe(esperado(escuro));
  });

  it('o tema não tem token que o DESIGN não tem', () => {
    const nomes = linhas.map((l) => l[0]).sort();
    expect(Object.keys(cores.claro).sort()).toEqual(nomes);
    expect(Object.keys(cores.escuro).sort()).toEqual(nomes);
  });
});

function luminancia(hex: string): number {
  const canais = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * canais[0]! + 0.7152 * canais[1]! + 0.0722 * canais[2]!;
}

/** Contraste pela fórmula do WCAG 2.1. */
export function contraste(a: string, b: string): number {
  const [claro, escuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (claro! + 0.05) / (escuro! + 0.05);
}

describe('contraste dos pares de texto (2.3)', () => {
  type Par = [string, keyof typeof cores.claro, keyof typeof cores.claro, number];
  // [descrição, texto, fundo, contraste que o DESIGN registra para o claro]
  const claro: Par[] = [
    ['texto sobre fundo', 'texto', 'fundo', 17.79],
    ['texto sobre superfície', 'texto', 'superficie', 15.47],
    ['texto sobre falta', 'texto', 'falta', 16.48],
    ['textoSuave sobre fundo', 'textoSuave', 'fundo', 8.27],
    ['textoSuave sobre superfície', 'textoSuave', 'superficie', 7.19],
    ['venceEmBreve sobre fundo', 'venceEmBreve', 'fundo', 8.05],
    ['emDia sobre fundo', 'emDia', 'fundo', 8.14],
    ['incompleto sobre fundo', 'incompleto', 'fundo', 8.12],
    ['textoSobreVencido sobre vencido', 'textoSobreVencido', 'vencido', 7.1],
    ['faltaBorda sobre falta', 'faltaBorda', 'falta', 7.46],
    ['acaoTexto sobre fundo', 'acaoTexto', 'fundo', 8.09],
    ['textoSobreAcao sobre acaoTexto', 'textoSobreAcao', 'acaoTexto', 8.09],
    ['textoSobrePrincipal sobre principal', 'textoSobrePrincipal', 'principal', 17.79],
    ['textoSobrePrincipal sobre principalPressionado', 'textoSobrePrincipal', 'principalPressionado', 13.62],
  ];
  it.each(claro)('claro: %s dá %s:1 e passa de 7:1', (_nome, texto, fundo, esperado) => {
    const valor = contraste(cores.claro[texto] as string, cores.claro[fundo] as string);
    expect(valor).toBeCloseTo(esperado, 1);
    expect(valor).toBeGreaterThanOrEqual(7);
  });

  const escuro: Par[] = [
    ['texto sobre fundo', 'texto', 'fundo', 16.46],
    ['textoSuave sobre cartão', 'textoSuave', 'cartao', 8.42],
    ['venceEmBreve sobre fundo', 'venceEmBreve', 'fundo', 10.95],
    ['emDia sobre fundo', 'emDia', 'fundo', 9.9],
    ['incompleto sobre fundo', 'incompleto', 'fundo', 10.77],
    ['textoSobreVencido sobre vencido', 'textoSobreVencido', 'vencido', 6.79],
    ['acaoTexto sobre fundo', 'acaoTexto', 'fundo', 6.37],
    ['textoSobrePrincipal sobre principal', 'textoSobrePrincipal', 'principal', 6.37],
    ['textoSobrePrincipal sobre principalPressionado', 'textoSobrePrincipal', 'principalPressionado', 7.76],
  ];
  it.each(escuro)('escuro: %s dá %s:1 e passa de 4,5:1', (_nome, texto, fundo, esperado) => {
    const valor = contraste(cores.escuro[texto] as string, cores.escuro[fundo] as string);
    expect(valor).toBeCloseTo(esperado, 1);
    expect(valor).toBeGreaterThanOrEqual(4.5);
  });

  it('a borda de campo passa de 3:1 sobre o fundo nos dois modos (2.4)', () => {
    expect(contraste(cores.claro.bordaCampo, cores.claro.fundo)).toBeGreaterThanOrEqual(3);
    expect(contraste(cores.escuro.bordaCampo, cores.escuro.fundo)).toBeGreaterThanOrEqual(3);
  });
});

describe('escala tipográfica (3.2)', () => {
  const linhas = linhasDaTabela(design, '### 3.2 Escala', 'Regras:').filter((l) => l[0] !== 'Estilo');
  const numero = (texto: string | undefined) => Number((texto ?? '').replace(',', '.').match(/[\d.]+/)?.[0]);

  it('o DESIGN tem 21 estilos e o tema tem os mesmos', () => {
    expect(linhas).toHaveLength(21);
    expect(Object.keys(estilos).sort()).toEqual(linhas.map((l) => l[0]).sort());
  });

  it.each(linhas)('%s tem tamanho, linha, peso e largura do DESIGN', (nome, tamanho, linha, peso, largura) => {
    const estilo = (estilos as Record<string, { tamanho: number; linha: number; peso: number; largura: number }>)[nome!]!;
    expect(estilo.tamanho).toBe(numero(tamanho));
    expect(estilo.linha).toBe(numero(linha));
    expect(estilo.peso).toBe(numero(peso));
    expect(estilo.largura).toBe(numero(largura));
  });

  it('nada abaixo de 12 sp', () => {
    for (const estilo of Object.values(estilos)) expect(estilo.tamanho).toBeGreaterThanOrEqual(12);
  });

  it('cada combinação de peso e largura usada tem arquivo de fonte e entra na lista', () => {
    const usadas = new Set(Object.values(estilos).map((e) => familia(e.peso, e.largura)));
    const carregadas = new Set(COMBINACOES.map(([peso, largura]) => familia(peso, largura)));
    for (const nome of usadas) expect(carregadas.has(nome), nome).toBe(true);
    for (const nome of carregadas) expect(existsSync(resolve(RAIZ, 'apps/mobile/assets/fontes', `${nome}.ttf`)), nome).toBe(true);
    expect(existsSync(resolve(RAIZ, 'apps/mobile/assets/fontes/OFL.txt'))).toBe(true);
  });
});

describe('fonte grande e tela estreita (seção 9)', () => {
  it('pares viram uma coluna a partir de 130% ou com coluna abaixo de 140 dp', () => {
    expect(colunasDoPar(1, 328)).toBe(2);
    expect(colunasDoPar(1.3, 328)).toBe(1);
    expect(colunasDoPar(2, 328)).toBe(1);
    expect(colunasDoPar(1, 280)).toBe(1);
  });

  it('terrenos: 3 colunas, 2 a partir de 130%, 1 a partir de 175%', () => {
    expect(colunasDosTerrenos(1)).toBe(3);
    expect(colunasDosTerrenos(1.3)).toBe(2);
    expect(colunasDosTerrenos(1.74)).toBe(2);
    expect(colunasDosTerrenos(1.75)).toBe(1);
    expect(colunasDosTerrenos(2)).toBe(1);
  });

  it('o palco vira pontos numerados com fonte grande e em tela abaixo de 360 dp', () => {
    expect(modoDoPalco(1, 360)).toBe('pinos');
    expect(modoDoPalco(1.3, 360)).toBe('pontos');
    expect(modoDoPalco(2, 360)).toBe('pontos');
    expect(modoDoPalco(1, 320)).toBe('pontos');
  });

  it('o rótulo da barra cresce até 130% e não mais', () => {
    expect(escalaDoRotuloDaBarra(1)).toBe(1);
    expect(escalaDoRotuloDaBarra(2)).toBe(1.3);
  });

  it('o palco tem 344 dp em 360 dp e cresce até 432 dp', () => {
    expect(larguraDoPalco(360)).toBe(344);
    expect(larguraDoPalco(600)).toBe(432);
  });
});
