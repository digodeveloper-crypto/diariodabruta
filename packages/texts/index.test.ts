import { describe, expect, it } from 'vitest';
import { AREAS, all_keys, get_text, nickname_label, raw_value, type Nickname, type TextKey } from './index.ts';

// A estrutura dos textos da interface: um arquivo por área, formato da D-044, três formas de apelido (DSG-08).
const FORMS = ['bruta', 'bruto', 'custom'];
const PLACEHOLDER = /\{([a-z_]+)\}/g;

function is_text(value: unknown): value is string {
  return typeof value === 'string' && value !== '' && value.trim() === value && !/[\r\n]/.test(value);
}

function placeholders(text: string): string[] {
  return [...text.matchAll(PLACEHOLDER)].map((m) => m[1]!).sort();
}

const areas = Object.entries(AREAS) as Array<[string, Record<string, unknown>]>;

describe('áreas de texto', () => {
  it('toda área é um arquivo com chaves "área.nome" ou, na baseline, as chaves da D-044', () => {
    expect(Object.keys(AREAS).sort()).toEqual(['a11y', 'baseline', 'catalogo', 'comum', 'nav', 'selos', 'voz']);
    for (const [area, texts] of areas) {
      if (area === 'baseline') continue;
      for (const key of Object.keys(texts)) expect(key.startsWith(`${area}.`), `${key} na área ${area}`).toBe(true);
    }
  });

  it('nenhuma chave se repete entre áreas', () => {
    const keys = areas.flatMap(([, texts]) => Object.keys(texts));
    expect(new Set(keys).size).toBe(keys.length);
    expect(all_keys()).toHaveLength(keys.length);
  });

  it('todo valor é uma frase ou as três formas de apelido, sem vazio nem quebra de linha', () => {
    for (const [, texts] of areas) {
      for (const [key, value] of Object.entries(texts)) {
        if (typeof value === 'string') {
          expect(is_text(value), key).toBe(true);
          continue;
        }
        const forms = value as Record<string, unknown>;
        expect(Object.keys(forms).sort(), key).toEqual(FORMS.slice().sort());
        for (const form of FORMS) expect(is_text(forms[form]), `${key} ${form}`).toBe(true);
      }
    }
  });

  it('as três formas usam os mesmos marcadores', () => {
    for (const [, texts] of areas) {
      for (const [key, value] of Object.entries(texts)) {
        if (typeof value === 'string') continue;
        const forms = value as Record<string, string>;
        expect(placeholders(forms.bruto!), key).toEqual(placeholders(forms.bruta!));
        // A forma `custom` pode usar {nickname}; os outros marcadores precisam ser os mesmos.
        const semNome = (lista: string[]) => lista.filter((p) => p !== 'nickname');
        expect(semNome(placeholders(forms.custom!)), key).toEqual(semNome(placeholders(forms.bruta!)));
      }
    }
  });

  it('a forma custom não depende de gênero (DSG-08): sem artigo do carro nem adjetivo marcado', () => {
    // Palavras que marcam gênero: "A Bruta", "O Bruto" e os adjetivos e particípios mais comuns.
    const marcadas = /\b(a bruta|o bruto|da bruta|do bruto|pront[oa]s?|limp[oa]s?|cansad[oa]s?|molhad[oa]s?|sujo|suja|vazi[oa])\b/i;
    for (const [, texts] of areas) {
      for (const [key, value] of Object.entries(texts)) {
        if (typeof value === 'string') continue;
        const custom = (value as Record<string, string>).custom!;
        expect(marcadas.test(custom), `${key}: ${custom}`).toBe(false);
      }
    }
  });

  it('quando as três formas existem, bruta e bruto não são iguais', () => {
    for (const [, texts] of areas) {
      for (const [key, value] of Object.entries(texts)) {
        if (typeof value === 'string') continue;
        const forms = value as Record<string, string>;
        expect(forms.bruta, key).not.toBe(forms.bruto);
      }
    }
  });
});

describe('get_text', () => {
  const bruta: Nickname = { kind: 'bruta' };
  const bruto: Nickname = { kind: 'bruto' };
  const tatu: Nickname = { kind: 'custom', nickname: 'Tatu' };

  it('um texto de exemplo aparece certo nas três formas de apelido', () => {
    expect(get_text('voz.checklist.resumo', bruta, { n: 5 })).toBe('Faltam 5 itens pra eu ficar pronta.');
    expect(get_text('voz.checklist.resumo', bruto, { n: 5 })).toBe('Faltam 5 itens pra eu ficar pronto.');
    expect(get_text('voz.checklist.resumo', tatu, { n: 5 })).toBe('Faltam 5 itens pra tudo ficar certo.');
    expect(get_text('voz.cadastro.exemplo', bruta)).toBe('Tô quase pronta pra trilha.');
    expect(get_text('voz.cadastro.exemplo', bruto)).toBe('Tô quase pronto pra trilha.');
    expect(get_text('voz.cadastro.exemplo', tatu)).toBe('Quase tudo certo pra trilha.');
  });

  it('o nome do carro entra pelo marcador {nickname}, sem artigo no apelido livre', () => {
    expect(get_text('voz.notificacao.titulo', bruta)).toBe('A Bruta');
    expect(get_text('voz.notificacao.titulo', bruto)).toBe('O Bruto');
    expect(get_text('voz.notificacao.titulo', tatu)).toBe('Tatu');
    expect(get_text('voz.assinatura', tatu)).toBe('— Tatu');
    expect(nickname_label({ kind: 'custom', nickname: '  Tatu ' })).toBe('Tatu');
  });

  it('texto igual nas três formas não muda com o apelido', () => {
    const texto = get_text('voz.balao.exemplo', bruta);
    expect(get_text('voz.balao.exemplo', bruto)).toBe(texto);
    expect(get_text('voz.balao.exemplo', tatu)).toBe(texto);
  });

  it('preenche marcadores de valor e deixa o marcador que faltou à vista', () => {
    expect(get_text('a11y.progresso', bruta, { marcados: 2, total: 7 })).toBe('2 de 7 marcados');
    expect(get_text('a11y.progresso', bruta, { marcados: 2 })).toBe('2 de {total} marcados');
  });

  it('chave que não existe falha alto', () => {
    expect(() => get_text('nao.existe' as TextKey)).toThrow('Texto sem chave');
    expect(raw_value('nao.existe')).toBeUndefined();
  });
});
