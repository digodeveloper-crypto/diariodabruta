// Listas fechadas de `normalize` (spec, seção 5.2). O algoritmo fica em normalize.ts.
// Mudar uma lista exige rodar content:check e recalcular name_norm e text_norm por migração.

// Passo 1, trocas fixas: os caracteres que viram aspas duplas, aspas simples, `x` e hífen.
export const DOUBLE_QUOTE_CHARS: readonly string[] = [
  '\u201C', // aspas tipográficas duplas, abertura
  '\u201D', // aspas tipográficas duplas, fechamento
  '\u201E', // aspas tipográficas duplas baixas
  '\u201F', // aspas tipográficas duplas invertidas
  '\u2033', // sinal de segundo
];

export const SINGLE_QUOTE_CHARS: readonly string[] = [
  '\u2018', // aspas tipográficas simples, abertura
  '\u2019', // aspas tipográficas simples, fechamento (apóstrofo tipográfico)
  '\u201A', // aspas tipográficas simples baixas
  '\u201B', // aspas tipográficas simples invertidas
  '\u2032', // sinal de minuto
];

export const TIMES_CHARS: readonly string[] = [
  '\u00D7', // sinal de vezes
];

export const DASH_CHARS: readonly string[] = [
  '\u2014', // travessão
  '\u2013', // meia-risca
];

export interface Unit {
  /** Forma canônica, colada ao número. */
  readonly canonical: string;
  /** Formas aceitas, como texto literal. */
  readonly forms: readonly string[];
}

// Passo 2, regra 2.10: lista fechada de unidades, na ordem de aplicação.
export const UNITS: readonly Unit[] = [
  { canonical: 'ah', forms: ['ah'] },
  { canonical: 'pol', forms: ['pol', 'pol.', 'polegada', 'polegadas'] },
  { canonical: 'v', forms: ['v', 'volt', 'volts'] },
  { canonical: 'w', forms: ['w', 'watt', 'watts'] },
  { canonical: 'mm', forms: ['mm'] },
  { canonical: 'cm', forms: ['cm'] },
  { canonical: 'kg', forms: ['kg', 'kgs', 'quilo', 'quilos'] },
  { canonical: 'lb', forms: ['lb', 'lbs', 'libra', 'libras'] },
  { canonical: 'ml', forms: ['ml'] },
  { canonical: 'l', forms: ['l', 'lt', 'lts', 'litro', 'litros'] },
  { canonical: 'psi', forms: ['psi'] },
  { canonical: 'bar', forms: ['bar'] },
  { canonical: 'km', forms: ['km', 'kms'] },
  { canonical: 'cv', forms: ['cv'] },
  { canonical: 'hp', forms: ['hp'] },
];

// Passo 4, regra 1: plurais irregulares, trocados pelo par.
export const IRREGULAR_PLURALS: Readonly<Record<string, string>> = {
  arvores: 'arvore',
  meses: 'mes',
  gases: 'gas',
  paes: 'pao',
  maos: 'mao',
};

// Passo 4, regra 2: palavras que não mudam.
export const PLURAL_EXCEPTIONS: readonly string[] = [
  'gas',
  'chassis',
  'tres',
  'dois',
  'seis',
  'mais',
  'menos',
  'atras',
  'antes',
  'depois',
  'onibus',
  'tenis',
  'lapis',
  'plus',
  'atlas',
  'status',
  'bus',
  'cais',
  'pais',
  'apos',
  'alias',
  'simples',
  'atraves',
  'jeans',
];

// Passo 5: palavras vazias. Não inclui `sem`, `com`, `nao` nem `para`.
export const STOPWORDS: readonly string[] = [
  'a',
  'o',
  'as',
  'os',
  'um',
  'uma',
  'uns',
  'umas',
  'de',
  'do',
  'da',
  'dos',
  'das',
  'e',
  'em',
  'no',
  'na',
  'nos',
  'nas',
  'pra',
  'pro',
  'por',
  'pelo',
  'pela',
  'ao',
  'aos',
  'que',
  'meu',
  'minha',
];
