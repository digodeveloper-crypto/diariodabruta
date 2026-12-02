// Cores do doc/DESIGN.md, seção 2. Os nomes e os valores são os da tabela; nada aqui é inventado.

/** As três cores da marca (2.1): iguais nos dois modos. */
export const marca = {
  grafite: '#16181b',
  laranja: '#ff6b1f',
  branco: '#f4f4f2',
} as const;

/** Cores fixas de apoio (2.1), só nos lugares que a tabela indica. */
export const apoio = {
  papel: '#ffffff',
  textoDocumento: '#2b2e33',
  bordaCampoWeb: '#8b9097',
  contornoIcone: '#676d74',
} as const;

export interface Cores {
  fundo: string;
  superficie: string;
  cartao: string;
  texto: string;
  textoSuave: string;
  linha: string;
  bordaCampo: string;
  acao: string;
  acaoTexto: string;
  textoSobreAcao: string;
  principal: string;
  textoSobrePrincipal: string;
  /** Fio de 5 dp na base do botão principal. Só no claro: no escuro é `null`. */
  fioPrincipal: string | null;
  principalPressionado: string;
  pressionado: string;
  rastro: string;
  venceEmBreve: string;
  vencido: string;
  textoSobreVencido: string;
  emDia: string;
  incompleto: string;
  falta: string;
  faltaBorda: string;
  sombra: string;
  veu: string;
  veuLeve: string;
}

export type Modo = 'claro' | 'escuro';

/** Tokens do tema (2.2), um valor para cada modo. */
export const cores: Record<Modo, Cores> = {
  claro: {
    fundo: '#ffffff',
    superficie: '#f0efec',
    cartao: '#ffffff',
    texto: '#16181b',
    textoSuave: '#4a4f55',
    linha: '#dedcd7',
    bordaCampo: '#908978',
    acao: '#b83c06',
    acaoTexto: '#902f05',
    textoSobreAcao: '#ffffff',
    principal: '#16181b',
    textoSobrePrincipal: '#ffffff',
    fioPrincipal: '#ff6b1f',
    principalPressionado: '#2b2e33',
    pressionado: '#e4e3df',
    rastro: '#ff6b1f',
    venceEmBreve: '#754500',
    vencido: '#b0102e',
    textoSobreVencido: '#ffffff',
    emDia: '#185b31',
    incompleto: '#4b5058',
    falta: '#fff6db',
    faltaBorda: '#754500',
    sombra: 'rgba(22,24,27,.14)',
    veu: 'rgba(0,0,0,.45)',
    veuLeve: 'rgba(0,0,0,.28)',
  },
  escuro: {
    fundo: '#141619',
    superficie: '#202328',
    cartao: '#202328',
    texto: '#f4f4f2',
    textoSuave: '#b9bec4',
    linha: '#33373d',
    bordaCampo: '#717987',
    acao: '#ff6b1f',
    acaoTexto: '#ff6b1f',
    textoSobreAcao: '#141619',
    principal: '#ff6b1f',
    textoSobrePrincipal: '#141619',
    fioPrincipal: null,
    principalPressionado: '#ff8a4c',
    pressionado: '#2b2f35',
    rastro: '#ff6b1f',
    venceEmBreve: '#ffbe3d',
    vencido: '#ff6f86',
    textoSobreVencido: '#141619',
    emDia: '#5fd68a',
    incompleto: '#c3c8ce',
    falta: '#3a2f12',
    faltaBorda: '#ffbe3d',
    sombra: 'rgba(0,0,0,.5)',
    veu: 'rgba(0,0,0,.45)',
    veuLeve: 'rgba(0,0,0,.28)',
  },
};
