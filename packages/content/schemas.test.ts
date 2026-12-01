import { describe, expect, it } from 'vitest';
import blocklist from './examples/blocklist.example.json' with { type: 'json' };
import brands from './examples/brands.example.json' with { type: 'json' };
import coherence from './examples/coherence.example.json' with { type: 'json' };
import components from './examples/components.example.json' with { type: 'json' };
import coverage_tests from './examples/coverage_tests.example.json' with { type: 'json' };
import documents from './examples/documents.example.json' with { type: 'json' };
import inspections from './examples/inspections.example.json' with { type: 'json' };
import intervals from './examples/intervals.example.json' with { type: 'json' };
import items from './examples/items.example.json' with { type: 'json' };
import locations from './examples/locations.example.json' with { type: 'json' };
import normalize_cases_example from './examples/normalize_cases.example.json' with { type: 'json' };
import occurrences from './examples/occurrences.example.json' with { type: 'json' };
import products from './examples/products.example.json' with { type: 'json' };
import sheets from './examples/sheets.example.json' with { type: 'json' };
import synonyms from './examples/synonyms.example.json' with { type: 'json' };
import terrains from './examples/terrains.example.json' with { type: 'json' };
import normalize_cases from './normalize_cases.json' with { type: 'json' };
import { CONTENT_FILES, CONTENT_SCHEMAS, is_date, validate_content, type ContentFile } from './validate.ts';

// O exemplo de cada esquema fica em examples/, com o nome do arquivo mais ".example".
const EXAMPLES: Record<ContentFile, unknown> = {
  'sheets.json': sheets,
  'components.json': components,
  'locations.json': locations,
  'items.json': items,
  'synonyms.json': synonyms,
  'brands.json': brands,
  'products.json': products,
  'intervals.json': intervals,
  'inspections.json': inspections,
  'terrains.json': terrains,
  'occurrences.json': occurrences,
  'coherence.json': coherence,
  'documents.json': documents,
  'blocklist.json': blocklist,
  'coverage_tests.json': coverage_tests,
  'normalize_cases.json': normalize_cases_example,
};

// Nos testes de recusa, o exemplo é copiado e estragado em um ponto só.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Loose = any;
type Break = [what: string, change: (data: Loose) => void];

function broken(file: ContentFile, change: (data: Loose) => void): unknown {
  const copy: Loose = JSON.parse(JSON.stringify(EXAMPLES[file]));
  change(copy);
  return copy;
}

// Linhas do arquivo: a lista da raiz ou, em intervals.json, a lista `intervals`.
function rows_of(data: Loose): Loose[] {
  return Array.isArray(data) ? data : data.intervals;
}

const BREAKS: Record<ContentFile, Break[]> = {
  'sheets.json': [
    ['ficha fora das sete', (d) => (d[0].type = 'engine')],
    ['sem default_inspection_key', (d) => delete d[0].default_inspection_key],
    ['default_inspection_key vazia', (d) => (d[0].default_inspection_key = '')],
    ['fields que não é lista', (d) => (d[0].fields = {})],
    ['campo sem key', (d) => delete d[0].fields[0].key],
    ['campo com key com espaço', (d) => (d[0].fields[0].key = 'tire size')],
    ['campo sem label_key', (d) => delete d[0].fields[0].label_key],
    ['kind desconhecido', (d) => (d[0].fields[0].kind = 'select')],
    ['essential como texto', (d) => (d[0].fields[0].essential = 'true')],
    ['essential_when sem equals', (d) => (d[0].fields[0].essential_when = { key: 'wiring' })],
    ['essential_when com chave a mais', (d) => (d[0].fields[0].essential_when = { key: 'wiring', equals: 'direct', op: 'eq' })],
    ['options vazia', (d) => (d[0].fields[0].options = [])],
    ['options repetida', (d) => (d[0].fields[0].options = ['ok', 'ok'])],
    ['options com número', (d) => (d[0].fields[0].options = [1, 2])],
    ['unit fora das canônicas', (d) => (d[0].fields[0].unit = 'litros')],
    ['sort com casa decimal', (d) => (d[0].fields[0].sort = 1.5)],
    ['sem sort', (d) => delete d[0].fields[0].sort],
    ['campo com chave a mais', (d) => (d[0].fields[0].hint = 'x')],
  ],
  'components.json': [
    ['código sem o prefixo cmp_', (d) => (d[0].code = 'exemplo_um')],
    ['código com prefixo de item', (d) => (d[0].code = 'itm_exemplo_um')],
    ['código com maiúscula', (d) => (d[0].code = 'cmp_Exemplo')],
    ['código com hífen', (d) => (d[0].code = 'cmp_exemplo-um')],
    ['código curto demais', (d) => (d[0].code = 'cmp_ab')],
    ['código longo demais', (d) => (d[0].code = `cmp_${'a'.repeat(41)}`)],
    ['sem name', (d) => delete d[0].name],
    ['name vazio', (d) => (d[0].name = '')],
    ['name com espaço no fim', (d) => (d[0].name = 'Componente ')],
    ['optional como número', (d) => (d[0].optional = 0)],
    ['sem optional', (d) => delete d[0].optional],
    ['system como lista', (d) => (d[0].system = ['motor'])],
    ['sort como texto', (d) => (d[0].sort = '10')],
  ],
  'locations.json': [
    ['código sem o prefixo loc_', (d) => (d[0].code = 'cmp_exemplo_um')],
    ['sem code', (d) => delete d[0].code],
    ['name como número', (d) => (d[0].name = 1)],
    ['name só com espaços', (d) => (d[0].name = '   ')],
  ],
  'items.json': [
    ['código sem o prefixo itm_', (d) => (d[0].code = 'prv_k3m9x2ab7q4d')],
    ['código com acento', (d) => (d[0].code = 'itm_óleo')],
    ['sem name', (d) => delete d[0].name],
    ['name com quebra de linha', (d) => (d[0].name = 'Item\nde exemplo')],
    ['ficha fora das sete', (d) => (d[0].sheet_type = 'part')],
    ['default_component que não é código de componente', (d) => (d[0].default_component = 'Componente de exemplo')],
    ['simple_service como texto', (d) => (d[0].simple_service = 'false')],
    ['sem has_expiry', (d) => delete d[0].has_expiry],
    ['sem safety', (d) => delete d[0].safety],
    ['safety nulo', (d) => (d[0].safety = null)],
    ['system como número', (d) => (d[0].system = 3)],
    ['chave do banco que não é do arquivo', (d) => (d[0].origin = 'baseline')],
  ],
  'synonyms.json': [
    ['sem text', (d) => delete d[0].text],
    ['text vazio', (d) => (d[0].text = '')],
    ['item_code que não é código de item', (d) => (d[0].item_code = 'Item de exemplo um')],
    ['sem item_code', (d) => delete d[0].item_code],
    ['kind fora da lista', (d) => (d[0].kind = 'regional')],
    ['sem kind', (d) => delete d[0].kind],
  ],
  'brands.json': [
    ['código sem o prefixo brd_', (d) => (d[0].code = 'marca_exemplo')],
    ['sem name', (d) => delete d[0].name],
    ['categories com ficha fora das sete', (d) => (d[0].categories = ['oil'])],
    ['categories repetida', (d) => (d[0].categories = ['tire', 'tire'])],
    ['categories como texto', (d) => (d[0].categories = 'tire')],
    ['sem categories', (d) => delete d[0].categories],
  ],
  'products.json': [
    ['código sem o prefixo prd_', (d) => (d[0].code = 'brd_marca_exemplo')],
    ['brand_code que não é código de marca', (d) => (d[0].brand_code = 'Marca Exemplo')],
    ['sem brand_code', (d) => delete d[0].brand_code],
    ['ficha fora das sete', (d) => (d[0].sheet_type = 'oil')],
    ['specs como lista', (d) => (d[0].specs = ['spec'])],
    ['specs com valor que é objeto', (d) => (d[0].specs = { spec: { text: 'x' } })],
    ['specs com valor nulo', (d) => (d[0].specs = { spec: null })],
    ['specs com chave com espaço', (d) => (d[0].specs = { 'tire size': 'x' })],
    ['sem specs', (d) => delete d[0].specs],
  ],
  'intervals.json': [
    ['sem severe_factor', (d) => delete d.severe_factor],
    ['sem intervals', (d) => delete d.intervals],
    ['raiz com chave a mais', (d) => (d.version = 1)],
    ['fator como número solto, sem fonte', (d) => (d.severe_factor = 0.5)],
    ['fator sem source_url', (d) => delete d.severe_factor.source_url],
    ['fator sem checked_at', (d) => delete d.severe_factor.checked_at],
    ['fator zero', (d) => (d.severe_factor.value = 0)],
    ['fator maior que 1', (d) => (d.severe_factor.value = 1.5)],
    ['fator com três casas', (d) => (d.severe_factor.value = 0.555)],
    ['fator como texto', (d) => (d.severe_factor.value = '0,5')],
    ['intervalo sem km e sem months', (d) => delete d.intervals[1].months],
    ['intervalo com km e months nulos', (d) => Object.assign(d.intervals[0], { km: null, months: null })],
    ['km zero', (d) => (d.intervals[0].km = 0)],
    ['km negativo', (d) => (d.intervals[0].km = -1000)],
    ['km com casa decimal', (d) => (d.intervals[0].km = 1000.5)],
    ['km como texto', (d) => (d.intervals[0].km = '1.000')],
    ['months zero', (d) => (d.intervals[0].months = 0)],
    ['intervalo sem source_title', (d) => delete d.intervals[0].source_title],
    ['intervalo sem source_url', (d) => delete d.intervals[0].source_url],
    ['source_url nula', (d) => (d.intervals[0].source_url = null)],
    ['source_url que não é endereço', (d) => (d.intervals[0].source_url = 'manual do proprietário')],
    ['intervalo sem checked_at', (d) => delete d.intervals[0].checked_at],
    ['checked_at em formato brasileiro', (d) => (d.intervals[0].checked_at = '01/01/2026')],
    ['checked_at com dia que não existe', (d) => (d.intervals[0].checked_at = '2026-02-30')],
    ['checked_at com hora', (d) => (d.intervals[0].checked_at = '2026-01-01T00:00:00Z')],
    ['item_code que não é código de item', (d) => (d.intervals[0].item_code = 'cmp_exemplo_um')],
    ['approved_by como booleano', (d) => (d.intervals[0].approved_by = true)],
  ],
  'inspections.json': [
    ['sem item_code e sem sheet_type', (d) => delete d[0].sheet_type],
    ['com item_code e sheet_type', (d) => (d[1].sheet_type = 'wear_part')],
    ['item_code e sheet_type nulos', (d) => (d[2].sheet_type = null)],
    ['inspeção de item sem source_url', (d) => delete d[1].source_url],
    ['inspeção de item com source_url nula', (d) => (d[1].source_url = null)],
    ['source_url que não é endereço', (d) => (d[1].source_url = 'fonte')],
    ['ficha fora das sete', (d) => (d[0].sheet_type = 'brake')],
    ['item_code que não é código de item', (d) => (d[1].item_code = 'exemplo')],
    ['sem text_key', (d) => delete d[0].text_key],
    ['text_key com o texto no lugar da chave', (d) => (d[0].text_key = 'conferir fixação e funcionamento')],
    ['sem safety', (d) => delete d[0].safety],
    ['approved_by como booleano', (d) => (d[0].approved_by = true)],
  ],
  'terrains.json': [
    ['código sem o prefixo ter_', (d) => (d[0].code = 'occ_exemplo_um')],
    ['sem name', (d) => delete d[0].name],
    ['sem effects', (d) => delete d[0].effects],
    ['efeito sem componente e sem item', (d) => delete d[0].effects[0].component_code],
    ['efeito com componente nulo e sem item', (d) => (d[0].effects[0].component_code = null)],
    ['efeito com component_code que não é código de componente', (d) => (d[0].effects[0].component_code = 'itm_exemplo_um')],
    ['efeito com item_code que não é código de item', (d) => (d[0].effects[1].item_code = 'cmp_exemplo_um')],
    ['efeito sem inspection_key', (d) => delete d[0].effects[0].inspection_key],
    ['efeito sem safety', (d) => delete d[0].effects[0].safety],
    ['efeito com chave a mais', (d) => (d[0].effects[0].terrain_code = 'ter_exemplo_um')],
  ],
  'occurrences.json': [
    ['código sem o prefixo occ_', (d) => (d[0].code = 'ter_exemplo_um')],
    ['sem terrains', (d) => delete d[0].terrains],
    ['terrains com código de outro tipo', (d) => (d[0].terrains = ['cmp_exemplo_um'])],
    ['terrains repetido', (d) => (d[0].terrains = ['ter_exemplo_um', 'ter_exemplo_um'])],
    ['sem post_inspections', (d) => delete d[0].post_inspections],
    ['inspeção sem inspection_key', (d) => delete d[0].post_inspections[0].inspection_key],
    ['inspeção sem component_code', (d) => delete d[0].post_inspections[0].component_code],
    ['inspeção sem safety', (d) => delete d[0].post_inspections[0].safety],
    ['inspeção com chave a mais', (d) => (d[0].post_inspections[0].item_code = 'itm_exemplo_um')],
    ['sem advance_reminders', (d) => delete d[0].advance_reminders],
    ['antecipação sem fonte', (d) => delete d[0].advance_reminders[0].source_url],
    ['antecipação sem source_title', (d) => delete d[0].advance_reminders[0].source_title],
    ['antecipação com advance_km zero', (d) => (d[0].advance_reminders[0].advance_km = 0)],
    ['antecipação com advance_km negativo', (d) => (d[0].advance_reminders[0].advance_km = -2000)],
    ['antecipação com item_code que não é código de item', (d) => (d[0].advance_reminders[0].item_code = 'x')],
  ],
  'coherence.json': [
    ['código sem o prefixo coh_', (d) => (d[0].code = 'exemplo')],
    ['sem when', (d) => delete d[0].when],
    ['when sem record', (d) => delete d[0].when.record],
    ['when com chave fora do formato', (d) => (d[0].when.previous = { sheet_type: 'tire' })],
    ['Match vazio', (d) => (d[0].when.record = {})],
    ['Match com chave fora do formato', (d) => (d[0].when.record.brand_code = 'brd_marca_exemplo')],
    ['Match com ficha fora das sete', (d) => (d[0].when.record.sheet_type = 'wheel')],
    ['Match com item_code que não é código de item', (d) => (d[1].when.record.item_code = 'pneu')],
    ['compare com op fora de gt e lt', (d) => (d[0].when.compare.op = 'eq')],
    ['compare sem key', (d) => delete d[0].when.compare.key],
    ['compare com chave a mais', (d) => (d[0].when.compare.value = 33)],
    ['unless com chave fora do formato', (d) => (d[0].unless = { record: { sheet_type: 'suspension' } })],
    ['unless com chave a mais', (d) => (d[0].unless.compare = { key: 'lift_height', op: 'gt' })],
    ['unless com Match vazio', (d) => (d[0].unless.installed = {})],
    ['unless como texto', (d) => (d[0].unless = 'suspension')],
    ['sem question_key', (d) => delete d[0].question_key],
  ],
  'documents.json': [
    ['código sem o prefixo doc_', (d) => (d[0].code = 'exemplo_um')],
    ['sem name', (d) => delete d[0].name],
    ['period_months zero', (d) => (d[0].period_months = 0)],
    ['period_months com casa decimal', (d) => (d[0].period_months = 1.5)],
    ['period_months como texto', (d) => (d[0].period_months = '12')],
  ],
  'blocklist.json': [
    ['sem text', (d) => delete d[0].text],
    ['text vazio', (d) => (d[0].text = '')],
    ['reason fora da lista', (d) => (d[0].reason = 'spam')],
    ['sem reason', (d) => delete d[0].reason],
    ['text_norm no lugar de text', (d) => Object.assign(d[0], { text_norm: d[0].text, text: undefined })],
  ],
  'coverage_tests.json': [
    ['sem phrase', (d) => delete d[0].phrase],
    ['phrase vazia', (d) => (d[0].phrase = '')],
    ['sem term', (d) => delete d[0].term],
    ['term só com espaços', (d) => (d[0].term = '  ')],
    ['sem expected_item', (d) => delete d[0].expected_item],
    ['expected_item com o nome no lugar do código', (d) => (d[0].expected_item = 'Item de exemplo um')],
    ['sem reserved', (d) => delete d[0].reserved],
    ['reserved como texto', (d) => (d[0].reserved = 'sim')],
  ],
  'normalize_cases.json': [
    ['sem input', (d) => delete d[0].input],
    ['sem output', (d) => delete d[0].output],
    ['output como número', (d) => (d[0].output = 12)],
    ['input nulo', (d) => (d[0].input = null)],
  ],
};

describe.each(CONTENT_FILES)('esquema de %s', (file) => {
  it('tem esquema', () => {
    expect(CONTENT_SCHEMAS[file]).toMatchObject({ title: file });
  });

  it('valida o arquivo de exemplo', () => {
    expect(validate_content(file, EXAMPLES[file])).toEqual({ valid: true });
  });

  it('o exemplo tem pelo menos uma linha', () => {
    expect(rows_of(EXAMPLES[file]).length).toBeGreaterThan(0);
  });

  it('recusa a raiz no formato errado', () => {
    const wrong_root = Array.isArray(EXAMPLES[file]) ? { rows: EXAMPLES[file] } : [EXAMPLES[file]];
    expect(validate_content(file, wrong_root).valid).toBe(false);
    expect(validate_content(file, null).valid).toBe(false);
    expect(validate_content(file, 'texto').valid).toBe(false);
  });

  it('recusa linha que não é objeto', () => {
    expect(validate_content(file, broken(file, (d) => rows_of(d).push('texto'))).valid).toBe(false);
    expect(validate_content(file, broken(file, (d) => rows_of(d).push(null))).valid).toBe(false);
  });

  it('recusa campo desconhecido', () => {
    const result = validate_content(
      file,
      broken(file, (d) => (rows_of(d)[0].campo_desconhecido = 'x')),
    );
    expect(result.valid).toBe(false);
  });

  it.each(BREAKS[file])('recusa: %s', (_what, change) => {
    const result = validate_content(file, broken(file, change));
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.errors.length).toBeGreaterThan(0);
      expect(result.errors[0]?.message).not.toBe('');
    }
  });
});

describe('validate_content', () => {
  it('aponta onde está o erro', () => {
    const result = validate_content(
      'items.json',
      broken('items.json', (d) => (d[1].sheet_type = 'part')),
    );
    expect(result).toEqual({
      valid: false,
      errors: [{ path: '/1/sheet_type', message: 'must be equal to one of the allowed values' }],
    });
  });

  it('devolve todos os erros, não só o primeiro', () => {
    const result = validate_content(
      'locations.json',
      broken('locations.json', (d) => {
        d[0].code = 'x';
        d[1].name = '';
      }),
    );
    expect(result.valid).toBe(false);
    if (!result.valid) expect(result.errors.map((error) => error.path)).toEqual(['/0/code', '/1/name']);
  });

  it('aceita lista vazia', () => {
    for (const file of CONTENT_FILES) {
      if (file === 'intervals.json') continue;
      expect(validate_content(file, [])).toEqual({ valid: true });
    }
    expect(validate_content('intervals.json', { severe_factor: null, intervals: [] })).toEqual({ valid: true });
  });

  it('campo opcional pode ser omitido ou nulo', () => {
    expect(
      validate_content('components.json', [
        { code: 'cmp_exemplo_um', name: 'Componente de exemplo um', optional: false, sort: 1 },
        { code: 'cmp_exemplo_dois', name: 'Componente de exemplo dois', optional: false, system: null, sort: 2 },
      ]),
    ).toEqual({ valid: true });
  });

  it('fator de uso severo aceita os limites 0,10 e 1,00 e valores de duas casas', () => {
    for (const value of [0.1, 0.57, 0.7, 1]) {
      const data = broken('intervals.json', (d) => (d.severe_factor.value = value));
      expect(validate_content('intervals.json', data)).toEqual({ valid: true });
    }
    const below = broken('intervals.json', (d) => (d.severe_factor.value = 0.09));
    expect(validate_content('intervals.json', below).valid).toBe(false);
  });

  it('o arquivo normalize_cases.json de verdade passa no esquema', () => {
    expect(validate_content('normalize_cases.json', normalize_cases)).toEqual({ valid: true });
    expect(normalize_cases).toHaveLength(64);
  });
});

describe('is_date', () => {
  it.each(['2026-01-01', '2024-02-29', '2026-12-31', '0099-01-01'])('aceita %s', (text) => {
    expect(is_date(text)).toBe(true);
  });

  it.each(['2026-02-29', '2026-13-01', '2026-00-10', '2026-04-31', '2026-1-1', '01/01/2026', '2026-01-01T00:00:00Z', ' 2026-01-01', ''])(
    'recusa %s',
    (text) => {
      expect(is_date(text)).toBe(false);
    },
  );
});
