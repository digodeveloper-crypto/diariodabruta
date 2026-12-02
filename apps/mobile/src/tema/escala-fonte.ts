// Regras de fonte grande e de tela estreita do doc/DESIGN.md, seção 9, como funções puras.
// `escala` é a fonte do sistema (1 = 100%, 2 = 200%); `larguraTela` é em dp.

/** A partir de 130% a tela muda de forma (9.2 regra 3; 9.3). */
export const ESCALA_GRANDE = 1.3;
/** A partir de 175% os terrenos passam a uma coluna (9.3). */
export const ESCALA_MUITO_GRANDE = 1.75;
/** Coluna com menos de 140 dp faz o par virar uma coluna só (9.2 regra 3). */
export const COLUNA_MINIMA = 140;

export function fonteGrande(escala: number): boolean {
  return escala >= ESCALA_GRANDE;
}

/** Duas colunas só se a fonte é pequena e cada coluna tem pelo menos 140 dp. */
export function colunasDoPar(escala: number, larguraUtil: number, espacoEntre = 10): 1 | 2 {
  if (fonteGrande(escala)) return 1;
  return (larguraUtil - espacoEntre) / 2 < COLUNA_MINIMA ? 1 : 2;
}

/** Terrenos: 3 colunas, 2 a partir de 130% e 1 a partir de 175% (9.3). */
export function colunasDosTerrenos(escala: number): 1 | 2 | 3 {
  if (escala >= ESCALA_MUITO_GRANDE) return 1;
  if (escala >= ESCALA_GRANDE) return 2;
  return 3;
}

/** Abaixo de 360 dp valem as regras de 130% (9.4): nada rola de lado e nenhum alvo encolhe abaixo de 48 dp. */
export const LARGURA_DE_REFERENCIA = 360;

/** O palco do carro: pinos em volta, ou pontos numerados e a lista "Peças do carro" (9.3, 9.4, P7). */
export function modoDoPalco(escala: number, larguraTela: number = LARGURA_DE_REFERENCIA): 'pinos' | 'pontos' {
  return fonteGrande(escala) || larguraTela < LARGURA_DE_REFERENCIA ? 'pontos' : 'pinos';
}

/** O rótulo da barra cresce até 130% e não mais (9.3, P8): devolve a escala que vale para ele. */
export function escalaDoRotuloDaBarra(escala: number): number {
  return Math.min(escala, ESCALA_GRANDE);
}

/** Largura do conteúdo: ocupa a tela até 600 dp e centra (9.4). */
export function larguraDoConteudo(larguraTela: number, maximo = 600): number {
  return Math.min(larguraTela, maximo);
}

/** O palco do carro tem 344 dp em 360 dp de tela (8 dp de cada lado) e cresce até 432 dp (6.2). */
export function larguraDoPalco(larguraTela: number): number {
  return Math.min(larguraTela - 16, 432);
}
