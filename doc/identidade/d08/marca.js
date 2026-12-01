/* Direção 08 · Rabisco na Margem. Registro da marca: lido pela página da direção, pela página inicial e pela comparação.
   Regras: só chama Identidade.registrar (nada de mexer no DOM aqui); todo id interno de SVG começa com "d08-";
   cores em #rrggbb; nada de imagem externa, foto ou fonte de fora.
   O traço de caneta é gerado aqui: pontos em volta de cada forma, com um tremor pequeno e sempre o mesmo
   (sorteio com semente fixa), ligados por curvas suaves. As formas passam um pouco do ponto de partida, como à mão. */
(function () {
  var AZUL = '#1f3fbf', TINTA = '#16226b', AMARELO = '#e4ff3d', VERMELHO = '#c0102c', PAPEL = '#ffffff', PAUTA = '#a9c6ee', MARGEM = '#ef8f9c', NOITE = '#0f1530', CLARO = '#f1f3fa';

  var semente = 7;
  function rnd() { semente = (semente * 16807) % 2147483647; return semente / 2147483647; }
  function f(n) { return Math.round(n * 10) / 10; }

  /* Curva suave passando pelos pontos (Catmull-Rom convertida em Bézier). */
  function suave(p) {
    var d = 'M' + f(p[0][0]) + ' ' + f(p[0][1]);
    for (var i = 0; i < p.length - 1; i++) {
      var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += 'C' + f(b[0] + (c[0] - a[0]) / 6) + ' ' + f(b[1] + (c[1] - a[1]) / 6) + ' ' + f(c[0] - (e[0] - b[0]) / 6) + ' ' + f(c[1] - (e[1] - b[1]) / 6) + ' ' + f(c[0]) + ' ' + f(c[1]);
    }
    return d;
  }
  function tremer(p, j) { return p.map(function (q) { return [q[0] + (rnd() - 0.5) * 2 * j, q[1] + (rnd() - 0.5) * 2 * j]; }); }
  /* Caixa de canto mole (superelipse), dando uma volta e um pouco: a linha não fecha certinho. */
  function caixa(cx, cy, rx, ry, volta, n) {
    var p = [], N = 40, total = Math.round(N * (volta || 1.08)), k = n || 5, t0 = -2.3 + rnd() * 0.4;
    for (var i = 0; i <= total; i++) {
      var t = t0 + i / N * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
      var drift = 1 + (i / total) * 0.035;
      p.push([cx + rx * drift * Math.sign(c) * Math.pow(Math.abs(c), 2 / k), cy + ry * drift * Math.sign(s) * Math.pow(Math.abs(s), 2 / k)]);
    }
    return p;
  }
  function T(pts, cor, w, j) {
    return '<path d="' + suave(tremer(pts, j === undefined ? 1.2 : j)) + '" fill="none" stroke="' + cor + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /* Polilinha a caneta: cada trecho reto ganha uma barriguinha (curva por um meio tremido), mas os cantos ficam firmes. */
  function P(pts, cor, w, j) {
    var q = tremer(pts, j === undefined ? 0.8 : j), d = 'M' + f(q[0][0]) + ' ' + f(q[0][1]);
    for (var i = 1; i < q.length; i++) {
      var mx = (q[i - 1][0] + q[i][0]) / 2 + (rnd() - 0.5) * 3, my = (q[i - 1][1] + q[i][1]) / 2 + (rnd() - 0.5) * 3;
      d += 'Q' + f(mx) + ' ' + f(my) + ' ' + f(q[i][0]) + ' ' + f(q[i][1]);
    }
    return '<path d="' + d + '" fill="none" stroke="' + cor + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function L(x1, y1, x2, y2, cor, w) {
    var mx = (x1 + x2) / 2 + (rnd() - 0.5) * 2, my = (y1 + y2) / 2 + (rnd() - 0.5) * 2;
    return T([[x1, y1], [mx, my], [x2, y2]], cor, w, 0.6);
  }
  function ponto(cx, cy, r, cor) { return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + r + '" fill="' + cor + '"/>'; }
  function marcaTexto(x1, y1, x2, y2, w, cor) {
    return '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" stroke="' + (cor || AMARELO) + '" stroke-width="' + w + '" stroke-linecap="square" opacity=".95"/>';
  }

  /* A Bruta de frente, a caneta. o = { cor, w (espessura), expr, fundo (cor do brilho dos olhos ou null), marca (marca-texto) } */
  function frente(o) {
    semente = 11;
    var c = o.cor, w = o.w, e = o.expr || 'neutra', s = '';
    if (o.marca) s += marcaTexto(14, 172, 226, 132, 50);
    /* pneus com garras em zigue-zague */
    s += T(caixa(28, 186, 15, 32, 1.06, 4), c, w) + T(caixa(212, 186, 15, 32, 1.06, 4), c, w);
    s += T([[20, 166], [34, 172], [20, 180], [34, 188], [20, 196], [34, 204]], c, w * 0.7, 0.5);
    s += T([[206, 166], [220, 172], [206, 180], [220, 188], [206, 196], [220, 204]], c, w * 0.7, 0.5);
    /* rack, cabine, para-brisa */
    s += L(60, 22, 180, 21, c, w) + L(78, 22, 80, 34, c, w * 0.8) + L(162, 22, 160, 34, c, w * 0.8);
    s += T(caixa(120, 68, 62, 35), c, w) + T(caixa(120, 68, 47, 22, 1.04), c, w * 0.8);
    s += L(94, 52, 86, 80, c, w * 0.6) + L(104, 52, 99, 66, c, w * 0.6);
    /* retrovisores */
    s += T(caixa(46, 72, 8, 11, 1.1, 4), c, w * 0.8) + T(caixa(194, 72, 8, 11, 1.1, 4), c, w * 0.8);
    /* corpo */
    s += T(caixa(120, 140, 94, 48, 1.07, 6), c, w);
    /* olhos (faróis quadrados de canto mole) */
    if (e === 'comemorando') {
      s += T([[56, 136], [64, 120], [76, 115], [88, 120], [96, 136]], c, w * 1.1, 0.6) + T([[144, 136], [152, 120], [164, 115], [176, 120], [184, 136]], c, w * 1.1, 0.6);
    } else {
      s += T(caixa(76, 128, 23, 16, 1.1, 4), c, w) + T(caixa(164, 128, 23, 16, 1.1, 4), c, w);
      var px = e === 'enlameada' ? -4 : 0, py = e === 'enlameada' ? -5 : 1, r = e === 'alerta' ? 6 : 8.5;
      s += ponto(76 + px, 128 + py, r, c) + ponto(164 + px, 128 + py, r, c);
      if (o.fundo) s += ponto(79 + px, 125 + py, 2.6, o.fundo) + ponto(167 + px, 125 + py, 2.6, o.fundo);
    }
    if (e === 'enlameada') s += T([[54, 124], [76, 118], [98, 124]], c, w * 1.1, 0.4);
    if (e === 'alerta') s += T([[54, 104], [74, 98], [96, 101]], c, w * 0.9, 0.4) + T([[144, 101], [166, 98], [186, 104]], c, w * 0.9, 0.4);
    /* grade de três traços */
    s += L(112, 119, 128, 118, c, w * 0.8) + L(112, 128, 128, 128, c, w * 0.8) + L(112, 137, 128, 138, c, w * 0.8);
    /* boca */
    if (e === 'comemorando') s += T([[94, 150], [120, 151], [146, 149], [140, 164], [120, 170], [100, 164], [94, 150]], c, w, 0.6) + L(110, 162, 130, 162, c, w * 0.6);
    else if (e === 'alerta') s += T([[104, 156], [112, 153], [120, 156], [128, 153], [136, 156]], c, w, 0.3);
    else if (e === 'enlameada') s += T([[96, 152], [118, 160], [146, 148]], c, w, 0.4);
    else s += T([[92, 149], [106, 158], [120, 161], [134, 158], [148, 149]], c, w, 0.3);
    /* para-choque de aço com dois parafusos */
    s += T(caixa(120, 178, 100, 13, 1.05, 6), c, w) + L(44, 178, 58, 178, c, w * 0.8) + L(182, 178, 196, 178, c, w * 0.8);
    /* extras de cada expressão */
    if (e === 'comemorando') {
      s += L(26, 40, 40, 54, c, w * 0.8) + L(16, 66, 34, 66, c, w * 0.8) + L(214, 40, 200, 54, c, w * 0.8) + L(224, 66, 206, 66, c, w * 0.8);
    }
    if (e === 'alerta') {
      var rc = o.mono ? c : (o.vermelho || VERMELHO);
      s += T(caixa(214, 28, 19, 20, 1.15, 2.2), rc, w * 0.9) + L(214, 18, 213, 32, rc, w * 1.1) + ponto(213, 39, w * 0.7, rc);
    }
    if (e === 'enlameada') {
      for (var i = 0; i < 13; i++) { var x = 30 + i * 14; s += L(x, 196, x + 12, 168 + (i % 3) * 4, c, w * 0.55); }
      s += L(44, 198, 44, 214, c, w * 0.7) + L(118, 198, 118, 210, c, w * 0.7) + L(190, 198, 190, 216, c, w * 0.7);
      s += T(caixa(182, 112, 13, 10, 1.3, 2), c, w * 0.8);
      for (var k = 0; k < 4; k++) s += L(172 + k * 6, 120, 178 + k * 6, 104, c, w * 0.5);
      s += T(caixa(138, 54, 9, 6, 1.2, 2), c, w * 0.6);
    }
    return s;
  }

  /* Três quartos, a caneta. */
  function tresQuartos(o) {
    semente = 23;
    var c = o.cor, w = o.w, s = '';
    if (o.marca) s += marcaTexto(10, 180, 268, 130, 54);
    s += T(caixa(246, 192, 15, 28, 1.08, 2.2), c, w) + T(caixa(178, 198, 14, 26, 1.08, 2.2), c, w);
    s += P([[164, 98], [256, 86], [258, 178], [176, 190]], c, w, 0.8);
    s += P([[148, 42], [236, 32], [252, 90]], c, w, 0.8);
    s += P([[164, 48], [196, 44], [198, 84], [166, 88], [164, 48]], c, w * 0.8, 0.6) + P([[206, 42], [232, 39], [244, 82], [208, 84], [206, 42]], c, w * 0.8, 0.6);
    s += P([[54, 22], [146, 22], [236, 13]], c, w, 0.5) + L(70, 22, 70, 34, c, w * 0.8) + L(140, 22, 140, 34, c, w * 0.8) + L(222, 15, 222, 30, c, w * 0.8);
    s += T(caixa(20, 186, 13, 30, 1.06, 4), c, w) + P([[13, 166], [26, 172], [13, 180], [26, 188], [13, 196], [26, 204]], c, w * 0.7, 0.5);
    s += T(caixa(100, 68, 54, 35), c, w) + T(caixa(100, 68, 41, 22, 1.04), c, w * 0.8) + L(78, 52, 70, 80, c, w * 0.6);
    s += T(caixa(96, 140, 76, 48, 1.07, 6), c, w);
    s += T(caixa(62, 128, 20, 15, 1.1, 4), c, w) + T(caixa(134, 128, 20, 15, 1.1, 4), c, w);
    s += ponto(66, 129, 7.5, c) + ponto(138, 129, 7.5, c);
    if (o.fundo) s += ponto(68.5, 126, 2.4, o.fundo) + ponto(140.5, 126, 2.4, o.fundo);
    s += L(91, 119, 105, 118, c, w * 0.8) + L(91, 128, 105, 128, c, w * 0.8) + L(91, 137, 105, 138, c, w * 0.8);
    s += P([[78, 151], [98, 159], [116, 151]], c, w, 0.4);
    s += T(caixa(96, 178, 84, 13, 1.05, 6), c, w) + P([[180, 170], [190, 168], [192, 182], [180, 186]], c, w * 0.9, 0.4) + T(caixa(96, 178, 12, 8, 1.1, 4), c, w * 0.8);
    s += T(caixa(32, 74, 7, 10, 1.1, 4), c, w * 0.8);
    return s;
  }

  /* Perfis a caneta para "Serve para picape e para jipe". Caixa 0 0 400 220. */
  function rodaPerfil(cx, cy, r, c, w) {
    var s = T(caixa(cx, cy, r, r, 1.08, 2), c, w) + T(caixa(cx, cy, r * 0.42, r * 0.42, 1.1, 2), c, w * 0.8);
    for (var i = 0; i < 12; i++) {
      var a = i / 12 * Math.PI * 2;
      s += L(cx + Math.cos(a) * r, cy + Math.sin(a) * r, cx + Math.cos(a) * (r + 6), cy + Math.sin(a) * (r + 6), c, w * 0.8);
    }
    return s;
  }
  function olhoPerfil(x, y, c, w) { return T(caixa(x, y, 15, 10, 1.1, 4), c, w) + ponto(x + 5, y, 5, c); }
  function picape(c, w) {
    semente = 31;
    return marcaTexto(10, 196, 390, 190, 26) +
      P([[20, 150], [20, 110], [34, 98], [166, 98], [166, 60], [182, 46], [240, 46], [258, 56], [280, 94], [344, 98], [364, 116], [366, 150], [334, 150]], c, w, 0.9) +
      P([[270, 150], [134, 150]], c, w, 0.6) + P([[64, 150], [20, 150]], c, w, 0.6) +
      P([[40, 98], [40, 76], [150, 76], [150, 98]], c, w * 0.8, 0.6) +
      P([[180, 60], [206, 60], [206, 94], [180, 94], [180, 60]], c, w * 0.8, 0.6) + P([[214, 60], [238, 60], [262, 94], [214, 94], [214, 60]], c, w * 0.8, 0.6) +
      olhoPerfil(344, 116, c, w) + T(caixa(372, 140, 10, 9, 1.1, 4), c, w) +
      rodaPerfil(98, 160, 32, c, w) + rodaPerfil(302, 160, 32, c, w);
  }
  function jipe(c, w) {
    semente = 37;
    return marcaTexto(30, 206, 380, 198, 26) +
      P([[56, 160], [56, 74], [76, 56], [252, 56], [270, 64], [290, 104], [338, 108], [360, 126], [362, 160], [338, 160]], c, w, 0.9) +
      P([[262, 160], [162, 160]], c, w, 0.6) + P([[86, 160], [56, 160]], c, w, 0.6) +
      P([[86, 42], [264, 42]], c, w, 0.5) + L(100, 42, 100, 54, c, w * 0.8) + L(250, 42, 250, 54, c, w * 0.8) +
      T(caixa(172, 32, 44, 8, 1.1, 3), c, w * 0.9) +
      P([[78, 70], [148, 70], [148, 106], [78, 106], [78, 70]], c, w * 0.8, 0.6) + P([[160, 70], [230, 70], [250, 106], [160, 106], [160, 70]], c, w * 0.8, 0.6) +
      P([[304, 108], [276, 52], [282, 38]], c, w * 1.2, 0.5) +
      olhoPerfil(338, 124, c, w) + T(caixa(368, 150, 10, 9, 1.1, 4), c, w) +
      rodaPerfil(124, 168, 36, c, w) + rodaPerfil(300, 168, 36, c, w);
  }

  function logoH(o) {
    return '<g transform="translate(4 6) scale(.78)">' + frente({ cor: o.rosto, w: 7, marca: o.marca, fundo: o.brilho, mono: o.mono }) + '</g>' +
      (o.marcaTexto ? marcaTexto(398, 96, 616, 88, 44, o.marcaTexto) : '') +
      '<text x="208" y="104" font-family="\'Patrick Hand\'" font-size="80" fill="' + o.texto + '" textLength="420" lengthAdjust="spacingAndGlyphs">Diário da Bruta</text>' +
      (o.sublinha ? T([[212, 122], [400, 118], [618, 124]], o.sublinha, 4, 1) : '') +
      '<text x="214" y="164" font-family="Lexend" font-weight="500" font-size="24" letter-spacing="2" fill="' + o.texto + '">Manutenção 4x4</text>';
  }
  function logoV(o) {
    return '<g transform="translate(95 0) scale(.88)">' + frente({ cor: o.rosto, w: 7, marca: o.marca, fundo: o.brilho, mono: o.mono }) + '</g>' +
      (o.marcaTexto ? marcaTexto(206, 262, 356, 254, 46, o.marcaTexto) : '') +
      '<text x="200" y="276" text-anchor="middle" font-family="\'Patrick Hand\'" font-size="66" fill="' + o.texto + '" textLength="330" lengthAdjust="spacingAndGlyphs">Diário da Bruta</text>' +
      (o.sublinha ? T([[54, 292], [200, 288], [346, 294]], o.sublinha, 4, 1) : '') +
      '<text x="200" y="328" text-anchor="middle" font-family="Lexend" font-weight="500" font-size="21" letter-spacing="2" fill="' + o.texto + '">Manutenção 4x4</text>';
  }

  var EST = {
    emBreve: '<path d="M12 3.2a8.8 8.8 0 1 1-8.6 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M12 7v5.2l3.4 2.2" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
    vencido: '<path d="M12 2.5L22 20.5H2.2z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 8.5v6" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/><circle cx="12" cy="17.6" r="1.4" fill="#ffffff"/>',
    emDia: '<path d="M20.6 9.4A8.8 8.8 0 1 1 15 3.6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M7.5 11.8l3.4 3.6L21 4.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>',
    incompleto: '<path d="M12 3.2a8.8 8.8 0 1 1-8.8 8.8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="3.4 3"/>',
    seta: '<path d="M4 18c8 2 16-2 22-10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M19 6.5l7 1.5-2 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'
  };

  var COR = { cor: AZUL, w: 6, fundo: PAPEL, marca: true };
  function v(expr, extra) { var o = { expr: expr }; for (var k in COR) o[k] = COR[k]; for (var m in extra || {}) o[m] = extra[m]; return frente(o); }

  /* Ícone: papel pautado com margem vermelha, traço de marca-texto e o rosto em caneta grossa. */
  var pauta = '';
  for (var y = 96; y < 1024; y += 74) pauta += '<path d="M0 ' + y + 'H1024" stroke="' + PAUTA + '" stroke-width="5"/>';

  Identidade.registrar({
    id: 'd08',
    numero: 8,
    nome: 'Rabisco na Margem',
    ideia: 'A Bruta desenhada a caneta na margem do caderno, marcada com marca-texto: o diário vivo, que rabisca e comenta.',
    diario: true,
    eixos: {
      tom: { posicao: 0.3, texto: 'Mais garagem que trilha: é a anotação do dono, na bancada, entre uma troca e outra.' },
      traco: { posicao: 1, texto: 'Manual de verdade: caneta esferográfica, linha que não fecha, marca-texto torto.' },
      bruta: { posicao: 1, texto: 'Personagem: o carro rabiscado de frente, com cara, sem braços e sem traço de gênero.' },
      logo: { posicao: 1, texto: 'Rabisco da Bruta mais o nome escrito à mão, com marca-texto.' },
      epoca: { posicao: 0.7, texto: 'Atual: caderno de hoje, com cor de marca-texto e app no celular.' },
      cor: { posicao: 0.7, texto: 'Viva: azul-caneta, amarelo-limão, papel branco e vermelho de correção.' }
    },
    fontes: {
      titulo: { familia: 'Patrick Hand', pilha: "'Patrick Hand', cursive", pesos: '400', pasta: 'patrickhand', estilo: 'font-weight:400' },
      texto: { familia: 'Lexend', pilha: "'Lexend', sans-serif", pesos: '100 a 900 (texto em 400 e 600)', pasta: 'lexend', estilo: 'font-weight:400', estiloNumeros: 'font-weight:600' },
      numeros: 'texto',
      nota: 'Patrick Hand faz a letra de mão nos títulos e na voz da Bruta; Lexend, feita para leitura fácil, faz o texto, os botões e os km (em 600, com algarismos de mesma largura). Letra de mão nunca em número que precisa ser lido rápido.'
    },
    paleta: {
      claro: { fundo: PAPEL, superficie: '#f2f5fb', texto: TINTA, textoSuave: '#3d4876', acao: AZUL, textoSobreAcao: '#ffffff', venceEmBreve: '#865400', vencido: VERMELHO, emDia: '#1e6b3a', incompleto: '#585f6e' },
      escuro: { fundo: NOITE, superficie: '#1a2245', texto: CLARO, textoSuave: '#b8c0dc', acao: AMARELO, textoSobreAcao: NOITE, venceEmBreve: '#ffc46b', vencido: '#ff8a9a', emDia: '#7fe0a0', incompleto: '#c4c9da' },
      pares: [
        { rotulo: 'Tinta sobre marca-texto (destaques, adesivo)', modo: 'claro', frente: TINTA, fundo: AMARELO },
        { rotulo: 'Azul-caneta sobre papel (traço da personagem e do logotipo)', modo: 'claro', frente: AZUL, fundo: PAPEL },
        { rotulo: 'Branco sobre "vencido" (selo cheio, modo claro)', modo: 'claro', frente: '#ffffff', fundo: VERMELHO },
        { rotulo: 'Noite sobre "vencido" (selo cheio, modo escuro)', modo: 'escuro', frente: NOITE, fundo: '#ff8a9a' },
        { rotulo: 'Marca-texto sobre noite (nome e traço no modo escuro)', modo: 'escuro', frente: AMARELO, fundo: NOITE }
      ]
    },
    marca: { fundoClaro: PAPEL, fundoEscuro: NOITE, monoTinta: TINTA, monoFundo: '#ffffff' },
    simbolos: {
      icone: '<rect width="1024" height="1024" fill="' + PAPEL + '"/>' + pauta +
        '<path d="M150 0V1024" stroke="' + MARGEM + '" stroke-width="7"/>' +
        '<g transform="translate(78 90) scale(3.6)">' + frente({ cor: AZUL, w: 11, fundo: PAPEL, marca: true }) + '</g>',
      logoH: { viewBox: '0 0 640 200', svg: logoH({ rosto: AZUL, marca: true, brilho: PAPEL, texto: TINTA, marcaTexto: AMARELO }) },
      logoHEscuro: { viewBox: '0 0 640 200', svg: logoH({ rosto: CLARO, marca: false, brilho: NOITE, texto: CLARO, sublinha: AMARELO }) },
      logoV: { viewBox: '0 0 400 350', svg: logoV({ rosto: AZUL, marca: true, brilho: PAPEL, texto: TINTA, marcaTexto: AMARELO }) },
      logoVEscuro: { viewBox: '0 0 400 350', svg: logoV({ rosto: CLARO, marca: false, brilho: NOITE, texto: CLARO, sublinha: AMARELO }) },
      logoHMono: { viewBox: '0 0 640 200', svg: logoH({ rosto: 'currentColor', marca: false, brilho: null, texto: 'currentColor', sublinha: 'currentColor', mono: true }) },
      logoVMono: { viewBox: '0 0 400 350', svg: logoV({ rosto: 'currentColor', marca: false, brilho: null, texto: 'currentColor', sublinha: 'currentColor', mono: true }) },
      extras: {
        neutra: { viewBox: '0 0 240 240', svg: v('neutra') },
        comemorando: { viewBox: '0 0 240 240', svg: v('comemorando') },
        alerta: { viewBox: '0 0 240 240', svg: v('alerta') },
        enlameada: { viewBox: '0 0 240 240', svg: v('enlameada') },
        tresquartos: { viewBox: '0 0 270 240', svg: tresQuartos({ cor: AZUL, w: 6, fundo: PAPEL, marca: true }) },
        'alerta-mini': { viewBox: '0 0 240 240', svg: v('alerta', { w: 10, marca: false }) },
        'alerta-mini-claro': { viewBox: '0 0 240 240', svg: frente({ cor: CLARO, w: 10, fundo: NOITE, expr: 'alerta', vermelho: '#ff8a9a' }) },
        'neutra-mini': { viewBox: '0 0 240 240', svg: v('neutra', { w: 10, marca: false }) },
        'comemorando-mini': { viewBox: '0 0 240 240', svg: v('comemorando', { w: 10, marca: false }) },
        'neutra-tinta': { viewBox: '0 0 240 240', svg: frente({ cor: 'currentColor', w: 9, mono: true }) },
        picape: { viewBox: '0 0 400 220', svg: picape(AZUL, 4.5) },
        jipe: { viewBox: '0 0 400 220', svg: jipe(AZUL, 4.5) },
        'e-breve': { viewBox: '0 0 24 24', svg: EST.emBreve },
        'e-vencido': { viewBox: '0 0 24 24', svg: EST.vencido },
        'e-dia': { viewBox: '0 0 24 24', svg: EST.emDia },
        'e-incompleto': { viewBox: '0 0 24 24', svg: EST.incompleto },
        seta: { viewBox: '0 0 30 24', svg: EST.seta }
      }
    },
    originalidade: {
      notas: 'A frente rabiscada tem faróis quadrados de canto mole, grade de três traços horizontais e para-choque de aço liso; nada de fendas verticais nem faróis redondos. A cara é feita só de peças do carro: sem braços, cílios, boca pintada ou laço. O traço tremido é gerado por código, não decalcado de desenho de ninguém.'
    }
  });
})();
