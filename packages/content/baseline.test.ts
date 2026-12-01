import { describe, expect, it } from 'vitest';
import { normalize } from '../core/normalize.ts';
import { search_items, type SearchDictionary } from '../core/search_items.ts';
import blocklist from './blocklist.json' with { type: 'json' };
import brands from './brands.json' with { type: 'json' };
import coherence from './coherence.json' with { type: 'json' };
import components from './components.json' with { type: 'json' };
import documents from './documents.json' with { type: 'json' };
import inspections from './inspections.json' with { type: 'json' };
import intervals from './intervals.json' with { type: 'json' };
import items from './items.json' with { type: 'json' };
import locations from './locations.json' with { type: 'json' };
import occurrences from './occurrences.json' with { type: 'json' };
import products from './products.json' with { type: 'json' };
import sheets from './sheets.json' with { type: 'json' };
import synonyms from './synonyms.json' with { type: 'json' };
import terrains from './terrains.json' with { type: 'json' };
import { validate_content, type ContentFile } from './validate.ts';

// Arquivos de estrutura (C2a) e os itens com sinônimos da baseline inteira (C2a e C2b).
const FILES: [ContentFile, unknown][] = [
  ['sheets.json', sheets],
  ['components.json', components],
  ['locations.json', locations],
  ['documents.json', documents],
  ['items.json', items],
  ['synonyms.json', synonyms],
  ['brands.json', brands],
  ['products.json', products],
  ['intervals.json', intervals],
  ['inspections.json', inspections],
  ['terrains.json', terrains],
  ['occurrences.json', occurrences],
  ['coherence.json', coherence],
  ['blocklist.json', blocklist],
];

// Os dezesseis sistemas de BAS-01.
const SYSTEMS = [
  'motor',
  'transmissão',
  'eixos',
  'suspensão',
  'direção',
  'freios',
  'rodas',
  'elétrica',
  'arrefecimento',
  'combustível',
  'admissão',
  'escape',
  'carroceria',
  'interior',
  'recuperação',
  'camping embarcado',
];

// Chaves de campo reservadas (spec, seção 5.1), por tipo de ficha.
const RESERVED_KEYS: Record<string, string[]> = {
  fluid: ['viscosity', 'spec'],
  tire: ['tire_size'],
  suspension: ['lift_height'],
  accessory: ['spec', 'weight_kg', 'power_source', 'fuse_amps', 'fuse_location', 'wiring'],
  electrical: ['power_source', 'fuse_amps', 'fuse_location', 'wiring'],
  service: ['oil_level', 'tires_state'],
};

function field(type: string, key: string) {
  return sheets.find((sheet) => sheet.type === type)?.fields.find((f) => f.key === key);
}

function codes_of(rows: { code: string }[]): string[] {
  return rows.map((row) => row.code);
}

describe('arquivos da baseline nos esquemas da C1', () => {
  it.each(FILES)('%s valida no esquema', (file, data) => {
    expect(validate_content(file, data)).toEqual({ valid: true });
  });

  it.each([
    ['components.json', codes_of(components)],
    ['locations.json', codes_of(locations)],
    ['documents.json', codes_of(documents)],
    ['items.json', codes_of(items)],
    ['brands.json', codes_of(brands)],
    ['products.json', codes_of(products)],
    ['terrains.json', codes_of(terrains)],
    ['occurrences.json', codes_of(occurrences)],
    ['coherence.json', codes_of(coherence)],
  ])('%s não repete código', (_file, codes) => {
    expect(new Set(codes).size).toBe(codes.length);
  });
});

describe('fichas', () => {
  it('traz os sete tipos de ficha, uma vez cada', () => {
    expect(sheets.map((sheet) => sheet.type).sort()).toEqual(
      ['accessory', 'electrical', 'fluid', 'service', 'suspension', 'tire', 'wear_part'],
    );
  });

  it.each(Object.entries(RESERVED_KEYS))('a ficha %s tem as chaves reservadas', (type, keys) => {
    const found = sheets.find((sheet) => sheet.type === type)?.fields.map((f) => f.key) ?? [];
    expect(found).toEqual(expect.arrayContaining(keys));
  });

  it('não repete chave nem ordem dentro de uma ficha', () => {
    for (const sheet of sheets) {
      const keys = sheet.fields.map((f) => f.key);
      const sorts = sheet.fields.map((f) => f.sort);
      expect(new Set(keys).size, sheet.type).toBe(keys.length);
      expect(new Set(sorts).size, sheet.type).toBe(sorts.length);
    }
  });

  it('wiring aceita direct ou switched', () => {
    expect(field('electrical', 'wiring')?.options).toEqual(['direct', 'switched']);
    expect(field('accessory', 'wiring')?.options).toEqual(['direct', 'switched']);
  });

  it('oil_level e tires_state da conferência são opcionais e têm as opções da spec', () => {
    expect(field('service', 'oil_level')).toMatchObject({ essential: false, options: ['ok', 'low', 'not_checked'] });
    expect(field('service', 'tires_state')).toMatchObject({
      essential: false,
      options: ['ok', 'attention', 'not_checked'],
    });
  });

  it('a altura do lift só é essencial quando o serviço é lift', () => {
    expect(field('suspension', 'lift_height')).toMatchObject({
      essential: false,
      essential_when: { key: 'work_done', equals: 'lift' },
    });
    expect(field('suspension', 'work_done')?.options).toContain('lift');
  });

  it('a condição de um campo aponta para um campo de opção da mesma ficha', () => {
    for (const sheet of sheets) {
      for (const f of sheet.fields) {
        if (!('essential_when' in f) || !f.essential_when) continue;
        const target = sheet.fields.find((other) => other.key === f.essential_when.key);
        expect(target?.kind, `${sheet.type}.${f.key}`).toBe('option');
        expect('options' in target! ? target.options : [], `${sheet.type}.${f.key}`).toContain(f.essential_when.equals);
      }
    }
  });

  it('nenhum campo de volume é essencial (REG-06)', () => {
    for (const sheet of sheets) {
      for (const f of sheet.fields) {
        if ('unit' in f && (f.unit === 'l' || f.unit === 'ml')) expect(f.essential, `${sheet.type}.${f.key}`).toBe(false);
      }
    }
  });
});

describe('componentes, locais e documentos', () => {
  it('tem pelo menos 15 componentes, todos em um sistema de BAS-01', () => {
    expect(components.length).toBeGreaterThanOrEqual(15);
    for (const component of components) expect(SYSTEMS, component.code).toContain(component.system);
  });

  it('tem pelo menos 30 locais de instalação, sem nome repetido', () => {
    expect(locations.length).toBeGreaterThanOrEqual(30);
    const names = locations.map((location) => normalize(location.name));
    expect(new Set(names).size).toBe(names.length);
  });

  it('tem licenciamento, IPVA, seguro e CNH', () => {
    expect(codes_of(documents)).toEqual(
      expect.arrayContaining(['doc_licenciamento', 'doc_ipva', 'doc_seguro', 'doc_cnh']),
    );
  });
});

describe('itens e sinônimos', () => {
  const item_codes = new Set(codes_of(items));
  const component_codes = new Set(codes_of(components));
  const sheet_types = new Set(sheets.map((sheet) => sheet.type));

  it('tem pelo menos 400 itens (PRD, seção 11)', () => {
    expect(items.length).toBeGreaterThanOrEqual(400);
  });

  it('itm_conferencia_mensal existe, com ficha de serviço e serviço simples', () => {
    expect(items.find((item) => item.code === 'itm_conferencia_mensal')).toMatchObject({
      sheet_type: 'service',
      simple_service: true,
    });
  });

  it('todo item aponta para ficha, componente e sistema que existem', () => {
    for (const item of items) {
      expect(sheet_types.has(item.sheet_type), item.code).toBe(true);
      if (item.default_component !== null) expect(component_codes.has(item.default_component), item.code).toBe(true);
      if (item.system !== null) expect(SYSTEMS, item.code).toContain(item.system);
    }
  });

  it('todo sinônimo aponta para um item que existe', () => {
    for (const synonym of synonyms) expect(item_codes.has(synonym.item_code), synonym.text).toBe(true);
  });

  it('todo item tem sinônimo, e a média fica em 4 ou mais por item', () => {
    const with_synonym = new Set(synonyms.map((synonym) => synonym.item_code));
    for (const item of items) expect(with_synonym.has(item.code), item.code).toBe(true);
    expect(synonyms.length / items.length).toBeGreaterThanOrEqual(4);
  });

  it('nenhum nome ou sinônimo repete o texto normalizado de outro (BAS-06)', () => {
    const seen = new Map<string, string>();
    const repeated: string[] = [];
    const texts = [
      ...items.map((item) => [item.name, item.code] as const),
      ...synonyms.map((synonym) => [synonym.text, synonym.item_code] as const),
    ];
    for (const [text, code] of texts) {
      const norm = normalize(text);
      expect(norm, text).not.toBe('');
      const before = seen.get(norm);
      if (before !== undefined) repeated.push(`${norm}: ${before} e ${code}`);
      seen.set(norm, code);
    }
    expect(repeated).toEqual([]);
  });

  it('os itens com validade e os serviços simples do PRD (seção 11) estão marcados', () => {
    const flagged = (flag: 'has_expiry' | 'simple_service') =>
      items.filter((item) => item[flag]).map((item) => item.code);
    expect(flagged('has_expiry')).toEqual(
      expect.arrayContaining([
        'itm_extintor',
        'itm_kit_primeiros_socorros',
        'itm_cinta_reboque',
        'itm_manilha',
        'itm_macaco',
      ]),
    );
    expect(flagged('simple_service')).toEqual(
      expect.arrayContaining([
        'itm_rodizio_pneus',
        'itm_calibragem_pneus',
        'itm_reaperto',
        'itm_lavagem_tecnica',
        'itm_conferencia_mensal',
      ]),
    );
  });

  it('a busca acha o item certo em primeiro, pelo nome e por cada sinônimo', () => {
    const dictionary: SearchDictionary = {
      items: items.map((item) => ({ code: item.code, name_norm: normalize(item.name), origin: 'baseline' })),
      synonyms: synonyms.map((synonym) => ({ text_norm: normalize(synonym.text), item_code: synonym.item_code })),
      brands: [],
    };
    const context = { usage: new Map(), today: '2026-01-01' };
    const texts = [
      ...items.map((item) => [item.name, item.code] as const),
      ...synonyms.map((synonym) => [synonym.text, synonym.item_code] as const),
    ];
    for (const [text, code] of texts) {
      const [first] = search_items(text, dictionary, context);
      expect(first, text).toMatchObject({ kind: 'item', item_code: code });
    }
    // Uma busca por nome e por sinônimo: passa do tempo padrão quando a suíte inteira roda junta.
  }, 60_000);
});

describe('marcas', () => {
  const sheet_types = new Set(sheets.map((sheet) => sheet.type));

  it('tem pelo menos 150 marcas (PRD, seção 11)', () => {
    expect(brands.length).toBeGreaterThanOrEqual(150);
  });

  it('toda marca aparece em pelo menos uma ficha que existe', () => {
    for (const brand of brands) {
      expect(brand.categories.length, brand.code).toBeGreaterThan(0);
      for (const category of brand.categories) expect(sheet_types.has(category), brand.code).toBe(true);
    }
  });

  it('nenhuma marca repete o nome normalizado de outra', () => {
    const names = brands.map((brand) => normalize(brand.name));
    for (const name of names) expect(name).not.toBe('');
    expect(new Set(names).size).toBe(names.length);
  });

  // DIC-17: no empate, o item vence a marca. Marca com o texto de um item nunca apareceria na busca.
  it('nenhuma marca tem o texto normalizado de um item ou sinônimo', () => {
    const terms = new Set([...items.map((item) => item.name), ...synonyms.map((synonym) => synonym.text)].map(normalize));
    expect(brands.filter((brand) => terms.has(normalize(brand.name))).map((brand) => brand.code)).toEqual([]);
  });

  it('a busca devolve a marca em primeiro quando o texto é o nome dela', () => {
    const dictionary: SearchDictionary = {
      items: items.map((item) => ({ code: item.code, name_norm: normalize(item.name), origin: 'baseline' })),
      synonyms: synonyms.map((synonym) => ({ text_norm: normalize(synonym.text), item_code: synonym.item_code })),
      brands: brands.map((brand) => ({ code: brand.code, name_norm: normalize(brand.name) })),
    };
    const context = { usage: new Map(), today: '2026-01-01' };
    const lost: string[] = [];
    for (const brand of brands) {
      const [first] = search_items(brand.name, dictionary, context);
      if (first?.kind !== 'brand' || first.brand_code !== brand.code) lost.push(brand.code);
    }
    expect(lost).toEqual([]);
  }, 60_000);
});

describe('produtos', () => {
  const brand_of = new Map(brands.map((brand) => [brand.code, brand]));

  it('tem pelo menos 300 produtos (PRD, seção 11)', () => {
    expect(products.length).toBeGreaterThanOrEqual(300);
  });

  it('todo produto aponta para uma marca que existe e para uma ficha em que ela aparece', () => {
    for (const product of products) {
      const brand = brand_of.get(product.brand_code);
      expect(brand, product.code).toBeDefined();
      expect(brand?.categories, product.code).toContain(product.sheet_type);
    }
  });

  // A chave canônica do produto é marca mais nome normalizado (spec, seção 5.2).
  it('nenhuma marca repete o nome normalizado de um produto', () => {
    const keys = products.map((product) => `${product.brand_code}|${normalize(product.name)}`);
    for (const product of products) expect(normalize(product.name), product.code).not.toBe('');
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('toda especificação é um campo da ficha do produto, com valor que o campo aceita', () => {
    for (const product of products) {
      for (const [key, value] of Object.entries(product.specs)) {
        const f = field(product.sheet_type, key);
        expect(f, `${product.code}.${key}`).toBeDefined();
        if (f && 'options' in f && f.options) expect(f.options, `${product.code}.${key}`).toContain(value);
      }
    }
  });

  // Nenhum produto traz litro, torque ou dado de fábrica de um veículo: só viscosidade, especificação e classe de pneu.
  it('as especificações ficam em viscosity, spec e usage_type', () => {
    const keys = new Set(products.flatMap((product) => Object.keys(product.specs)));
    expect([...keys].sort()).toEqual(['spec', 'usage_type', 'viscosity']);
    for (const product of products) {
      for (const value of Object.values(product.specs)) expect(typeof value, product.code).toBe('string');
    }
  });
});

describe('intervalos', () => {
  const lines: { item_code: string; km: number | null; months: number | null; source_title: string; source_url: string }[] =
    intervals.intervals;

  it('toda linha aponta para um item que existe, e nenhum item tem duas linhas', () => {
    const known = new Set(codes_of(items));
    for (const line of lines) expect(known.has(line.item_code), line.item_code).toBe(true);
    expect(new Set(lines.map((line) => line.item_code)).size).toBe(lines.length);
  });

  // Sem fonte, a linha não existe (BAS-02). O esquema exige os campos; aqui se confere que não estão vazios.
  it('toda linha tem fonte e pelo menos um intervalo', () => {
    for (const line of lines) {
      expect(line.source_title.trim(), line.item_code).not.toBe('');
      expect(line.source_url, line.item_code).toMatch(/^https?:\/\/\S+$/);
      expect(line.km !== null || line.months !== null, line.item_code).toBe(true);
    }
  });

  // O fator vale para todo intervalo (spec, RL4). Sem página que sustente isso, fica nulo (BAS-02).
  it('o fator de uso severo é nulo ou tem fonte', () => {
    const factor = intervals.severe_factor as { source_title: string; source_url: string } | null;
    if (factor === null) return;
    expect(factor.source_title.trim()).not.toBe('');
    expect(factor.source_url).toMatch(/^https?:\/\/\S+$/);
  });

  // approved_by é do responsável, na C5 (BAS-08).
  it('nenhuma linha traz approved_by preenchido', () => {
    for (const line of lines) expect((line as { approved_by?: string | null }).approved_by ?? null, line.item_code).toBeNull();
  });
});

describe('inspeções', () => {
  type Inspection = {
    item_code?: string | null | undefined;
    sheet_type?: string | null | undefined;
    text_key: string;
    safety: boolean;
    source_url?: string | undefined;
    approved_by?: string | null | undefined;
  };
  const lines: Inspection[] = inspections;
  const by_item = lines.filter((line) => line.item_code != null);
  const by_sheet = lines.filter((line) => line.item_code == null);

  // Inspeção padrão por ficha (PRD, seção 11): uma por tipo, com a chave que sheets.json declara.
  it('cada tipo de ficha tem uma linha só, com a chave padrão da ficha', () => {
    expect(by_sheet.map((line) => line.sheet_type).sort()).toEqual(sheets.map((sheet) => sheet.type).sort());
    for (const line of by_sheet) {
      expect(line.text_key, String(line.sheet_type)).toBe(sheets.find((sheet) => sheet.type === line.sheet_type)?.default_inspection_key);
    }
  });

  it('toda linha de item aponta para um item que existe, sem repetir item e chave', () => {
    const known = new Set(codes_of(items));
    for (const line of by_item) expect(known.has(String(line.item_code)), String(line.item_code)).toBe(true);
    expect(new Set(by_item.map((line) => `${line.item_code}|${line.text_key}`)).size).toBe(by_item.length);
  });

  // Inspeção específica só entra com fonte (BAS-02).
  it('toda linha de item tem a página de onde saiu', () => {
    for (const line of by_item) expect(line.source_url, `${line.item_code} ${line.text_key}`).toMatch(/^https?:\/\/\S+$/);
  });

  // Todo item das fichas de acessório, elétrico e suspensão tem inspeção (PRD, seção 11): a dele, ou a padrão da ficha.
  it('todo item de acessório, elétrico e suspensão tem inspeção', () => {
    const with_line = new Set(by_item.map((line) => line.item_code));
    const sheets_with_line = new Set(by_sheet.map((line) => line.sheet_type));
    for (const item of items) {
      if (!['accessory', 'electrical', 'suspension'].includes(item.sheet_type)) continue;
      expect(with_line.has(item.code) || sheets_with_line.has(item.sheet_type), item.code).toBe(true);
    }
  });

  // approved_by é do responsável, na C5 (BAS-08).
  it('nenhuma linha traz approved_by preenchido', () => {
    for (const line of lines) expect(line.approved_by ?? null, line.text_key).toBeNull();
  });
});

describe('terrenos', () => {
  type Effect = { component_code?: string | undefined; item_code?: string | undefined; inspection_key: string; safety: boolean };
  const rows: { code: string; name: string; effects: Effect[] }[] = terrains;

  // Os sete terrenos do PRD (seção 11): água, lama, areia, serra, pedra, poeira e asfalto longo.
  it('traz os sete terrenos do PRD', () => {
    expect(codes_of(rows).sort()).toEqual(
      ['ter_agua', 'ter_areia', 'ter_asfalto_longo', 'ter_lama', 'ter_pedra', 'ter_poeira', 'ter_serra'],
    );
  });

  it('todo efeito aponta para um componente ou um item que existe', () => {
    const known_components = new Set(codes_of(components));
    const known_items = new Set(codes_of(items));
    for (const terrain of rows) {
      for (const effect of terrain.effects) {
        const where = `${terrain.code} ${effect.inspection_key}`;
        if (effect.item_code !== undefined) expect(known_items.has(effect.item_code), where).toBe(true);
        else expect(known_components.has(String(effect.component_code)), where).toBe(true);
      }
    }
  });

  // A chave do efeito é terreno mais inspection_key (spec, seção 3.6).
  it('nenhum terreno repete inspection_key', () => {
    for (const terrain of rows) {
      const keys = terrain.effects.map((effect) => effect.inspection_key);
      expect(new Set(keys).size, terrain.code).toBe(keys.length);
    }
  });
});

describe('ocorrências', () => {
  type Advance = { item_code: string; advance_km: number; source_title: string; source_url: string };
  const rows: {
    code: string;
    terrains: string[];
    post_inspections: { inspection_key: string; component_code: string; safety: boolean }[];
    advance_reminders: Advance[];
  }[] = occurrences;

  // As cinco ocorrências do PRD (seção 11 e CHK-08). "Nada disso" é resposta da tela, não linha do dicionário.
  it('traz as cinco ocorrências do PRD', () => {
    expect(codes_of(rows).sort()).toEqual(
      ['occ_areia', 'occ_impacto_por_baixo', 'occ_lama_pesada', 'occ_superaquecimento', 'occ_travessia_agua'],
    );
  });

  it('toda ocorrência está ligada a pelo menos um terreno que existe', () => {
    const known = new Set(codes_of(terrains));
    for (const row of rows) {
      expect(row.terrains.length, row.code).toBeGreaterThan(0);
      for (const terrain of row.terrains) expect(known.has(terrain), `${row.code} ${terrain}`).toBe(true);
    }
  });

  it('toda inspeção de volta aponta para um componente que existe', () => {
    const known = new Set(codes_of(components));
    for (const row of rows) {
      expect(row.post_inspections.length, row.code).toBeGreaterThan(0);
      for (const post of row.post_inspections) expect(known.has(post.component_code), `${row.code} ${post.inspection_key}`).toBe(true);
    }
  });

  // O lembrete de volta é identificado pela viagem e pela inspection_key (spec, seção 3.4): duas ocorrências
  // marcadas na mesma viagem não podem trazer a mesma chave.
  it('nenhuma inspection_key de volta se repete no arquivo', () => {
    const keys = rows.flatMap((row) => row.post_inspections.map((post) => post.inspection_key));
    expect(new Set(keys).size).toBe(keys.length);
  });

  // Antecipação de lembrete só quando o dicionário define, com fonte (CHK-10).
  it('toda antecipação aponta para um item que existe e tem fonte', () => {
    const known = new Set(codes_of(items));
    for (const row of rows) {
      for (const advance of row.advance_reminders) {
        expect(known.has(advance.item_code), `${row.code} ${advance.item_code}`).toBe(true);
        expect(advance.source_title.trim(), `${row.code} ${advance.item_code}`).not.toBe('');
        expect(advance.source_url, `${row.code} ${advance.item_code}`).toMatch(/^https?:\/\/\S+$/);
      }
    }
  });
});

describe('regras de coerência', () => {
  type Match = { sheet_type?: string | undefined; item_code?: string | undefined; has_field?: string | undefined };
  const rules: {
    code: string;
    when: { record: Match; compare?: { key: string; op: string } | undefined };
    unless: { installed: Match } | null;
    question_key: string;
  }[] = coherence;
  const item_of = new Map(items.map((item) => [item.code, item]));

  // A ficha em que um Match cai: a que ele declara, ou a do item que ele cita.
  function sheet_of(match: Match): string | undefined {
    return match.sheet_type ?? item_of.get(String(match.item_code))?.sheet_type;
  }

  it('tem pelo menos 20 regras (PRD, seção 11)', () => {
    expect(rules.length).toBeGreaterThanOrEqual(20);
  });

  it('todo item citado existe', () => {
    for (const rule of rules) {
      for (const match of [rule.when.record, rule.unless?.installed]) {
        if (match?.item_code !== undefined) expect(item_of.has(match.item_code), rule.code).toBe(true);
      }
    }
  });

  it('todo campo comparado ou exigido é um campo da ficha em questão', () => {
    for (const rule of rules) {
      const compared = rule.when.compare?.key;
      if (compared !== undefined) expect(field(String(sheet_of(rule.when.record)), compared), rule.code).toBeDefined();
      for (const match of [rule.when.record, rule.unless?.installed]) {
        if (match?.has_field !== undefined) expect(field(String(sheet_of(match)), match.has_field), rule.code).toBeDefined();
      }
    }
  });

  it('cada regra tem a sua pergunta', () => {
    expect(new Set(rules.map((rule) => rule.question_key)).size).toBe(rules.length);
  });
});

describe('lista de bloqueio', () => {
  // A chave da lista é o termo normalizado (spec, seção 3.6).
  it('nenhum termo se repete depois de normalizado', () => {
    const norms = blocklist.map((line) => normalize(line.text));
    for (const line of blocklist) expect(normalize(line.text), line.text).not.toBe('');
    expect(new Set(norms).size).toBe(norms.length);
  });

  // "reverted" só nasce de uma reversão, com o app no ar (DIC-14).
  it('a lista inicial só traz palavrão, propaganda, telefone e termo ofensivo', () => {
    for (const line of blocklist) expect(['profanity', 'advertising', 'phone', 'offensive'], line.text).toContain(line.reason);
  });

  it('nenhum termo bloqueia um nome do próprio dicionário', () => {
    const blocked = new Set(blocklist.map((line) => normalize(line.text)));
    const names = [
      ...items.map((item) => item.name),
      ...synonyms.map((synonym) => synonym.text),
      ...brands.map((brand) => brand.name),
      ...products.map((product) => product.name),
      ...components.map((component) => component.name),
      ...locations.map((location) => location.name),
    ];
    for (const name of names) expect(blocked.has(normalize(name)), name).toBe(false);
  });
});
