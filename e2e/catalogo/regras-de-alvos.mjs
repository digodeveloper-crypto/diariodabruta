// As regras da inspeção automática dos alvos de toque (PLT-13, PLT-15; DESIGN, 4.5 e 9), em funções puras
// sobre retângulos em dp. A web e o Android montam a lista de alvos e passam por aqui.

export const MINIMO_DE_TOQUE = 48;
export const DISTANCIA_MINIMA = 8;
// Folga para arredondamento de subpixel.
const FOLGA = 0.5;

/** @typedef {{ nome: string, x: number, y: number, largura: number, altura: number }} Alvo */

/** Alvo menor que 48 × 48 dp. */
export function alvosPequenos(alvos) {
  return alvos
    .filter((a) => a.largura < MINIMO_DE_TOQUE - FOLGA || a.altura < MINIMO_DE_TOQUE - FOLGA)
    .map((a) => `${a.nome}: ${a.largura.toFixed(1)} × ${a.altura.toFixed(1)} dp (mínimo ${MINIMO_DE_TOQUE})`);
}

function contem(a, b) {
  return a.x <= b.x + FOLGA && a.y <= b.y + FOLGA && a.x + a.largura >= b.x + b.largura - FOLGA && a.y + a.altura >= b.y + b.altura - FOLGA;
}

/**
 * Dois alvos vizinhos precisam de 8 dp de distância ou de uma borda comum (encostados, sem sobrepor).
 * Alvo dentro de outro (o ícone dentro do botão) é o mesmo toque e não conta.
 */
export function alvosColados(alvos) {
  const problemas = [];
  for (let i = 0; i < alvos.length; i++) {
    for (let j = i + 1; j < alvos.length; j++) {
      const a = alvos[i];
      const b = alvos[j];
      if (contem(a, b) || contem(b, a)) continue;
      const vaoX = Math.max(b.x - (a.x + a.largura), a.x - (b.x + b.largura));
      const vaoY = Math.max(b.y - (a.y + a.altura), a.y - (b.y + b.altura));
      if (vaoX > 0 && vaoY > 0) continue; // em diagonal não há dúvida de qual se tocou
      const vao = Math.max(vaoX, vaoY);
      if (vao < -FOLGA) {
        problemas.push(`${a.nome} e ${b.nome} se sobrepõem em ${(-vao).toFixed(1)} dp`);
      } else if (vao > FOLGA && vao < DISTANCIA_MINIMA - FOLGA) {
        problemas.push(`${a.nome} e ${b.nome} ficam a ${vao.toFixed(1)} dp (mínimo ${DISTANCIA_MINIMA} ou borda comum)`);
      }
    }
  }
  return problemas;
}

/** A ação principal fica no terço de baixo da tela (PLT-13). */
export function foraDoTercoDeBaixo(alvo, alturaDaTela) {
  const centro = alvo.y + alvo.altura / 2;
  return centro < (alturaDaTela * 2) / 3 ? `${alvo.nome}: centro a ${centro.toFixed(0)} dp, acima do terço de baixo (${((alturaDaTela * 2) / 3).toFixed(0)} dp)` : null;
}
