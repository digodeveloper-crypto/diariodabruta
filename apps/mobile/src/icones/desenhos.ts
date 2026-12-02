// Ícones do doc/DESIGN.md, anexo A.1: desenho próprio, grade de 24 dp. Copiados do anexo, sem biblioteca de terceiros.
// Ficam de fora `microfone` e `teclado`: a voz e o texto livre saíram do lançamento (D-086).
// `cor` é a cor do texto ao lado; `fill` e `stroke` com `cor` pegam essa cor.

export interface Primitivo {
  tipo: 'path' | 'circle';
  d?: string;
  cx?: number;
  cy?: number;
  r?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  strokeLinecap?: 'round';
  strokeLinejoin?: 'round';
  strokeDasharray?: string;
  fillRule?: 'evenodd';
}

export const desenhos = {
  lancar: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.8, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M12 4.5v15M4.5 12h15"}],
  mais: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M12 6v12M6 12h12"}],
  voltar: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.6, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M14.5 5l-7 7 7 7"}],
  avancar: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.6, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M9.5 5l7 7-7 7"}],
  abaixo: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.6, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M5 9.5l7 7 7-7"}],
  fechar: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.6, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M6 6l12 12M18 6L6 18"}],
  check: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.8, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M4.5 12.5l5 5 10-11"}],
  editar: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M4 20l1-5L15.5 4.5l4 4L9 19z M13 7l4 4"}],
  busca: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z M15.3 15.3L20 20"}],
  filtro: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M4 6h16M7 12h10M10 18h4"}],
  compartilhar: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M12 3v12M7.5 7.5L12 3l4.5 4.5 M5 12v8h14v-8"}],
  camera: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3 8h4l2-3h6l2 3h4v11H3z"}, {"tipo": "circle", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "cx": 12, "cy": 13, "r": 3.6}],
  adiar: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M12 7v5l3 2 M20 12a8 8 0 1 1-2.3-5.6 M20 4v4h-4"}],
  silenciar: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M6 16V11a6 6 0 0 1 9.5-4.9 M18 10.5V16H8 M10.5 19.5a1.8 1.8 0 0 0 3 0 M4 4l16 16"}],
  sino: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z M10.3 20.5a2 2 0 0 0 3.4 0"}],
  olho: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}, {"tipo": "circle", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "cx": 12, "cy": 12, "r": 2.8}],
  olhoFechado: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3.5 9.5C6 13 9 14.5 12 14.5s6-1.5 8.5-5 M7 13.3L5.5 16 M12 14.5V17.5 M17 13.3l1.5 2.7"}],
  cadeado: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 0 1 7 0v3"}],
  lixeira: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M4 7h16 M9 7V4h6v3 M6.5 7l1 13h9l1-13"}],
  link: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M10 14l4-4 M8.5 11.5l-2 2a3.2 3.2 0 0 0 4.5 4.5l2-2 M15.5 12.5l2-2A3.2 3.2 0 0 0 13 6l-2 2"}],
  enviar: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3.5 11.5L20 4l-5 16-3.5-6.5z M11.5 13.5L20 4"}],
  gota: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M12 3.5s6 6.6 6 10.5a6 6 0 0 1-12 0c0-3.9 6-10.5 6-10.5z"}],
  raio: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M13.5 2.5L5.5 13.5h6l-1 8 8-11h-6z"}],
  fusivel: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M7 3.5h10v11H7z M9.5 14.5V21 M14.5 14.5V21 M10 7.5l1.5 2.5 1-2 1.5 2.5"}],
  bateria: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3 8h18v11H3z M6.5 8V5.5h3V8 M14.5 8V5.5h3V8 M6 13.5h3 M15 13.5h3 M16.5 12v3"}],
  tomada: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M5 4h14v16H5z"}, {"tipo": "circle", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "cx": 12, "cy": 12, "r": 4.2}, {"tipo": "path", "fill": "cor", "d": "M10.6 11.2h2.8v1.6h-2.8z"}],
  local: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M12 3v4M12 17v4M3 12h4M17 12h4"}, {"tipo": "circle", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "cx": 12, "cy": 12, "r": 5.5}],
  chave: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M14.5 3.5a5 5 0 0 0-5 6.3L3.5 15.8a2 2 0 0 0 2.8 2.8l6-6a5 5 0 0 0 6.3-5l-3 3-2.6-.6-.6-2.6z"}],
  oficina: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3 10l9-6 9 6v10H3z M7 20v-7h10v7 M7 16h10"}],
  nota: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M6 3h9l4 4v14H6z M15 3v4h4 M9 12h7M9 16h7"}],
  foto: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3 5h18v14H3z M3 16l5-5 4 4 3-3 6 6"}, {"tipo": "circle", "fill": "cor", "cx": 16.5, "cy": 9, "r": 1.6}],
  documento: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M5 3h14v18H5z M8.5 8h7M8.5 12h7M8.5 16h4"}],
  hodometro: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3.5 16a8.5 8.5 0 1 1 17 0 M12 16l4-5 M3.5 19.5h17"}],
  calendario: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M4 6h16v14H4z M4 10h16 M8.5 3.5V7 M15.5 3.5V7"}],
  bandeira: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M5 21V4 M5 4h12l-2.5 4L17 12H5"}],
  usuario: [{"tipo": "circle", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "cx": 12, "cy": 8, "r": 4}, {"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M4.5 20.5a7.5 7.5 0 0 1 15 0"}],
  pessoas: [{"tipo": "circle", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "cx": 9, "cy": 8, "r": 3.4}, {"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M2.5 20a6.5 6.5 0 0 1 13 0 M15.5 4.8a3.4 3.4 0 0 1 0 6.6 M18 14a6.5 6.5 0 0 1 3.5 6"}],
  linhaTempo: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M6 3v18 M10 6h10M10 12h10M10 18h7"}, {"tipo": "path", "fill": "cor", "d": "M4 4.5h4v3H4zM4 10.5h4v3H4zM4 16.5h4v3H4z"}],
  painel: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3.5 17a8.5 8.5 0 1 1 17 0 M12 17l3.5-6"}, {"tipo": "path", "fill": "cor", "d": "M10.5 15.5h3v3h-3z"}],
  carro: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M2.5 15v-4h8V7h5l3 4h3v4 M2.5 15h2 M9.5 15h5 M19.5 15h2"}, {"tipo": "circle", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "cx": 7, "cy": 16, "r": 2.4}, {"tipo": "circle", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "cx": 17, "cy": 16, "r": 2.4}],
  conversa: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3.5 4.5h17v11h-9l-5 4v-4h-3z M7.5 9h9 M7.5 12h6"}],
  trilha: [{"tipo": "path", "fill": "cor", "d": "M4 3h5l3 6H7zM4 21h5l3-6H7zM13 3h5l3 6h-5zM13 21h5l3-6h-5z"}],
  caderno: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M6 3h13v18H6z M3.5 7h4M3.5 12h4M3.5 17h4 M10 8h6M10 12h6"}],
  semSinal: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M12 21V11 M8.5 7.5a5 5 0 0 1 7 0 M5.5 4.5a9.2 9.2 0 0 1 13 0 M3.5 21L20.5 3"}],
  fila: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3 13h5l1.5 3h5L16 13h5v7H3z M12 3v8 M8.5 6.5L12 3l3.5 3.5"}],
  aviso: [{"tipo": "path", "fill": "cor", "fillRule": "evenodd", "d": "M12 1.5l11 20H1zM10.6 8.5h2.8v6.5h-2.8zM10.6 16.6h2.8v2.8h-2.8z"}],
  info: [{"tipo": "circle", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "cx": 12, "cy": 12, "r": 9}, {"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.6, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M12 11v6 M12 7.2v.1"}],
  'ev-declarado': [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M4 20l1-4.5L15 5.5l3.5 3.5-10 10z M4 20h16"}],
  'ev-evidencia': [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3 6h18v13H3z M3 15l5-4 4 3"}, {"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.6, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M13.5 13.5l2.5 2.5 4.5-5.5"}],
  'ev-oficina': [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3 10l9-6 9 6v10H3z"}, {"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.6, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M8 14l3 3 5.5-6"}],
  agua: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M2.5 9c2.4-2 4.6-2 7 0s4.6 2 7 0 4.6-2 5 0 M2.5 15c2.4-2 4.6-2 7 0s4.6 2 7 0 4.6-2 5 0"}],
  lama: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3 18c1.5-3 3.5-3 5-1s3.5 2 5 0 3.5-3 8-1 M7 11.5a2 2 0 1 0 0 .1 M14 9.5a2.6 2.6 0 1 0 0 .1"}],
  areia: [{"tipo": "path", "fill": "cor", "d": "M5 15h2v2H5zM10 13h2v2h-2zM15 15h2v2h-2zM7.5 9h2v2h-2zM13 8h2v2h-2zM18 10h2v2h-2z"}, {"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M2.5 20.5h19"}],
  serra: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M2.5 19.5l6-10 4 6 3-4 6 8z"}],
  pedra: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3 19l2.5-7 5-3.5 6 1.5 4.5 9z M10.5 8.5l1 5 4-3"}],
  poeira: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3 9h11a3 3 0 1 0-3-3 M3 14h15a3 3 0 1 1-3 3 M3 19h6"}],
  asfalto: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M8 3L4 21 M16 3l4 18 M12 4v3 M12 10.5v3 M12 17v3"}],
  lift: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M12 3.5v12 M8.5 7L12 3.5 15.5 7 M8.5 12L12 15.5 15.5 12 M4 20h16"}],
  guincho: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3 7h8v10H3z M7 7v10 M11 12h7v3.5a2.5 2.5 0 0 1-5 0"}],
  menu: [{"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.6, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M4 6.5h16M4 12h16M4 17.5h16"}],
  ok: [{"tipo": "circle", "fill": "none", "stroke": "cor", "strokeWidth": 2.2, "strokeLinecap": "round", "strokeLinejoin": "round", "cx": 12, "cy": 12, "r": 9}, {"tipo": "path", "fill": "none", "stroke": "cor", "strokeWidth": 2.6, "strokeLinecap": "round", "strokeLinejoin": "round", "d": "M7.5 12.5l3 3 6-7"}],
  'e-breve': [{"tipo": "circle", "cx": 12, "cy": 12, "r": 9, "fill": "none", "stroke": "cor", "strokeWidth": 3}, {"tipo": "path", "d": "M12 6.5V12l3.5 2.5", "fill": "none", "stroke": "cor", "strokeWidth": 3, "strokeLinecap": "round"}],
  'e-vencido': [{"tipo": "path", "fill": "cor", "fillRule": "evenodd", "d": "M12 1.5l11 20H1zM10.6 8.5h2.8v6.5h-2.8zM10.6 16.6h2.8v2.8h-2.8z"}],
  'e-dia': [{"tipo": "circle", "cx": 12, "cy": 12, "r": 9, "fill": "none", "stroke": "cor", "strokeWidth": 3}, {"tipo": "path", "d": "M7.5 12.5l3 3 6-7", "fill": "none", "stroke": "cor", "strokeWidth": 3, "strokeLinecap": "round", "strokeLinejoin": "round"}],
  'e-incompleto': [{"tipo": "circle", "cx": 12, "cy": 12, "r": 9, "fill": "none", "stroke": "cor", "strokeWidth": 3, "strokeDasharray": "4 3"}],
} as const satisfies Record<string, Primitivo[]>;

export type NomeIcone = keyof typeof desenhos;
