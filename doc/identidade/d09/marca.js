/* Direção 09 · Painel. Registro da marca: lido pela página da direção, pela página inicial e pela comparação.
   Regras: só chama Identidade.registrar (nada de mexer no DOM aqui); todo id interno de SVG começa com "d09-";
   cores em #rrggbb; nada de imagem externa, foto ou fonte de fora.
   Logotipo só tipográfico, com o odômetro em casinhas como acento. O ícone é um pictograma de 4x4 sobre um mostrador. */
(function () {
  var GRAFITE = '#15191d', NOITE = '#0f1215', VERDE = '#39e07a', AMBAR = '#ffb020', VERMELHO = '#ff6a5e', GELO = '#eef2f0', CINZA = '#2a3138', CINZA2 = '#4a555e';

  /* Odômetro: seis casinhas com os algarismos de 126450; a última, a que gira, em verde. */
  function odometro(x, y, cw, ch, gap, o) {
    var dig = '126450', s = '';
    for (var i = 0; i < 6; i++) {
      var cx = x + i * (cw + gap), ultima = i === 5;
      if (o.mono) s += '<rect x="' + (cx + 1.5) + '" y="' + (y + 1.5) + '" width="' + (cw - 3) + '" height="' + (ch - 3) + '" rx="3" fill="none" stroke="currentColor" stroke-width="' + (ultima ? 3.5 : 2) + '"/>';
      else s += '<rect x="' + cx + '" y="' + y + '" width="' + cw + '" height="' + ch + '" rx="3" fill="' + (ultima ? VERDE : o.casa) + '"/>';
      s += '<text x="' + (cx + cw / 2) + '" y="' + (y + ch * 0.76) + '" text-anchor="middle" font-family="\'Chakra Petch\'" font-weight="600" font-size="' + (ch * 0.72) + '" fill="' + (o.mono ? 'currentColor' : (ultima ? NOITE : o.digito)) + '">' + dig[i] + '</text>';
    }
    return s;
  }

  function logoH(o) {
    return '<text x="10" y="86" font-family="\'Chakra Petch\'" font-weight="700" font-size="76" letter-spacing="1" fill="' + o.texto + '" textLength="740" lengthAdjust="spacingAndGlyphs">DIÁRIO DA BRUTA</text>' +
      odometro(12, 112, 30, 44, 4, o) +
      '<text x="224" y="146" font-family="\'Chakra Petch\'" font-weight="600" font-size="22" fill="' + o.sub + '">KM</text>' +
      '<path d="M272 134H' + 470 + '" stroke="' + o.sub + '" stroke-width="2" stroke-dasharray="2 6"/>' +
      '<text x="750" y="146" text-anchor="end" font-family="\'Public Sans\'" font-weight="600" font-size="24" letter-spacing="3" fill="' + o.sub + '">MANUTENÇÃO 4X4</text>';
  }
  function logoV(o) {
    return '<text x="200" y="118" text-anchor="middle" font-family="\'Chakra Petch\'" font-weight="700" font-size="74" letter-spacing="2" fill="' + o.texto + '" textLength="330" lengthAdjust="spacingAndGlyphs">DIÁRIO DA</text>' +
      '<text x="200" y="214" text-anchor="middle" font-family="\'Chakra Petch\'" font-weight="700" font-size="112" fill="' + o.texto + '" textLength="330" lengthAdjust="spacingAndGlyphs">BRUTA</text>' +
      odometro(84, 240, 34, 50, 5, o) +
      '<text x="324" y="278" font-family="\'Chakra Petch\'" font-weight="600" font-size="22" fill="' + o.sub + '">KM</text>' +
      '<text x="200" y="336" text-anchor="middle" font-family="\'Public Sans\'" font-weight="600" font-size="21" letter-spacing="3" fill="' + o.sub + '">MANUTENÇÃO 4X4</text>';
  }

  /* Pictograma de 4x4 de perfil curto e alto: caixa alta com faixa de janela, rack e duas rodas grandes de garras.
     As rodas levam um contorno da cor do fundo para se separarem da carroceria. Caixa 0 0 320 200. */
  function roda(cx, cy, cor, fundo) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="50" style="fill:' + fundo + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="40" fill="none" stroke="' + cor + '" stroke-width="10" pathLength="100" stroke-dasharray="4.4 3.9"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="30" fill="none" stroke="' + cor + '" stroke-width="16"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="' + cor + '"/>';
  }
  function jipe(cor, fundo) {
    return '<rect x="44" y="20" width="160" height="10" rx="3" fill="' + cor + '"/><rect x="62" y="26" width="10" height="16" fill="' + cor + '"/><rect x="176" y="26" width="10" height="16" fill="' + cor + '"/>' +
      '<path fill="' + cor + '" fill-rule="evenodd" d="M20 146V54q0-12 12-12h170q8 0 12 7l26 44h62q14 0 14 14v39zM40 58h68v32H40zM120 58h78l20 32h-98z"/>' +
      roda(82, 150, cor, fundo) + roda(244, 150, cor, fundo);
  }
  function picape(cor, fundo) {
    return '<path fill="' + cor + '" fill-rule="evenodd" d="M14 146V92h146V54q0-12 12-12h72q8 0 12 7l26 44h76q14 0 14 14v39zM176 58h28v32h-28zM214 58h20l18 32h-38z"/>' +
      '<rect x="30" y="72" width="10" height="22" fill="' + cor + '"/><rect x="30" y="68" width="124" height="8" rx="2" fill="' + cor + '"/>' +
      roda(88, 150, cor, fundo) + roda(300, 150, cor, fundo);
  }

  /* Ícone: mostrador (arco de marcações) atrás do pictograma. */
  var ICONE = '<rect width="1024" height="1024" fill="' + GRAFITE + '"/>' +
    '<path d="M160 600A352 352 0 0 1 864 600" fill="none" stroke="' + CINZA + '" stroke-width="60"/>' +
    '<path d="M160 600A352 352 0 0 1 864 600" fill="none" stroke="' + CINZA2 + '" stroke-width="60" pathLength="100" stroke-dasharray="1.4 6.9"/>' +
    '<path d="M160 600A352 352 0 0 1 703 305" fill="none" stroke="' + VERDE + '" stroke-width="22" stroke-linecap="round"/>' +
    '<g transform="translate(176 420) scale(2.1)">' + jipe(VERDE, GRAFITE) + '</g>';

  var EST = {
    emBreve: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M12 6.5V12l3.5 2.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square"/>',
    vencido: '<path fill="currentColor" fill-rule="evenodd" d="M12 1.8l10.8 19.4H1.2zM10.7 8.5h2.6v6.2h-2.6zM10.7 16.4h2.6v2.6h-2.6z"/>',
    emDia: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M7.5 12.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square"/>',
    incompleto: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-dasharray="3.6 2.8"/>',
    /* luz-espia genérica de manutenção: chave inglesa dentro de um círculo */
    espia: '<circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.2 5.6a3.8 3.8 0 0 0-4 5l-4.8 4.8a1.4 1.4 0 0 0 2 2l4.8-4.8a3.8 3.8 0 0 0 5-4l-2.2 2.2-2-.4-.4-2z" fill="currentColor"/>'
  };

  Identidade.registrar({
    id: 'd09',
    numero: 9,
    nome: 'Painel',
    ideia: 'O painel de instrumentos: a Bruta fala pelo mostrador, e o odômetro é o herói da marca.',
    diario: false,
    eixos: {
      tom: { posicao: 0, texto: 'Oficina e ferramenta: painel, luz-espia, leitura de instrumento.' },
      traco: { posicao: 0, texto: 'Geométrico e mínimo: pictograma de poucas formas, cantos chanfrados, casinhas de odômetro.' },
      bruta: { posicao: 0, texto: 'Só voz, numa linha de visor, com luz-espia e assinatura "— Bruta".' },
      logo: { posicao: 0, texto: 'Só tipografia, com o odômetro em casinhas como acento.' },
      epoca: { posicao: 1, texto: 'Atual de aplicativo: tela escura de painel digital.' },
      cor: { posicao: 0.75, texto: 'Viva e de alto contraste: grafite, verde-sinal, âmbar e vermelho-alerta.' }
    },
    fontes: {
      titulo: { familia: 'Chakra Petch', pilha: "'Chakra Petch', sans-serif", pesos: '400, 600, 700 (título em 700)', pasta: 'chakrapetch', estilo: 'font-weight:700' },
      texto: { familia: 'Public Sans', pilha: "'Public Sans', sans-serif", pesos: '100 a 900 (texto em 400 e 600)', pasta: 'publicsans', estilo: 'font-weight:400' },
      numeros: 'titulo',
      nota: 'Chakra Petch tem os cantos chanfrados de letreiro de painel e faz os números do odômetro; Public Sans, neutra e muito legível, faz o texto corrido.'
    },
    paleta: {
      claro: { fundo: '#f3f5f4', superficie: '#ffffff', texto: '#101418', textoSuave: '#41494f', acao: '#08703a', textoSobreAcao: '#ffffff', venceEmBreve: '#7f5200', vencido: '#b8140c', emDia: '#0a6a62', incompleto: '#555d63' },
      escuro: { fundo: NOITE, superficie: '#1a1f24', texto: GELO, textoSuave: '#a9b3af', acao: VERDE, textoSobreAcao: NOITE, venceEmBreve: AMBAR, vencido: VERMELHO, emDia: '#3fd8c4', incompleto: '#b3bcc2' },
      pares: [
        { rotulo: 'Verde-sinal sobre grafite (ícone, visor, última casa do odômetro)', modo: 'escuro', frente: VERDE, fundo: GRAFITE },
        { rotulo: 'Gelo sobre grafite (visor no modo claro, casinhas do odômetro)', modo: 'claro', frente: GELO, fundo: GRAFITE },
        { rotulo: 'Noite sobre verde-sinal (algarismo da última casa)', modo: 'escuro', frente: NOITE, fundo: VERDE },
        { rotulo: 'Âmbar sobre grafite (luz-espia "vence em breve" no visor)', modo: 'claro', frente: AMBAR, fundo: GRAFITE },
        { rotulo: 'Vermelho-alerta sobre grafite (luz-espia "vencido" no visor)', modo: 'claro', frente: VERMELHO, fundo: GRAFITE },
        { rotulo: 'Branco sobre "vencido" (selo cheio, modo claro)', modo: 'claro', frente: '#ffffff', fundo: '#b8140c' },
        { rotulo: 'Noite sobre "vencido" (selo cheio, modo escuro)', modo: 'escuro', frente: NOITE, fundo: VERMELHO }
      ]
    },
    marca: { fundoClaro: '#f3f5f4', fundoEscuro: NOITE, monoTinta: '#101418', monoFundo: '#ffffff' },
    simbolos: {
      icone: ICONE,
      logoH: { viewBox: '0 0 760 170', svg: logoH({ texto: '#101418', sub: '#41494f', casa: GRAFITE, digito: GELO }) },
      logoHEscuro: { viewBox: '0 0 760 170', svg: logoH({ texto: GELO, sub: '#a9b3af', casa: CINZA, digito: GELO }) },
      logoV: { viewBox: '0 0 400 360', svg: logoV({ texto: '#101418', sub: '#41494f', casa: GRAFITE, digito: GELO }) },
      logoVEscuro: { viewBox: '0 0 400 360', svg: logoV({ texto: GELO, sub: '#a9b3af', casa: CINZA, digito: GELO }) },
      logoHMono: { viewBox: '0 0 760 170', svg: logoH({ texto: 'currentColor', sub: 'currentColor', mono: true }) },
      logoVMono: { viewBox: '0 0 400 360', svg: logoV({ texto: 'currentColor', sub: 'currentColor', mono: true }) },
      extras: {
        jipe: { viewBox: '0 0 320 200', svg: jipe('currentColor', 'var(--d09-fundo-picto, #15191d)') },
        picape: { viewBox: '0 0 400 200', svg: picape('currentColor', 'var(--d09-fundo-picto, #15191d)') },
        'e-breve': { viewBox: '0 0 24 24', svg: EST.emBreve },
        'e-vencido': { viewBox: '0 0 24 24', svg: EST.vencido },
        'e-dia': { viewBox: '0 0 24 24', svg: EST.emDia },
        'e-incompleto': { viewBox: '0 0 24 24', svg: EST.incompleto },
        espia: { viewBox: '0 0 24 24', svg: EST.espia }
      }
    },
    originalidade: {
      notas: 'O pictograma é uma caixa alta com faixa de janela, rack e duas rodas de garras: nenhuma grade, farol, emblema ou silhueta de modelo. O logotipo é só letra e números; o odômetro mostra o km de exemplo, não um painel de fábrica.'
    }
  });
})();
