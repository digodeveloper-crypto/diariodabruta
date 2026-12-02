// Escala tipográfica do doc/DESIGN.md, seção 3.2. Tamanhos em sp (crescem com a fonte do sistema).
// A família é a Archivo em instâncias fixas, uma por combinação de peso e largura (3.1);
// os arquivos saem de scripts/gerar-fontes.py.
import type { TextStyle } from 'react-native';

export type Peso = 400 | 500 | 600 | 700 | 800;
export type Largura = 75 | 100 | 112 | 125;

/** O nome da instância fixa para o peso e a largura (o mesmo que o arquivo, sem .ttf). */
export function familia(peso: Peso, largura: Largura = 100): string {
  return `Archivo-${peso}-${largura}`;
}

/** Os arquivos que o app carrega: ficam em assets/fontes/, um por combinação usada pela escala. */
export const COMBINACOES: ReadonlyArray<readonly [Peso, Largura]> = [
  [400, 100],
  [500, 100],
  [600, 100],
  [700, 100],
  [800, 100],
  [800, 112],
  [800, 125],
  [700, 75],
  [800, 75],
];

export interface EstiloTexto {
  /** Tamanho em sp para a fonte do sistema em 100%. */
  tamanho: number;
  /** Altura de linha, como fator do tamanho. */
  linha: number;
  peso: Peso;
  largura: Largura;
  caixaAlta?: boolean;
  /** Espaçamento entre letras em em (fração do tamanho). */
  espacamento?: number;
}

export const estilos = {
  odometro: { tamanho: 42, linha: 1.0, peso: 800, largura: 112, espacamento: -0.01 },
  fusivel: { tamanho: 32, linha: 1.05, peso: 800, largura: 100 },
  tituloVazio: { tamanho: 26, linha: 1.1, peso: 800, largura: 125, caixaAlta: true },
  numeroGrande: { tamanho: 26, linha: 1.05, peso: 800, largura: 112 },
  tituloSalvo: { tamanho: 24, linha: 1.1, peso: 800, largura: 112 },
  nomeCarro: { tamanho: 23, linha: 1.05, peso: 800, largura: 125, caixaAlta: true },
  tituloFolha: { tamanho: 22, linha: 1.1, peso: 800, largura: 112 },
  balaoGrande: { tamanho: 22, linha: 1.3, peso: 700, largura: 100 },
  tituloTela: { tamanho: 21, linha: 1.1, peso: 800, largura: 112 },
  pergunta: { tamanho: 20, linha: 1.25, peso: 800, largura: 100 },
  botao: { tamanho: 19, linha: 1.15, peso: 800, largura: 100 },
  destaque: { tamanho: 18, linha: 1.2, peso: 700, largura: 100 },
  balao: { tamanho: 17, linha: 1.35, peso: 600, largura: 100 },
  item: { tamanho: 17, linha: 1.2, peso: 700, largura: 100 },
  corpo: { tamanho: 16, linha: 1.35, peso: 400, largura: 100 },
  apoio: { tamanho: 15, linha: 1.4, peso: 600, largura: 100 },
  detalhe: { tamanho: 14, linha: 1.3, peso: 600, largura: 100 },
  rotulo: { tamanho: 13, linha: 1.2, peso: 800, largura: 125, caixaAlta: true, espacamento: 0.06 },
  rotuloCampo: { tamanho: 13, linha: 1.2, peso: 700, largura: 100, caixaAlta: true, espacamento: 0.04 },
  micro: { tamanho: 12, linha: 1.2, peso: 800, largura: 125, caixaAlta: true, espacamento: 0.05 },
  pino: { tamanho: 15, linha: 1.1, peso: 800, largura: 75 },
} as const satisfies Record<string, EstiloTexto>;

export type NomeEstilo = keyof typeof estilos;

/** Variações que o DESIGN pede sobre um estilo (tamanho, peso ou largura diferentes). */
export interface Variacao {
  tamanho?: number;
  linha?: number;
  peso?: Peso;
  largura?: Largura;
  caixaAlta?: boolean;
  espacamento?: number;
}

/**
 * O estilo de texto do React Native para um estilo da escala.
 * `escala` é a fonte do sistema (1 = 100%). No Android e no iPhone o próprio Text já multiplica o
 * tamanho pela fonte do sistema; na web ninguém multiplica, então quem chama passa a escala
 * (`aplicarEscala`) e o Text fica com `allowFontScaling` desligado.
 */
export function estiloTexto(nome: NomeEstilo, variacao: Variacao = {}, escala = 1): TextStyle {
  const base: EstiloTexto = estilos[nome];
  const tamanho = (variacao.tamanho ?? base.tamanho) * escala;
  const linha = variacao.linha ?? base.linha;
  const peso = variacao.peso ?? base.peso;
  const largura = variacao.largura ?? base.largura;
  const espacamento = variacao.espacamento ?? base.espacamento;
  return {
    fontFamily: familia(peso, largura),
    fontSize: tamanho,
    lineHeight: Math.round(tamanho * linha * 100) / 100,
    fontWeight: 'normal',
    fontVariant: ['tabular-nums'],
    ...(espacamento === undefined ? null : { letterSpacing: Math.round(tamanho * espacamento * 100) / 100 }),
    ...((variacao.caixaAlta ?? base.caixaAlta) ? { textTransform: 'uppercase' as const } : null),
  };
}
