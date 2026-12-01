/* Direção 10 · Planta Técnica. Registro da marca: lido pela página da direção, pela página inicial e pela comparação.
   Regras: só chama Identidade.registrar (nada de mexer no DOM aqui); todo id interno de SVG começa com "d10-";
   cores em #rrggbb; nada de imagem externa, foto ou fonte de fora. */
(function () {
  var MARINHO = '#1b3a5c', PLANTA = '#1d4e7e', PLANTA_CLARA = '#2b6aa3', PAPEL = '#f4f1ea', COBRE = '#b0643a', COBRE_CLARO = '#efbd94', GRAFITE = '#1c2430', BRANCO = '#f4f8fc';

  /* 4x4 curto e alto de perfil, em traço técnico. Espaço 1024 x 1024, rodas em y 690, chão em y 808. */
  function perfil(t) {
    /* t: { linha, preenche, roda, largura, cota, cotaLargura } */
    var L = ' stroke="' + t.linha + '" stroke-width="' + t.largura + '" stroke-linejoin="round" stroke-linecap="round"';
    var l = ' stroke="' + t.linha + '" stroke-width="' + Math.round(t.largura * 0.55) + '" stroke-linejoin="round" stroke-linecap="round"';
    var s = '';
    s += '<path d="M168 650V420q0-128 128-128h332q14 0 22 12l60 112h132q30 0 30 30v204h-16a142 142 0 0 0-272 0H466a142 142 0 0 0-272 0z" fill="' + t.preenche + '"' + L + '/>';
    s += '<path d="M226 410V392q0-62 62-62h42v80zM354 330h146v80H354zM522 330h102l52 80H522z" fill="none"' + l + '/>';
    s += '<path d="M512 418v188M168 452h704" fill="none"' + l + ' opacity=".8"/>';
    s += '<rect x="846" y="456" width="26" height="34" rx="4" fill="none"' + l + '/>';
    s += '<path d="M872 566h44v58h-44M168 566h-34v58h34" fill="none"' + L + '/>';
    s += '<path d="M300 262h320M330 262v30M590 262v30" fill="none"' + L + '/>';
    s += '<path d="M734 440V290h34" fill="none"' + L + '/>';
    [330, 720].forEach(function (cx) {
      s += '<circle cx="' + cx + '" cy="690" r="116" fill="none"' + L + '/>';
      s += '<circle cx="' + cx + '" cy="690" r="58" fill="none"' + l + '/>';
      s += '<circle cx="' + cx + '" cy="690" r="98" fill="none" stroke="' + t.linha + '" stroke-width="' + Math.round(t.largura * 0.9) + '" stroke-dasharray="20 18" opacity=".9"/>';
    });
    return s;
  }
  /* Cotas sem número: vão livre e ângulo de ataque. O app não inventa medida. */
  function cotas(t) {
    var c = ' stroke="' + t.cota + '" stroke-width="' + t.cotaLargura + '" fill="none" stroke-linecap="round"';
    var s = '';
    s += '<path d="M60 808h904"' + c + '/>';
    s += '<path d="M525 808V656"' + c + '/><path d="M505 676l20-24 20 24M505 788l20 24 20-24"' + c + '/>';
    s += '<path d="M720 808L948 588"' + c + ' stroke-dasharray="' + (t.cotaLargura * 2.4) + ' ' + (t.cotaLargura * 1.6) + '"/>';
    s += '<path d="M846 808a126 126 0 0 0-35-87"' + c + '/>';
    return s;
  }

  var grade = '<pattern id="d10-grade" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0V64" fill="none" stroke="' + BRANCO + '" stroke-width="2" opacity=".14"/></pattern>';
  var icone = '<defs>' + grade + '</defs><rect width="1024" height="1024" fill="' + PLANTA + '"/><rect width="1024" height="1024" fill="url(#d10-grade)"/>' +
    '<g transform="translate(6 -20)">' + cotas({ cota: COBRE_CLARO, cotaLargura: 12 }) + perfil({ linha: BRANCO, preenche: PLANTA_CLARA, largura: 28 }) + '</g>';

  /* Carimbo de prancha (legenda da folha), sem símbolo. */
  function logoH(tx, sub, linha) {
    return '<text x="4" y="84" font-family="Zilla Slab" font-weight="700" font-size="88" fill="' + tx + '" textLength="626" lengthAdjust="spacingAndGlyphs">Diário da Bruta</text>' +
      '<rect x="4" y="106" width="632" height="44" fill="none" stroke="' + linha + '" stroke-width="3"/><path d="M448 106v44" stroke="' + linha + '" stroke-width="3"/>' +
      '<text x="18" y="136" font-family="IBM Plex Mono" font-weight="500" font-size="21" letter-spacing="3" fill="' + sub + '">MANUTENÇÃO 4X4</text>' +
      '<text x="462" y="136" font-family="IBM Plex Mono" font-weight="500" font-size="21" letter-spacing="2" fill="' + sub + '">FOLHA 01</text>';
  }
  function logoV(tx, sub, linha) {
    var marcas = '';
    [[22, 52], [378, 52], [22, 348], [378, 348]].forEach(function (p) {
      marcas += '<path d="M' + (p[0] - 14) + ' ' + p[1] + 'h28M' + p[0] + ' ' + (p[1] - 14) + 'v28" stroke="' + linha + '" stroke-width="2"/>';
    });
    return marcas + '<rect x="22" y="52" width="356" height="296" fill="none" stroke="' + linha + '" stroke-width="4"/>' +
      '<text x="200" y="138" text-anchor="middle" font-family="Zilla Slab" font-weight="700" font-size="86" fill="' + tx + '">Diário</text>' +
      '<text x="200" y="218" text-anchor="middle" font-family="Zilla Slab" font-weight="700" font-size="76" fill="' + tx + '" textLength="300" lengthAdjust="spacingAndGlyphs">da Bruta</text>' +
      '<path d="M22 244h356M22 296h356M200 296v52" stroke="' + linha + '" stroke-width="3"/>' +
      '<text x="200" y="279" text-anchor="middle" font-family="IBM Plex Mono" font-weight="500" font-size="22" letter-spacing="3" fill="' + sub + '">MANUTENÇÃO 4X4</text>' +
      '<text x="111" y="330" text-anchor="middle" font-family="IBM Plex Mono" font-weight="500" font-size="17" letter-spacing="1" fill="' + sub + '">ESCALA 1:1</text>' +
      '<text x="289" y="330" text-anchor="middle" font-family="IBM Plex Mono" font-weight="500" font-size="17" letter-spacing="1" fill="' + sub + '">FOLHA 01</text>';
  }

  /* Picape curta (cabine simples e caçamba), no mesmo traço. */
  function picape(t) {
    var L = ' stroke="' + t.linha + '" stroke-width="' + t.largura + '" stroke-linejoin="round" stroke-linecap="round"';
    var l = ' stroke="' + t.linha + '" stroke-width="' + Math.round(t.largura * 0.55) + '" stroke-linejoin="round" stroke-linecap="round"';
    var s = '<path d="M120 650V440h300V330q0-38 38-38h170q14 0 22 12l60 112h132q30 0 30 30v204h-16a142 142 0 0 0-272 0H466a142 142 0 0 0-272 0H120z" fill="' + t.preenche + '"' + L + '/>';
    s += '<path d="M450 330h52v80h-52zM522 330h102l52 80H522z" fill="none"' + l + '/><path d="M420 440v166M120 470h300" fill="none"' + l + '/>';
    s += '<rect x="846" y="456" width="26" height="34" rx="4" fill="none"' + l + '/><path d="M872 566h44v58h-44" fill="none"' + L + '/>';
    s += '<circle cx="250" cy="380" r="56" fill="none"' + L + '/><circle cx="250" cy="380" r="24" fill="none"' + l + '/>';
    s += '<path d="M734 440V290h34M470 262h170M490 262v30M620 262v30" fill="none"' + L + '/>';
    [330, 720].forEach(function (cx) {
      s += '<circle cx="' + cx + '" cy="690" r="116" fill="none"' + L + '/><circle cx="' + cx + '" cy="690" r="58" fill="none"' + l + '/>';
      s += '<circle cx="' + cx + '" cy="690" r="98" fill="none" stroke="' + t.linha + '" stroke-width="' + Math.round(t.largura * 0.9) + '" stroke-dasharray="20 18" opacity=".9"/>';
    });
    return s;
  }
  /* Rótulos das cotas (palavras, nunca números). */
  function rotulos(cor) {
    return '<path d="M330 860v40M720 860v40M330 880h390" stroke="' + cor + '" stroke-width="6" fill="none"/><path d="M350 866l-20 14 20 14M700 866l20 14-20 14" stroke="' + cor + '" stroke-width="6" fill="none"/>' +
      '<text x="525" y="940" text-anchor="middle" font-family="IBM Plex Mono" font-weight="500" font-size="40" fill="' + cor + '">entre-eixos</text>' +
      '<text transform="translate(574 796) rotate(-90)" font-family="IBM Plex Mono" font-weight="500" font-size="30" fill="' + cor + '">vão livre</text>' +
      '<text x="866" y="796" font-family="IBM Plex Mono" font-weight="500" font-size="32" fill="' + cor + '">ataque</text>';
  }

  Identidade.registrar({
    id: 'd10',
    numero: 10,
    nome: 'Planta Técnica',
    ideia: 'A ficha técnica e a planta de engenharia: o carro desenhado em cotas, com a seriedade de um documento.',
    diario: false,
    eixos: {
      tom: { posicao: 0.05, texto: 'Oficina e ferramenta: a prancheta do projetista, a ficha técnica e o manual de serviço.' },
      traco: { posicao: 0.05, texto: 'Geométrico e mínimo: traço técnico, linha de cota, grade de prancha. Nada feito à mão.' },
      bruta: { posicao: 0, texto: 'Só voz: a Bruta escreve "notas técnicas" e assina no campo da prancha, "revisado por: A Bruta".' },
      logo: { posicao: 0, texto: 'Só tipografia: o nome em slab sério sobre o carimbo de prancha. O veículo fica no ícone.' },
      epoca: { posicao: 0.25, texto: 'Clássico de documento: planta azul, legenda de folha e números em letra de máquina.' },
      cor: { posicao: 0.1, texto: 'Sóbria: azul-marinho, papel, grafite e um toque de cobre nas cotas.' }
    },
    fontes: {
      titulo: { familia: 'Zilla Slab', pilha: "'Zilla Slab', serif", pesos: '400, 600 e 700', pasta: 'zillaslab', estilo: 'font-weight:700' },
      texto: { familia: 'IBM Plex Sans', pilha: "'IBM Plex Sans', sans-serif", pesos: '100 a 700, largura 85% a 100%', pasta: 'ibmplexsans', estilo: 'font-weight:400', estiloNumeros: 'font-weight:600' },
      numeros: 'texto',
      nota: 'Terceira família, para cotas, km da ficha e datas: IBM Plex Mono 400 e 500 (SIL Open Font License 1.1, pasta fontes/ibmplexmono/). O odômetro grande usa IBM Plex Sans 600 com algarismos de mesma largura.'
    },
    paleta: {
      claro: { fundo: PAPEL, superficie: '#fbfaf6', texto: GRAFITE, textoSuave: '#4b5361', acao: MARINHO, textoSobreAcao: '#fbfaf6', venceEmBreve: '#7a5000', vencido: '#a12a1f', emDia: '#2b5d34', incompleto: '#565a62' },
      escuro: { fundo: '#10263f', superficie: '#173453', texto: '#eef3f8', textoSuave: '#b9c7d6', acao: COBRE_CLARO, textoSobreAcao: '#10263f', venceEmBreve: '#f0c463', vencido: '#ff9a8a', emDia: '#9fdcae', incompleto: '#c3ccd6' },
      pares: [
        { rotulo: 'Branco sobre azul-planta (ícone, abertura, desenhos)', modo: 'claro', frente: BRANCO, fundo: PLANTA },
        { rotulo: 'Cobre-claro sobre azul-planta (rótulos de cota)', modo: 'claro', frente: COBRE_CLARO, fundo: PLANTA },
        { rotulo: 'Etiqueta "vencido": papel sobre vermelho', modo: 'claro', frente: '#fbfaf6', fundo: '#a12a1f' },
        { rotulo: 'Etiqueta "vencido" no escuro', modo: 'escuro', frente: '#10263f', fundo: '#ff9a8a' },
        { rotulo: 'Campo "revisado por" em cobre sobre papel', modo: 'claro', frente: '#8a4a26', fundo: PAPEL }
      ]
    },
    marca: { fundoClaro: PAPEL, fundoEscuro: '#10263f', monoTinta: GRAFITE, monoFundo: PAPEL },
    simbolos: {
      icone: icone,
      logoH: { viewBox: '0 0 640 160', svg: logoH(MARINHO, '#8a4a26', GRAFITE) },
      logoV: { viewBox: '0 0 400 400', svg: logoV(MARINHO, '#8a4a26', GRAFITE) },
      logoHEscuro: { viewBox: '0 0 640 160', svg: logoH('#eef3f8', COBRE_CLARO, '#b9c7d6') },
      logoVEscuro: { viewBox: '0 0 400 400', svg: logoV('#eef3f8', COBRE_CLARO, '#b9c7d6') },
      logoHMono: { viewBox: '0 0 640 160', svg: logoH('currentColor', 'currentColor', 'currentColor') },
      logoVMono: { viewBox: '0 0 400 400', svg: logoV('currentColor', 'currentColor', 'currentColor') },
      extras: {
        jipe: { viewBox: '40 230 960 740', svg: cotas({ cota: COBRE_CLARO, cotaLargura: 7 }) + perfil({ linha: BRANCO, preenche: 'none', largura: 14 }) + rotulos(COBRE_CLARO) },
        picape: { viewBox: '40 230 960 740', svg: cotas({ cota: COBRE_CLARO, cotaLargura: 7 }) + picape({ linha: BRANCO, preenche: 'none', largura: 14 }) + rotulos(COBRE_CLARO) },
        'jipe-linha': { viewBox: '40 230 960 620', svg: perfil({ linha: 'currentColor', preenche: 'none', largura: 16 }) + '<path d="M60 808h904" stroke="currentColor" stroke-width="6"/>' },
        'ico-breve': { viewBox: '0 0 20 20', svg: '<circle cx="10" cy="10" r="7.6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M10 5.5V10l3 2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' },
        'ico-vencido': { viewBox: '0 0 20 20', svg: '<path fill="currentColor" fill-rule="evenodd" d="M10 1.5l9 16.5H1zM9 7.5h2v5.5H9zM9 14.5h2v2H9z"/>' },
        'ico-emdia': { viewBox: '0 0 20 20', svg: '<path fill="currentColor" fill-rule="evenodd" d="M10 1a9 9 0 1 1 0 18a9 9 0 0 1 0-18zM5.2 10.4l1.6-1.6 2.2 2.2 4.6-4.8 1.6 1.6-6.2 6.4z"/>' },
        'ico-incompleto': { viewBox: '0 0 20 20', svg: '<circle cx="10" cy="10" r="7.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-dasharray="3.2 2.6"/><path d="M10 4.4a5.6 5.6 0 0 1 0 11.2z" fill="currentColor"/>' },
        'ico-dono': { viewBox: '0 0 20 20', svg: '<path d="M14.5 2.5a4.5 4.5 0 0 0-4.3 5.8L2.8 15.7l1.5 1.5 7.4-7.4a4.5 4.5 0 0 0 5.8-4.3l-2.6 2.6-2.3-.6-.6-2.3z" fill="currentColor"/>' },
        'ico-nota': { viewBox: '0 0 20 20', svg: '<path d="M4 1.5h12v17l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7 6h6M7 9.5h6M7 13h3.5" stroke="currentColor" stroke-width="1.8"/>' },
        'ico-confere': { viewBox: '0 0 20 20', svg: '<path d="M3 10.5l4.5 4.5L17 5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' }
      }
    },
    originalidade: {
      notas: 'O 4x4 da planta é um perfil curto e alto genérico, com para-brisa inclinado, farol retangular, rack, snorkel e pneus de garras em blocos simples. As cotas não trazem números: o desenho mostra vão livre, entre-eixos e ângulo de ataque só como linhas e palavras, sem inventar medida.'
    }
  });
})();
