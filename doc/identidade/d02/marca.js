/* Direção 02 · Caderno de Bordo. Registro da marca: lido pela página da direção, pela página inicial e pela comparação.
   Regras: só chama Identidade.registrar (nada de mexer no DOM aqui); todo id interno de SVG começa com "d02-";
   cores em #rrggbb; nada de imagem externa, foto ou fonte de fora. */
(function () {
  var KRAFT = '#c99d5e', KRAFT_ESC = '#a87c42', MUSGO = '#34472a', TIJOLO = '#a3381f', GRAFITE = '#2b2621', PAPEL = '#f5efe1';

  /* Garras do pneu: dois blocos inclinados por passo, desencontrados, com o sulco no meio. Desenho genérico. */
  var garras = '<pattern id="d02-garras" width="64" height="200" patternUnits="userSpaceOnUse" y="40">' +
    '<g fill="' + GRAFITE + '"><polygon points="6,6 46,6 40,94 0,94"/><polygon points="38,106 78,106 72,194 32,194"/><polygon points="-26,106 14,106 8,194 -32,194"/></g></pattern>';
  var garrasLama = garras.replace('id="d02-garras"', 'id="d02-garras-lama"').replace('fill="' + GRAFITE + '"', 'fill="#7d6a3e"');
  /* Borrão de tinta: deixa a borda do rastro e do lápis com cara de feito à mão. */
  var tinta = '<filter id="d02-tinta" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="9"/></filter>';
  var lapis = '<filter id="d02-lapis" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter>';

  var icone =
    '<defs>' + garras + garrasLama + tinta + lapis + '<clipPath id="d02-capa"><rect x="168" y="96" width="700" height="832" rx="36"/></clipPath></defs>' +
    '<rect width="1024" height="1024" fill="' + MUSGO + '"/>' +
    /* o rastro passa também pelo chão, em tom de barro, e o caderno ficou no caminho */
    '<g filter="url(#d02-tinta)" transform="rotate(-34 512 512)">' +
    '<rect x="-300" y="240" width="1600" height="200" fill="url(#d02-garras-lama)"/>' +
    '<rect x="-300" y="600" width="1600" height="200" fill="url(#d02-garras-lama)"/></g>' +
    /* sombra da capa */
    '<rect x="186" y="118" width="700" height="832" rx="36" fill="#1f2b18"/>' +
    /* capa kraft com lombada */
    '<rect x="168" y="96" width="700" height="832" rx="36" fill="' + KRAFT + '"/>' +
    '<path d="M204 96h52v832h-52a36 36 0 0 1-36-36V132a36 36 0 0 1 36-36z" fill="' + KRAFT_ESC + '"/>' +
    /* rastro dos dois pneus atravessando a capa */
    '<g clip-path="url(#d02-capa)"><g filter="url(#d02-tinta)" transform="rotate(-34 512 512)">' +
    '<rect x="-300" y="240" width="1600" height="200" fill="url(#d02-garras)"/>' +
    '<rect x="-300" y="600" width="1600" height="200" fill="url(#d02-garras)"/></g></g>' +
    /* etiqueta colada na capa com o 4x4 de frente (genérico: grade de barras horizontais, faróis retangulares) */
    '<g transform="rotate(-3 508 522)">' +
    '<rect x="300" y="316" width="416" height="412" rx="22" fill="#f1e6cc"/>' +
    '<g fill="' + GRAFITE + '">' +
    '<rect x="378" y="350" width="260" height="18" rx="6"/><rect x="398" y="360" width="14" height="20"/><rect x="604" y="360" width="14" height="20"/>' +
    '<path d="M410 376H606L630 474H386Z"/>' +
    '<rect x="646" y="420" width="16" height="96" rx="6"/><rect x="632" y="412" width="30" height="16" rx="6"/>' +
    '<rect x="356" y="470" width="304" height="132" rx="18"/>' +
    '<rect x="346" y="600" width="66" height="100" rx="16"/><rect x="604" y="600" width="66" height="100" rx="16"/>' +
    '<rect x="332" y="612" width="18" height="16" rx="3"/><rect x="332" y="640" width="18" height="16" rx="3"/><rect x="332" y="668" width="18" height="16" rx="3"/>' +
    '<rect x="666" y="612" width="18" height="16" rx="3"/><rect x="666" y="640" width="18" height="16" rx="3"/><rect x="666" y="668" width="18" height="16" rx="3"/>' +
    '<rect x="336" y="596" width="344" height="36" rx="8"/></g>' +
    '<g fill="#f1e6cc"><path d="M424 392H592L610 460H406Z"/>' +
    '<rect x="378" y="500" width="52" height="32" rx="9"/><rect x="586" y="500" width="52" height="32" rx="9"/>' +
    '<rect x="446" y="498" width="124" height="12" rx="6"/><rect x="446" y="520" width="124" height="12" rx="6"/><rect x="446" y="542" width="124" height="12" rx="6"/>' +
    '<rect x="486" y="606" width="44" height="16" rx="4"/></g>' +
    '<rect x="268" y="296" width="96" height="40" fill="#e9dcc0" opacity=".85" transform="rotate(-38 316 316)"/>' +
    '<rect x="652" y="708" width="96" height="40" fill="#e9dcc0" opacity=".85" transform="rotate(-38 700 728)"/>' +
    '</g>' +
    /* elástico */
    '<rect x="764" y="96" width="48" height="832" fill="' + TIJOLO + '"/>' +
    '<rect x="764" y="96" width="11" height="832" fill="#c9573a"/>';

  /* Picape e jipe curto em traço de lápis (perfil curto e alto, genérico). */
  function roda(cx, cy, r) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="currentColor" stroke-width="7" stroke-dasharray="7 4.5"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 8) + '" fill="none" stroke="currentColor" stroke-width="2.5"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 17) + '" fill="none" stroke="currentColor" stroke-width="2.5"/>';
  }
  var picape = '<g filter="url(#d02-lapis)" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M26 98h112V60q2-6 8-6h52l24 37 66 4q10 1 10 10v24h-22a34 34 0 0 0-68 0h-90a34 34 0 0 0-68 0H26z"/>' +
    '<path d="M150 62h44l17 28h-61z"/><path d="M148 92v40M200 96v36"/>' +
    '<path d="M228 92V58l7-12" stroke-width="5"/>' +
    '<path d="M144 46h58M152 46v8M194 46v8" />' +
    '<path d="M298 112h10v22h-10" stroke-width="4"/><path d="M270 104h16"/>' +
    '<path d="M32 106h100" stroke-width="1.6" opacity=".6"/>' +
    '<circle cx="84" cy="82" r="15"/><circle cx="84" cy="82" r="7"/>' +
    '</g>' + roda(80, 148, 28) + roda(240, 148, 28) +
    '<path d="M8 177h300" stroke="currentColor" stroke-width="2" stroke-dasharray="14 6 4 6" opacity=".55"/>';
  var jipe = '<g filter="url(#d02-lapis)" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M44 134V70q0-16 16-16h132l22 36 62 4q10 1 10 10v30h-20a36 36 0 0 0-72 0h-64a36 36 0 0 0-72 0z"/>' +
    '<path d="M58 64h50v28H58z"/><path d="M120 64h66l16 28h-82z"/><path d="M116 64v68M206 94v38"/>' +
    '<path d="M222 94V56l8-12" stroke-width="5"/>' +
    '<path d="M50 44h150M60 44v10M190 44v10"/><ellipse cx="124" cy="36" rx="46" ry="8"/>' +
    '<path d="M286 116h12v20h-12" stroke-width="4"/><path d="M260 106h18"/>' +
    '</g>' + roda(90, 148, 30) + roda(230, 148, 30) +
    '<path d="M8 179h300" stroke="currentColor" stroke-width="2" stroke-dasharray="14 6 4 6" opacity=".55"/>';

  /* Par de rastros na vertical, para cortar telas e cartões. */
  var rastro = '<defs><pattern id="d02-garras-v" width="200" height="64" patternUnits="userSpaceOnUse">' +
    '<g fill="' + GRAFITE + '"><polygon points="6,6 6,46 94,40 94,0"/><polygon points="106,38 106,78 194,72 194,32"/><polygon points="106,-26 106,14 194,8 194,-32"/></g></pattern></defs>' +
    '<g filter="url(#d02-tinta)"><rect x="0" y="0" width="200" height="2400" fill="url(#d02-garras-v)"/><rect x="360" y="0" width="200" height="2400" fill="url(#d02-garras-v)"/></g>';

  function logoH(tinta, sublinhado, sub) {
    return '<text x="14" y="96" font-family="Caveat" font-weight="700" font-size="104" fill="' + tinta + '" textLength="606" lengthAdjust="spacingAndGlyphs">Diário da Bruta</text>' +
      '<path d="M384 118c70-9 160-8 238-12" fill="none" stroke="' + sublinhado + '" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M404 131c60-5 140-5 196-6" fill="none" stroke="' + sublinhado + '" stroke-width="4.5" stroke-linecap="round"/>' +
      '<text x="18" y="152" font-family="Atkinson Hyperlegible" font-weight="700" font-size="20" letter-spacing="5" fill="' + sub + '">MANUTENÇÃO 4X4</text>';
  }
  /* Empilhada: etiqueta de capa de caderno, presa com fita. */
  function logoV(papel, linha, tinta, sublinhado, sub, fita) {
    return '<rect x="44" y="62" width="312" height="290" rx="12" fill="' + papel + '" stroke="' + linha + '" stroke-width="4"/>' +
      '<rect x="58" y="76" width="284" height="262" rx="6" fill="none" stroke="' + linha + '" stroke-width="1.8"/>' +
      '<path d="M78 166h244M78 268h244" stroke="' + linha + '" stroke-width="1.6" opacity=".55"/>' +
      (fita ? '<rect x="146" y="40" width="108" height="40" fill="' + fita + '" opacity=".85" transform="rotate(-4 200 60)"/>' : '<rect x="146" y="40" width="108" height="40" fill="none" stroke="' + linha + '" stroke-width="3" stroke-dasharray="6 5" transform="rotate(-4 200 60)"/>') +
      '<text x="200" y="158" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="66" fill="' + tinta + '">Diário da</text>' +
      '<text x="200" y="258" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="124" fill="' + tinta + '" textLength="230" lengthAdjust="spacingAndGlyphs">Bruta</text>' +
      '<path d="M96 282c70-8 140-9 210-12" fill="none" stroke="' + sublinhado + '" stroke-width="7" stroke-linecap="round"/>' +
      '<text x="200" y="320" text-anchor="middle" font-family="Atkinson Hyperlegible" font-weight="700" font-size="19" letter-spacing="4.5" fill="' + sub + '">MANUTENÇÃO 4X4</text>';
  }

  Identidade.registrar({
    id: 'd02',
    numero: 2,
    nome: 'Caderno de Bordo',
    ideia: 'O caderno de campo do porta-luvas, com o rastro do pneu carimbado na capa: o diário que o dono nunca conseguiu manter.',
    diario: true,
    eixos: {
      tom: { posicao: 0.8, texto: 'Mais para expedição: é o caderno que vai no porta-luvas, sujo da viagem, e não o fichário da oficina.' },
      traco: { posicao: 0.9, texto: 'Manual: letra de mão, lápis, papel pautado e fita adesiva. Só o ícone e os números ficam firmes.' },
      bruta: { posicao: 0, texto: 'Só voz: a Bruta escreve na margem e assina "— A Bruta" a lápis. Nenhum desenho com rosto.' },
      logo: { posicao: 0, texto: 'Só tipografia: o nome escrito à mão com sublinhado. O veículo aparece no ícone, pelo rastro do pneu.' },
      epoca: { posicao: 0.6, texto: 'Atual com cara de papelaria: caderno kraft e etiqueta, montados como tela de app.' },
      cor: { posicao: 0.2, texto: 'Terrosa: kraft, grafite, verde-musgo e vermelho-tijolo. O vermelho fica para o que venceu.' }
    },
    fontes: {
      titulo: { familia: 'Caveat', pilha: "'Caveat', cursive", pesos: '400 a 700', pasta: 'caveat', estilo: 'font-weight:700' },
      texto: { familia: 'Atkinson Hyperlegible', pilha: "'Atkinson Hyperlegible', sans-serif", pesos: '400 e 700', pasta: 'atkinsonhyperlegible', estilo: 'font-weight:400', estiloNumeros: 'font-weight:700' },
      numeros: 'texto',
      nota: 'A letra de mão (Caveat) fica só para o nome, a voz da Bruta e as anotações. Km, datas e tudo o que precisa ser lido rápido vão em Atkinson Hyperlegible, feita para leitura difícil. No relatório e no site para terceiros, só Atkinson.'
    },
    paleta: {
      claro: { fundo: '#f5efe1', superficie: '#fffaf0', texto: '#26231f', textoSuave: '#5a5247', acao: '#3c5428', textoSobreAcao: '#fbf6ea', venceEmBreve: '#80520a', vencido: '#a0331c', emDia: '#1f5e3c', incompleto: '#5b5650' },
      escuro: { fundo: '#1d1b17', superficie: '#29261f', texto: '#f2ead9', textoSuave: '#c7bca8', acao: '#b3cc88', textoSobreAcao: '#1d1b17', venceEmBreve: '#e8b45a', vencido: '#f48d70', emDia: '#86d3a0', incompleto: '#c4bdb1' },
      pares: [
        { rotulo: 'Texto grafite sobre a capa kraft (abertura, adesivo)', modo: 'claro', frente: '#26231f', fundo: '#c99d5e' },
        { rotulo: 'Etiqueta "vencido" (papel sobre tijolo)', modo: 'claro', frente: '#fffaf0', fundo: '#a0331c' },
        { rotulo: 'Etiqueta "vencido" no escuro', modo: 'escuro', frente: '#1d1b17', fundo: '#f48d70' },
        { rotulo: 'Anotação a lápis sobre a fita adesiva', modo: 'claro', frente: '#26231f', fundo: '#e9dcb8' },
        { rotulo: 'Texto creme sobre verde-musgo (site, relatório)', modo: 'claro', frente: '#f5efe1', fundo: '#34472a' }
      ]
    },
    marca: { fundoClaro: '#f5efe1', fundoEscuro: '#1d1b17', monoTinta: '#26231f', monoFundo: '#f5efe1' },
    simbolos: {
      icone: icone,
      logoH: { viewBox: '0 0 640 160', svg: logoH(GRAFITE, TIJOLO, '#5a5247') },
      logoV: { viewBox: '0 0 400 400', svg: logoV('#fffaf0', '#8a7a5e', GRAFITE, TIJOLO, '#5a5247', '#e9dcb8') },
      logoHEscuro: { viewBox: '0 0 640 160', svg: logoH('#f2ead9', '#f48d70', '#c7bca8') },
      logoVEscuro: { viewBox: '0 0 400 400', svg: logoV('#29261f', '#8f8370', '#f2ead9', '#f48d70', '#c7bca8', '#6f6450') },
      logoHMono: { viewBox: '0 0 640 160', svg: logoH('currentColor', 'currentColor', 'currentColor') },
      logoVMono: { viewBox: '0 0 400 400', svg: logoV('none', 'currentColor', 'currentColor', 'currentColor', 'currentColor', null) },
      extras: {
        picape: { viewBox: '0 0 320 190', svg: picape },
        jipe: { viewBox: '0 0 320 190', svg: jipe },
        rastro: { viewBox: '0 0 560 2400', svg: rastro },
        /* Ícones de estado e de evidência, desenhados para esta direção (forma própria para cada estado). */
        'ico-breve': { viewBox: '0 0 20 20', svg: '<circle cx="10" cy="10" r="7.6" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M10 5.5V10l3 2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>' },
        'ico-vencido': { viewBox: '0 0 20 20', svg: '<path fill="currentColor" fill-rule="evenodd" d="M10 1.5l9 16.5H1zM9 7.5h2v5.5H9zM9 14.5h2v2H9z"/>' },
        'ico-emdia': { viewBox: '0 0 20 20', svg: '<path fill="currentColor" fill-rule="evenodd" d="M10 1a9 9 0 1 1 0 18a9 9 0 0 1 0-18zM5.2 10.4l1.6-1.6 2.2 2.2 4.6-4.8 1.6 1.6-6.2 6.4z"/>' },
        'ico-incompleto': { viewBox: '0 0 20 20', svg: '<circle cx="10" cy="10" r="7.6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-dasharray="3.2 2.6"/><path d="M10 4.4a5.6 5.6 0 0 1 0 11.2z" fill="currentColor"/>' },
        'ico-dono': { viewBox: '0 0 20 20', svg: '<path d="M14.5 2.5a4.5 4.5 0 0 0-4.3 5.8L2.8 15.7l1.5 1.5 7.4-7.4a4.5 4.5 0 0 0 5.8-4.3l-2.6 2.6-2.3-.6-.6-2.3z" fill="currentColor"/>' },
        'ico-nota': { viewBox: '0 0 20 20', svg: '<path d="M4 1.5h12v17l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7 6h6M7 9.5h6M7 13h3.5" stroke="currentColor" stroke-width="1.8"/>' },
        seta: { viewBox: '0 0 40 26', svg: '<path d="M2 18c10-12 22-14 34-8M28 3l8 7-9 5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' },
        'seta-sobe': { viewBox: '0 0 46 58', svg: '<path d="M32 56C12 48 6 28 18 6M9 13l9-8 7 9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' },
        confere: { viewBox: '0 0 60 60', svg: '<circle cx="30" cy="30" r="25" fill="none" stroke="currentColor" stroke-width="4" stroke-dasharray="150 9"/><path d="M17 31l9 9 18-20" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' }
      }
    },
    originalidade: {
      notas: 'O ícone é uma capa de caderno com o rastro de dois pneus de garras genéricas (blocos inclinados simples, sem desenho de pneu comercial). Os desenhos de picape e jipe usam para-lamas arredondados, para-brisa inclinado, snorkel e estepe no rack ou na caçamba; não há grade de fendas, faróis redondos nem estepe na porta.'
    }
  });
})();
