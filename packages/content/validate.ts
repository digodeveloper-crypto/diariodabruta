// Validação de formato dos arquivos da baseline (spec, seção 5.1; BAS-05).
// Cada arquivo tem um esquema em schemas/, no padrão JSON Schema 2020-12.
// Aqui só entra o formato de cada arquivo. Código repetido, referência entre
// arquivos e as demais regras da seção 5.7 são do script content:check.
import { Ajv2020, type ValidateFunction } from 'ajv/dist/2020.js';
import blocklist from './schemas/blocklist.schema.json' with { type: 'json' };
import brands from './schemas/brands.schema.json' with { type: 'json' };
import coherence from './schemas/coherence.schema.json' with { type: 'json' };
import common from './schemas/common.schema.json' with { type: 'json' };
import components from './schemas/components.schema.json' with { type: 'json' };
import coverage_tests from './schemas/coverage_tests.schema.json' with { type: 'json' };
import documents from './schemas/documents.schema.json' with { type: 'json' };
import inspections from './schemas/inspections.schema.json' with { type: 'json' };
import intervals from './schemas/intervals.schema.json' with { type: 'json' };
import items from './schemas/items.schema.json' with { type: 'json' };
import locations from './schemas/locations.schema.json' with { type: 'json' };
import normalize_cases from './schemas/normalize_cases.schema.json' with { type: 'json' };
import occurrences from './schemas/occurrences.schema.json' with { type: 'json' };
import products from './schemas/products.schema.json' with { type: 'json' };
import sheets from './schemas/sheets.schema.json' with { type: 'json' };
import synonyms from './schemas/synonyms.schema.json' with { type: 'json' };
import terrains from './schemas/terrains.schema.json' with { type: 'json' };

// Os arquivos da baseline, na ordem da seção 5.1 da spec.
export const CONTENT_FILES = [
  'sheets.json',
  'components.json',
  'locations.json',
  'items.json',
  'synonyms.json',
  'brands.json',
  'products.json',
  'intervals.json',
  'inspections.json',
  'terrains.json',
  'occurrences.json',
  'coherence.json',
  'documents.json',
  'blocklist.json',
  'coverage_tests.json',
  'normalize_cases.json',
] as const;

export type ContentFile = (typeof CONTENT_FILES)[number];

export const CONTENT_SCHEMAS: Readonly<Record<ContentFile, object>> = {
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
  'normalize_cases.json': normalize_cases,
};

export interface ContentError {
  // Onde está o erro, como ponteiro JSON: "/0/code". Vazio é a raiz do arquivo.
  path: string;
  message: string;
}

export type ContentResult = { valid: true } | { valid: false; errors: ContentError[] };

const DATE_FORMAT = /^(\d{4})-(\d{2})-(\d{2})$/;

// Dia de calendário que existe, no formato AAAA-MM-DD.
export function is_date(text: string): boolean {
  const parts = DATE_FORMAT.exec(text);
  if (!parts) return false;
  const [year, month, day] = [Number(parts[1]), Number(parts[2]), Number(parts[3])];
  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCFullYear(year);
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

const ajv = new Ajv2020({
  allErrors: true,
  strict: true,
  allowUnionTypes: true,
  // Sem isto, 0.57 não passa em multipleOf 0.01 por erro de ponto flutuante.
  multipleOfPrecision: 6,
  formats: { date: { type: 'string', validate: is_date } },
  schemas: [common],
});

const validators = new Map<ContentFile, ValidateFunction>();

function validator_of(file: ContentFile): ValidateFunction {
  let validator = validators.get(file);
  if (!validator) {
    validator = ajv.compile(CONTENT_SCHEMAS[file]);
    validators.set(file, validator);
  }
  return validator;
}

// Confere o conteúdo já lido de um arquivo da baseline contra o esquema dele.
export function validate_content(file: ContentFile, data: unknown): ContentResult {
  const validator = validator_of(file);
  if (validator(data)) return { valid: true };
  const errors = (validator.errors ?? []).map((error) => ({
    path: error.instancePath,
    message: error.message ?? error.keyword,
  }));
  return { valid: false, errors };
}
