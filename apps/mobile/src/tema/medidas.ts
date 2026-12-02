// Espaço, forma e toque do doc/DESIGN.md, seção 4. Medidas em dp.

/** Escala de espaço (4.1). */
export const espaco = {
  e2: 2,
  e4: 4,
  e6: 6,
  e8: 8,
  e10: 10,
  e12: 12,
  e14: 14,
  e16: 16,
  e18: 18,
  e22: 22,
  e24: 24,
  e30: 30,
} as const;

/** Usos nomeados da escala (4.1). */
export const margem = {
  lateral: 16,
  entreBlocos: 16,
  entreBlocosInicial: 14,
  respiroEmCima: 14,
  respiroEmbaixo: 24,
  entreItens: 8,
  rotuloCampo: 4,
  entreCampos: 10,
  entreChips: 8,
} as const;

/** Raios (4.2). */
export const raio = {
  r4: 4,
  r5: 5,
  r6: 6,
  r8: 8,
  r10: 10,
  r12: 12,
  r16: 16,
  r18: 18,
  pilula: 999,
} as const;

/** Espessuras de borda (4.3). */
export const borda = {
  fina: 1,
  estimado: 1.5,
  padrao: 2,
  botao: 2.5,
  forte: 3,
  folha: 5,
  lembrete: 6,
  fusivel: 8,
} as const;

/** Alturas de toque e outras medidas fixas de peça (4.5, 7.x). O mínimo de toque é de 48 dp (PLT-13). */
export const toque = {
  minimo: 48,
  botao: 56,
  botaoPequeno: 48,
  item: 64,
  opcao: 64,
  chip: 48,
  campo: 52,
  voltar: 48,
  aba: 60,
  barra: 74,
  lancar: 76,
  pino: 60,
  terreno: 76,
  disparo: 84,
  fioBotao: 5,
  fioLancar: 6,
} as const;

/** Entre dois alvos, no mínimo 8 dp, ou uma borda comum (4.5, regra 3). */
export const DISTANCIA_MINIMA_ENTRE_ALVOS = 8;

/** Larguras (9.4): 360 dp é a de referência; acima disso o conteúdo vai até 600 dp e centra. */
export const largura = {
  referencia: 360,
  minima: 320,
  conteudoMax: 600,
  palcoInicial: 344,
  palcoMax: 432,
} as const;

/** Sombras (4.4): duras e curtas, só em três peças. */
export const sombras = {
  pino: { x: 0, y: 2, desfoque: 0 },
  lancar: { x: 0, y: 4, desfoque: 12 },
  folha: { x: 0, y: -8, desfoque: 30 },
} as const;
