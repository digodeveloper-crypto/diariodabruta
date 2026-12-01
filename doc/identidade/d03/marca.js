/* Direção 03 · Carimbo de Revisão. Registro da marca: lido pela página da direção, pela página inicial e pela comparação.
   Regras: só chama Identidade.registrar (nada de mexer no DOM aqui); todo id interno de SVG começa com "d03-";
   cores em #rrggbb; nada de imagem externa, foto ou fonte de fora. */
(function () {
  var TINTA = '#1f3a6b', TINTA_CLARA = '#9bb6e8', OXIDO = '#9b2a1c', OXIDO_CLARO = '#f08f7a', PAPEL = '#f4eedd', PRETO = '#1b1b1b', CREME = '#efe9da';

  /* Falhas de carimbo: ruído que tira tinta em manchas pequenas. */
  var falhas = '<filter id="d03-ruido" x="0" y="0" width="1024" height="1024" filterUnits="userSpaceOnUse">' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.032" numOctaves="3" seed="11"/>' +
    '<feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -18 0 0 0 13.4"/></filter>' +
    '<mask id="d03-falhas" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024">' +
    '<rect width="1024" height="1024" fill="#000"/><rect width="1024" height="1024" fill="#fff" filter="url(#d03-ruido)"/></mask>';

  /* Recortes da frente do 4x4: faróis retangulares, grade de barras horizontais, guincho, sulcos dos pneus. */
  var recortes = '<mask id="d03-recorte" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024"><rect width="1024" height="1024" fill="#fff"/>' +
    '<g fill="#000">' +
    '<rect x="352" y="478" width="80" height="36" rx="7"/><rect x="592" y="478" width="80" height="36" rx="7"/>' +
    '<rect x="452" y="474" width="120" height="13"/><rect x="452" y="498" width="120" height="13"/><rect x="452" y="522" width="120" height="13"/>' +
    '<rect x="402" y="370" width="220" height="64" rx="6"/>' +
    '<rect x="468" y="595" width="88" height="22" rx="4"/>' +
    '<rect x="346" y="646" width="38" height="9"/><rect x="390" y="662" width="38" height="9"/><rect x="346" y="678" width="38" height="9"/>' +
    '<rect x="596" y="646" width="38" height="9"/><rect x="640" y="662" width="38" height="9"/><rect x="596" y="678" width="38" height="9"/>' +
    '</g></mask>';

  /* O carimbo inteiro, em uma tinta só (currentColor). Desenhado em 1024 x 1024, centro 512,512. */
  var carimbo = '<defs>' + falhas + recortes +
    '<path id="d03-arco-cima" d="M190 512a322 322 0 0 1 644 0"/>' +
    '<path id="d03-arco-baixo" d="M137 512a375 375 0 0 0 750 0"/></defs>' +
    '<g mask="url(#d03-falhas)" fill="currentColor">' +
    '<circle cx="512" cy="512" r="400" fill="none" stroke="currentColor" stroke-width="24"/>' +
    '<circle cx="512" cy="512" r="296" fill="none" stroke="currentColor" stroke-width="10"/>' +
    '<text font-family="Oswald" font-weight="600" font-size="64" letter-spacing="6"><textPath href="#d03-arco-cima" startOffset="50%" text-anchor="middle">DIÁRIO DA BRUTA</textPath></text>' +
    '<text font-family="Oswald" font-weight="600" font-size="54" letter-spacing="7"><textPath href="#d03-arco-baixo" startOffset="50%" text-anchor="middle">MANUTENÇÃO 4X4</textPath></text>' +
    '<path d="M150 494l11 22 24 3-18 16 5 24-22-12-22 12 5-24-18-16 24-3z"/><path d="M874 494l11 22 24 3-18 16 5 24-22-12-22 12 5-24-18-16 24-3z"/>' +
    /* o 4x4 de frente */
    '<g transform="translate(512 512) scale(1.15) translate(-512 -512)"><g mask="url(#d03-recorte)">' +
    '<rect x="384" y="316" width="256" height="18" rx="4"/><rect x="400" y="316" width="16" height="40"/><rect x="608" y="316" width="16" height="40"/>' +
    '<path d="M394 350h236l36 104H358z"/>' +
    '<rect x="330" y="420" width="26" height="20" rx="4"/><rect x="668" y="420" width="26" height="20" rx="4"/>' +
    '<rect x="672" y="352" width="22" height="104" rx="6"/><rect x="662" y="338" width="42" height="24" rx="7"/>' +
    '<rect x="330" y="452" width="364" height="124" rx="16"/>' +
    '<path d="M310 470q-18 0-18 18v76h40V470zM714 470q18 0 18 18v76h-40V470z"/>' +
    '<rect x="338" y="560" width="96" height="136" rx="20"/><rect x="590" y="560" width="96" height="136" rx="20"/>' +
    '<rect x="298" y="584" width="428" height="44" rx="8"/>' +
    '</g>' +
    '<rect x="360" y="706" width="304" height="10" rx="5"/></g>' +
    '</g>';

  /* Picape e jipe curto em silhueta de carimbo (perfil curto e alto, genérico). */
  function rodaCarimbo(cx, cy) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="25" fill="none" stroke="currentColor" stroke-width="11" stroke-dasharray="8.5 4.6"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="17"/><circle cx="' + cx + '" cy="' + cy + '" r="7" fill="' + PAPEL + '"/>';
  }
  var mascaraPerfil = function (id, janelas) {
    return '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="190"><rect width="320" height="190" fill="#fff"/><g fill="#000">' + janelas + '</g></mask>';
  };
  var picape = '<defs>' + mascaraPerfil('d03-m-picape', '<path d="M152 60h44l18 28h-62z"/><rect x="34" y="104" width="96" height="5"/><circle cx="80" cy="140" r="38"/><circle cx="240" cy="140" r="38"/>') + '</defs>' +
    '<g fill="currentColor"><path mask="url(#d03-m-picape)" d="M24 98h114V58q2-8 10-8h54l26 38 64 4q12 2 12 14v28h-24a36 36 0 0 0-72 0h-90a36 36 0 0 0-72 0H24z"/>' +
    '<rect x="142" y="40" width="64" height="7" rx="2"/><rect x="228" y="44" width="9" height="50" rx="3"/><rect x="226" y="38" width="16" height="10" rx="3"/>' +
    '<rect x="298" y="112" width="14" height="22" rx="2"/><circle cx="84" cy="80" r="16"/>' + rodaCarimbo(80, 146) + rodaCarimbo(240, 146) +
    '<rect x="14" y="176" width="296" height="5" rx="2"/></g>';
  var jipe = '<defs>' + mascaraPerfil('d03-m-jipe', '<rect x="58" y="62" width="50" height="30" rx="3"/><path d="M120 62h66l17 30h-83z"/><circle cx="90" cy="140" r="39"/><circle cx="230" cy="140" r="39"/>') + '</defs>' +
    '<g fill="currentColor"><path mask="url(#d03-m-jipe)" d="M44 136V68q0-18 18-18h132l24 38 58 4q14 2 14 14v30h-22a38 38 0 0 0-76 0h-58a38 38 0 0 0-76 0z"/>' +
    '<rect x="50" y="40" width="152" height="7" rx="2"/><rect x="82" y="26" width="88" height="12" rx="6"/><rect x="222" y="44" width="9" height="50" rx="3"/><rect x="220" y="38" width="16" height="10" rx="3"/>' +
    '<rect x="288" y="114" width="14" height="22" rx="2"/>' + rodaCarimbo(90, 146) + rodaCarimbo(230, 146) +
    '<rect x="14" y="176" width="296" height="5" rx="2"/></g>';

  /* Rubrica: a assinatura da Bruta, um traço só. */
  var rubrica = '<path d="M6 44c14-30 26-36 30-24s-10 30 2 26 18-38 28-34-6 32 6 30 14-24 24-20 2 18 12 16 16-14 26-10 8 10 22 4" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M14 56c40-4 90-6 150-10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>';

  function logoH(tinta, texto, sub) {
    return '<use href="#d03-carimbo" x="0" y="0" width="160" height="160" style="color:' + tinta + '"/>' +
      '<text x="182" y="84" font-family="Oswald" font-weight="600" font-size="66" fill="' + texto + '" textLength="448" lengthAdjust="spacingAndGlyphs">DIÁRIO DA BRUTA</text>' +
      '<rect x="184" y="100" width="446" height="3" fill="' + texto + '"/><rect x="184" y="107" width="446" height="1.5" fill="' + texto + '"/>' +
      '<text x="184" y="140" font-family="Courier Prime" font-weight="700" font-size="24" letter-spacing="4" fill="' + sub + '">MANUTENÇÃO 4X4</text>';
  }
  function logoV(tinta, texto, sub) {
    return '<use href="#d03-carimbo" x="90" y="6" width="220" height="220" style="color:' + tinta + '"/>' +
      '<text x="200" y="300" text-anchor="middle" font-family="Oswald" font-weight="600" font-size="58" fill="' + texto + '" textLength="340" lengthAdjust="spacingAndGlyphs">DIÁRIO DA BRUTA</text>' +
      '<rect x="60" y="316" width="280" height="3" fill="' + texto + '"/><rect x="60" y="323" width="280" height="1.5" fill="' + texto + '"/>' +
      '<text x="200" y="360" text-anchor="middle" font-family="Courier Prime" font-weight="700" font-size="24" letter-spacing="4" fill="' + sub + '">MANUTENÇÃO 4X4</text>';
  }

  Identidade.registrar({
    id: 'd03',
    numero: 3,
    nome: 'Carimbo de Revisão',
    ideia: 'O carimbo da revisão na caderneta de manutenção: cada serviço feito ganha um carimbo com data e km.',
    diario: true,
    eixos: {
      tom: { posicao: 0.1, texto: 'Oficina: o balcão, a caderneta de revisões e o carimbo do mecânico.' },
      traco: { posicao: 0.85, texto: 'Manual de carimbo: tinta com falhas, borda dupla, nota datilografada e rubrica.' },
      bruta: { posicao: 0, texto: 'Só voz: a Bruta deixa nota datilografada e rubrica. O que fala alto são os carimbos.' },
      logo: { posicao: 1, texto: 'Símbolo mais tipografia: o carimbo redondo com a frente do 4x4, ao lado do nome em letra condensada.' },
      epoca: { posicao: 0.15, texto: 'Clássico, de emblema: carimbo de borracha e caderneta de papel, sem efeito de app.' },
      cor: { posicao: 0.25, texto: 'Terrosa e sóbria: azul-tinta, vermelho-óxido e preto sobre papel creme.' }
    },
    fontes: {
      titulo: { familia: 'Oswald', pilha: "'Oswald', sans-serif", pesos: '200 a 700', pasta: 'oswald', estilo: 'font-weight:600;text-transform:none' },
      texto: { familia: 'IBM Plex Sans', pilha: "'IBM Plex Sans', sans-serif", pesos: '100 a 700, largura 85% a 100%', pasta: 'ibmplexsans', estilo: 'font-weight:400' },
      numeros: 'titulo',
      nota: 'Acento: Courier Prime (SIL Open Font License 1.1, pasta fontes/courierprime/) só nas datas, nos km da caderneta e na nota datilografada da Bruta. O odômetro grande usa Oswald, que tem algarismos firmes e estreitos.'
    },
    paleta: {
      claro: { fundo: '#f4eedd', superficie: '#fbf8ee', texto: PRETO, textoSuave: '#4f4a40', acao: TINTA, textoSobreAcao: '#fbf8ee', venceEmBreve: '#7a5200', vencido: OXIDO, emDia: '#2c5a2e', incompleto: '#555049' },
      escuro: { fundo: '#15181f', superficie: '#1f232c', texto: CREME, textoSuave: '#c0b9a8', acao: TINTA_CLARA, textoSobreAcao: '#15181f', venceEmBreve: '#e7b75a', vencido: OXIDO_CLARO, emDia: '#8fcf92', incompleto: '#c2bcb0' },
      pares: [
        { rotulo: 'Carimbo azul-tinta no papel (logotipo, selos de evidência)', modo: 'claro', frente: TINTA, fundo: PAPEL },
        { rotulo: 'Papel sobre azul-tinta (faixa do relatório e do site)', modo: 'claro', frente: PAPEL, fundo: TINTA },
        { rotulo: 'Carimbo azul claro no fundo escuro', modo: 'escuro', frente: TINTA_CLARA, fundo: '#1f232c' }
      ]
    },
    marca: { fundoClaro: PAPEL, fundoEscuro: '#15181f', monoTinta: PRETO, monoFundo: PAPEL },
    simbolos: {
      icone: '<rect width="1024" height="1024" fill="' + PAPEL + '"/>' +
        '<g opacity=".5" stroke="#e3d9c0" stroke-width="3"><path d="M0 214h1024M0 810h1024"/></g>' +
        '<g transform="rotate(-7 512 512)" style="color:' + TINTA + '"><use href="#d03-carimbo" width="1024" height="1024"/></g>',
      logoH: { viewBox: '0 0 640 160', svg: logoH(TINTA, PRETO, OXIDO) },
      logoV: { viewBox: '0 0 400 400', svg: logoV(TINTA, PRETO, OXIDO) },
      logoHEscuro: { viewBox: '0 0 640 160', svg: logoH(TINTA_CLARA, CREME, OXIDO_CLARO) },
      logoVEscuro: { viewBox: '0 0 400 400', svg: logoV(TINTA_CLARA, CREME, OXIDO_CLARO) },
      logoHMono: { viewBox: '0 0 640 160', svg: logoH('currentColor', 'currentColor', 'currentColor') },
      logoVMono: { viewBox: '0 0 400 400', svg: logoV('currentColor', 'currentColor', 'currentColor') },
      extras: {
        carimbo: { viewBox: '0 0 1024 1024', svg: carimbo },
        picape: { viewBox: '0 0 320 190', svg: picape },
        jipe: { viewBox: '0 0 320 190', svg: jipe },
        rubrica: { viewBox: '0 0 170 64', svg: rubrica },
        'ico-breve': { viewBox: '0 0 20 20', svg: '<circle cx="10" cy="10" r="7.6" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M10 5.5V10l3 2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>' },
        'ico-vencido': { viewBox: '0 0 20 20', svg: '<path fill="currentColor" fill-rule="evenodd" d="M10 1.5l9 16.5H1zM9 7.5h2v5.5H9zM9 14.5h2v2H9z"/>' },
        'ico-emdia': { viewBox: '0 0 20 20', svg: '<path fill="currentColor" fill-rule="evenodd" d="M10 1a9 9 0 1 1 0 18a9 9 0 0 1 0-18zM5.2 10.4l1.6-1.6 2.2 2.2 4.6-4.8 1.6 1.6-6.2 6.4z"/>' },
        'ico-incompleto': { viewBox: '0 0 20 20', svg: '<circle cx="10" cy="10" r="7.6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-dasharray="3.2 2.6"/><path d="M10 4.4a5.6 5.6 0 0 1 0 11.2z" fill="currentColor"/>' },
        'ico-dono': { viewBox: '0 0 20 20', svg: '<path d="M14.5 2.5a4.5 4.5 0 0 0-4.3 5.8L2.8 15.7l1.5 1.5 7.4-7.4a4.5 4.5 0 0 0 5.8-4.3l-2.6 2.6-2.3-.6-.6-2.3z" fill="currentColor"/>' },
        'ico-nota': { viewBox: '0 0 20 20', svg: '<path d="M4 1.5h12v17l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7 6h6M7 9.5h6M7 13h3.5" stroke="currentColor" stroke-width="1.8"/>' },
        'ico-confere': { viewBox: '0 0 20 20', svg: '<path d="M3 10.5l4.5 4.5L17 5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' }
      }
    },
    originalidade: {
      notas: 'A frente do 4x4 no carimbo tem grade de três fendas horizontais, faróis retangulares, rack, snorkel, para-choque de aço com guincho e pneus de sulcos simples; nada de fendas verticais, faróis redondos ou emblema na frente. As silhuetas de picape e jipe têm para-lamas arredondados e estepe na caçamba ou no rack.'
    }
  });
})();
