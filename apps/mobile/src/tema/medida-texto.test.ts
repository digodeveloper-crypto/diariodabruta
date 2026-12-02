// Medida de texto (DESIGN 9.2): palavra nunca parte no meio.
import { describe, expect, it } from 'vitest';
import { fatorParaCaber, larguraDaMaiorPalavra, larguraDoTexto, linhasEstimadas } from './medida-texto';

describe('medida de texto na Archivo', () => {
  it('"Histórico" em 14 sp 700 mede um pouco mais que 60 dp (no navegador partia numa caixa de 60) e cabe nos 72 dp de uma aba', () => {
    const largura = larguraDoTexto('Histórico', 'Archivo-700-100', 14);
    expect(largura).toBeGreaterThan(60);
    expect(largura).toBeLessThan(72);
  });

  it('a mesma palavra em 18,2 sp (130%) não cabe nos 72 dp: a barra precisa encolher a letra, não partir a palavra', () => {
    expect(larguraDoTexto('Histórico', 'Archivo-700-100', 18.2)).toBeGreaterThan(72);
  });

  it('a largura 125% e o peso 800 medem mais que o texto normal', () => {
    expect(larguraDoTexto('BRUTA', 'Archivo-800-125', 23)).toBeGreaterThan(larguraDoTexto('BRUTA', 'Archivo-400-100', 23));
  });

  it('algarismos têm todos a mesma largura (tabular-nums)', () => {
    const a = larguraDoTexto('1111', 'Archivo-800-112', 42);
    const b = larguraDoTexto('0000', 'Archivo-800-112', 42);
    expect(a).toBeCloseTo(b, 5);
  });

  it('a palavra mais larga de uma frase', () => {
    const frase = 'Troca do diferencial';
    expect(larguraDaMaiorPalavra(frase, 'Archivo-700-100', 17)).toBeCloseTo(larguraDoTexto('diferencial', 'Archivo-700-100', 17), 5);
  });
});

describe('tabela de larguras', () => {
  it('tem uma linha por instância de fonte do app e uma largura por letra medida', async () => {
    const { COMBINACOES, familia } = await import('./tipografia');
    const { CODIGOS_MEDIDOS, LARGURAS } = await import('./larguras');
    expect(Object.keys(LARGURAS).sort()).toEqual(COMBINACOES.map(([peso, largura]) => familia(peso, largura)).sort());
    for (const larguras of Object.values(LARGURAS)) {
      expect(larguras).toHaveLength(CODIGOS_MEDIDOS.length);
      // Toda letra do português está na tabela com largura (nenhuma zerada).
      for (const letra of 'abcdefghijklmnopqrstuvwxyzáàâãéêíóôõúçABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 .,:;!?()-/·') {
        expect(larguras[CODIGOS_MEDIDOS.indexOf(letra.codePointAt(0)!)], letra).toBeGreaterThan(0);
      }
    }
  });
});

describe('linhas do texto', () => {
  const familia = 'Archivo-800-125';

  it('"A BRUTA" em 200% precisa de mais de duas linhas ao lado do botão "Ficha" inteiro e cabe em duas com só o ícone', () => {
    // 46 sp é a letra do apelido (23 sp) em 200%; 160 dp é o espaço com o botão inteiro, 224 dp com só o ícone.
    expect(linhasEstimadas('A BRUTA', familia, 46, 160)).toBeGreaterThan(2);
    expect(linhasEstimadas('A BRUTA', familia, 46, 224)).toBe(2);
  });

  it('em 100% o apelido cabe numa linha', () => {
    expect(linhasEstimadas('A BRUTA', familia, 23, 200)).toBe(1);
  });

  it('quebra só entre palavras quando cabem', () => {
    expect(linhasEstimadas('um dois tres quatro cinco seis', 'Archivo-400-100', 16, 120)).toBeGreaterThan(1);
    expect(linhasEstimadas('um', 'Archivo-400-100', 16, 120)).toBe(1);
  });
});

describe('fator para a palavra caber', () => {
  it('1 quando já cabe, e nunca deixa a letra abaixo de 12 sp', () => {
    expect(fatorParaCaber(60, 72, 14)).toBe(1);
    expect(fatorParaCaber(85, 72, 18.2)).toBeCloseTo(0.839, 2);
    // Pede um fator pequeno, mas o piso de 12 sp segura em 12 / 20.
    expect(fatorParaCaber(300, 100, 20)).toBeCloseTo(0.6, 5);
  });
});
