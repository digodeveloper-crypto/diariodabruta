// Normalização de texto: passo 1 do funil do dicionário (spec, seção 5.2).
// Função pura, sem configuração. É a mesma no app, no servidor e em content:check.
import {
  DASH_CHARS,
  DOUBLE_QUOTE_CHARS,
  IRREGULAR_PLURALS,
  PLURAL_EXCEPTIONS,
  SINGLE_QUOTE_CHARS,
  STOPWORDS,
  TIMES_CHARS,
  UNITS,
} from './normalize_lists.ts';

function escape_regex(literal: string): string {
  return literal.replace(/[.*+?^${}()|[\]\\/-]/g, '\\$&');
}

function char_class(chars: readonly string[]): RegExp {
  return new RegExp(`[${chars.map(escape_regex).join('')}]`, 'g');
}

const DOUBLE_QUOTES = char_class(DOUBLE_QUOTE_CHARS);
const SINGLE_QUOTES = char_class(SINGLE_QUOTE_CHARS);
const TIMES = char_class(TIMES_CHARS);
const DASHES = char_class(DASH_CHARS);

// Passo 1: caracteres.
function normalize_chars(text: string): string {
  return text
    .normalize('NFKC')
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Mn}/gu, '')
    .replace(DOUBLE_QUOTES, '"')
    .replace(SINGLE_QUOTES, "'")
    .replace(/''/g, '"')
    .replace(TIMES, 'x')
    .replace(DASHES, '-');
}

type Rule = (text: string) => string;

function swap(pattern: RegExp, replacement: string): Rule {
  return (text) => text.replace(pattern, replacement);
}

// `N` da spec: número inteiro ou com casas depois do ponto.
const N = String.raw`\d+(?:\.\d+)?`;
// O que não pode vir antes do número nas regras 2.9 e 2.10.
const NOT_BEFORE = String.raw`(?<![\d.a-z/-])`;

// Passo 2: números e unidades. Cada regra troca todas as ocorrências, na ordem da tabela da spec.
const NUMBER_RULES: readonly Rule[] = [
  // 2.1: d'agua vira agua
  swap(/(?<![a-z0-9])d'(?=[a-z])/g, ''),
  // 2.2: 12.000 vira 12000 (os dígitos, sem os pontos)
  (text) => text.replace(/(?<![\d.,])(\d{1,3})((?:\.\d{3})+)(?!\d)/g, (match) => match.replaceAll('.', '')),
  // 2.3: 2,5 vira 2.5
  swap(/(\d),(\d)/g, '$1.$2'),
  // 2.4: 265 70 r17 vira 265/70r17
  swap(/(?<!\d)(\d{3})\s*[/ ]\s*(\d{2})\s*-?\s*z?r\s*-?\s*(\d{2}(?:\.5)?)(?!\d)/g, '$1/$2r$3'),
  // 2.5: 31x10.5 r15 vira 31x10.5r15
  swap(/(?<!\d)(\d{2}(?:\.\d)?)\s*x\s*(\d{1,2}\.\d{1,2})\s*-?\s*r\s*-?\s*(\d{2})(?!\d)/g, '$1x$2r$3'),
  // 2.6: 75w90 vira 75w-90
  swap(/(?<![\d.])(\d{1,2})\s*w\s*-?\s*(\d{2,3})(?!\d)/g, '$1w-$2'),
  // 2.7: 4 x 4 vira 4x4
  swap(/(?<![\d.])(\d+)\s*x\s*(\d+)(?![\d.r])/g, '$1x$2'),
  // 2.8: 2" vira 2pol, mais um espaço
  swap(new RegExp(`(${N})\\s*"`, 'g'), '$1pol '),
  // 2.9: 15 a vira 15a; em "15 a 20", não muda
  swap(new RegExp(`${NOT_BEFORE}(${N})\\s*(?:amperes?|amps?|a)(?![a-z0-9])(?!\\s*\\d)`, 'g'), '$1a'),
  // 2.10: 12 volts vira 12v. Uma regra para cada linha da lista de unidades, na ordem da lista.
  ...UNITS.map(({ canonical, forms }) =>
    swap(
      new RegExp(`${NOT_BEFORE}(${N})\\s*(?:${forms.map(escape_regex).join('|')})(?![a-z0-9]|-\\d)`, 'g'),
      `$1${canonical}`,
    ),
  ),
];

function normalize_numbers(text: string): string {
  return NUMBER_RULES.reduce((out, rule) => rule(out), text);
}

function is_digit(char: string | undefined): boolean {
  return char !== undefined && char >= '0' && char <= '9';
}

// Passo 3: pontuação vira espaço, com três exceções, e a cadeia é dividida em palavras.
function split_words(text: string): string[] {
  return text
    .replace(/[^a-z0-9]/g, (char, index: number) => {
      const before = text[index - 1];
      const after = text[index + 1];
      if ((char === '.' || char === '/') && is_digit(before) && is_digit(after)) return char;
      if (char === '-' && before === 'w' && is_digit(text[index - 2]) && is_digit(after)) return char;
      return ' ';
    })
    .split(' ')
    .filter((word) => word !== '');
}

const PLURAL_EXCEPTION_SET: ReadonlySet<string> = new Set(PLURAL_EXCEPTIONS);
const STOPWORD_SET: ReadonlySet<string> = new Set(STOPWORDS);

// Passo 4: plural. Vale a primeira regra que servir.
function singular(word: string): string {
  if (!/^[a-z]{4,}$/.test(word)) return word;
  if (Object.hasOwn(IRREGULAR_PLURALS, word)) return IRREGULAR_PLURALS[word] ?? word;
  if (PLURAL_EXCEPTION_SET.has(word)) return word;
  if (/(?:oes|aes)$/.test(word)) return `${word.slice(0, -3)}ao`;
  if (word.endsWith('ais')) return `${word.slice(0, -3)}al`;
  if (word.endsWith('eis')) return `${word.slice(0, -3)}el`;
  if (word.endsWith('ois')) return `${word.slice(0, -3)}ol`;
  if (word.endsWith('uis')) return `${word.slice(0, -3)}ul`;
  if (/(?:ares|eres|ores)$/.test(word)) return word.slice(0, -2);
  if (word.endsWith('zes')) return word.slice(0, -2);
  if (word.endsWith('ns')) return `${word.slice(0, -2)}m`;
  if (word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
  return word;
}

export function normalize(text: string): string {
  const words = split_words(normalize_numbers(normalize_chars(text))).map(singular);
  // Passo 5: palavras vazias. Se todas saírem, o passo é desfeito.
  const kept = words.filter((word) => !STOPWORD_SET.has(word));
  // Passo 6.
  return (kept.length > 0 ? kept : words).join(' ');
}
