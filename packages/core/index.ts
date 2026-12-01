// Funções puras do app. Nada aqui importa tela, banco nem rede (spec, seção 2).
export { normalize } from './normalize.ts';
export { normalize_plate, PlateError } from './normalize_plate.ts';
export {
  levenshtein,
  score_name,
  search_items,
  SCORE_EXACT,
  SCORE_NEAR_WORDS,
  SCORE_STARTS_WITH,
  SCORE_WORDS,
} from './search_items.ts';
export type {
  DictOrigin,
  DictStatus,
  IsoDate,
  ItemUsage,
  SearchBrandRow,
  SearchContext,
  SearchDictionary,
  SearchItemRow,
  SearchSynonymRow,
  Suggestion,
} from './search_items.ts';
