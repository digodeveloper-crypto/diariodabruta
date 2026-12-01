import { describe, expect, it } from 'vitest';
import { normalize } from './normalize.ts';
import {
  levenshtein,
  score_name,
  search_items,
  type ItemUsage,
  type SearchBrandRow,
  type SearchContext,
  type SearchDictionary,
  type SearchItemRow,
  type SearchSynonymRow,
} from './search_items.ts';

// Dicionário de teste: nomes só para exercitar as regras, sem valor de baseline.
function item(code: string, name: string, extra: Partial<SearchItemRow> = {}): SearchItemRow {
  return { code, name_norm: normalize(name), origin: 'baseline', ...extra };
}

function synonym(text: string, item_code: string, extra: Partial<SearchSynonymRow> = {}): SearchSynonymRow {
  return { text_norm: normalize(text), item_code, ...extra };
}

function brand(code: string, name: string, extra: Partial<SearchBrandRow> = {}): SearchBrandRow {
  return { code, name_norm: normalize(name), ...extra };
}

function dictionary(parts: Partial<SearchDictionary>): SearchDictionary {
  return { items: [], synonyms: [], brands: [], ...parts };
}

function context(usage: Record<string, ItemUsage> = {}, today = '2026-06-30'): SearchContext {
  return { usage: new Map(Object.entries(usage)), today };
}

describe('levenshtein', () => {
  it.each([
    ['', '', 0],
    ['abc', '', 3],
    ['', 'abc', 3],
    ['freio', 'freio', 0],
    ['freio', 'freyo', 1],
    ['freio', 'freios', 1],
    ['freio', 'frio', 1],
    ['amortecedor', 'amortesedor', 1],
    ['amortecedor', 'amortesedo', 2],
    ['gato', 'pato', 1],
    ['abc', 'cab', 2],
  ])('%s e %s: %i', (a, b, expected) => {
    expect(levenshtein(a, b)).toBe(expected);
    expect(levenshtein(b, a)).toBe(expected);
  });
});

describe('score_name: tabela de pontos (regra 2)', () => {
  it('1000: o nome é igual ao texto', () => {
    expect(score_name('oleo diferencial', 'oleo diferencial')).toBe(1000);
  });

  it('800: o nome começa com o texto', () => {
    expect(score_name('oleo dif', 'oleo diferencial')).toBe(800);
    expect(score_name('ole', 'oleo diferencial')).toBe(800);
  });

  it('600: toda palavra do texto é igual a uma palavra do nome ou é o começo de uma', () => {
    expect(score_name('diferencial oleo', 'oleo diferencial')).toBe(600);
    expect(score_name('dif', 'oleo diferencial')).toBe(600);
    expect(score_name('diferencial', 'oleo diferencial traseiro')).toBe(600);
  });

  it('400: palavra com 5 letras ou mais aceita distância 1', () => {
    expect(score_name('diferensial', 'oleo diferencial')).toBe(400);
    expect(score_name('oleo freyo', 'oleo freio')).toBe(400);
  });

  it('400: palavra com 8 letras ou mais aceita distância 2', () => {
    expect(score_name('amortesedo', 'amortecedor dianteiro')).toBe(400);
    expect(score_name('diferensiau', 'oleo diferencial')).toBe(400);
  });

  it('0: palavra com menos de 5 letras não casa por aproximação', () => {
    expect(score_name('olio', 'oleo diferencial')).toBe(0);
  });

  it('0: palavra com 5 a 7 letras não aceita distância 2', () => {
    expect(score_name('frexyo', 'oleo freio')).toBe(0);
  });

  it('0: dígitos e sinais não contam como letras', () => {
    expect(score_name('75w-80', 'oleo 75w-90')).toBe(0);
    expect(score_name('265/70r17', 'pneu 265/65r17')).toBe(0);
  });

  it('0: basta uma palavra do texto sem par no nome', () => {
    expect(score_name('oleo motor', 'oleo diferencial')).toBe(0);
  });

  it('0: texto ou nome vazio', () => {
    expect(score_name('', 'oleo')).toBe(0);
    expect(score_name('oleo', '')).toBe(0);
  });
});

describe('search_items (spec, seção 5.3)', () => {
  const base = dictionary({
    items: [
      item('itm_oleo_diferencial', 'Óleo do diferencial'),
      item('itm_oleo_motor', 'Óleo do motor'),
      item('itm_filtro_oleo', 'Filtro de óleo'),
      item('itm_amortecedor', 'Amortecedor'),
    ],
    synonyms: [synonym('óleo do eixo', 'itm_oleo_diferencial'), synonym('shock', 'itm_amortecedor')],
  });

  it('regra 1: texto vazio ou de 1 caractere devolve lista vazia', () => {
    expect(search_items('', base, context())).toEqual([]);
    expect(search_items('o', base, context())).toEqual([]);
    expect(search_items(' ? ', base, context())).toEqual([]);
  });

  it('regra 1: o texto digitado passa por normalize', () => {
    expect(search_items('ÓLEOS dos Diferenciais', base, context())).toEqual([
      { kind: 'item', item_code: 'itm_oleo_diferencial', score: 1000, matched_text: 'oleo diferencial' },
    ]);
  });

  it('regra 2: item sem ponto fica fora', () => {
    expect(search_items('guincho', base, context())).toEqual([]);
  });

  it('regra 2: sinônimo ativo acha o item, e matched_text é o nome que pontuou', () => {
    expect(search_items('shock', base, context())).toEqual([
      { kind: 'item', item_code: 'itm_amortecedor', score: 1000, matched_text: 'shock' },
    ]);
  });

  it('regra 2: sinônimo não ativo não conta', () => {
    const dict = dictionary({
      items: [item('itm_amortecedor', 'Amortecedor')],
      synonyms: [synonym('shock', 'itm_amortecedor', { status: 'blocked' })],
    });
    expect(search_items('shock', dict, context())).toEqual([]);
  });

  it('regra 2: item não ativo não aparece', () => {
    const dict = dictionary({
      items: [item('itm_amortecedor', 'Amortecedor', { status: 'blocked' })],
      synonyms: [synonym('shock', 'itm_amortecedor')],
    });
    expect(search_items('amortecedor', dict, context())).toEqual([]);
    expect(search_items('shock', dict, context())).toEqual([]);
  });

  it('regra 2: sinônimo de item unido leva ao item ativo, seguindo merged_into', () => {
    const dict = dictionary({
      items: [
        item('prv_k3m9x2ab7q4d', 'Shock', { origin: 'private', status: 'merged', merged_into: 'pub_a8d2k4m1z9xc' }),
        item('pub_a8d2k4m1z9xc', 'Amortecedor', { origin: 'promoted', status: 'merged', merged_into: 'itm_amortecedor' }),
        item('itm_amortecedor', 'Amortecedor'),
      ],
      synonyms: [synonym('shock', 'prv_k3m9x2ab7q4d')],
    });
    expect(search_items('shock', dict, context())).toEqual([
      { kind: 'item', item_code: 'itm_amortecedor', score: 1000, matched_text: 'shock' },
    ]);
  });

  it('regra 2: merged_into que não chega a um item ativo não resolve', () => {
    const dict = dictionary({
      items: [
        item('itm_volta_a', 'Volta', { status: 'merged', merged_into: 'itm_volta_b' }),
        item('itm_volta_b', 'Volta', { status: 'merged', merged_into: 'itm_volta_a' }),
        item('itm_sem_destino', 'Solto', { status: 'merged', merged_into: 'itm_nao_existe' }),
      ],
      synonyms: [synonym('volta', 'itm_volta_a'), synonym('solto', 'itm_sem_destino')],
    });
    expect(search_items('volta', dict, context())).toEqual([]);
    expect(search_items('solto', dict, context())).toEqual([]);
  });

  it('regra 3: item privado da conta ganha 50', () => {
    const dict = dictionary({ items: [item('prv_k3m9x2ab7q4d', 'Snorkel caseiro', { origin: 'private' })] });
    expect(search_items('snorkel', dict, context())).toEqual([
      { kind: 'item', item_code: 'prv_k3m9x2ab7q4d', score: 850, matched_text: 'snorkel caseiro' },
    ]);
  });

  it('regra 3: uso nos 180 dias anteriores a hoje ganha 30', () => {
    const score = (last_used_on: string | null) =>
      search_items('amortecedor', base, context({ itm_amortecedor: { count: 1, last_used_on } }))[0]?.score;
    expect(score('2026-06-30')).toBe(1030);
    expect(score('2026-06-29')).toBe(1030);
    expect(score('2026-01-01')).toBe(1030); // 180 dias antes de 2026-06-30
    expect(score('2025-12-31')).toBe(1000); // 181 dias
    expect(score('2026-07-01')).toBe(1000); // depois de hoje
    expect(score(null)).toBe(1000);
  });

  it('regra 3: os dois bônus somam', () => {
    const dict = dictionary({ items: [item('prv_k3m9x2ab7q4d', 'Snorkel caseiro', { origin: 'private' })] });
    const usage = { prv_k3m9x2ab7q4d: { count: 2, last_used_on: '2026-06-01' } };
    expect(search_items('snorkel caseiro', dict, context(usage))[0]?.score).toBe(1080);
  });

  it('regra 3: uso gravado com código antigo conta para o item ativo', () => {
    const dict = dictionary({
      items: [
        item('prv_k3m9x2ab7q4d', 'Amortecedor', { origin: 'private', status: 'merged', merged_into: 'itm_amortecedor' }),
        item('itm_amortecedor', 'Amortecedor'),
        item('itm_amortecedor_direcao', 'Amortecedor de direção'),
      ],
    });
    const usage = {
      prv_k3m9x2ab7q4d: { count: 3, last_used_on: '2026-06-01' },
      itm_amortecedor: { count: 1, last_used_on: '2025-01-01' },
    };
    expect(search_items('amortecedor', dict, context(usage))).toEqual([
      { kind: 'item', item_code: 'itm_amortecedor', score: 1030, matched_text: 'amortecedor' },
      { kind: 'item', item_code: 'itm_amortecedor_direcao', score: 800, matched_text: 'amortecedor direcao' },
    ]);
  });

  it('regra 4: item achado por dois nomes aparece uma vez, com a maior pontuação', () => {
    const dict = dictionary({
      items: [item('itm_oleo_diferencial', 'Óleo do diferencial')],
      synonyms: [synonym('óleo do eixo', 'itm_oleo_diferencial'), synonym('óleo', 'itm_oleo_diferencial')],
    });
    // "oleo" dá 800 no nome do item e 1000 no sinônimo.
    expect(search_items('óleo', dict, context())).toEqual([
      { kind: 'item', item_code: 'itm_oleo_diferencial', score: 1000, matched_text: 'oleo' },
    ]);
  });

  it('regra 4: no empate entre nomes do mesmo item, vale o nome do item e depois o sinônimo em ordem alfabética', () => {
    const dict = dictionary({
      items: [item('itm_oleo_diferencial', 'Óleo do diferencial'), item('itm_coxim', 'Coxim')],
      synonyms: [
        synonym('óleo do eixo', 'itm_oleo_diferencial'),
        synonym('borracha do motor', 'itm_coxim'),
        synonym('borracha do cambio', 'itm_coxim'),
      ],
    });
    expect(search_items('óleo', dict, context())[0]).toEqual({
      kind: 'item',
      item_code: 'itm_oleo_diferencial',
      score: 800,
      matched_text: 'oleo diferencial',
    });
    expect(search_items('borracha', dict, context())[0]).toEqual({
      kind: 'item',
      item_code: 'itm_coxim',
      score: 800,
      matched_text: 'borracha cambio',
    });
  });

  it('regra 5: ordem por pontuação, uso, nome mais curto, ordem alfabética e código', () => {
    const dict = dictionary({
      items: [
        item('itm_filtro_combustivel', 'Filtro de combustível'),
        item('itm_filtro_ar', 'Filtro de ar'),
        item('itm_filtro_oleo', 'Filtro de óleo'),
        item('itm_filtro_cabine', 'Filtro de cabine'),
        item('itm_filtro', 'Filtro'),
        item('itm_elemento_filtro', 'Elemento do filtro'),
      ],
    });
    const usage = { itm_filtro_combustivel: { count: 2, last_used_on: null }, itm_filtro_cabine: { count: 2, last_used_on: null } };
    const codes = (found: ReturnType<typeof search_items>) => found.map((s) => (s.kind === 'item' ? s.item_code : s.brand_code));
    expect(codes(search_items('filtro', dict, context(usage)))).toEqual([
      'itm_filtro', // 1000
      'itm_filtro_cabine', // 800, 2 usos, nome mais curto
      'itm_filtro_combustivel', // 800, 2 usos
      'itm_filtro_ar', // 800, sem uso, nome mais curto
      'itm_filtro_oleo', // 800, sem uso
    ]);
  });

  it('regra 5: nomes iguais desempatam pelo código', () => {
    const dict = dictionary({
      items: [item('pub_a8d2k4m1z9xc', 'Snorkel'), item('itm_snorkel', 'Snorkel')],
    });
    expect(search_items('snorkel', dict, context()).map((s) => (s.kind === 'item' ? s.item_code : ''))).toEqual([
      'itm_snorkel',
      'pub_a8d2k4m1z9xc',
    ]);
  });

  it('regra 6: devolve as 5 primeiras', () => {
    const dict = dictionary({
      items: ['a', 'b', 'c', 'd', 'e', 'f', 'g'].map((letter) => item(`itm_filtro_${letter}xx`, `Filtro ${letter}xx`)),
    });
    const found = search_items('filtro', dict, context());
    expect(found).toHaveLength(5);
    expect(found.every((s) => s.kind === 'item' && s.score === 800)).toBe(true);
  });

  describe('regra 7: marca digitada como item (DIC-17)', () => {
    const with_brand = dictionary({
      items: [item('itm_guincho', 'Guincho'), item('itm_cabo_guincho', 'Cabo do guincho marca exemplo')],
      brands: [brand('brd_marca_exemplo', 'Marca Exemplo'), brand('brd_guincho', 'Guincho')],
    });

    it('sem item com 800 ou mais, a marca de nome igual entra na primeira posição, com 1000', () => {
      expect(search_items('marca exemplo', with_brand, context())).toEqual([
        { kind: 'brand', brand_code: 'brd_marca_exemplo', score: 1000 },
        { kind: 'item', item_code: 'itm_cabo_guincho', score: 600, matched_text: 'cabo guincho marca exemplo' },
      ]);
    });

    it('sem nenhum item achado, devolve só a marca', () => {
      const dict = dictionary({ brands: [brand('brd_marca_exemplo', 'Marca Exemplo')] });
      expect(search_items('Marca  exemplo', dict, context())).toEqual([
        { kind: 'brand', brand_code: 'brd_marca_exemplo', score: 1000 },
      ]);
    });

    it('com item de 800 ou mais, a marca não entra', () => {
      expect(search_items('guincho', with_brand, context())).toEqual([
        { kind: 'item', item_code: 'itm_guincho', score: 1000, matched_text: 'guincho' },
        { kind: 'item', item_code: 'itm_cabo_guincho', score: 600, matched_text: 'cabo guincho marca exemplo' },
      ]);
    });

    it('marca que só começa com o texto não entra', () => {
      expect(search_items('marca', with_brand, context())).toEqual([
        { kind: 'item', item_code: 'itm_cabo_guincho', score: 600, matched_text: 'cabo guincho marca exemplo' },
      ]);
    });

    it('marca não ativa não entra', () => {
      const dict = dictionary({ brands: [brand('brd_marca_exemplo', 'Marca Exemplo', { status: 'merged' })] });
      expect(search_items('marca exemplo', dict, context())).toEqual([]);
    });

    it('a marca entra na frente das 5 sugestões de item', () => {
      const dict = dictionary({
        items: ['a', 'b', 'c', 'd', 'e', 'f'].map((letter) => item(`itm_kit_${letter}xx`, `Kit ${letter}xx marca exemplo`)),
        brands: [brand('brd_marca_exemplo', 'Marca Exemplo')],
      });
      const found = search_items('marca exemplo', dict, context());
      expect(found).toHaveLength(6);
      expect(found[0]).toEqual({ kind: 'brand', brand_code: 'brd_marca_exemplo', score: 1000 });
      expect(found.slice(1).every((s) => s.kind === 'item' && s.score === 600)).toBe(true);
    });
  });

  it('não muda o dicionário nem o contexto recebidos', () => {
    const dict = dictionary({
      items: [item('itm_coxim', 'Coxim')],
      synonyms: [synonym('borracha do motor', 'itm_coxim'), synonym('borracha do cambio', 'itm_coxim')],
    });
    const snapshot = JSON.stringify(dict);
    search_items('borracha', dict, context());
    expect(JSON.stringify(dict)).toBe(snapshot);
  });
});
