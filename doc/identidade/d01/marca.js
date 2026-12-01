/* Direção 01 · Rastro. Registro da marca: lido pela página da direção, pela página inicial e pela comparação.
   Regras: só chama Identidade.registrar (nada de mexer no DOM aqui); todo id interno de SVG começa com "d01-";
   cores em #rrggbb; nada de imagem externa, foto ou fonte de fora.
   O desenho sai de duas peças: o pneu de garras (blocos simples, sem desenho comercial) e o rastro de blocos. */
(function () {
  var GRAFITE = '#16181b', LARANJA = '#ff6b1f', BRANCO = '#f4f4f2';

  /* Pneu de garras visto de lado: garras curtas (duas fileiras desencontradas), borracha grossa e roda de aço
     com seis furos. Sem recorte por máscara: o vão entre borracha e roda mostra o fundo, então serve para uma cor. */
  function pneu(cx, cy, r, cor, corRoda) {
    var furos = '', k;
    for (k = 0; k < 6; k++) {
      var a = k * Math.PI / 3 - Math.PI / 2, x = (Math.cos(a) * r * 0.27).toFixed(1), y = (Math.sin(a) * r * 0.27).toFixed(1), rf = (r * 0.075).toFixed(1);
      furos += 'M' + x + ' ' + (y - rf) + 'a' + rf + ' ' + rf + ' 0 1 0 0.01 0z';
    }
    var rr = (r * 0.45).toFixed(1);
    return '<g transform="translate(' + cx + ' ' + cy + ')">' +
      '<circle r="' + (r * 0.92) + '" fill="none" stroke="' + cor + '" stroke-width="' + (r * 0.14) + '" pathLength="100" stroke-dasharray="2.6 1.566"/>' +
      '<circle r="' + (r * 0.95) + '" fill="none" stroke="' + cor + '" stroke-width="' + (r * 0.1) + '" pathLength="100" stroke-dasharray="2.6 5.733"/>' +
      '<circle r="' + (r * 0.73) + '" fill="none" stroke="' + cor + '" stroke-width="' + (r * 0.3) + '"/>' +
      '<path fill="' + (corRoda || cor) + '" fill-rule="evenodd" d="M0 -' + rr + 'a' + rr + ' ' + rr + ' 0 1 0 0.01 0z' + furos + '"/></g>';
  }

  /* Rastro: a marca do pneu no chão, garras em V (divisas) que apontam para onde o carro foi.
     (x, y) é o começo, ang em graus, n divisas, s = escala (1 = rastro de 148 de largura). */
  function rastro(x, y, ang, n, s, cor) {
    var h = '<g fill="' + cor + '" transform="translate(' + x + ' ' + y + ') rotate(' + ang + ') scale(' + s + ')">';
    for (var i = 0; i < n; i++) {
      var x0 = i * 84;
      h += '<path d="M' + x0 + ' -74h40l26 64h-40zM' + x0 + ' 74h40l26-64h-40z"/>';
    }
    return h + '</g>';
  }

  /* O símbolo: pneu embaixo à esquerda e o rastro saindo dele e subindo em diagonal. Caixa 0 0 220 220. */
  function simbolo(cor, corRoda) {
    return rastro(132, 92, -42, 4, 0.34, cor) + pneu(76, 144, 72, cor, corRoda);
  }

  function logoH(corSimbolo, corTexto) {
    return simbolo(corSimbolo, corTexto) +
      '<text x="236" y="112" font-family="Archivo" font-weight="800" style="font-stretch:125%" font-size="58" textLength="500" lengthAdjust="spacingAndGlyphs" fill="' + corTexto + '">DIÁRIO DA BRUTA</text>' +
      '<text x="238" y="160" font-family="Archivo" font-weight="600" style="font-stretch:110%" font-size="21" letter-spacing="5" fill="' + corTexto + '">MANUTENÇÃO 4X4</text>' +
      rastro(536, 152, 0, 5, 0.17, corSimbolo);
  }

  function logoV(corSimbolo, corTexto) {
    return '<g transform="translate(90 0)">' + simbolo(corSimbolo, corTexto) + '</g>' +
      '<text x="200" y="268" text-anchor="middle" font-family="Archivo" font-weight="700" style="font-stretch:125%" font-size="30" letter-spacing="6" fill="' + corTexto + '">DIÁRIO DA</text>' +
      '<text x="200" y="352" text-anchor="middle" font-family="Archivo" font-weight="800" style="font-stretch:125%" font-size="88" textLength="364" lengthAdjust="spacingAndGlyphs" fill="' + corTexto + '">BRUTA</text>' +
      '<text x="200" y="390" text-anchor="middle" font-family="Archivo" font-weight="600" style="font-stretch:110%" font-size="19" letter-spacing="5" fill="' + corTexto + '">MANUTENÇÃO 4X4</text>';
  }

  /* Veículos genéricos de perfil (vistos do lado esquerdo, frente para a direita), para "Serve para picape e para jipe".
     Grade e faróis não aparecem de lado; para-lamas redondos, para-brisa inclinado, nada de modelo reconhecível. */
  function picape(corpo, vidro, cor) {
    return '<path fill="' + corpo + '" d="M24 140V102q0-8 8-8h138V50q0-10 10-10h64q9 0 13 8l22 40 80 4q14 1 14 14v26h8v10h-35a46 46 0 0 0-92 0H146a46 46 0 0 0-92 0z"/>' +
      '<path fill="' + vidro + '" d="M182 50h30v34h-30zM220 50h22q5 0 8 5l14 29h-44z"/>' +
      '<path fill="none" stroke="' + corpo + '" stroke-width="7" stroke-linecap="round" d="M40 94V70h112v24"/>' +
      '<rect x="366" y="118" width="22" height="22" rx="3" fill="' + cor + '"/>' +
      pneu(100, 150, 44, cor, corpo) + pneu(300, 150, 44, cor, corpo);
  }

  function jipe(corpo, vidro, cor) {
    return '<path fill="none" stroke="' + corpo + '" stroke-width="6" stroke-linecap="round" d="M82 34h168M96 34v10M236 34v10"/>' +
      '<rect x="118" y="16" width="96" height="16" rx="8" fill="' + cor + '"/>' +
      '<path fill="' + corpo + '" d="M56 150V62q0-14 14-14h170q9 0 13 8l20 44 66 4q14 1 14 14v30h8v10h-11a50 50 0 0 0-100 0H170a50 50 0 0 0-100 0z"/>' +
      '<path fill="' + vidro + '" d="M78 60h70v38H78zM158 60h70q5 0 8 5l14 33h-92z"/>' +
      '<path fill="none" stroke="' + corpo + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" d="M300 104L266 40l2-10"/>' +
      '<rect x="252" y="20" width="26" height="12" rx="4" fill="' + corpo + '"/>' +
      '<rect x="350" y="126" width="24" height="24" rx="3" fill="' + cor + '"/>' +
      pneu(120, 160, 48, cor, corpo) + pneu(300, 160, 48, cor, corpo);
  }

  /* Ícones de estado, desenhados em uma cor (currentColor). */
  var EST = {
    emBreve: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="3"/><path d="M12 6.5V12l3.5 2.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
    vencido: '<path fill="currentColor" fill-rule="evenodd" d="M12 1.5l11 20H1zM10.6 8.5h2.8v6.5h-2.8zM10.6 16.6h2.8v2.8h-2.8z"/>',
    emDia: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="3"/><path d="M7.5 12.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    incompleto: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="4 3"/>'
  };

  Identidade.registrar({
    id: 'd01',
    numero: 1,
    nome: 'Rastro',
    ideia: 'O rastro do pneu de garras é a linha do tempo do carro: cada marca no chão é um registro.',
    diario: false,
    eixos: {
      tom: { posicao: 0.8, texto: 'Mais expedição: a marca é o chão que o carro deixou para trás, a trilha já feita.' },
      traco: { posicao: 0.1, texto: 'Geométrico: círculos, blocos e uma diagonal. Nada desenhado à mão.' },
      bruta: { posicao: 0, texto: 'Só voz. A Bruta fala em cartões "na trilha" e assina com um pneu pequeno.' },
      logo: { posicao: 1, texto: 'Símbolo e tipografia: o pneu com o rastro, mais o nome largo e pesado.' },
      epoca: { posicao: 0.9, texto: 'Atual de aplicativo: chapado, sem sombra, sem textura.' },
      cor: { posicao: 0.9, texto: 'Viva e de alto contraste: grafite quase preto, laranja-sinal e branco.' }
    },
    fontes: {
      titulo: { familia: 'Archivo', pilha: "'Archivo', sans-serif", pesos: '100 a 900, largura 62% a 125% (título em 800, largura 125%)', pasta: 'archivo', estilo: 'font-weight:800;font-stretch:125%' },
      texto: { familia: 'Archivo', pilha: "'Archivo', sans-serif", pesos: '100 a 900 (texto em 400 e 600, largura 100%)', pasta: 'archivo', estilo: 'font-weight:400' },
      numeros: 'titulo',
      nota: 'Uma família só, em duas larguras: a larga (125%) grita como letreiro de lataria; a normal (100%) faz o texto corrido. Os km usam algarismos de mesma largura.'
    },
    paleta: {
      claro: { fundo: '#ffffff', superficie: '#f0efec', texto: GRAFITE, textoSuave: '#4a4f55', acao: '#b83c06', textoSobreAcao: '#ffffff', venceEmBreve: '#8a5200', vencido: '#b0102e', emDia: '#1c6b39', incompleto: '#596069' },
      escuro: { fundo: '#141619', superficie: '#202328', texto: BRANCO, textoSuave: '#b9bec4', acao: LARANJA, textoSobreAcao: '#141619', venceEmBreve: '#ffbe3d', vencido: '#ff6f86', emDia: '#5fd68a', incompleto: '#c3c8ce' },
      pares: [
        { rotulo: 'Laranja-sinal sobre grafite (ícone, abertura, adesivo)', modo: 'escuro', frente: LARANJA, fundo: GRAFITE },
        { rotulo: 'Branco sobre grafite (abertura, adesivo)', modo: 'escuro', frente: BRANCO, fundo: GRAFITE },
        { rotulo: 'Grafite sobre laranja-sinal (faixa do cartão "na trilha")', modo: 'claro', frente: GRAFITE, fundo: LARANJA },
        { rotulo: 'Branco sobre "vencido" (selo cheio do lembrete, modo claro)', modo: 'claro', frente: '#ffffff', fundo: '#b0102e' },
        { rotulo: 'Grafite sobre "vencido" (selo cheio do lembrete, modo escuro)', modo: 'escuro', frente: '#141619', fundo: '#ff6f86' },
        { rotulo: 'Texto do relatório sobre o papel', modo: 'claro', frente: '#2b2e33', fundo: '#ffffff' }
      ]
    },
    marca: { fundoClaro: '#ffffff', fundoEscuro: GRAFITE, monoTinta: GRAFITE, monoFundo: '#ffffff' },
    simbolos: {
      icone: '<rect width="1024" height="1024" fill="' + GRAFITE + '"/>' +
        rastro(560, 470, -50, 8, 1.25, LARANJA) +
        pneu(300, 752, 420, LARANJA, BRANCO),
      logoH: { viewBox: '0 0 760 220', svg: logoH(LARANJA, GRAFITE) },
      logoHEscuro: { viewBox: '0 0 760 220', svg: logoH(LARANJA, BRANCO) },
      logoV: { viewBox: '0 0 400 400', svg: logoV(LARANJA, GRAFITE) },
      logoVEscuro: { viewBox: '0 0 400 400', svg: logoV(LARANJA, BRANCO) },
      logoHMono: { viewBox: '0 0 760 220', svg: logoH('currentColor', 'currentColor') },
      logoVMono: { viewBox: '0 0 400 400', svg: logoV('currentColor', 'currentColor') },
      extras: {
        simbolo: { viewBox: '0 0 220 220', svg: simbolo('currentColor') },
        pneu: { viewBox: '-100 -100 200 200', svg: pneu(0, 0, 96, 'currentColor') },
        rastroH: { viewBox: '0 -80 420 160', svg: rastro(0, 0, 0, 5, 1, 'currentColor') },
        picape: { viewBox: '0 0 400 200', svg: picape('#16181b', '#ffffff', '#ff6b1f') },
        'picape-cinza': { viewBox: '0 0 400 200', svg: picape('#2b2e33', '#ffffff', '#2b2e33') },
        jipe: { viewBox: '0 0 400 210', svg: jipe('#16181b', '#ffffff', '#ff6b1f') },
        'e-breve': { viewBox: '0 0 24 24', svg: EST.emBreve },
        'e-vencido': { viewBox: '0 0 24 24', svg: EST.vencido },
        'e-dia': { viewBox: '0 0 24 24', svg: EST.emDia },
        'e-incompleto': { viewBox: '0 0 24 24', svg: EST.incompleto }
      }
    },
    originalidade: {
      notas: 'O pneu é um círculo com blocos iguais em volta, sem desenho de banda de rodagem comercial e sem letras no flanco; o rastro são retângulos simples. Os veículos de perfil têm para-lamas redondos, para-brisa inclinado e nenhuma grade, farol ou emblema reconhecível.'
    }
  });
})();
