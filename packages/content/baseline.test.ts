import { describe, expect, it } from 'vitest';
import { normalize } from '../core/normalize.ts';
import { search_items, type SearchDictionary } from '../core/search_items.ts';
import components from './components.json' with { type: 'json' };
import documents from './documents.json' with { type: 'json' };
import items from './items.json' with { type: 'json' };
import locations from './locations.json' with { type: 'json' };
import sheets from './sheets.json' with { type: 'json' };
import synonyms from './synonyms.json' with { type: 'json' };
import { validate_content, type ContentFile } from './validate.ts';

// Primeira parte da baseline (C2a): arquivos de estrutura e amostra de itens com sinônimos.
const FILES: [ContentFile, unknown][] = [
  ['sheets.json', sheets],
  ['components.json', components],
  ['locations.json', locations],
  ['documents.json', documents],
  ['items.json', items],
  ['synonyms.json', synonyms],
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

  it('tem pelo menos 50 itens', () => {
    expect(items.length).toBeGreaterThanOrEqual(50);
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
