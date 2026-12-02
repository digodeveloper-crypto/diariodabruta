// Textos da interface (PLT-12, DSG-08). Um arquivo JSON por área, todos no formato da D-044:
// objeto plano, chave para valor. O valor é uma frase só, ou um objeto com as três formas de apelido
// (`bruta`, `bruto` e `custom`) quando a frase muda com o gênero do carro.
// Marcadores: {nickname} (o nome do carro) e {nome} para qualquer outro valor passado em `params`.
import a11y from './a11y.json';
import baseline from './baseline.json';
import catalogo from './catalogo.json';
import comum from './comum.json';
import nav from './nav.json';
import selos from './selos.json';
import voz from './voz.json';

export type NicknameKind = 'bruta' | 'bruto' | 'custom';
export const NICKNAME_KINDS: readonly NicknameKind[] = ['bruta', 'bruto', 'custom'];

export type TextValue = string | { bruta: string; bruto: string; custom: string };

/** O apelido escolhido: a forma e, na forma `custom`, o texto que a pessoa escreveu (até 30 caracteres). */
export interface Nickname {
  kind: NicknameKind;
  nickname?: string;
}

/** Cada área é um arquivo de `packages/texts`. A ordem é a da documentação. */
export const AREAS = { a11y, baseline, catalogo, comum, nav, selos, voz } as const;
export type AreaName = keyof typeof AREAS;

const ALL: Record<string, TextValue> = {};
for (const [area, texts] of Object.entries(AREAS)) {
  for (const [key, value] of Object.entries(texts as Record<string, TextValue>)) {
    if (key in ALL) throw new Error(`Chave de texto repetida entre áreas: ${key} (área ${area}).`);
    ALL[key] = value;
  }
}

/** Toda chave que existe, para o tipo e para os testes. */
export type TextKey = { [A in AreaName]: keyof (typeof AREAS)[A] }[AreaName];

export const DEFAULT_NICKNAME: Nickname = { kind: 'bruta' };

/** O nome do carro como aparece em rótulos e na assinatura: "A Bruta", "O Bruto" ou o apelido livre. */
export function nickname_label(who: Nickname): string {
  if (who.kind === 'bruta') return 'A Bruta';
  if (who.kind === 'bruto') return 'O Bruto';
  return (who.nickname ?? '').trim();
}

export type TextParams = Record<string, string | number>;

function fill(template: string, who: Nickname, params: TextParams | undefined): string {
  return template.replace(/\{([a-z_]+)\}/g, (whole, name: string) => {
    if (name === 'nickname') return nickname_label(who);
    const value = params?.[name];
    return value === undefined ? whole : String(value);
  });
}

/** O texto da chave, na forma de apelido pedida, com os marcadores preenchidos. */
export function get_text(key: TextKey, who: Nickname = DEFAULT_NICKNAME, params?: TextParams): string {
  const value = ALL[key];
  if (value === undefined) throw new Error(`Texto sem chave: ${key}`);
  const template = typeof value === 'string' ? value : value[who.kind];
  return fill(template, who, params);
}

/** Todas as chaves, por área, para os testes e para a varredura de texto solto. */
export function all_keys(): string[] {
  return Object.keys(ALL);
}

export function raw_value(key: string): TextValue | undefined {
  return ALL[key];
}
