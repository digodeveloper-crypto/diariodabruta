// content:check: os 11 passos de validação da baseline (spec, seção 5.7).
// Função pura: quem lê os arquivos, o git e as migrações é content-check.mjs.
// Frases reservadas (BAS-13): o relatório só mostra o percentual delas, nunca qual falhou.
import { normalize } from '../core/normalize.ts';
import { search_items, type SearchDictionary } from '../core/search_items.ts';
import { CONTENT_FILES, validate_content, type ContentFile } from './validate.ts';

export type StepStatus = 'ok' | 'fail' | 'pending';

export interface StepResult {
  readonly step: number;
  readonly title: string;
  readonly status: StepStatus;
  readonly problems: readonly string[];
  readonly notes: readonly string[];
}

// Origem de cada `approved_by` preenchido, na ordem em que aparece no arquivo.
export interface ApprovalOrigin {
  readonly commit: string | null; // nulo: a linha ainda não está em commit
  readonly agent: boolean; // o commit traz Co-Authored-By, a marca de commit de agente
}

export interface Migration {
  readonly name: string;
  readonly sql: string;
}

export interface ContentCheckInput {
  readonly files: Readonly<Record<ContentFile, unknown>>;
  readonly texts: Readonly<Record<string, unknown>>;
  readonly approvals: Readonly<Record<'intervals.json' | 'inspections.json', readonly ApprovalOrigin[]>>;
  readonly migrations: readonly Migration[];
  readonly baseline_version: string;
}

export interface CoverageFailure {
  readonly term: string;
  readonly expected_item: string;
  readonly top: readonly string[];
}

export interface CoverageResult {
  readonly tuning: { readonly total: number; readonly passed: number; readonly failures: readonly CoverageFailure[] };
  // Das reservadas, só os números (BAS-13).
  readonly reserved: { readonly total: number; readonly passed: number };
}

export interface ContentCheckResult {
  readonly steps: readonly StepResult[];
  readonly coverage: CoverageResult | null;
  readonly baseline_version: string;
}

// Exigências do teste de cobertura (BAS-12, BAS-13) e posições que contam.
export const COVERAGE_MIN_TUNING = 0.9;
export const COVERAGE_MIN_RESERVED = 0.85;
const COVERAGE_TOP = 3;
// Data fixa do teste: a busca só usa a data para o bônus de uso recente, e o teste não tem uso.
const COVERAGE_TODAY = '2026-01-01';

// Mínimos por bloco (PRD, seção 11).
export const MINIMUMS = {
  sheets: 7,
  components: 15,
  items: 400,
  synonyms_per_item: 4,
  locations: 30,
  brands: 150,
  products: 300,
  coherence: 20,
} as const;
const TERRAINS = ['ter_agua', 'ter_areia', 'ter_asfalto_longo', 'ter_lama', 'ter_pedra', 'ter_poeira', 'ter_serra'];
const OCCURRENCES = ['occ_areia', 'occ_impacto_por_baixo', 'occ_lama_pesada', 'occ_superaquecimento', 'occ_travessia_agua'];
const DOCUMENTS = ['doc_licenciamento', 'doc_ipva', 'doc_seguro', 'doc_cnh'];
const EXPIRY_ITEMS = ['itm_extintor', 'itm_kit_primeiros_socorros', 'itm_cinta_reboque', 'itm_manilha', 'itm_macaco'];
const SIMPLE_SERVICES = ['itm_rodizio_pneus', 'itm_calibragem_pneus', 'itm_reaperto', 'itm_lavagem_tecnica'];
const INSPECTED_SHEETS = ['accessory', 'electrical', 'suspension'];

// Código reservado e chaves de campo reservadas de cada ficha (spec, seção 5.1). As de "qualquer"
// ficha (component, brand, product, location) não são obrigatórias em todas.
const RESERVED_ITEM = 'itm_conferencia_mensal';
const RESERVED_KEYS: Readonly<Record<string, readonly string[]>> = {
  fluid: ['viscosity', 'spec'],
  tire: ['tire_size'],
  suspension: ['lift_height'],
  accessory: ['spec', 'weight_kg', 'power_source', 'fuse_amps', 'fuse_location', 'wiring'],
  electrical: ['power_source', 'fuse_amps', 'fuse_location', 'wiring'],
  service: ['oil_level', 'tires_state'],
};
// Os dezesseis sistemas de BAS-01.
const SYSTEMS = [
  'motor', 'transmissão', 'eixos', 'suspensão', 'direção', 'freios', 'rodas', 'elétrica',
  'arrefecimento', 'combustível', 'admissão', 'escape', 'carroceria', 'interior', 'recuperação', 'camping embarcado',
];
// Temas de BAS-08 que pedem aprovação mesmo sem `safety`: freios, direção, pneus (e rodas), cintas e guincho.
const APPROVAL_COMPONENTS = ['cmp_freios', 'cmp_direcao', 'cmp_rodas_pneus'];
const APPROVAL_ITEM_PATTERN = /cinta|guincho/;

// Passo 7 (BAS-03), sobre o texto já normalizado: litro, torque e dado de fábrica.
const FACTORY_PATTERNS: readonly [string, RegExp][] = [
  ['litro', /(?<![a-z0-9.])\d+(?:\.\d+)?l(?![a-z0-9])/],
  ['torque', /(?<![a-z0-9.])\d+(?:\.\d+)?\s?(?:nm|kgfm|kgf m|kgm|lbft|lb ft|lbf ft)(?![a-z0-9])/],
  ['torque', /(?:^| )torque(?: [a-z]+)* \d/],
  ['dado de fábrica', /(?:^| )fabrica(?: |$)/],
];

// Formas soltas dos arquivos, depois de o passo 1 conferir o esquema.
interface Item { code: string; name: string; sheet_type: string; default_component: string | null; simple_service: boolean; has_expiry: boolean; safety: boolean; system: string | null }
interface Synonym { text: string; item_code: string }
interface Field { key: string; label_key: string; options?: string[] }
interface Sheet { type: string; default_inspection_key: string; fields: Field[] }
interface Coded { code: string; name: string }
interface Component extends Coded { system: string }
interface Brand extends Coded { categories: string[] }
interface Product extends Coded { brand_code: string; sheet_type: string; specs: Record<string, unknown> }
interface Interval { item_code: string; km?: number | null; months?: number | null; source_title: string; source_url: string; checked_at: string; approved_by?: string | null }
interface Intervals { severe_factor: { source_title: string; source_url: string } | null; intervals: Interval[] }
interface Inspection { item_code?: string | null; sheet_type?: string | null; text_key: string; safety: boolean; source_url?: string | null; approved_by?: string | null }
interface Effect { component_code?: string | null; item_code?: string | null; inspection_key: string }
interface Terrain extends Coded { effects: Effect[] }
interface Advance { item_code: string; source_title: string; source_url: string }
interface Occurrence extends Coded { terrains: string[]; post_inspections: { inspection_key: string; component_code: string }[]; advance_reminders: Advance[] }
interface Match { sheet_type?: string; item_code?: string; has_field?: string }
interface Rule { code: string; when: { record: Match; compare?: { key: string } }; unless: { installed: Match } | null; question_key: string }
interface Blocked { text: string }
interface CoverageTest { phrase: string; term: string; expected_item: string; reserved: boolean }
interface NormalizeCase { input: string; output: string }

interface Data {
  sheets: Sheet[];
  components: Component[];
  locations: Coded[];
  items: Item[];
  synonyms: Synonym[];
  brands: Brand[];
  products: Product[];
  intervals: Intervals;
  inspections: Inspection[];
  terrains: Terrain[];
  occurrences: Occurrence[];
  coherence: Rule[];
  documents: Coded[];
  blocklist: Blocked[];
  coverage_tests: CoverageTest[];
  normalize_cases: NormalizeCase[];
}

function data_of(files: Readonly<Record<ContentFile, unknown>>): Data {
  const get = <T>(file: ContentFile) => files[file] as T;
  return {
    sheets: get('sheets.json'),
    components: get('components.json'),
    locations: get('locations.json'),
    items: get('items.json'),
    synonyms: get('synonyms.json'),
    brands: get('brands.json'),
    products: get('products.json'),
    intervals: get('intervals.json'),
    inspections: get('inspections.json'),
    terrains: get('terrains.json'),
    occurrences: get('occurrences.json'),
    coherence: get('coherence.json'),
    documents: get('documents.json'),
    blocklist: get('blocklist.json'),
    coverage_tests: get('coverage_tests.json'),
    normalize_cases: get('normalize_cases.json'),
  };
}

function step(number: number, title: string, problems: string[], notes: string[] = [], pending = false): StepResult {
  const status: StepStatus = problems.length > 0 ? 'fail' : pending ? 'pending' : 'ok';
  return { step: number, title, status, problems, notes };
}

function repeated(values: readonly string[]): string[] {
  const seen = new Set<string>();
  const twice = new Set<string>();
  for (const value of values) (seen.has(value) ? twice : seen).add(value);
  return [...twice];
}

// Passo 1. Esquema de cada arquivo e formato dos códigos (BAS-05), mais código repetido no arquivo.
function step_1(files: Readonly<Record<ContentFile, unknown>>): StepResult {
  const problems: string[] = [];
  for (const file of CONTENT_FILES) {
    const result = validate_content(file, files[file]);
    if (result.valid) continue;
    for (const error of result.errors) problems.push(`${file} ${schema_path(file, files[file], error.path)}: ${error.message}`);
  }
  if (problems.length > 0) return step(1, 'Esquema e formato dos códigos', problems);
  const data = data_of(files);
  const coded: [string, readonly { code: string }[]][] = [
    ['components.json', data.components],
    ['locations.json', data.locations],
    ['items.json', data.items],
    ['brands.json', data.brands],
    ['products.json', data.products],
    ['terrains.json', data.terrains],
    ['occurrences.json', data.occurrences],
    ['coherence.json', data.coherence],
    ['documents.json', data.documents],
  ];
  for (const [file, rows] of coded) for (const code of repeated(rows.map((row) => row.code))) problems.push(`${file}: código repetido ${code}`);
  for (const type of repeated(data.sheets.map((sheet) => sheet.type))) problems.push(`sheets.json: ficha repetida ${type}`);
  for (const sheet of data.sheets) {
    for (const key of repeated(sheet.fields.map((field) => field.key))) problems.push(`sheets.json ${sheet.type}: campo repetido ${key}`);
  }
  return step(1, 'Esquema e formato dos códigos', problems);
}

// Um erro de esquema numa frase reservada não diz qual frase é.
function schema_path(file: ContentFile, data: unknown, path: string): string {
  if (file !== 'coverage_tests.json' || !Array.isArray(data)) return path || '(raiz)';
  const index = /^\/(\d+)/.exec(path)?.[1];
  const row: unknown = index === undefined ? undefined : data[Number(index)];
  const reserved = typeof row === 'object' && row !== null && (row as { reserved?: unknown }).reserved !== false;
  return reserved ? '(frase reservada)' : path;
}

// Passo 2. Nenhum par de itens ou sinônimos com o mesmo texto normalizado (BAS-06; o PRD não deixa repetir nem no mesmo item).
function step_2(data: Data): StepResult {
  const problems: string[] = [];
  const seen = new Map<string, string>();
  const texts = [
    ...data.items.map((item) => [item.name, item.code] as const),
    ...data.synonyms.map((synonym) => [synonym.text, synonym.item_code] as const),
  ];
  for (const [text, code] of texts) {
    const norm = normalize(text);
    if (norm === '') problems.push(`"${text}" (${code}) fica vazio depois de normalizado`);
    const before = seen.get(norm);
    if (before !== undefined) problems.push(`"${norm}" aparece em ${before} e em ${code}`);
    else seen.set(norm, code);
  }
  return step(2, 'Sem texto repetido depois de normalizado', problems);
}

// Toda chave de texto que packages/content cita (doc/decisoes.md, D-044).
function cited_text_keys(data: Data): string[] {
  const keys: string[] = [];
  for (const sheet of data.sheets) {
    keys.push(sheet.default_inspection_key);
    for (const field of sheet.fields) {
      keys.push(field.label_key);
      for (const option of field.options ?? []) keys.push(`${field.label_key}.option.${option}`);
    }
  }
  for (const line of data.inspections) keys.push(line.text_key);
  for (const terrain of data.terrains) for (const effect of terrain.effects) keys.push(effect.inspection_key);
  for (const occurrence of data.occurrences) for (const post of occurrence.post_inspections) keys.push(post.inspection_key);
  for (const rule of data.coherence) keys.push(rule.question_key);
  return keys;
}

// Passo 3. Toda referência de código existe; o código reservado e as chaves de campo reservadas existem.
function step_3(data: Data, texts: Readonly<Record<string, unknown>>): StepResult {
  const problems: string[] = [];
  const items = new Map(data.items.map((item) => [item.code, item]));
  const components = new Set(data.components.map((row) => row.code));
  const brands = new Map(data.brands.map((row) => [row.code, row]));
  const terrains = new Set(data.terrains.map((row) => row.code));
  const sheets = new Map(data.sheets.map((sheet) => [sheet.type, sheet]));
  const field_of = (type: string | undefined, key: string) => sheets.get(type ?? '')?.fields.find((field) => field.key === key);
  const missing = (where: string, what: string, code: string) => problems.push(`${where}: ${what} ${code} não existe`);

  for (const item of data.items) {
    if (!sheets.has(item.sheet_type)) missing(item.code, 'ficha', item.sheet_type);
    if (item.default_component !== null && !components.has(item.default_component)) missing(item.code, 'componente', item.default_component);
    if (item.system !== null && !SYSTEMS.includes(item.system)) missing(item.code, 'sistema', item.system);
  }
  for (const component of data.components) if (!SYSTEMS.includes(component.system)) missing(component.code, 'sistema', component.system);
  for (const synonym of data.synonyms) if (!items.has(synonym.item_code)) missing(`sinônimo "${synonym.text}"`, 'item', synonym.item_code);
  for (const brand of data.brands) for (const type of brand.categories) if (!sheets.has(type)) missing(brand.code, 'ficha', type);
  for (const product of data.products) {
    const brand = brands.get(product.brand_code);
    if (brand === undefined) missing(product.code, 'marca', product.brand_code);
    else if (!brand.categories.includes(product.sheet_type)) problems.push(`${product.code}: a marca ${brand.code} não tem a ficha ${product.sheet_type}`);
    for (const key of Object.keys(product.specs)) if (field_of(product.sheet_type, key) === undefined) missing(product.code, 'campo', key);
  }
  for (const line of data.intervals.intervals) if (!items.has(line.item_code)) missing('intervalo', 'item', line.item_code);
  for (const line of data.inspections) {
    if (line.item_code != null && !items.has(line.item_code)) missing(`inspeção ${line.text_key}`, 'item', line.item_code);
    if (line.sheet_type != null && !sheets.has(line.sheet_type)) missing(`inspeção ${line.text_key}`, 'ficha', line.sheet_type);
  }
  for (const terrain of data.terrains) {
    for (const effect of terrain.effects) {
      if (effect.item_code != null && !items.has(effect.item_code)) missing(terrain.code, 'item', effect.item_code);
      if (effect.component_code != null && !components.has(effect.component_code)) missing(terrain.code, 'componente', effect.component_code);
    }
  }
  for (const occurrence of data.occurrences) {
    for (const terrain of occurrence.terrains) if (!terrains.has(terrain)) missing(occurrence.code, 'terreno', terrain);
    for (const post of occurrence.post_inspections) if (!components.has(post.component_code)) missing(occurrence.code, 'componente', post.component_code);
    for (const advance of occurrence.advance_reminders) if (!items.has(advance.item_code)) missing(occurrence.code, 'item', advance.item_code);
  }
  for (const rule of data.coherence) {
    const sheet_of = (match: Match) => match.sheet_type ?? items.get(match.item_code ?? '')?.sheet_type;
    for (const match of [rule.when.record, rule.unless?.installed]) {
      if (match === undefined) continue;
      if (match.item_code !== undefined && !items.has(match.item_code)) missing(rule.code, 'item', match.item_code);
      if (match.sheet_type !== undefined && !sheets.has(match.sheet_type)) missing(rule.code, 'ficha', match.sheet_type);
      if (match.has_field !== undefined && field_of(sheet_of(match), match.has_field) === undefined) missing(rule.code, 'campo', match.has_field);
    }
    const compared = rule.when.compare?.key;
    if (compared !== undefined && field_of(sheet_of(rule.when.record), compared) === undefined) missing(rule.code, 'campo', compared);
  }

  // As frases de teste também apontam para itens; das reservadas, só a contagem (BAS-13).
  let reserved_missing = 0;
  for (const test of data.coverage_tests) {
    if (items.has(test.expected_item)) continue;
    if (test.reserved) reserved_missing++;
    else missing(`frase "${test.term}"`, 'item', test.expected_item);
  }
  if (reserved_missing > 0) problems.push(`${reserved_missing} frase(s) reservada(s) apontam para item que não existe`);

  const reserved_item = items.get(RESERVED_ITEM);
  if (reserved_item === undefined) problems.push(`o código reservado ${RESERVED_ITEM} não existe`);
  else if (reserved_item.sheet_type !== 'service' || !reserved_item.simple_service) problems.push(`${RESERVED_ITEM} tem de ser serviço simples da ficha de serviço`);
  for (const [type, keys] of Object.entries(RESERVED_KEYS)) {
    for (const key of keys) if (field_of(type, key) === undefined) problems.push(`a ficha ${type} não tem a chave reservada ${key}`);
  }
  for (const key of new Set(cited_text_keys(data))) if (!(key in texts)) problems.push(`o texto ${key} não existe em packages/texts`);
  return step(3, 'Referências de código', problems);
}

// Passo 4. Todo intervalo, o fator de uso severo e toda inspeção específica têm fonte (BAS-02).
// A aprovação de `safety` (BAS-08) é conferida no passo 10, junto com o autor do commit (doc/decisoes.md, D-093).
function step_4(data: Data): StepResult {
  const problems: string[] = [];
  const url = /^https?:\/\/\S+$/;
  const has_source = (title: string, link: string) => title.trim() !== '' && url.test(link);
  const factor = data.intervals.severe_factor;
  if (factor !== null && !has_source(factor.source_title, factor.source_url)) problems.push('o fator de uso severo não tem fonte');
  for (const line of data.intervals.intervals) {
    if (!has_source(line.source_title, line.source_url)) problems.push(`intervalo de ${line.item_code} sem fonte`);
    if (line.km == null && line.months == null) problems.push(`intervalo de ${line.item_code} sem km nem meses`);
  }
  for (const line of data.inspections) {
    if (line.item_code != null && !url.test(line.source_url ?? '')) problems.push(`inspeção ${line.text_key} de ${line.item_code} sem fonte`);
  }
  for (const occurrence of data.occurrences) {
    for (const advance of occurrence.advance_reminders) {
      if (!has_source(advance.source_title, advance.source_url)) problems.push(`antecipação de ${advance.item_code} em ${occurrence.code} sem fonte`);
    }
  }
  return step(4, 'Fonte de intervalos e inspeções', problems);
}

// Passo 5. Mínimos por bloco da seção 11 do PRD.
function step_5(data: Data): StepResult {
  const problems: string[] = [];
  const at_least = (what: string, count: number, minimum: number) => {
    if (count < minimum) problems.push(`${what}: ${count}, o mínimo é ${minimum}`);
  };
  const codes = (rows: readonly { code: string }[]) => new Set(rows.map((row) => row.code));
  const lacks = (what: string, have: Set<string>, needed: readonly string[]) => {
    for (const code of needed) if (!have.has(code)) problems.push(`${what}: falta ${code}`);
  };
  at_least('tipos de ficha', new Set(data.sheets.map((sheet) => sheet.type)).size, MINIMUMS.sheets);
  at_least('componentes', data.components.length, MINIMUMS.components);
  at_least('itens', data.items.length, MINIMUMS.items);
  at_least('locais', data.locations.length, MINIMUMS.locations);
  at_least('marcas', data.brands.length, MINIMUMS.brands);
  at_least('produtos', data.products.length, MINIMUMS.products);
  at_least('regras de coerência', data.coherence.length, MINIMUMS.coherence);
  at_least('termos da lista de bloqueio', data.blocklist.length, 1);
  const average = data.items.length === 0 ? 0 : data.synonyms.length / data.items.length;
  if (average < MINIMUMS.synonyms_per_item) problems.push(`sinônimos por item: ${average.toFixed(2)}, o mínimo é ${MINIMUMS.synonyms_per_item}`);
  lacks('terrenos', codes(data.terrains), TERRAINS);
  lacks('ocorrências', codes(data.occurrences), OCCURRENCES);
  lacks('documentos', codes(data.documents), DOCUMENTS);
  lacks('itens com validade', new Set(data.items.filter((item) => item.has_expiry).map((item) => item.code)), EXPIRY_ITEMS);
  lacks('serviços simples', new Set(data.items.filter((item) => item.simple_service).map((item) => item.code)), SIMPLE_SERVICES);
  const default_lines = new Set(data.inspections.filter((line) => line.item_code == null).map((line) => line.sheet_type ?? ''));
  for (const sheet of data.sheets) if (!default_lines.has(sheet.type)) problems.push(`inspeção padrão: falta a da ficha ${sheet.type}`);
  const inspected = new Set(data.inspections.map((line) => line.item_code ?? ''));
  for (const item of data.items) {
    if (INSPECTED_SHEETS.includes(item.sheet_type) && !inspected.has(item.code) && !default_lines.has(item.sheet_type)) {
      problems.push(`inspeção: ${item.code} não tem nenhuma`);
    }
  }
  return step(5, 'Mínimos por bloco (PRD, seção 11)', problems);
}

// Passo 6. Teste de cobertura com search_items: o item esperado entre as 3 primeiras sugestões (BAS-12, BAS-13).
export function coverage_of(data: Pick<Data, 'items' | 'synonyms' | 'brands' | 'coverage_tests'>): CoverageResult {
  const dictionary: SearchDictionary = {
    items: data.items.map((item) => ({ code: item.code, name_norm: normalize(item.name), origin: 'baseline' })),
    synonyms: data.synonyms.map((synonym) => ({ text_norm: normalize(synonym.text), item_code: synonym.item_code })),
    brands: data.brands.map((brand) => ({ code: brand.code, name_norm: normalize(brand.name) })),
  };
  const context = { usage: new Map(), today: COVERAGE_TODAY };
  const tuning = { total: 0, passed: 0, failures: [] as CoverageFailure[] };
  const reserved = { total: 0, passed: 0 };
  for (const test of data.coverage_tests) {
    const top = search_items(test.term, dictionary, context)
      .slice(0, COVERAGE_TOP)
      .map((suggestion) => (suggestion.kind === 'item' ? suggestion.item_code : suggestion.brand_code));
    const passed = top.includes(test.expected_item);
    if (test.reserved) {
      reserved.total++;
      if (passed) reserved.passed++;
      continue;
    }
    tuning.total++;
    if (passed) tuning.passed++;
    else tuning.failures.push({ term: test.term, expected_item: test.expected_item, top });
  }
  return { tuning, reserved };
}

export function percent(passed: number, total: number): number {
  return total === 0 ? 0 : (100 * passed) / total;
}

function step_6(coverage: CoverageResult): StepResult {
  const problems: string[] = [];
  const { tuning, reserved } = coverage;
  const tuning_pct = percent(tuning.passed, tuning.total);
  const reserved_pct = percent(reserved.passed, reserved.total);
  if (tuning.total === 0 || tuning_pct < COVERAGE_MIN_TUNING * 100) problems.push(`frases de ajuste: ${tuning_pct.toFixed(1)}%, o mínimo é ${COVERAGE_MIN_TUNING * 100}%`);
  if (reserved.total === 0 || reserved_pct < COVERAGE_MIN_RESERVED * 100) problems.push(`frases reservadas: ${reserved_pct.toFixed(1)}%, o mínimo é ${COVERAGE_MIN_RESERVED * 100}%`);
  const notes = [
    `frases de ajuste: ${tuning.passed} de ${tuning.total} (${tuning_pct.toFixed(1)}%)`,
    `frases reservadas: ${reserved_pct.toFixed(1)}%`,
  ];
  return step(6, 'Teste de cobertura', problems, notes);
}

// Textos que o passo 7 lê. O campo de fonte não entra (16 fontes têm marca no título ou no endereço).
function scanned_texts(data: Data, texts: Readonly<Record<string, unknown>>): [string, string][] {
  const out: [string, string][] = [];
  for (const [key, value] of Object.entries(texts)) {
    if (typeof value === 'string') out.push([`texto ${key}`, value]);
    else if (typeof value === 'object' && value !== null) {
      for (const [form, text] of Object.entries(value)) if (typeof text === 'string') out.push([`texto ${key} (${form})`, text]);
    }
  }
  for (const item of data.items) out.push([item.code, item.name]);
  for (const synonym of data.synonyms) out.push([`sinônimo de ${synonym.item_code}`, synonym.text]);
  for (const row of [...data.components, ...data.locations, ...data.documents, ...data.terrains, ...data.occurrences]) out.push([row.code, row.name]);
  return out;
}

// Passo 7. Nenhum litro, torque ou dado de fábrica (BAS-03); nenhuma marca em regra, inspeção ou intervalo (BAS-04).
// Marcas e produtos ficam fora da primeira busca: são opções de preenchimento, não regra.
function step_7(data: Data, texts: Readonly<Record<string, unknown>>): StepResult {
  const problems: string[] = [];
  for (const [where, text] of scanned_texts(data, texts)) {
    const norm = normalize(text);
    for (const [what, pattern] of FACTORY_PATTERNS) if (pattern.test(norm)) problems.push(`${where}: ${what} em "${text}"`);
  }
  // Regras e inspeções: os textos das chaves que citam, e os nomes de terreno e ocorrência.
  // Intervalo não tem texto além da fonte, que fica fora.
  const rule_texts: [string, string][] = [];
  for (const key of new Set(cited_text_keys(data))) {
    const value = texts[key];
    if (typeof value === 'string') rule_texts.push([`texto ${key}`, value]);
    else if (typeof value === 'object' && value !== null) for (const text of Object.values(value)) if (typeof text === 'string') rule_texts.push([`texto ${key}`, text]);
  }
  for (const row of [...data.terrains, ...data.occurrences]) rule_texts.push([row.code, row.name]);
  const brand_names = data.brands.map((brand) => [brand.code, normalize(brand.name)] as const).filter(([, name]) => name !== '');
  for (const [where, text] of rule_texts) {
    const padded = ` ${normalize(text)} `;
    for (const [code, name] of brand_names) if (padded.includes(` ${name} `)) problems.push(`${where}: cita a marca ${code}`);
  }
  return step(7, 'Sem dado de fábrica nem marca em regra', problems);
}

// Passo 8. Os casos de normalize_cases.json passam.
function step_8(data: Data): StepResult {
  const problems: string[] = [];
  for (const test of data.normalize_cases) {
    const output = normalize(test.input);
    if (output !== test.output) problems.push(`normalize("${test.input}") deu "${output}", esperado "${test.output}"`);
  }
  return step(8, 'Casos de normalize', problems);
}

// Passo 9. O relatório não diz quais frases reservadas falharam (BAS-13). Confere o texto pronto.
function step_9(data: Data, report: string): StepResult {
  const problems: string[] = [];
  const tuning_terms = new Set(data.coverage_tests.filter((test) => !test.reserved).map((test) => test.term));
  let leaks = 0;
  for (const test of data.coverage_tests) {
    if (!test.reserved) continue;
    if (report.includes(test.phrase) || (!tuning_terms.has(test.term) && report.includes(`"${test.term}"`))) leaks++;
  }
  if (leaks > 0) problems.push(`o relatório cita ${leaks} frase(s) reservada(s)`);
  return step(9, 'Relatório sem as frases reservadas', problems);
}

// Linhas que pedem `approved_by` (BAS-08): `safety` verdadeiro, ou tema de freios, direção, pneus, cintas e guincho.
export function needs_approval(item: Item | undefined, row_safety: boolean): boolean {
  if (row_safety) return true;
  if (item === undefined) return false;
  return item.safety || APPROVAL_COMPONENTS.includes(item.default_component ?? '') || item.sheet_type === 'tire' || APPROVAL_ITEM_PATTERN.test(item.code);
}

// Passo 10. `approved_by` só vale em commit do responsável: um agente não o preenche (BAS-08).
// Commit de agente é o que traz Co-Authored-By (doc/decisoes.md, D-094).
function step_10(data: Data, approvals: ContentCheckInput['approvals']): StepResult {
  const problems: string[] = [];
  const items = new Map(data.items.map((item) => [item.code, item]));
  const rows: { file: 'intervals.json' | 'inspections.json'; label: string; required: boolean; approved_by: string | null }[] = [
    ...data.intervals.intervals.map((line) => ({
      file: 'intervals.json' as const,
      label: `intervalo de ${line.item_code}`,
      required: needs_approval(items.get(line.item_code), false),
      approved_by: line.approved_by ?? null,
    })),
    ...data.inspections.map((line) => ({
      file: 'inspections.json' as const,
      label: `inspeção ${line.text_key}`,
      required: needs_approval(line.item_code == null ? undefined : items.get(line.item_code), line.safety || line.sheet_type === 'tire'),
      approved_by: line.approved_by ?? null,
    })),
  ];
  const next: Record<'intervals.json' | 'inspections.json', number> = { 'intervals.json': 0, 'inspections.json': 0 };
  let waiting = 0;
  for (const row of rows) {
    if (row.approved_by === null) {
      if (row.required) waiting++;
      continue;
    }
    const origin = approvals[row.file][next[row.file]++];
    if (origin === undefined || origin.commit === null) problems.push(`${row.label}: approved_by ainda não está em commit`);
    else if (origin.agent) problems.push(`${row.label}: approved_by preenchido em commit de agente (${origin.commit.slice(0, 7)})`);
  }
  const required = rows.filter((row) => row.required).length;
  const notes = [`linhas que pedem aprovação: ${required}; sem aprovação: ${waiting}`];
  if (waiting > 0) notes.push('aguarda a aprovação do responsável (C5)');
  return step(10, 'approved_by só pelo responsável', problems, notes, waiting > 0);
}

// Passo 11. A versão da baseline é gravada em dict_meta.baseline_version na carga (BAS-10).
// A carga é uma migração (F1-02); até ela existir, o passo fica pendente.
function step_11(migrations: readonly Migration[], version: string): StepResult {
  const loads = migrations.filter((migration) => migration.sql.includes('baseline_version'));
  const notes = [`versão desta baseline: ${version}`];
  if (loads.length === 0) return step(11, 'Versão gravada na carga', [], [...notes, 'nenhuma migração grava baseline_version ainda (F1-02)'], true);
  const current = loads.some((migration) => migration.sql.includes(version));
  const problems = current ? [] : [`nenhuma migração grava a versão ${version}: a baseline mudou depois da última carga`];
  return step(11, 'Versão gravada na carga', problems, notes);
}

export function run_content_check(input: ContentCheckInput): ContentCheckResult {
  const first = step_1(input.files);
  if (first.status === 'fail') {
    // Sem esquema válido, os outros passos não têm em que se apoiar.
    const rest = Array.from({ length: 10 }, (_, index) => step(index + 2, 'Não roda sem o passo 1', ['o passo 1 falhou']));
    return { steps: [first, ...rest], coverage: null, baseline_version: input.baseline_version };
  }
  const data = data_of(input.files);
  const coverage = coverage_of(data);
  const steps = [
    first,
    step_2(data),
    step_3(data, input.texts),
    step_4(data),
    step_5(data),
    step_6(coverage),
    step_7(data, input.texts),
    step_8(data),
  ];
  const partial = { steps, coverage, baseline_version: input.baseline_version };
  steps.push(step_9(data, format_report(partial)));
  steps.push(step_10(data, input.approvals));
  steps.push(step_11(input.migrations, input.baseline_version));
  return { steps, coverage, baseline_version: input.baseline_version };
}

const LABEL: Record<StepStatus, string> = { ok: 'ok', fail: 'FALHOU', pending: 'pendente' };

// Relatório em texto. Das frases reservadas, só o percentual (BAS-13).
export function format_report(result: ContentCheckResult): string {
  const lines = [`content:check, baseline ${result.baseline_version}`, ''];
  for (const item of result.steps) {
    lines.push(`${String(item.step).padStart(2)}. ${item.title}: ${LABEL[item.status]}`);
    for (const note of item.notes) lines.push(`      ${note}`);
    for (const problem of item.problems) lines.push(`    - ${problem}`);
  }
  const failures = result.coverage?.tuning.failures ?? [];
  if (failures.length > 0) {
    lines.push('', 'Frases de ajuste que falharam:');
    for (const failure of failures) {
      lines.push(`    - "${failure.term}": esperado ${failure.expected_item}; veio ${failure.top.join(', ') || 'nada'}`);
    }
  }
  return lines.join('\n');
}

// Passos que travam a saída. Com `strict` (esteira de versão), pendente também trava.
export function check_passed(result: ContentCheckResult, strict: boolean): boolean {
  return result.steps.every((item) => item.status === 'ok' || (item.status === 'pending' && !strict));
}
