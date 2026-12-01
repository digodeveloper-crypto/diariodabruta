// Busca local de itens (spec, seção 5.3). Função pura: não usa vetores, rede nem relógio.
// É ela que o teste de cobertura mede (BAS-12).
import { normalize } from './normalize.ts';

/** Dia de calendário, no formato `AAAA-MM-DD`, sem hora nem fuso. */
export type IsoDate = string;

export type DictStatus = 'active' | 'merged' | 'blocked';
export type DictOrigin = 'baseline' | 'promoted' | 'private';

// Linhas do dicionário visíveis à conta, já com `name_norm` e `text_norm`.
// Sem `status`, a linha vale como ativa. Só linha ativa entra na busca; as unidas (`merged`)
// servem para levar um código antigo até o item ativo, por `merged_into`.
export interface SearchItemRow {
  readonly code: string;
  readonly name_norm: string;
  readonly origin: DictOrigin;
  readonly status?: DictStatus;
  readonly merged_into?: string | null;
}

export interface SearchSynonymRow {
  readonly text_norm: string;
  readonly item_code: string;
  readonly status?: DictStatus;
}

export interface SearchBrandRow {
  readonly code: string;
  readonly name_norm: string;
  readonly status?: DictStatus;
}

export interface SearchDictionary {
  readonly items: readonly SearchItemRow[];
  readonly synonyms: readonly SearchSynonymRow[];
  readonly brands: readonly SearchBrandRow[];
}

export interface ItemUsage {
  readonly count: number;
  readonly last_used_on: IsoDate | null;
}

export interface SearchContext {
  /** Uso de cada item nos registros não excluídos do veículo aberto, por `item_code`. */
  readonly usage: ReadonlyMap<string, ItemUsage>;
  readonly today: IsoDate;
}

export type Suggestion =
  | { readonly kind: 'item'; readonly item_code: string; readonly score: number; readonly matched_text: string }
  | { readonly kind: 'brand'; readonly brand_code: string; readonly score: number };

// Pontos da regra 2.
export const SCORE_EXACT = 1000;
export const SCORE_STARTS_WITH = 800;
export const SCORE_WORDS = 600;
export const SCORE_NEAR_WORDS = 400;
// Bônus da regra 3.
const BONUS_PRIVATE = 50;
const BONUS_RECENT = 30;
const RECENT_DAYS = 180;
// Regra 6.
const MAX_SUGGESTIONS = 5;
// Regra de 400 pontos: letras mínimas da palavra digitada para cada distância de edição aceita.
const MIN_LETTERS_DISTANCE_1 = 5;
const MIN_LETTERS_DISTANCE_2 = 8;

/** Distância de edição (Levenshtein) entre duas palavras. */
export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      const substitution = (previous[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1);
      current.push(Math.min(substitution, (previous[j] ?? 0) + 1, (current[j - 1] ?? 0) + 1));
    }
    previous = current;
  }
  return previous[b.length] ?? 0;
}

function count_letters(word: string): number {
  return word.replace(/[^a-z]/g, '').length;
}

function max_distance(word: string): number {
  const letters = count_letters(word);
  if (letters >= MIN_LETTERS_DISTANCE_2) return 2;
  if (letters >= MIN_LETTERS_DISTANCE_1) return 1;
  return 0;
}

function is_near(word: string, name_word: string): boolean {
  const limit = max_distance(word);
  if (limit === 0 || Math.abs(word.length - name_word.length) > limit) return false;
  return levenshtein(word, name_word) <= limit;
}

/**
 * Pontuação de um nome normalizado diante de `q`, o texto digitado já normalizado (regra 2).
 * Devolve 1000, 800, 600, 400 ou 0. As buscas de marca e de produto usam a mesma tabela.
 */
export function score_name(q: string, name: string): number {
  if (q === '' || name === '') return 0;
  if (name === q) return SCORE_EXACT;
  if (name.startsWith(q)) return SCORE_STARTS_WITH;
  const q_words = q.split(' ');
  const name_words = name.split(' ');
  const starts = (word: string) => name_words.some((name_word) => name_word.startsWith(word));
  if (q_words.every(starts)) return SCORE_WORDS;
  const near = (word: string) => name_words.some((name_word) => is_near(word, name_word));
  if (q_words.every((word) => starts(word) || near(word))) return SCORE_NEAR_WORDS;
  return 0;
}

function is_active(row: { readonly status?: DictStatus }): boolean {
  return row.status === undefined || row.status === 'active';
}

function compare_text(a: string, b: string): number {
  if (a < b) return -1;
  return a > b ? 1 : 0;
}

// Número do dia desde 1970-01-01, ou NaN se o texto não for uma data `AAAA-MM-DD`.
function day_number(date: IsoDate): number {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) return Number.NaN;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const time = Date.UTC(year, month - 1, day);
  const parsed = new Date(time);
  const real = parsed.getUTCFullYear() === year && parsed.getUTCMonth() === month - 1 && parsed.getUTCDate() === day;
  return real ? time / 86_400_000 : Number.NaN;
}

function is_recent(last_used_on: IsoDate | null, today: IsoDate): boolean {
  if (last_used_on === null) return false;
  const days = day_number(today) - day_number(last_used_on);
  return days >= 0 && days <= RECENT_DAYS;
}

interface Candidate {
  readonly item: SearchItemRow;
  readonly score: number;
  readonly matched_text: string;
  readonly count: number;
}

export function search_items(text: string, dictionary: SearchDictionary, context: SearchContext): Suggestion[] {
  // Regra 1.
  const q = normalize(text);
  if (q.length <= 1) return [];

  const items_by_code = new Map<string, SearchItemRow>();
  for (const item of dictionary.items) items_by_code.set(item.code, item);

  // Segue `merged_into` até um item ativo. Sem item ativo no fim, o código não resolve.
  const resolve = (code: string): SearchItemRow | undefined => {
    const seen = new Set<string>();
    let item = items_by_code.get(code);
    while (item !== undefined && !is_active(item)) {
      if (item.status !== 'merged' || !item.merged_into || seen.has(item.code)) return undefined;
      seen.add(item.code);
      item = items_by_code.get(item.merged_into);
    }
    return item;
  };

  // Nomes de cada item ativo: o `name_norm` dele, depois os sinônimos ativos em ordem alfabética.
  const synonyms_by_item = new Map<string, string[]>();
  for (const synonym of dictionary.synonyms) {
    if (!is_active(synonym)) continue;
    const item = resolve(synonym.item_code);
    if (item === undefined) continue;
    const names = synonyms_by_item.get(item.code) ?? [];
    names.push(synonym.text_norm);
    synonyms_by_item.set(item.code, names);
  }

  // O uso gravado com um código antigo conta para o item ativo que o absorveu.
  const usage_by_item = new Map<string, ItemUsage>();
  for (const [code, usage] of context.usage) {
    const item = resolve(code);
    if (item === undefined) continue;
    const sum = usage_by_item.get(item.code);
    if (sum === undefined) {
      usage_by_item.set(item.code, usage);
      continue;
    }
    const dates = [sum.last_used_on, usage.last_used_on].filter((date) => date !== null).sort(compare_text);
    usage_by_item.set(item.code, { count: sum.count + usage.count, last_used_on: dates.at(-1) ?? null });
  }

  // Regras 2 a 4.
  const candidates: Candidate[] = [];
  for (const item of dictionary.items) {
    if (!is_active(item)) continue;
    const names = [item.name_norm, ...(synonyms_by_item.get(item.code) ?? []).sort(compare_text)];
    let base_score = 0;
    let matched_text = '';
    for (const name of names) {
      const score = score_name(q, name);
      if (score > base_score) {
        base_score = score;
        matched_text = name;
      }
    }
    if (base_score === 0) continue;
    const usage = usage_by_item.get(item.code);
    const bonus =
      (item.origin === 'private' ? BONUS_PRIVATE : 0) +
      (usage !== undefined && is_recent(usage.last_used_on, context.today) ? BONUS_RECENT : 0);
    candidates.push({ item, score: base_score + bonus, matched_text, count: usage?.count ?? 0 });
  }

  // Regras 5 e 6.
  candidates.sort(
    (a, b) =>
      b.score - a.score ||
      b.count - a.count ||
      a.item.name_norm.length - b.item.name_norm.length ||
      compare_text(a.item.name_norm, b.item.name_norm) ||
      compare_text(a.item.code, b.item.code),
  );
  const suggestions: Suggestion[] = candidates
    .slice(0, MAX_SUGGESTIONS)
    .map(({ item, score, matched_text }) => ({ kind: 'item', item_code: item.code, score, matched_text }));

  // Regra 7: marca digitada como item (DIC-17).
  if (candidates.every((candidate) => candidate.score < SCORE_STARTS_WITH)) {
    const brand = dictionary.brands
      .filter((row) => is_active(row) && row.name_norm === q)
      .sort((a, b) => compare_text(a.code, b.code))[0];
    if (brand !== undefined) suggestions.unshift({ kind: 'brand', brand_code: brand.code, score: SCORE_EXACT });
  }

  return suggestions;
}
