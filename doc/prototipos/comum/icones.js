/* Diário da Bruta · protótipos. Ícones da interface e "fotos" desenhadas.
   Todos desenhados do zero para estes protótipos, numa grade de 24, traço de 2,2 e cantos de bloco,
   puxando a geometria da identidade 01 (blocos e divisas do rastro). Nenhum vem de sistema de celular
   nem de biblioteca de ícones. Os ícones de estado (e-breve, e-vencido, e-dia, e-incompleto) são os da
   identidade 01 (doc/identidade/d01/marca.js), usados pelo símbolo #d01-*.
   Uso: Icones.svg('busca', 'classe') devolve o <svg> pronto; Icones.foto('tomada') devolve o desenho. */
(function () {
  'use strict';

  var T = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  var C = 'fill="currentColor"';

  var P = {
    // ações
    lancar: '<path ' + T + ' stroke-width="2.8" d="M12 4.5v15M4.5 12h15"/>',
    mais: '<path ' + T + ' d="M12 6v12M6 12h12"/>',
    voltar: '<path ' + T + ' stroke-width="2.6" d="M14.5 5l-7 7 7 7"/>',
    avancar: '<path ' + T + ' stroke-width="2.6" d="M9.5 5l7 7-7 7"/>',
    abaixo: '<path ' + T + ' stroke-width="2.6" d="M5 9.5l7 7 7-7"/>',
    fechar: '<path ' + T + ' stroke-width="2.6" d="M6 6l12 12M18 6L6 18"/>',
    check: '<path ' + T + ' stroke-width="2.8" d="M4.5 12.5l5 5 10-11"/>',
    editar: '<path ' + T + ' d="M4 20l1-5L15.5 4.5l4 4L9 19z M13 7l4 4"/>',
    busca: '<path ' + T + ' d="M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z M15.3 15.3L20 20"/>',
    filtro: '<path ' + T + ' d="M4 6h16M7 12h10M10 18h4"/>',
    compartilhar: '<path ' + T + ' d="M12 3v12M7.5 7.5L12 3l4.5 4.5 M5 12v8h14v-8"/>',
    camera: '<path ' + T + ' d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle ' + T + ' cx="12" cy="13" r="3.6"/>',
    microfone: '<path ' + T + ' d="M9 4h6v9a3 3 0 0 1-6 0z M5.5 11a6.5 6.5 0 0 0 13 0 M12 17.5V21 M8.5 21h7"/>',
    teclado: '<path ' + T + ' d="M3 6h18v12H3z M7 10h1M11 10h2M16 10h1M7 14h10"/>',
    adiar: '<path ' + T + ' d="M12 7v5l3 2 M20 12a8 8 0 1 1-2.3-5.6 M20 4v4h-4"/>',
    silenciar: '<path ' + T + ' d="M6 16V11a6 6 0 0 1 9.5-4.9 M18 10.5V16H8 M10.5 19.5a1.8 1.8 0 0 0 3 0 M4 4l16 16"/>',
    sino: '<path ' + T + ' d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z M10.3 20.5a2 2 0 0 0 3.4 0"/>',
    olho: '<path ' + T + ' d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle ' + T + ' cx="12" cy="12" r="2.8"/>',
    olhoFechado: '<path ' + T + ' d="M3.5 9.5C6 13 9 14.5 12 14.5s6-1.5 8.5-5 M7 13.3L5.5 16 M12 14.5V17.5 M17 13.3l1.5 2.7"/>',
    cadeado: '<path ' + T + ' d="M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',
    lixeira: '<path ' + T + ' d="M4 7h16 M9 7V4h6v3 M6.5 7l1 13h9l1-13"/>',
    link: '<path ' + T + ' d="M10 14l4-4 M8.5 11.5l-2 2a3.2 3.2 0 0 0 4.5 4.5l2-2 M15.5 12.5l2-2A3.2 3.2 0 0 0 13 6l-2 2"/>',
    enviar: '<path ' + T + ' d="M3.5 11.5L20 4l-5 16-3.5-6.5z M11.5 13.5L20 4"/>',
    // coisas do carro
    gota: '<path ' + T + ' d="M12 3.5s6 6.6 6 10.5a6 6 0 0 1-12 0c0-3.9 6-10.5 6-10.5z"/>',
    raio: '<path ' + T + ' d="M13.5 2.5L5.5 13.5h6l-1 8 8-11h-6z"/>',
    fusivel: '<path ' + T + ' d="M7 3.5h10v11H7z M9.5 14.5V21 M14.5 14.5V21 M10 7.5l1.5 2.5 1-2 1.5 2.5"/>',
    bateria: '<path ' + T + ' d="M3 8h18v11H3z M6.5 8V5.5h3V8 M14.5 8V5.5h3V8 M6 13.5h3 M15 13.5h3 M16.5 12v3"/>',
    tomada: '<path ' + T + ' d="M5 4h14v16H5z"/><circle ' + T + ' cx="12" cy="12" r="4.2"/><path ' + C + ' d="M10.6 11.2h2.8v1.6h-2.8z"/>',
    local: '<path ' + T + ' d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle ' + T + ' cx="12" cy="12" r="5.5"/>',
    chave: '<path ' + T + ' d="M14.5 3.5a5 5 0 0 0-5 6.3L3.5 15.8a2 2 0 0 0 2.8 2.8l6-6a5 5 0 0 0 6.3-5l-3 3-2.6-.6-.6-2.6z"/>',
    oficina: '<path ' + T + ' d="M3 10l9-6 9 6v10H3z M7 20v-7h10v7 M7 16h10"/>',
    nota: '<path ' + T + ' d="M6 3h9l4 4v14H6z M15 3v4h4 M9 12h7M9 16h7"/>',
    foto: '<path ' + T + ' d="M3 5h18v14H3z M3 16l5-5 4 4 3-3 6 6"/><circle ' + C + ' cx="16.5" cy="9" r="1.6"/>',
    documento: '<path ' + T + ' d="M5 3h14v18H5z M8.5 8h7M8.5 12h7M8.5 16h4"/>',
    hodometro: '<path ' + T + ' d="M3.5 16a8.5 8.5 0 1 1 17 0 M12 16l4-5 M3.5 19.5h17"/>',
    calendario: '<path ' + T + ' d="M4 6h16v14H4z M4 10h16 M8.5 3.5V7 M15.5 3.5V7"/>',
    bandeira: '<path ' + T + ' d="M5 21V4 M5 4h12l-2.5 4L17 12H5"/>',
    usuario: '<circle ' + T + ' cx="12" cy="8" r="4"/><path ' + T + ' d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
    pessoas: '<circle ' + T + ' cx="9" cy="8" r="3.4"/><path ' + T + ' d="M2.5 20a6.5 6.5 0 0 1 13 0 M15.5 4.8a3.4 3.4 0 0 1 0 6.6 M18 14a6.5 6.5 0 0 1 3.5 6"/>',
    linhaTempo: '<path ' + T + ' d="M6 3v18 M10 6h10M10 12h10M10 18h7"/><path ' + C + ' d="M4 4.5h4v3H4zM4 10.5h4v3H4zM4 16.5h4v3H4z"/>',
    painel: '<path ' + T + ' d="M3.5 17a8.5 8.5 0 1 1 17 0 M12 17l3.5-6"/><path ' + C + ' d="M10.5 15.5h3v3h-3z"/>',
    carro: '<path ' + T + ' d="M2.5 15v-4h8V7h5l3 4h3v4 M2.5 15h2 M9.5 15h5 M19.5 15h2"/><circle ' + T + ' cx="7" cy="16" r="2.4"/><circle ' + T + ' cx="17" cy="16" r="2.4"/>',
    conversa: '<path ' + T + ' d="M3.5 4.5h17v11h-9l-5 4v-4h-3z M7.5 9h9 M7.5 12h6"/>',
    trilha: '<path ' + C + ' d="M4 3h5l3 6H7zM4 21h5l3-6H7zM13 3h5l3 6h-5zM13 21h5l3-6h-5z"/>',
    caderno: '<path ' + T + ' d="M6 3h13v18H6z M3.5 7h4M3.5 12h4M3.5 17h4 M10 8h6M10 12h6"/>',
    // estados de rede
    semSinal: '<path ' + T + ' d="M12 21V11 M8.5 7.5a5 5 0 0 1 7 0 M5.5 4.5a9.2 9.2 0 0 1 13 0 M3.5 21L20.5 3"/>',
    fila: '<path ' + T + ' d="M3 13h5l1.5 3h5L16 13h5v7H3z M12 3v8 M8.5 6.5L12 3l3.5 3.5"/>',
    aviso: '<path ' + C + ' fill-rule="evenodd" d="M12 1.5l11 20H1zM10.6 8.5h2.8v6.5h-2.8zM10.6 16.6h2.8v2.8h-2.8z"/>',
    info: '<circle ' + T + ' cx="12" cy="12" r="9"/><path ' + T + ' stroke-width="2.6" d="M12 11v6 M12 7.2v.1"/>',
    // selos de evidência (texto sempre junto)
    'ev-declarado': '<path ' + T + ' d="M4 20l1-4.5L15 5.5l3.5 3.5-10 10z M4 20h16"/>',
    'ev-evidencia': '<path ' + T + ' d="M3 6h18v13H3z M3 15l5-4 4 3"/><path ' + T + ' stroke-width="2.6" d="M13.5 13.5l2.5 2.5 4.5-5.5"/>',
    'ev-oficina': '<path ' + T + ' d="M3 10l9-6 9 6v10H3z"/><path ' + T + ' stroke-width="2.6" d="M8 14l3 3 5.5-6"/>',
    // terrenos
    agua: '<path ' + T + ' d="M2.5 9c2.4-2 4.6-2 7 0s4.6 2 7 0 4.6-2 5 0 M2.5 15c2.4-2 4.6-2 7 0s4.6 2 7 0 4.6-2 5 0"/>',
    lama: '<path ' + T + ' d="M3 18c1.5-3 3.5-3 5-1s3.5 2 5 0 3.5-3 8-1 M7 11.5a2 2 0 1 0 0 .1 M14 9.5a2.6 2.6 0 1 0 0 .1"/>',
    areia: '<path ' + C + ' d="M5 15h2v2H5zM10 13h2v2h-2zM15 15h2v2h-2zM7.5 9h2v2h-2zM13 8h2v2h-2zM18 10h2v2h-2z"/><path ' + T + ' d="M2.5 20.5h19"/>',
    serra: '<path ' + T + ' d="M2.5 19.5l6-10 4 6 3-4 6 8z"/>',
    pedra: '<path ' + T + ' d="M3 19l2.5-7 5-3.5 6 1.5 4.5 9z M10.5 8.5l1 5 4-3"/>',
    poeira: '<path ' + T + ' d="M3 9h11a3 3 0 1 0-3-3 M3 14h15a3 3 0 1 1-3 3 M3 19h6"/>',
    asfalto: '<path ' + T + ' d="M8 3L4 21 M16 3l4 18 M12 4v3 M12 10.5v3 M12 17v3"/>'
  };

  function svg(nome, cls, rotulo) {
    var p = P[nome];
    if (!p) throw new Error('Ícone desconhecido: ' + nome);
    var a = rotulo ? 'role="img" aria-label="' + rotulo + '"' : 'aria-hidden="true" focusable="false"';
    return '<svg class="' + (cls || 'ic') + '" viewBox="0 0 24 24" ' + a + '>' + p + '</svg>';
  }

  /* Ícone de estado da identidade 01 (símbolo #d01-e-breve etc., montado pelo Proto). */
  function estado(nome, cls) {
    return '<svg class="' + (cls || 'ic') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#d01-' + nome + '"/></svg>';
  }

  /* ---------- "Fotos": desenhos chapados em SVG, nada de imagem real ---------- */
  var G = '#16181b', L = '#ff6b1f', PAPEL = '#f4f4f2', CINZA = '#8b9097', CHAPA = '#5b6067', ESC = '#2b2e33';

  var FOTOS = {
    /* A tomada 12V na lateral esquerda da caçamba: chapa da caçamba, a tomada com tampa e o selo do fusível ausente. */
    tomada: '<rect width="320" height="200" fill="' + CHAPA + '"/>' +
      '<path fill="' + ESC + '" d="M0 150h320v50H0z"/>' +
      '<path fill="none" stroke="' + CINZA + '" stroke-width="4" d="M0 40h320M0 150h320"/>' +
      '<rect x="120" y="58" width="80" height="80" rx="10" fill="' + G + '"/>' +
      '<circle cx="160" cy="98" r="24" fill="' + ESC + '" stroke="' + CINZA + '" stroke-width="4"/>' +
      '<rect x="154" y="92" width="12" height="12" fill="' + L + '"/>' +
      '<path fill="' + G + '" d="M200 70h26v14h-26z"/>' +
      '<text x="18" y="186" font-family="Archivo" font-weight="700" font-size="15" fill="' + PAPEL + '">Caçamba · lateral esquerda</text>',
    /* O caminho do fio: da bateria, pelo chassi, até a caçamba. */
    fio: '<rect width="320" height="200" fill="' + ESC + '"/>' +
      '<rect x="20" y="40" width="70" height="50" rx="4" fill="' + G + '" stroke="' + CINZA + '" stroke-width="3"/>' +
      '<path fill="' + CINZA + '" d="M32 32h12v8H32zM66 32h12v8H66z"/>' +
      '<path fill="none" stroke="' + L + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="M72 40V26h40v104h120l40-40h30"/>' +
      '<rect x="100" y="60" width="24" height="16" rx="3" fill="' + L + '"/>' +
      '<path fill="none" stroke="' + CINZA + '" stroke-width="3" stroke-dasharray="6 8" d="M0 150h320"/>' +
      '<text x="18" y="186" font-family="Archivo" font-weight="700" font-size="15" fill="' + PAPEL + '">Da bateria até a caçamba</text>',
    /* O fusível de 15 A ao lado da bateria. */
    fusivel: '<rect width="320" height="200" fill="' + ESC + '"/>' +
      '<rect x="24" y="44" width="150" height="104" rx="6" fill="' + G + '" stroke="' + CINZA + '" stroke-width="3"/>' +
      '<path fill="' + CINZA + '" d="M44 34h22v10H44zM132 34h22v10h-22z"/>' +
      '<path fill="none" stroke="' + L + '" stroke-width="6" stroke-linecap="round" d="M143 34V20h80v30"/>' +
      '<rect x="200" y="50" width="48" height="70" rx="6" fill="' + G + '" stroke="' + L + '" stroke-width="4"/>' +
      '<rect x="210" y="62" width="28" height="34" rx="3" fill="' + L + '"/>' +
      '<path fill="' + CINZA + '" d="M213 120h8v18h-8zM227 120h8v18h-8z"/>' +
      '<text x="224" y="86" text-anchor="middle" font-family="Archivo" font-weight="800" font-size="16" fill="' + G + '">15</text>' +
      '<text x="18" y="186" font-family="Archivo" font-weight="700" font-size="15" fill="' + PAPEL + '">Fusível de 15 A · ao lado da bateria</text>',
    /* A nota fiscal fotografada: papel com cabeçalho da oficina, data e os dois itens (sem valores legíveis). */
    nota: '<rect width="240" height="320" fill="' + ESC + '"/>' +
      '<g transform="rotate(-3 120 160)"><rect x="34" y="18" width="172" height="290" fill="' + PAPEL + '"/>' +
      '<text x="120" y="48" text-anchor="middle" font-family="Archivo" font-weight="800" font-size="12" textLength="150" lengthAdjust="spacingAndGlyphs" fill="' + G + '">PREPARADORA SERRA AZUL</text>' +
      '<path fill="none" stroke="' + CINZA + '" stroke-width="2" d="M50 60h140M50 70h100"/>' +
      '<text x="50" y="96" font-family="Archivo" font-weight="600" font-size="11" fill="' + G + '">28/11/2026</text>' +
      '<path stroke="' + G + '" stroke-width="2" d="M50 108h140"/>' +
      '<text x="50" y="130" font-family="Archivo" font-weight="600" font-size="11" textLength="140" lengthAdjust="spacingAndGlyphs" fill="' + G + '">ÓLEO MOTOR TAMANDUÁ DIESEL</text>' +
      '<path fill="none" stroke="' + CINZA + '" stroke-width="5" d="M160 142h30"/>' +
      '<text x="50" y="166" font-family="Archivo" font-weight="600" font-size="11" textLength="140" lengthAdjust="spacingAndGlyphs" fill="' + G + '">FILTRO ÓLEO SIRIEMA SR-218</text>' +
      '<path fill="none" stroke="' + CINZA + '" stroke-width="5" d="M160 178h30"/>' +
      '<path stroke="' + G + '" stroke-width="2" d="M50 200h140"/>' +
      '<path fill="none" stroke="' + CINZA + '" stroke-width="2" d="M50 222h140M50 234h110M50 246h130"/>' +
      '<path fill="' + G + '" d="M50 266h3v28h-3zM56 266h1v28h-1zM60 266h4v28h-4zM67 266h2v28h-2zM72 266h1v28h-1zM76 266h4v28h-4zM83 266h2v28h-2zM88 266h3v28h-3zM94 266h1v28h-1zM98 266h4v28h-4zM105 266h2v28h-2zM110 266h3v28h-3zM116 266h1v28h-1zM120 266h4v28h-4zM127 266h2v28h-2zM132 266h1v28h-1zM136 266h3v28h-3zM142 266h2v28h-2zM147 266h4v28h-4zM154 266h1v28h-1zM158 266h3v28h-3zM164 266h2v28h-2zM169 266h4v28h-4zM176 266h1v28h-1zM180 266h3v28h-3zM186 266h4v28h-4z"/></g>',
    /* A mesma nota, ilegível: borrada, dobrada e escura (estado de erro). */
    notaIlegivel: '<defs><filter id="pt-borrao"><feGaussianBlur stdDeviation="4"/></filter></defs>' +
      '<rect width="240" height="320" fill="' + G + '"/>' +
      '<g filter="url(#pt-borrao)" transform="rotate(-11 120 160)" opacity=".75"><rect x="34" y="18" width="172" height="290" fill="' + CINZA + '"/>' +
      '<path fill="none" stroke="' + ESC + '" stroke-width="8" d="M50 50h140M50 96h80M50 130h140M50 166h140M50 222h140M50 246h130"/></g>' +
      '<path fill="' + G + '" opacity=".6" d="M120 0h120v320H160z"/>'
  };

  function foto(id, rotulo) {
    var f = FOTOS[id];
    if (!f) throw new Error('Foto desconhecida: ' + id);
    var vb = (id === 'nota' || id === 'notaIlegivel') ? '0 0 240 320' : '0 0 320 200';
    return '<svg class="pt-foto" viewBox="' + vb + '" role="img" aria-label="' + (rotulo || 'Desenho') + '">' + f + '</svg>';
  }

  window.Icones = { svg: svg, estado: estado, foto: foto, nomes: Object.keys(P) };
})();
