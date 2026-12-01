/* Direção 04 · Bruta de Frente. Registro da marca: lido pela página da direção, pela página inicial e pela comparação.
   Regras: só chama Identidade.registrar (nada de mexer no DOM aqui); todo id interno de SVG começa com "d04-";
   cores em #rrggbb; nada de imagem externa, foto ou fonte de fora.
   A personagem é o próprio carro, de frente: faróis em cápsula são os olhos, o para-choque de aço é a boca,
   o para-brisa é a testa e o rack de teto fica em cima. Sem braços, sem traço de gênero. */
(function () {
  var P = '#134652', PE = '#0e2c34', M = '#f2b11e', B = '#ffffff', V = '#dcefee', LAMA = '#a8743f', LAMA2 = '#8a5b2e', CREME = '#fbf7ec';

  /* Pneu visto de frente: retângulo arredondado com blocos desencontrados (garras genéricas). */
  function pneuFrente(x, y, w, h, cor, corBloco) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (w * 0.36) + '" fill="' + cor + '"/>';
    var bw = (w - 10) / 2;
    for (var i = 0, yy = y + 8; yy + 6 < y + h - 4; i++, yy += 10) {
      s += '<rect x="' + (x + 4 + (i % 2 ? bw + 2 : 0)) + '" y="' + yy + '" width="' + bw + '" height="6" rx="2" fill="' + corBloco + '"/>';
    }
    return s;
  }

  /* Olhos (faróis) e boca (no para-choque) para cada expressão. Caixa da personagem: 0 0 240 240. */
  function olhos(expr) {
    var s = '<rect x="40" y="110" width="68" height="40" rx="20" fill="' + PE + '"/><rect x="132" y="110" width="68" height="40" rx="20" fill="' + PE + '"/>';
    if (expr === 'comemorando') {
      return s + '<path d="M56 140q18-22 36 0M148 140q18-22 36 0" fill="none" stroke="' + B + '" stroke-width="10" stroke-linecap="round"/>';
    }
    s += '<rect x="46" y="115" width="56" height="30" rx="15" fill="' + B + '"/><rect x="138" y="115" width="56" height="30" rx="15" fill="' + B + '"/>';
    if (expr === 'alerta') {
      return s + '<circle cx="74" cy="130" r="8" fill="' + PE + '"/><circle cx="166" cy="130" r="8" fill="' + PE + '"/>' +
        '<circle cx="77" cy="127" r="2.6" fill="' + B + '"/><circle cx="169" cy="127" r="2.6" fill="' + B + '"/>';
    }
    if (expr === 'enlameada') {
      return s + '<circle cx="70" cy="128" r="10" fill="' + PE + '"/><circle cx="160" cy="128" r="10" fill="' + PE + '"/>' +
        '<path d="M46 130a15 15 0 0 1 15-15h26a15 15 0 0 1 15 15z" fill="' + P + '"/>' +
        '<path d="M46 130h56" stroke="' + PE + '" stroke-width="3"/>';
    }
    return s + '<circle cx="76" cy="131" r="11" fill="' + PE + '"/><circle cx="164" cy="131" r="11" fill="' + PE + '"/>' +
      '<circle cx="80" cy="127" r="3.6" fill="' + B + '"/><circle cx="168" cy="127" r="3.6" fill="' + B + '"/>';
  }

  function boca(expr) {
    if (expr === 'comemorando') {
      return '<path d="M84 167h72q-2 22-36 22t-36-22z" fill="' + PE + '"/><path d="M104 183q16-8 32 0q-6 6-16 6t-16-6z" fill="#e8705a"/>';
    }
    if (expr === 'alerta') return '<path d="M102 177h36" stroke="' + PE + '" stroke-width="7" stroke-linecap="round"/>';
    if (expr === 'enlameada') return '<path d="M88 171q32 16 62-4" fill="none" stroke="' + PE + '" stroke-width="7" stroke-linecap="round"/>';
    return '<path d="M92 172q28 13 56 0" fill="none" stroke="' + PE + '" stroke-width="7" stroke-linecap="round"/>';
  }

  function extras(expr) {
    if (expr === 'comemorando') {
      return '<g stroke-linecap="round" stroke-width="6" fill="none"><path d="M30 34l10 10M18 58h14M42 14l4 14" stroke="' + M + '"/><path d="M210 34l-10 10M222 58h-14M198 14l-4 14" stroke="' + M + '"/></g>';
    }
    if (expr === 'alerta') {
      return '<path d="M54 104q20-9 40-2M146 102q20-7 40 2" fill="none" stroke="' + M + '" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M212 6l22 38h-44z" fill="' + M + '" stroke="' + PE + '" stroke-width="4" stroke-linejoin="round"/><path d="M212 19v13" stroke="' + PE + '" stroke-width="5" stroke-linecap="round"/><circle cx="212" cy="38" r="2.8" fill="' + PE + '"/>';
    }
    if (expr === 'enlameada') {
      return '<path fill="' + LAMA + '" d="M24 186q10-14 26-8q8-10 22-2q14-6 22 6q10-4 18 4q12-2 16 8l-4 8H22z"/>' +
        '<path fill="' + LAMA + '" d="M150 176q12-10 24-2q14-4 20 8q12-2 18 8l-2 6h-62z"/>' +
        '<path fill="' + LAMA2 + '" d="M180 110q10-8 20 0q6 8 0 16q-4 4-8 2q-2 10-8 8q-4-2-2-10q-8 0-8-8q0-6 6-8z"/>' +
        '<path fill="' + LAMA + '" d="M48 198q2 10 0 16q-4 4-6 0q-2-6 2-16zM112 196q2 8 0 12q-4 3-5 0q-1-5 1-12zM186 194q2 10 0 14q-4 3-5 0q-1-6 1-14z"/>' +
        '<path fill="' + LAMA + '" d="M132 50q8-6 14 0q6 6 0 12q-6 4-10 0q-8 2-8-6q0-4 4-6z"/>';
    }
    return '';
  }

  function frente(expr, semSombra) {
    return (semSombra ? '' : '<ellipse cx="120" cy="222" rx="100" ry="9" fill="' + PE + '" opacity=".14"/>') +
      pneuFrente(10, 150, 36, 70, PE, '#2b5f6b') + pneuFrente(194, 150, 36, 70, PE, '#2b5f6b') +
      '<rect x="62" y="16" width="116" height="9" rx="4.5" fill="' + PE + '"/><rect x="78" y="22" width="7" height="12" fill="' + PE + '"/><rect x="155" y="22" width="7" height="12" fill="' + PE + '"/>' +
      '<path d="M54 80h-14v-12h14zM186 80h14v-12h-14z" fill="' + PE + '"/><rect x="32" y="62" width="16" height="22" rx="6" fill="' + P + '"/><rect x="192" y="62" width="16" height="22" rx="6" fill="' + P + '"/>' +
      '<rect x="56" y="30" width="128" height="76" rx="22" fill="' + P + '"/>' +
      '<rect x="68" y="42" width="104" height="52" rx="12" fill="' + V + '"/>' +
      '<path d="M96 44l-16 48h11l16-48z" fill="' + B + '" opacity=".8"/>' +
      '<rect x="28" y="94" width="184" height="100" rx="30" fill="' + P + '"/>' +
      olhos(expr) +
      '<g fill="' + M + '"><rect x="111" y="116" width="18" height="5.5" rx="2.7"/><rect x="111" y="126" width="18" height="5.5" rx="2.7"/><rect x="111" y="136" width="18" height="5.5" rx="2.7"/></g>' +
      '<rect x="22" y="158" width="196" height="38" rx="13" fill="' + M + '" stroke="' + PE + '" stroke-width="4"/>' +
      '<circle cx="40" cy="177" r="4" fill="' + PE + '"/><circle cx="200" cy="177" r="4" fill="' + PE + '"/>' +
      boca(expr) + extras(expr);
  }

  /* Versão em uma cor: traço, sem preenchimento interno, para carimbo, bordado e impressão de uma tinta. */
  function frenteMono() {
    var c = 'currentColor';
    return '<g fill="none" stroke="' + c + '" stroke-width="8" stroke-linejoin="round" stroke-linecap="round">' +
      '<rect x="62" y="16" width="116" height="9" rx="4.5" fill="' + c + '" stroke="none"/><path d="M81 25v8M159 25v8"/>' +
      '<rect x="58" y="34" width="124" height="66" rx="20"/><path d="M98 50l-12 36" stroke-width="6"/>' +
      '<rect x="30" y="98" width="180" height="94" rx="28"/>' +
      '<rect x="44" y="114" width="56" height="32" rx="16" stroke-width="7"/><rect x="140" y="114" width="56" height="32" rx="16" stroke-width="7"/>' +
      '<path d="M116 121h8M116 130h8M116 139h8" stroke-width="5"/>' +
      '<rect x="24" y="160" width="192" height="34" rx="12" stroke-width="7"/><path d="M94 173q26 12 52 0" stroke-width="7"/>' +
      '<rect x="8" y="156" width="20" height="62" rx="7" fill="' + c + '" stroke="none"/><rect x="212" y="156" width="20" height="62" rx="7" fill="' + c + '" stroke="none"/>' +
      '<path d="M42 70h14M184 70h14" stroke-width="10"/>' +
      '</g><circle cx="74" cy="130" r="9" fill="' + c + '"/><circle cx="166" cy="130" r="9" fill="' + c + '"/>';
  }

  /* Vista de três quartos: a frente vira um pouco para a esquerda e o lado aparece à direita. Caixa 0 0 280 240. */
  function tresQuartos() {
    var LADO = '#1f5f6e';
    return '<ellipse cx="142" cy="222" rx="124" ry="10" fill="' + PE + '" opacity=".14"/>' +
      /* rodas do lado (atrás e frente) */
      '<ellipse cx="246" cy="190" rx="17" ry="30" fill="' + PE + '"/><ellipse cx="249" cy="190" rx="7" ry="13" fill="#2b5f6b"/>' +
      /* lateral */
      '<path d="M150 100l104-14q12-1 12 11v72q0 10-10 11l-106 14z" fill="' + LADO + '"/>' +
      '<path d="M146 40l86-10q12-1 14 10l8 50-104 12z" fill="' + LADO + '"/>' +
      '<path d="M160 48l30-4 2 40-32 4zM200 43l30-4q6 0 7 6l6 34-42 5z" fill="' + V + '"/>' +
      '<path d="M150 104l104-14" stroke="' + P + '" stroke-width="4"/>' +
      /* rack em perspectiva */
      '<path d="M54 18h96l90-10" fill="none" stroke="' + PE + '" stroke-width="8" stroke-linecap="round"/><path d="M68 18v14M138 18v14M222 10v16" stroke="' + PE + '" stroke-width="6"/>' +
      /* pneu da frente do lado direito, visto de quina */
      '<ellipse cx="170" cy="198" rx="16" ry="27" fill="' + PE + '"/>' +
      pneuFrente(6, 152, 32, 66, PE, '#2b5f6b') +
      /* cabine e frente */
      '<rect x="46" y="30" width="108" height="76" rx="20" fill="' + P + '"/>' +
      '<rect x="57" y="42" width="86" height="52" rx="11" fill="' + V + '"/><path d="M82 44l-15 48h10l15-48z" fill="' + B + '" opacity=".8"/>' +
      '<rect x="22" y="94" width="152" height="100" rx="28" fill="' + P + '"/>' +
      '<rect x="32" y="111" width="56" height="38" rx="19" fill="' + PE + '"/><rect x="108" y="111" width="56" height="38" rx="19" fill="' + PE + '"/>' +
      '<rect x="37" y="116" width="46" height="28" rx="14" fill="' + B + '"/><rect x="113" y="116" width="46" height="28" rx="14" fill="' + B + '"/>' +
      '<circle cx="66" cy="130" r="10" fill="' + PE + '"/><circle cx="142" cy="130" r="10" fill="' + PE + '"/><circle cx="69" cy="126" r="3.2" fill="' + B + '"/><circle cx="145" cy="126" r="3.2" fill="' + B + '"/>' +
      '<g fill="' + M + '"><rect x="90" y="117" width="16" height="5" rx="2.5"/><rect x="90" y="127" width="16" height="5" rx="2.5"/><rect x="90" y="137" width="16" height="5" rx="2.5"/></g>' +
      '<path d="M16 171a13 13 0 0 1 13-13h148l12 2q6 1 6 7v18q0 6-6 7l-12 2H29a13 13 0 0 1-13-13z" fill="' + M + '" stroke="' + PE + '" stroke-width="4"/>' +
      '<path d="M74 172q24 12 48 0" fill="none" stroke="' + PE + '" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="26" y="62" width="14" height="22" rx="6" fill="' + P + '"/><path d="M40 72h8" stroke="' + PE + '" stroke-width="6"/>';
  }

  /* Perfis com o mesmo traço (para "Serve para picape e para jipe"): o farol em cápsula vira o olho na quina. */
  function rodaPerfil(cx, cy, r) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + PE + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 2) + '" fill="none" stroke="' + PE + '" stroke-width="6" stroke-dasharray="7 6"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.45) + '" fill="' + M + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.15) + '" fill="' + PE + '"/>';
  }
  function olhoPerfil(x, y) {
    return '<rect x="' + x + '" y="' + y + '" width="34" height="24" rx="12" fill="' + PE + '"/><rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="26" height="16" rx="8" fill="' + B + '"/><circle cx="' + (x + 22) + '" cy="' + (y + 12) + '" r="6" fill="' + PE + '"/>';
  }
  function picape() {
    return '<ellipse cx="200" cy="196" rx="180" ry="7" fill="' + PE + '" opacity=".14"/>' +
      '<path d="M20 150V112q0-14 14-14h132V62q0-16 16-16h58q12 0 18 10l22 38 64 4q20 2 20 22v34z" fill="' + P + '"/>' +
      '<path d="M180 60h26v36h-26zM214 60h22q6 0 9 5l17 31h-48z" fill="' + V + '"/>' +
      '<path d="M40 98V78h112v20" fill="none" stroke="' + PE + '" stroke-width="7" stroke-linecap="round"/>' +
      olhoPerfil(326, 104) +
      '<rect x="12" y="140" width="380" height="20" rx="8" fill="' + M + '" stroke="' + PE + '" stroke-width="4"/>' +
      rodaPerfil(98, 162, 32) + rodaPerfil(302, 162, 32);
  }
  function jipe() {
    return '<ellipse cx="200" cy="206" rx="170" ry="7" fill="' + PE + '" opacity=".14"/>' +
      '<path d="M90 40h170M106 40v12M244 40v12" fill="none" stroke="' + PE + '" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="128" y="22" width="90" height="16" rx="8" fill="' + PE + '"/><rect x="146" y="26" width="54" height="8" rx="4" fill="#2b5f6b"/>' +
      '<path d="M56 160V74q0-20 20-20h176q12 0 18 10l20 40 48 4q22 2 22 24v28z" fill="' + P + '"/>' +
      '<path d="M78 68h70v38H78zM160 68h70q6 0 9 5l16 33h-95z" fill="' + V + '"/>' +
      '<path d="M308 108L276 50l4-12" fill="none" stroke="' + PE + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' +
      olhoPerfil(318, 112) +
      '<rect x="46" y="150" width="324" height="20" rx="8" fill="' + M + '" stroke="' + PE + '" stroke-width="4"/>' +
      rodaPerfil(124, 170, 36) + rodaPerfil(300, 170, 36);
  }

  function azulejo(x, y, lado) {
    return '<rect x="' + x + '" y="' + y + '" width="' + lado + '" height="' + lado + '" rx="' + (lado * 0.24) + '" fill="' + M + '"/>';
  }
  function logoH(corTexto, corSub, mono, escuro) {
    return (escuro ? azulejo(0, 4, 192) + '<g transform="translate(16 18) scale(.67)">' : '<g transform="translate(0 4) scale(.8)">') + (mono ? frenteMono() : frente('neutra', true)) + '</g>' +
      '<text x="212" y="112" font-family="\'Baloo 2\'" font-weight="800" font-size="70" fill="' + corTexto + '" textLength="456" lengthAdjust="spacingAndGlyphs">Diário da Bruta</text>' +
      '<text x="216" y="158" font-family="Nunito" font-weight="800" font-size="25" letter-spacing="3" fill="' + corSub + '">MANUTENÇÃO 4X4</text>';
  }
  function logoV(corTexto, corSub, mono, escuro) {
    return (escuro ? azulejo(92, 0, 216) + '<g transform="translate(110 16) scale(.75)">' : '<g transform="translate(92 4) scale(.9)">') + (mono ? frenteMono() : frente('neutra', true)) + '</g>' +
      '<text x="200" y="290" text-anchor="middle" font-family="\'Baloo 2\'" font-weight="800" font-size="56" fill="' + corTexto + '" textLength="350" lengthAdjust="spacingAndGlyphs">Diário da Bruta</text>' +
      '<text x="200" y="334" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="22" letter-spacing="3" fill="' + corSub + '">MANUTENÇÃO 4X4</text>';
  }

  var EST = {
    emBreve: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="3"/><path d="M12 6.5V12l3.5 2.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
    vencido: '<path fill="currentColor" fill-rule="evenodd" d="M10.3 2.6a2 2 0 0 1 3.4 0l9 15.6a2 2 0 0 1-1.7 3H3a2 2 0 0 1-1.7-3zM10.7 8.5h2.6v6h-2.6zM10.7 16.4h2.6v2.6h-2.6z"/>',
    emDia: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="3"/><path d="M7.5 12.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    incompleto: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="4 3"/>'
  };

  Identidade.registrar({
    id: 'd04',
    numero: 4,
    nome: 'Bruta de Frente',
    ideia: 'A Bruta de frente, olhando para você: os faróis são os olhos, o para-choque é a boca, e a cara muda conforme o estado do carro.',
    diario: false,
    eixos: {
      tom: { posicao: 0.3, texto: 'Puxa para a garagem: é o carro parado na sua frente, pedindo atenção ou comemorando.' },
      traco: { posicao: 0.15, texto: 'Geométrico e arredondado: retângulos de canto mole, cápsulas e círculos.' },
      bruta: { posicao: 1, texto: 'Personagem: o próprio carro com expressão, sem braços nem traço humano.' },
      logo: { posicao: 1, texto: 'Rosto da Bruta mais o nome em letra redonda e gorda.' },
      epoca: { posicao: 1, texto: 'Atual de aplicativo: cores chapadas, cara de ícone de celular.' },
      cor: { posicao: 0.85, texto: 'Viva: amarelo-mostarda, azul-petróleo escuro e branco.' }
    },
    fontes: {
      titulo: { familia: 'Baloo 2', pilha: "'Baloo 2', sans-serif", pesos: '400 a 800 (título em 800)', pasta: 'baloo2', estilo: 'font-weight:800' },
      texto: { familia: 'Nunito', pilha: "'Nunito', sans-serif", pesos: '200 a 1000 (texto em 500 e 700)', pasta: 'nunito', estilo: 'font-weight:500', estiloNumeros: 'font-weight:800' },
      numeros: 'texto',
      nota: 'Os km grandes usam Nunito em 800, que tem algarismos de mesma largura; a Baloo 2 fica para títulos e nomes, onde a letra redonda combina com a cara da personagem.'
    },
    paleta: {
      claro: { fundo: '#fffdf7', superficie: '#fbf1d4', texto: PE, textoSuave: '#3d5960', acao: '#0f4f5e', textoSobreAcao: '#ffffff', venceEmBreve: '#94510a', vencido: '#b3261e', emDia: '#1d6b3d', incompleto: '#59656d' },
      escuro: { fundo: '#0c262d', superficie: '#143740', texto: CREME, textoSuave: '#b9cdd1', acao: '#f6bd2f', textoSobreAcao: '#0c262d', venceEmBreve: '#ffad66', vencido: '#ff8f87', emDia: '#71dca0', incompleto: '#c6d5d8' },
      pares: [
        { rotulo: 'Petróleo sobre mostarda (topo da tela inicial, site, adesivo)', modo: 'claro', frente: PE, fundo: M },
        { rotulo: 'Branco sobre "vencido" (selo cheio, modo claro)', modo: 'claro', frente: '#ffffff', fundo: '#b3261e' },
        { rotulo: 'Petróleo sobre "vencido" (selo cheio, modo escuro)', modo: 'escuro', frente: '#0c262d', fundo: '#ff8f87' },
        { rotulo: 'Creme sobre petróleo (abertura, site)', modo: 'escuro', frente: CREME, fundo: P }
      ]
    },
    marca: { fundoClaro: '#fffdf7', fundoEscuro: '#0c262d', monoTinta: PE, monoFundo: '#ffffff' },
    simbolos: {
      icone: '<rect width="1024" height="1024" fill="' + M + '"/><g transform="translate(68 60) scale(3.7)">' + frente('neutra', true) + '</g>',
      logoH: { viewBox: '0 0 680 200', svg: logoH(PE, '#0f4f5e') },
      logoHEscuro: { viewBox: '0 0 680 200', svg: logoH(CREME, M, false, true) },
      logoV: { viewBox: '0 0 400 350', svg: logoV(PE, '#0f4f5e') },
      logoVEscuro: { viewBox: '0 0 400 350', svg: logoV(CREME, M, false, true) },
      logoHMono: { viewBox: '0 0 680 200', svg: logoH('currentColor', 'currentColor', true) },
      logoVMono: { viewBox: '0 0 400 350', svg: logoV('currentColor', 'currentColor', true) },
      extras: {
        neutra: { viewBox: '0 0 240 240', svg: frente('neutra') },
        comemorando: { viewBox: '0 0 240 240', svg: frente('comemorando') },
        alerta: { viewBox: '0 0 240 240', svg: frente('alerta') },
        enlameada: { viewBox: '0 0 240 240', svg: frente('enlameada') },
        'neutra-limpa': { viewBox: '0 0 240 240', svg: frente('neutra', true) },
        tresquartos: { viewBox: '0 0 280 240', svg: tresQuartos() },
        mono: { viewBox: '0 0 240 240', svg: frenteMono() },
        picape: { viewBox: '0 0 400 210', svg: picape() },
        jipe: { viewBox: '0 0 400 220', svg: jipe() },
        'e-breve': { viewBox: '0 0 24 24', svg: EST.emBreve },
        'e-vencido': { viewBox: '0 0 24 24', svg: EST.vencido },
        'e-dia': { viewBox: '0 0 24 24', svg: EST.emDia },
        'e-incompleto': { viewBox: '0 0 24 24', svg: EST.incompleto }
      }
    },
    originalidade: {
      notas: 'A frente tem grade de três barras horizontais curtas, faróis em cápsula e para-choque de aço liso; nada de fendas verticais nem faróis redondos. A personagem não tem braços, cílios, boca pintada nem qualquer traço de gênero: a cara é feita só de peças do carro.'
    }
  });
})();
