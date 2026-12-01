/* Direção 07 · Patch de Expedição. Registro da marca: lido pela página da direção, pela página inicial e pela comparação.
   Regras: só chama Identidade.registrar (nada de mexer no DOM aqui); todo id interno de SVG começa com "d07-";
   cores em #rrggbb; nada de imagem externa, foto ou fonte de fora. */
(function () {
  var CAQUI = '#c9b27c', CAQUI_ESC = '#a8925f', CREME = '#f3ead6', TIJOLO = '#9b3a22', NOITE = '#1f2c4d',
      LINHA = '#22201b', VIDRO = '#3f5f8f', ACO = '#8d9097', PNEU = '#2b2a28', LAMA = '#6b4a2b';

  /* Cores do desenho. A versão "uma cor" troca tudo por traço em currentColor. */
  var COR = { linha: LINHA, corpo: CAQUI, corpo2: CAQUI_ESC, vidro: VIDRO, brilho: CREME, olho: CREME, pupila: NOITE, boca: NOITE, dente: CAQUI_ESC, lingua: TIJOLO, aco: ACO, pneu: PNEU, garra: '#5a5853', sombra: 'url(#d07-hachura)', chao: LINHA };
  var MONO = { linha: 'currentColor', corpo: 'none', corpo2: 'none', vidro: 'currentColor', brilho: 'none', olho: 'none', pupila: 'currentColor', boca: 'currentColor', dente: 'none', lingua: 'none', aco: 'none', pneu: 'currentColor', garra: 'none', sombra: 'none', chao: 'none' };

  function tr(c, w) { return ' stroke="' + c.linha + '" stroke-width="' + (w || 6) + '" stroke-linejoin="round" stroke-linecap="round"'; }

  /* ---------- A Bruta de frente (400 x 360), com expressão ---------- */
  function frente(expr, c) {
    c = c || COR;
    var s = '';
    s += '<ellipse cx="200" cy="348" rx="170" ry="10" fill="' + c.chao + '" opacity=".18"/>';
    /* pneus de garras (blocos simples) */
    [62, 274].forEach(function (x) {
      s += '<rect x="' + x + '" y="270" width="64" height="76" rx="18" fill="' + c.pneu + '"' + tr(c) + '/>';
      s += '<g fill="' + c.garra + '"><rect x="' + (x + 8) + '" y="300" width="22" height="7" rx="2"/><rect x="' + (x + 34) + '" y="314" width="22" height="7" rx="2"/><rect x="' + (x + 8) + '" y="328" width="22" height="7" rx="2"/></g>';
    });
    /* rack com estepe */
    s += '<ellipse cx="200" cy="30" rx="62" ry="14" fill="' + c.pneu + '"' + tr(c, 5) + '/><ellipse cx="200" cy="29" rx="26" ry="5" fill="' + c.aco + '"/>';
    s += '<rect x="110" y="40" width="180" height="10" rx="3" fill="' + c.linha + '"/><rect x="126" y="46" width="8" height="16" fill="' + c.linha + '"/><rect x="266" y="46" width="8" height="16" fill="' + c.linha + '"/>';
    /* cabine e para-brisa */
    s += '<path d="M96 138L118 60h164l22 78z" fill="' + c.corpo + '"' + tr(c) + '/>';
    s += '<path d="M114 128l17-56h138l17 56z" fill="' + c.vidro + '"' + tr(c, 4) + '/>';
    s += '<path d="M150 74h20l-26 52h-20z" fill="' + c.brilho + '" opacity=".35"/>';
    s += '<rect x="80" y="112" width="18" height="16" rx="3" fill="' + c.linha + '"/><rect x="302" y="112" width="18" height="16" rx="3" fill="' + c.linha + '"/>';
    /* snorkel */
    s += '<rect x="304" y="66" width="14" height="96" rx="5" fill="' + c.aco + '"' + tr(c, 4) + '/><rect x="296" y="54" width="30" height="16" rx="5" fill="' + c.aco + '"' + tr(c, 4) + '/>';
    /* para-lamas arredondados */
    s += '<path d="M58 200q-16 0-16 18v58h34v-76z" fill="' + c.corpo2 + '"' + tr(c) + '/><path d="M342 200q16 0 16 18v58h-34v-76z" fill="' + c.corpo2 + '"' + tr(c) + '/>';
    /* corpo */
    s += '<rect x="56" y="134" width="288" height="146" rx="36" fill="' + c.corpo + '"' + tr(c) + '/>';
    s += '<path d="M302 137h6q34 0 34 34v72q0 34-34 34h-6z" fill="' + c.sombra + '"/>';
    /* para-choque de aço com guincho */
    s += '<rect x="36" y="268" width="328" height="32" rx="10" fill="' + c.aco + '"' + tr(c) + '/>';
    s += '<rect x="176" y="274" width="48" height="20" rx="4" fill="' + c.pneu + '"/><circle cx="58" cy="284" r="4.5" fill="' + c.linha + '"/><circle cx="342" cy="284" r="4.5" fill="' + c.linha + '"/>';
    s += rosto(expr, c);
    return s;
  }

  /* olhos = faróis em cápsula; boca = a grade de barras horizontais */
  function rosto(expr, c) {
    var s = '', ol = [78, 238];
    ol.forEach(function (x) { s += '<rect x="' + x + '" y="160" width="84" height="50" rx="25" fill="' + c.olho + '"' + tr(c) + '/>'; });
    if (expr === 'comemorando') {
      s += '<path d="M98 194q22-22 44 0M258 194q22-22 44 0" fill="none" stroke="' + c.pupila + '" stroke-width="9" stroke-linecap="round"/>';
      s += '<path d="M84 140q36-16 72-2M244 138q36-14 72 2" fill="none"' + tr(c, 8) + '/>';
      s += '<path d="M136 214h128q-4 58-64 60-60-2-64-60z" fill="' + c.boca + '"' + tr(c) + '/>';
      s += '<rect x="142" y="219" width="116" height="7" rx="2" fill="' + c.dente + '"/>';
      s += '<path d="M168 256q32-16 64 0-10 15-32 15t-32-15z" fill="' + c.lingua + '"/>';
      s += '<g fill="' + (c === MONO ? 'currentColor' : TIJOLO) + '"><path d="M34 84l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"/><path d="M366 100l5 11 11 5-11 5-5 11-5-11-11-5 11-5z"/></g>';
      s += '<g fill="' + (c === MONO ? 'currentColor' : CREME) + '"' + (c === MONO ? '' : ' stroke="' + LINHA + '" stroke-width="3"') + '><path d="M28 190l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/><path d="M376 194l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/></g>';
    } else if (expr === 'alerta') {
      s += '<circle cx="120" cy="185" r="9" fill="' + c.pupila + '"/><circle cx="280" cy="185" r="9" fill="' + c.pupila + '"/>';
      s += '<path d="M86 140q34-22 70-6M244 134q36-16 70 6" fill="none"' + tr(c, 8) + '/>';
      s += '<rect x="170" y="222" width="60" height="24" rx="12" fill="' + c.boca + '"' + tr(c) + '/><rect x="178" y="231" width="44" height="6" rx="2" fill="' + c.dente + '"/>';
      s += '<circle cx="352" cy="74" r="24" fill="' + (c === MONO ? 'none' : TIJOLO) + '"' + tr(c, 5) + '/><rect x="348" y="58" width="8" height="20" rx="3" fill="' + (c === MONO ? 'currentColor' : CREME) + '"/><circle cx="352" cy="88" r="4.5" fill="' + (c === MONO ? 'currentColor' : CREME) + '"/>';
    } else if (expr === 'enlameada') {
      s += '<circle cx="124" cy="190" r="12" fill="' + c.pupila + '"/><circle cx="276" cy="186" r="12" fill="' + c.pupila + '"/>';
      s += '<path d="M78 186q42-14 84 0V178q0-18-25-18h-34q-25 0-25 18z" fill="' + (c === MONO ? 'currentColor' : LAMA) + '"/>';
      s += '<path d="M246 144q30-10 66 2" fill="none"' + tr(c, 8) + '/><path d="M84 148q30-8 70 0" fill="none"' + tr(c, 8) + '/>';
      s += '<path d="M146 226q54 26 108-8" fill="none" stroke="' + c.boca + '" stroke-width="10" stroke-linecap="round"/>';
      if (c !== MONO) {
        s += '<g fill="' + LAMA + '"><path d="M132 84q16-8 24 4 12-4 14 8t-12 12q-4 12-16 8-14 2-14-10-10-8 4-22z"/><path d="M262 232q14-10 26 0 14 2 12 14 6 12-8 16-10 10-22 0-16-4-8-30z"/>' +
          '<path d="M40 270h40v14q-6 10-12 2-4 14-12 4-8 6-10-6z"/><circle cx="96" cy="250" r="6"/><circle cx="312" cy="214" r="5"/><circle cx="214" cy="100" r="5"/>' +
          '<path d="M300 296q20-4 40 4v10q-6 6-12 0-6 10-14 2-8 4-14-4z"/></g>';
      }
    } else {
      s += '<circle cx="124" cy="187" r="12" fill="' + c.pupila + '"/><circle cx="276" cy="187" r="12" fill="' + c.pupila + '"/>';
      if (c !== MONO) s += '<circle cx="128" cy="182" r="4" fill="' + CREME + '"/><circle cx="280" cy="182" r="4" fill="' + CREME + '"/>';
      s += '<path d="M84 146h72M244 146h72" fill="none"' + tr(c, 8) + '/>';
      s += '<path d="M142 216h116q-4 38-58 40-54-2-58-40z" fill="' + c.boca + '"' + tr(c) + '/>';
      s += '<rect x="148" y="224" width="104" height="6" rx="2" fill="' + c.dente + '"/><rect x="156" y="236" width="88" height="6" rx="2" fill="' + c.dente + '"/>';
    }
    return s;
  }

  /* ---------- A Bruta de três quartos (420 x 340), sorrindo ---------- */
  function tresQuartos(c) {
    c = c || COR;
    var s = '<ellipse cx="220" cy="318" rx="186" ry="12" fill="' + c.chao + '" opacity=".18"/>';
    s += '<ellipse cx="344" cy="262" rx="30" ry="42" fill="' + c.pneu + '"' + tr(c) + '/><ellipse cx="346" cy="262" rx="12" ry="18" fill="' + c.aco + '"/>';
    s += '<ellipse cx="70" cy="296" rx="26" ry="32" fill="' + c.pneu + '"' + tr(c) + '/>';
    /* lateral */
    s += '<path d="M196 152l176-16q14 0 14 14l2 94q0 10-10 12l-174 20z" fill="' + c.corpo + '"' + tr(c) + '/>';
    s += '<path d="M200 232l186-18 2 30q0 10-10 12l-174 20z" fill="' + c.sombra + '"/>';
    s += '<path d="M202 156l24-70 120-10q10 0 14 8l18 52z" fill="' + c.corpo + '"' + tr(c) + '/>';
    s += '<path d="M222 144l14-48 46-4v48zM294 139V91l44-4 16 46z" fill="' + c.vidro + '"' + tr(c, 4) + '/>';
    s += '<path d="M200 258q38-46 78-6M312 244q30-40 62-8" fill="none" stroke="' + c.corpo2 + '" stroke-width="12" stroke-linecap="round"/>';
    /* rack com estepe */
    s += '<path d="M92 84l260-20" stroke="' + c.linha + '" stroke-width="9" stroke-linecap="round"/><path d="M112 84l2 12M222 76l3 12M338 66l4 12" stroke="' + c.linha + '" stroke-width="7"/>';
    s += '<ellipse cx="232" cy="58" rx="54" ry="14" fill="' + c.pneu + '"' + tr(c, 5) + '/><ellipse cx="232" cy="57" rx="24" ry="5" fill="' + c.aco + '"/>';
    /* frente */
    s += '<path d="M50 166l146-14 8 124-148 18q-10 0-10-10l-2-106q0-10 6-12z" fill="' + c.corpo + '"' + tr(c) + '/>';
    s += '<path d="M62 164l134-12 28-66-126 8z" fill="' + c.corpo + '"' + tr(c) + '/>';
    s += '<path d="M78 158l108-9 22-50-102 6z" fill="' + c.vidro + '"' + tr(c, 4) + '/><path d="M124 104h18l-30 50-16 1z" fill="' + c.brilho + '" opacity=".35"/>';
    /* snorkel */
    s += '<path d="M212 226l18-140" stroke="' + c.linha + '" stroke-width="14" stroke-linecap="round"/><path d="M212 226l18-140" stroke="' + (c === MONO ? 'none' : ACO) + '" stroke-width="6" stroke-linecap="round"/><rect x="218" y="74" width="28" height="16" rx="5" fill="' + c.aco + '"' + tr(c, 4) + ' transform="rotate(-6 232 82)"/>';
    /* olhos-faróis e boca-grade */
    s += '<rect x="60" y="180" width="56" height="38" rx="19" fill="' + c.olho + '"' + tr(c) + '/><rect x="128" y="174" width="56" height="38" rx="19" fill="' + c.olho + '"' + tr(c) + '/>';
    s += '<circle cx="92" cy="200" r="10" fill="' + c.pupila + '"/><circle cx="160" cy="194" r="10" fill="' + c.pupila + '"/>';
    if (c !== MONO) s += '<circle cx="95" cy="196" r="3.5" fill="' + CREME + '"/><circle cx="163" cy="190" r="3.5" fill="' + CREME + '"/>';
    s += '<path d="M64 170q26-12 50-4M132 164q26-12 50-4" fill="none"' + tr(c, 7) + '/>';
    s += '<path d="M84 228l92-8q-4 32-46 35-40 2-46-27z" fill="' + c.boca + '"' + tr(c, 5) + '/><path d="M90 234l80-7v5l-80 7z" fill="' + c.dente + '"/>';
    /* para-choque e roda da frente */
    s += '<path d="M36 266l170-16 2 26-168 18q-6 0-6-6z" fill="' + c.aco + '"' + tr(c) + '/><circle cx="52" cy="276" r="4" fill="' + c.linha + '"/><circle cx="190" cy="262" r="4" fill="' + c.linha + '"/>';
    s += '<ellipse cx="238" cy="282" rx="36" ry="46" fill="' + c.pneu + '"' + tr(c) + '/><ellipse cx="238" cy="282" rx="28" ry="38" fill="none" stroke="' + c.garra + '" stroke-width="8" stroke-dasharray="9 7"/><ellipse cx="240" cy="282" rx="14" ry="20" fill="' + c.aco + '"/>';
    return s;
  }

  /* ---------- Perfis em traço de emblema (picape e jipe curto), com um olho no farol ---------- */
  function rodaPerfil(cx, cy) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="30" fill="' + PNEU + '" stroke="' + LINHA + '" stroke-width="5"/><circle cx="' + cx + '" cy="' + cy + '" r="23" fill="none" stroke="#5a5853" stroke-width="7" stroke-dasharray="7 5"/><circle cx="' + cx + '" cy="' + cy + '" r="11" fill="' + ACO + '" stroke="' + LINHA + '" stroke-width="3"/>';
  }
  var olhoPerfil = '<rect x="268" y="96" width="26" height="20" rx="10" fill="' + CREME + '" stroke="' + LINHA + '" stroke-width="4"/><circle cx="284" cy="106" r="5" fill="' + NOITE + '"/><path d="M268 90q12-6 24-2" fill="none" stroke="' + LINHA + '" stroke-width="4" stroke-linecap="round"/>';
  var picape = '<ellipse cx="160" cy="180" rx="150" ry="7" fill="' + LINHA + '" opacity=".18"/>' +
    '<path d="M22 96h116V58q2-8 10-8h52l26 38 62 4q12 2 12 14v30h-22a38 38 0 0 0-76 0h-84a38 38 0 0 0-76 0H22z" fill="' + CAQUI + '" stroke="' + LINHA + '" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M24 118h276v18h-22a38 38 0 0 0-76 0h-84a38 38 0 0 0-76 0H24z" fill="url(#d07-hachura)"/>' +
    '<path d="M150 58h44l18 30h-62z" fill="' + VIDRO + '" stroke="' + LINHA + '" stroke-width="4" stroke-linejoin="round"/>' +
    '<circle cx="80" cy="78" r="17" fill="' + PNEU + '" stroke="' + LINHA + '" stroke-width="4"/><circle cx="80" cy="78" r="7" fill="' + ACO + '"/>' +
    '<path d="M144 42h62M228 90V48l8-12" fill="none" stroke="' + LINHA + '" stroke-width="7" stroke-linecap="round"/>' +
    '<rect x="294" y="112" width="16" height="24" rx="3" fill="' + ACO + '" stroke="' + LINHA + '" stroke-width="4"/>' + olhoPerfil +
    rodaPerfil(80, 146) + rodaPerfil(240, 146);
  var jipe = '<ellipse cx="160" cy="180" rx="150" ry="7" fill="' + LINHA + '" opacity=".18"/>' +
    '<path d="M44 136V70q0-18 18-18h130l24 38 58 4q14 2 14 14v28h-20a38 38 0 0 0-76 0h-58a38 38 0 0 0-76 0z" fill="' + CAQUI + '" stroke="' + LINHA + '" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M46 118h242v18h-20a38 38 0 0 0-76 0h-58a38 38 0 0 0-76 0H46z" fill="url(#d07-hachura)"/>' +
    '<path d="M58 62h48v28H58zM120 62h64l17 28h-81z" fill="' + VIDRO + '" stroke="' + LINHA + '" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M54 42h144" stroke="' + LINHA + '" stroke-width="7" stroke-linecap="round"/><ellipse cx="124" cy="34" rx="44" ry="9" fill="' + PNEU + '" stroke="' + LINHA + '" stroke-width="4"/>' +
    '<path d="M222 92V50l8-12" fill="none" stroke="' + LINHA + '" stroke-width="7" stroke-linecap="round"/>' +
    '<rect x="284" y="112" width="16" height="24" rx="3" fill="' + ACO + '" stroke="' + LINHA + '" stroke-width="4"/>' +
    olhoPerfil.replace(/x="268"/, 'x="258"').replace(/cx="284"/, 'cx="274"').replace('M268 90', 'M258 90') +
    rodaPerfil(90, 146) + rodaPerfil(230, 146);

  /* ---------- O patch: borda costurada, céu, serra, a Bruta de três quartos e a faixa ---------- */
  function patch(mono) {
    var L = mono ? 'currentColor' : LINHA;
    var s = '';
    if (!mono) {
      s += '<circle cx="512" cy="512" r="474" fill="' + TIJOLO + '" stroke="' + LINHA + '" stroke-width="10"/>';
      s += '<circle cx="512" cy="512" r="446" fill="none" stroke="' + CREME + '" stroke-width="8" stroke-dasharray="26 16"/>';
      s += '<circle cx="512" cy="512" r="414" fill="' + NOITE + '" stroke="' + LINHA + '" stroke-width="10"/>';
      s += '<g clip-path="url(#d07-ceu)">';
      s += '<g fill="' + CREME + '"><circle cx="300" cy="250" r="7"/><circle cx="700" cy="220" r="6"/><circle cx="780" cy="330" r="5"/><circle cx="230" cy="380" r="5"/><circle cx="620" cy="160" r="5"/></g>';
      s += '<path d="M80 660L290 400l90 100 140-190 170 220 90-90 180 220z" fill="' + CAQUI_ESC + '" stroke="' + LINHA + '" stroke-width="10" stroke-linejoin="round"/>';
      s += '<path d="M520 310l-62 84 34-8 28 30 26-38 40 10z" fill="' + CREME + '" stroke="' + LINHA + '" stroke-width="6" stroke-linejoin="round"/>';
      s += '<path d="M520 310l170 220-110 0z" fill="url(#d07-hachura)"/>';
      s += '<rect x="0" y="640" width="1024" height="400" fill="' + CAQUI + '"/>';
      s += '</g>';
      s += '<circle cx="512" cy="512" r="414" fill="none" stroke="' + LINHA + '" stroke-width="10"/>';
    } else {
      s += '<circle cx="512" cy="512" r="470" fill="none" stroke="currentColor" stroke-width="16"/>';
      s += '<circle cx="512" cy="512" r="440" fill="none" stroke="currentColor" stroke-width="7" stroke-dasharray="26 16"/>';
      s += '<circle cx="512" cy="512" r="414" fill="none" stroke="currentColor" stroke-width="10"/>';
      s += '<path d="M120 640L290 400l90 100 140-190 170 220 90-90 140 160" fill="none" stroke="currentColor" stroke-width="10" stroke-linejoin="round"/>';
    }
    s += '<use href="#d07-' + (mono ? 'tresquartos-mono' : 'tresquartos') + '" x="120" y="236" width="784" height="635"/>';
    /* faixa */
    var faixaCor = mono ? 'none' : TIJOLO, faixaEsc = mono ? 'none' : '#6f2717';
    s += '<path d="M120 812l60-14 10 90-80 18 26-48z" fill="' + faixaEsc + '" stroke="' + L + '" stroke-width="10" stroke-linejoin="round"/>';
    s += '<path d="M904 812l-60-14-10 90 80 18-26-48z" fill="' + faixaEsc + '" stroke="' + L + '" stroke-width="10" stroke-linejoin="round"/>';
    s += '<path d="M170 786q342 66 684 0l-10 100q-332 62-664 0z" fill="' + faixaCor + '" stroke="' + L + '" stroke-width="10" stroke-linejoin="round"/>';
    s += '<text x="512" y="874" text-anchor="middle" font-family="Alfa Slab One" font-size="84" letter-spacing="8" fill="' + (mono ? 'currentColor' : CREME) + '">4X4</text>';
    return s;
  }

  var defs = '<defs><pattern id="d07-hachura" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="9" fill="' + LINHA + '" opacity=".55"/></pattern>' +
    '<clipPath id="d07-ceu"><circle cx="512" cy="512" r="410"/></clipPath></defs>';

  /* Logotipo: o patch e o nome numa faixa curva de letra slab. */
  function faixaNome(x1, x2, y, alt, curva, fs, cores, idCaminho) {
    var meio = (x1 + x2) / 2, larg = x2 - x1;
    var s = '';
    if (cores.faixa !== 'none') {
      s += '<path d="M' + (x1 - 26) + ' ' + (y + 12) + 'l40 -6 0 ' + alt + ' -40 6 14 -' + (alt / 2) + 'z" fill="' + cores.faixaEsc + '" stroke="' + cores.linha + '" stroke-width="4" stroke-linejoin="round"/>';
      s += '<path d="M' + (x2 + 26) + ' ' + (y + 12) + 'l-40 -6 0 ' + alt + ' 40 6 -14 -' + (alt / 2) + 'z" fill="' + cores.faixaEsc + '" stroke="' + cores.linha + '" stroke-width="4" stroke-linejoin="round"/>';
    } else {
      s += '<path d="M' + (x1 - 26) + ' ' + (y + 12) + 'l40 -6 0 ' + alt + ' -40 6 14 -' + (alt / 2) + 'zM' + (x2 + 26) + ' ' + (y + 12) + 'l-40 -6 0 ' + alt + ' 40 6 -14 -' + (alt / 2) + 'z" fill="none" stroke="' + cores.linha + '" stroke-width="4" stroke-linejoin="round"/>';
    }
    s += '<path d="M' + x1 + ' ' + y + 'Q' + meio + ' ' + (y - curva) + ' ' + x2 + ' ' + y + 'v' + alt + 'Q' + meio + ' ' + (y + alt - curva) + ' ' + x1 + ' ' + (y + alt) + 'z" fill="' + cores.faixa + '" stroke="' + cores.linha + '" stroke-width="4" stroke-linejoin="round"/>';
    s += '<path id="' + idCaminho + '" d="M' + (x1 + 10) + ' ' + (y + alt * 0.72) + 'Q' + meio + ' ' + (y + alt * 0.72 - curva) + ' ' + (x2 - 10) + ' ' + (y + alt * 0.72) + '" fill="none"/>';
    s += '<text font-family="Alfa Slab One" font-size="' + fs + '" fill="' + cores.texto + '" letter-spacing="1"><textPath href="#' + idCaminho + '" startOffset="50%" text-anchor="middle">DIÁRIO DA BRUTA</textPath></text>';
    return s;
  }
  function logoH(cores, mono, id) {
    return '<use href="#d07-' + (mono ? 'patch-mono' : 'patch') + '" x="0" y="4" width="152" height="152"/>' +
      faixaNome(196, 610, 36, 56, 18, 38, cores, id) +
      '<text x="403" y="136" text-anchor="middle" font-family="&quot;Source Sans 3&quot;" font-weight="700" font-size="22" letter-spacing="6" fill="' + cores.sub + '">MANUTENÇÃO 4X4</text>';
  }
  function logoV(cores, mono, id) {
    return '<use href="#d07-' + (mono ? 'patch-mono' : 'patch') + '" x="76" y="0" width="248" height="248"/>' +
      faixaNome(44, 356, 262, 50, 14, 26, cores, id) +
      '<text x="200" y="358" text-anchor="middle" font-family="&quot;Source Sans 3&quot;" font-weight="700" font-size="21" letter-spacing="5" fill="' + cores.sub + '">MANUTENÇÃO 4X4</text>';
  }
  var COR_LOGO = { faixa: TIJOLO, faixaEsc: '#6f2717', linha: LINHA, texto: CREME, sub: NOITE };
  var COR_LOGO_ESC = { faixa: TIJOLO, faixaEsc: '#6f2717', linha: LINHA, texto: CREME, sub: CREME };
  var COR_LOGO_MONO = { faixa: 'none', faixaEsc: 'none', linha: 'currentColor', texto: 'currentColor', sub: 'currentColor' };

  var icone = defs + '<rect width="1024" height="1024" fill="#7d6a44"/>' +
    '<g opacity=".25" stroke="#5c4d30" stroke-width="6"><path d="M-100 100l300-300M-100 300l500-500M-100 500l700-700M-100 700l900-900M-100 900l1100-1100M0 1024l1024-1024M200 1124l1024-1024M400 1124l824-824M600 1124l624-624M800 1124l424-424"/></g>' +
    '<use href="#d07-patch" width="1024" height="1024"/>';

  Identidade.registrar({
    id: 'd07',
    numero: 7,
    nome: 'Patch de Expedição',
    ideia: 'O patch bordado de expedição antiga, com a Bruta como mascote de emblema, sorrindo de três quartos na frente da serra.',
    diario: false,
    eixos: {
      tom: { posicao: 0.9, texto: 'Expedição e paisagem: a serra, o céu de acampamento e o patch costurado na jaqueta da viagem.' },
      traco: { posicao: 0.75, texto: 'Manual de bordado: contorno grosso, cor chapada, sombra em hachura e borda costurada.' },
      bruta: { posicao: 1, texto: 'Personagem: a Bruta é o mascote do emblema. Faróis são os olhos e a grade de barras é a boca.' },
      logo: { posicao: 1, texto: 'Símbolo mais tipografia: o patch redondo e o nome numa faixa curva de letra slab.' },
      epoca: { posicao: 0, texto: 'Clássico de emblema: patch de clube de expedição, faixa de fita e letra de cartaz antigo.' },
      cor: { posicao: 0.3, texto: 'Terrosa: caqui, vermelho-tijolo, creme e azul-noite, com o tijolo segurando a borda.' }
    },
    fontes: {
      titulo: { familia: 'Alfa Slab One', pilha: "'Alfa Slab One', serif", pesos: '400 (um peso, já bem pesado)', pasta: 'alfaslabone', estilo: 'font-weight:400' },
      texto: { familia: 'Source Sans 3', pilha: "'Source Sans 3', sans-serif", pesos: '200 a 900', pasta: 'sourcesans3', estilo: 'font-weight:400', estiloNumeros: 'font-weight:700' },
      numeros: 'texto',
      nota: 'Alfa Slab One fica para nomes, títulos e a faixa do emblema. Km, datas e textos vão em Source Sans 3, com algarismos de mesma largura; o odômetro grande usa Source Sans 3 em 700.'
    },
    paleta: {
      claro: { fundo: '#f3ead6', superficie: '#fbf6ea', texto: '#2a2219', textoSuave: '#544b3e', acao: NOITE, textoSobreAcao: '#fbf6ea', venceEmBreve: '#7a5300', vencido: '#a3271b', emDia: '#2f5b2b', incompleto: '#575249' },
      escuro: { fundo: '#141a2a', superficie: '#1e2638', texto: CREME, textoSuave: '#c5bca8', acao: '#e9b48a', textoSobreAcao: '#141a2a', venceEmBreve: '#e6bd62', vencido: '#f2937f', emDia: '#95cf8d', incompleto: '#c3bdb0' },
      pares: [
        { rotulo: 'Creme sobre tijolo (faixa do nome, etiqueta)', modo: 'claro', frente: CREME, fundo: TIJOLO },
        { rotulo: 'Creme sobre azul-noite (céu do patch, abertura)', modo: 'claro', frente: CREME, fundo: NOITE },
        { rotulo: 'Texto sobre caqui (balão e adesivo)', modo: 'claro', frente: '#2a2219', fundo: CAQUI },
        { rotulo: 'Etiqueta "vencido": creme sobre vermelho', modo: 'claro', frente: '#fbf6ea', fundo: '#a3271b' },
        { rotulo: 'Etiqueta "vencido" no escuro', modo: 'escuro', frente: '#141a2a', fundo: '#f2937f' }
      ]
    },
    marca: { fundoClaro: '#f3ead6', fundoEscuro: '#141a2a', monoTinta: '#2a2219', monoFundo: '#f3ead6' },
    simbolos: {
      icone: icone,
      logoH: { viewBox: '0 0 640 160', svg: logoH(COR_LOGO, false, 'd07-c-h') },
      logoV: { viewBox: '0 0 400 380', svg: logoV(COR_LOGO, false, 'd07-c-v') },
      logoHEscuro: { viewBox: '0 0 640 160', svg: logoH(COR_LOGO_ESC, false, 'd07-c-he') },
      logoVEscuro: { viewBox: '0 0 400 380', svg: logoV(COR_LOGO_ESC, false, 'd07-c-ve') },
      logoHMono: { viewBox: '0 0 640 160', svg: logoH(COR_LOGO_MONO, true, 'd07-c-hm') },
      logoVMono: { viewBox: '0 0 400 380', svg: logoV(COR_LOGO_MONO, true, 'd07-c-vm') },
      extras: {
        patch: { viewBox: '0 0 1024 1024', svg: patch(false) },
        'patch-mono': { viewBox: '0 0 1024 1024', svg: patch(true) },
        tresquartos: { viewBox: '0 0 420 340', svg: tresQuartos(COR) },
        'tresquartos-mono': { viewBox: '0 0 420 340', svg: tresQuartos(MONO) },
        'frente-neutra': { viewBox: '0 0 400 360', svg: frente('neutra') },
        'frente-comemorando': { viewBox: '0 0 400 360', svg: frente('comemorando') },
        'frente-alerta': { viewBox: '0 0 400 360', svg: frente('alerta') },
        'frente-enlameada': { viewBox: '0 0 400 360', svg: frente('enlameada') },
        picape: { viewBox: '0 0 320 190', svg: picape },
        jipe: { viewBox: '0 0 320 190', svg: jipe },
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
      notas: 'A Bruta mascote tem faróis em cápsula como olhos e a grade de barras horizontais como boca; não tem cílios, boca pintada, laço nem nenhum traço de gênero, e não tem braços. Rack com estepe, snorkel, para-lamas arredondados e para-choque de aço com guincho; nada de fendas verticais, faróis redondos nem emblema. O patch não imita emblema de clube, marca ou evento existente.'
    }
  });
})();
