/* Direção 06 · Estêncil. Registro da marca: lido pela página da direção, pela página inicial e pela comparação.
   Regras: só chama Identidade.registrar (nada de mexer no DOM aqui); todo id interno de SVG começa com "d06-";
   cores em #rrggbb; nada de imagem externa, foto ou fonte de fora. */
(function () {
  var OLIVA = '#3b4229', AREIA = '#e6d7ae', LARANJA = '#ff7a1a', PRETO = '#1a1a17', BARRO = '#6e4b2a';

  /* Faixa de marcação: listras diagonais desenhadas uma a uma (cor herdada de quem usa), cortadas pelo retângulo. */
  function faixa(id, x, y, w, h, cor1, cor2) {
    var listras = '';
    for (var i = -h; i < w + h; i += h) {
      listras += '<polygon points="' + (x + i) + ',' + (y + h) + ' ' + (x + i + h / 2) + ',' + (y + h) + ' ' + (x + i + h) + ',' + y + ' ' + (x + i + h / 2) + ',' + y + '"/>';
    }
    return '<clipPath id="' + id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/></clipPath>' +
      '<g clip-path="url(#' + id + ')">' + (cor2 ? '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + cor2 + '"/>' : '') +
      '<g fill="' + cor1 + '">' + listras + '</g></g>';
  }

  /* Pneu de estêncil: anel com pontes, cubo, e as garras como dentes na borda. */
  function pneu(cx, cy, R, r, cubo) {
    var b = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#000"/><circle cx="' + cx + '" cy="' + cy + '" r="' + cubo + '" fill="#fff"/>';
    [90, 210, 330].forEach(function (a) {
      b += '<rect x="' + (cx - R * 0.07) + '" y="' + (cy - R - 4) + '" width="' + (R * 0.14) + '" height="' + (R - cubo + 4) + '" fill="#000" transform="rotate(' + a + ' ' + cx + ' ' + cy + ')"/>';
    });
    for (var i = 0; i < 16; i++) {
      b += '<rect x="' + (cx - R * 0.07) + '" y="' + (cy - R - 2) + '" width="' + (R * 0.14) + '" height="' + (R * 0.12) + '" fill="#000" transform="rotate(' + (i * 22.5 + 11) + ' ' + cx + ' ' + cy + ')"/>';
    }
    return b;
  }

  /* 4x4 curto de perfil, em estêncil. Espaço de 1024 x 1024, rodas em y 640. */
  var pinturaJipe = '<path d="M150 600V420q0-130 130-130h360l100 160h140q32 0 36 32l4 118h-54a150 150 0 0 0-288 0H446a150 150 0 0 0-288 0z"/>' +
    '<rect x="200" y="250" width="420" height="22"/><rect x="230" y="268" width="18" height="18"/><rect x="574" y="268" width="18" height="18"/>' +
    '<rect x="748" y="292" width="22" height="168"/><rect x="738" y="266" width="50" height="26" rx="4"/>' +
    '<rect x="904" y="548" width="54" height="56" rx="6"/>' +
    '<circle cx="302" cy="640" r="128"/><circle cx="722" cy="640" r="128"/>';
  var pontesJipe = '<rect width="1024" height="1024" fill="#fff"/><g fill="#000">' +
    '<path d="M206 440V400q0-70 70-70h74v110z"/><path d="M376 330h226l66 110H376z"/>' +
    '<rect x="262" y="286" width="18" height="48"/><rect x="480" y="286" width="18" height="48"/>' +
    '<rect x="350" y="436" width="26" height="70"/><rect x="876" y="470" width="60" height="30"/>' +
    '<rect x="150" y="474" width="770" height="12"/></g>' + pneu(302, 640, 128, 80, 48) + pneu(722, 640, 128, 80, 48);

  /* Picape curta de perfil: cabine simples e caçamba, estepe na caçamba. */
  var pinturaPicape = '<path d="M110 600V440h300V320q0-30 30-30h196l100 160h150q32 0 36 32l4 118h-54a150 150 0 0 0-288 0H446a150 150 0 0 0-288 0z"/>' +
    '<rect x="430" y="250" width="250" height="22"/><rect x="452" y="268" width="18" height="18"/><rect x="640" y="268" width="18" height="18"/>' +
    '<rect x="748" y="292" width="22" height="168"/><rect x="738" y="266" width="50" height="26" rx="4"/>' +
    '<rect x="904" y="548" width="54" height="56" rx="6"/><circle cx="230" cy="384" r="60"/>' +
    '<circle cx="302" cy="640" r="128"/><circle cx="722" cy="640" r="128"/>';
  var pontesPicape = '<rect width="1024" height="1024" fill="#fff"/><g fill="#000">' +
    '<path d="M450 330h152l66 110H450z"/><rect x="510" y="286" width="18" height="48"/>' +
    '<rect x="404" y="436" width="22" height="80"/><rect x="876" y="470" width="60" height="30"/><circle cx="230" cy="384" r="26"/><rect x="221" y="318" width="18" height="40"/>' +
    '<rect x="110" y="474" width="810" height="12"/></g>' + pneu(302, 640, 128, 80, 48) + pneu(722, 640, 128, 80, 48);

  var tinta = '<filter id="d06-borra" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter>' +
    '<filter id="d06-spray" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="9"/></filter>';

  function veiculo(idMascara, pintura, pontes) {
    return '<mask id="' + idMascara + '" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024">' + pontes + '</mask>' +
      '<g mask="url(#' + idMascara + ')" fill="currentColor"><g filter="url(#d06-spray)" opacity=".28">' + pintura + '</g><g filter="url(#d06-borra)">' + pintura + '</g></g>';
  }
  /* Respingo de lama: uma mancha e gotas, desenhado à mão. */
  var lama = '<g fill="' + BARRO + '"><path d="M40 1024V770q40-30 92-8 34-40 86-14 40 22 30 64 54 10 62 58 8 44-38 60 24 50-24 94z"/>' +
    '<circle cx="330" cy="840" r="22"/><circle cx="300" cy="760" r="12"/><circle cx="372" cy="900" r="14"/><circle cx="250" cy="720" r="9"/><circle cx="400" cy="964" r="10"/></g>';

  var icone = '<defs>' + tinta + '</defs><rect width="1024" height="1024" fill="' + OLIVA + '"/>' +
    '<g opacity=".18" fill="#000"><rect x="0" y="0" width="1024" height="8"/><rect x="0" y="508" width="1024" height="4"/></g>' +
    '<g style="color:' + AREIA + '" transform="translate(-6 -40)">' + veiculo('d06-m-icone', pinturaJipe, pontesJipe) + '</g>' +
    lama + faixa('d06-f-icone', 560, 870, 340, 64, PRETO, LARANJA);

  function logoH(texto, faixa1, faixa2, sub, idf) {
    return '<text x="2" y="104" font-family="Big Shoulders Stencil Display" font-weight="800" font-size="118" fill="' + texto + '" textLength="632" lengthAdjust="spacingAndGlyphs">DIÁRIO DA BRUTA</text>' +
      faixa(idf, 4, 124, 150, 26, faixa1, faixa2) +
      '<text x="170" y="148" font-family="Barlow" font-weight="700" font-size="24" letter-spacing="6" fill="' + sub + '">MANUTENÇÃO 4X4</text>';
  }
  function logoV(placa, borda, texto, faixa1, faixa2, idf) {
    return '<rect x="26" y="40" width="348" height="320" rx="16" fill="' + placa + '" stroke="' + borda + '" stroke-width="6"/>' +
      '<g fill="' + borda + '"><circle cx="52" cy="66" r="7"/><circle cx="348" cy="66" r="7"/><circle cx="52" cy="334" r="7"/><circle cx="348" cy="334" r="7"/></g>' +
      '<text x="200" y="160" text-anchor="middle" font-family="Big Shoulders Stencil Display" font-weight="800" font-size="104" fill="' + texto + '" textLength="250" lengthAdjust="spacingAndGlyphs">DIÁRIO</text>' +
      '<text x="200" y="254" text-anchor="middle" font-family="Big Shoulders Stencil Display" font-weight="800" font-size="104" fill="' + texto + '" textLength="296" lengthAdjust="spacingAndGlyphs">DA BRUTA</text>' +
      faixa(idf, 52, 274, 296, 22, faixa1, faixa2) +
      '<text x="200" y="330" text-anchor="middle" font-family="Barlow" font-weight="700" font-size="22" letter-spacing="5" fill="' + texto + '">MANUTENÇÃO 4X4</text>';
  }

  Identidade.registrar({
    id: 'd06',
    numero: 6,
    nome: 'Estêncil',
    ideia: 'A marca pintada a estêncil, como na lataria e no galão de expedição: feita para sujar e continuar legível.',
    diario: false,
    eixos: {
      tom: { posicao: 0.65, texto: 'Puxa para expedição: a lataria marcada, o galão no rack, a caixa de equipamento. Ainda com cheiro de garagem.' },
      traco: { posicao: 0.6, texto: 'Meio manual: o molde é geométrico, mas a tinta borra, respinga e deixa as pontes do estêncil à mostra.' },
      bruta: { posicao: 0, texto: 'Só voz: a Bruta fala por etiqueta pintada, "Aviso da Bruta", e assina em estêncil.' },
      logo: { posicao: 0, texto: 'Só tipografia: o nome em estêncil condensado com a faixa de marcação. O veículo fica no ícone.' },
      epoca: { posicao: 0.5, texto: 'Sem época: estêncil e faixa de marcação são de sempre, e cabem num app de hoje.' },
      cor: { posicao: 0.55, texto: 'Entre o terroso e o vivo: areia, verde-oliva e preto, com o laranja de segurança só para a ação e a faixa.' }
    },
    fontes: {
      titulo: { familia: 'Big Shoulders Stencil Display', pilha: "'Big Shoulders Stencil Display', sans-serif", pesos: '100 a 900', pasta: 'bigshouldersstencildisplay', estilo: 'font-weight:800' },
      texto: { familia: 'Barlow', pilha: "'Barlow', sans-serif", pesos: '400, 600 e 700', pasta: 'barlow', estilo: 'font-weight:400', estiloNumeros: 'font-weight:700' },
      numeros: 'texto',
      nota: 'O estêncil fica para nomes, avisos e etiquetas, em tamanho grande. Km, datas e textos corridos vão em Barlow, que lê bem pequena e sob sol; o odômetro grande da tela inicial também usa Barlow 700.'
    },
    paleta: {
      claro: { fundo: '#e9e1cc', superficie: '#f6f1e3', texto: PRETO, textoSuave: '#4b4a3f', acao: '#9c3c07', textoSobreAcao: '#ffffff', venceEmBreve: '#7c5600', vencido: '#9e1b1b', emDia: '#3d5a1a', incompleto: '#57554c' },
      escuro: { fundo: '#1c1d17', superficie: '#272922', texto: '#ece5d2', textoSuave: '#c3bba6', acao: '#ff8a3d', textoSobreAcao: '#1c1d17', venceEmBreve: '#e9c15a', vencido: '#ff8f80', emDia: '#a9cf7a', incompleto: '#c7c1b2' },
      pares: [
        { rotulo: 'Areia sobre verde-oliva (placa, abertura, adesivo)', modo: 'claro', frente: AREIA, fundo: OLIVA },
        { rotulo: 'Preto sobre laranja de segurança (faixa e etiqueta)', modo: 'claro', frente: PRETO, fundo: LARANJA },
        { rotulo: 'Etiqueta "Aviso da Bruta": areia sobre preto', modo: 'claro', frente: AREIA, fundo: PRETO },
        { rotulo: 'Etiqueta "vencido": branco sobre vermelho', modo: 'claro', frente: '#ffffff', fundo: '#9e1b1b' },
        { rotulo: 'Etiqueta "vencido" no escuro', modo: 'escuro', frente: '#1c1d17', fundo: '#ff8f80' }
      ]
    },
    marca: { fundoClaro: '#e9e1cc', fundoEscuro: '#1c1d17', monoTinta: PRETO, monoFundo: '#e9e1cc' },
    simbolos: {
      icone: icone,
      logoH: { viewBox: '0 0 640 160', svg: logoH(PRETO, PRETO, LARANJA, '#4b4a3f', 'd06-f-h') },
      logoV: { viewBox: '0 0 400 400', svg: logoV(OLIVA, PRETO, AREIA, PRETO, LARANJA, 'd06-f-v') },
      logoHEscuro: { viewBox: '0 0 640 160', svg: logoH(AREIA, PRETO, LARANJA, '#c3bba6', 'd06-f-he') },
      logoVEscuro: { viewBox: '0 0 400 400', svg: logoV(OLIVA, AREIA, AREIA, PRETO, LARANJA, 'd06-f-ve') },
      logoHMono: { viewBox: '0 0 640 160', svg: logoH('currentColor', 'currentColor', null, 'currentColor', 'd06-f-hm') },
      logoVMono: { viewBox: '0 0 400 400', svg: logoV('none', 'currentColor', 'currentColor', 'currentColor', null, 'd06-f-vm') },
      extras: {
        jipe: { viewBox: '100 230 880 560', svg: veiculo('d06-m-jipe', pinturaJipe, pontesJipe) },
        picape: { viewBox: '60 230 920 560', svg: veiculo('d06-m-picape', pinturaPicape, pontesPicape) },
        faixa: { viewBox: '0 0 400 24', svg: faixa('d06-f-x', 0, 0, 400, 24, PRETO, LARANJA) },
        lama: { viewBox: '30 700 400 324', svg: lama },
        'ico-breve': { viewBox: '0 0 20 20', svg: '<circle cx="10" cy="10" r="7.6" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M10 5.5V10l3 2" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square"/>' },
        'ico-vencido': { viewBox: '0 0 20 20', svg: '<path fill="currentColor" fill-rule="evenodd" d="M10 1.5l9 16.5H1zM9 7.5h2v5.5H9zM9 14.5h2v2H9z"/>' },
        'ico-emdia': { viewBox: '0 0 20 20', svg: '<path fill="currentColor" fill-rule="evenodd" d="M1 1h18v18H1zM4.6 10.4l1.6-1.6 2.6 2.6 5-5.2 1.6 1.6-6.6 6.8z"/>' },
        'ico-incompleto': { viewBox: '0 0 20 20', svg: '<path fill="none" stroke="currentColor" stroke-width="2.6" stroke-dasharray="4 3" d="M2.3 2.3h15.4v15.4H2.3z"/><path d="M10 5v10h-5z" fill="currentColor"/>' },
        'ico-dono': { viewBox: '0 0 20 20', svg: '<path d="M14.5 2.5a4.5 4.5 0 0 0-4.3 5.8L2.8 15.7l1.5 1.5 7.4-7.4a4.5 4.5 0 0 0 5.8-4.3l-2.6 2.6-2.3-.6-.6-2.3z" fill="currentColor"/>' },
        'ico-nota': { viewBox: '0 0 20 20', svg: '<path d="M4 1.5h12v17l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7 6h6M7 9.5h6M7 13h3.5" stroke="currentColor" stroke-width="1.8"/>' },
        'ico-confere': { viewBox: '0 0 20 20', svg: '<path d="M2.5 10.5l5 5L17.5 4.5" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="square"/>' }
      }
    },
    originalidade: {
      notas: 'O 4x4 em estêncil é um perfil curto e alto genérico: para-brisa inclinado, farol retangular, rack, snorkel, para-choque de aço e pneus de garras em dentes simples. Não há grade de fendas, faróis redondos, estepe na porta nem número de modelo na faixa de marcação.'
    }
  });
})();
