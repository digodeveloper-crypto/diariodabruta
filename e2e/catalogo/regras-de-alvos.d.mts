export const MINIMO_DE_TOQUE: number;
export const DISTANCIA_MINIMA: number;
export interface Alvo {
  nome: string;
  x: number;
  y: number;
  largura: number;
  altura: number;
}
export function alvosPequenos(alvos: Alvo[]): string[];
export function alvosColados(alvos: Alvo[]): string[];
export function foraDoTercoDeBaixo(alvo: Alvo, alturaDaTela: number): string | null;
