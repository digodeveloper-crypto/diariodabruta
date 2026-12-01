/* Esqueleto comum das 10 direções de identidade do Diário da Bruta.
   Cada direção registra a sua marca em dNN/marca.js com Identidade.registrar({...}).
   Este arquivo desenha, do mesmo jeito para todas, as partes que precisam ser comparáveis:
   títulos das seções, eixos, logotipos, ícones, celular simulado, paleta com contraste medido,
   tipografia, checagem de originalidade, navegação, miniaturas e comparação.
   Funciona sem internet e abrindo o arquivo direto do disco. */
(function () {
  'use strict';

  var DIRECOES = [
    { id: 'd01', numero: 1, nome: 'Rastro', arquivo: 'd01-rastro.html' },
    { id: 'd02', numero: 2, nome: 'Caderno de Bordo', arquivo: 'd02-caderno-de-bordo.html' },
    { id: 'd03', numero: 3, nome: 'Carimbo de Revisão', arquivo: 'd03-carimbo-de-revisao.html' },
    { id: 'd04', numero: 4, nome: 'Bruta de Frente', arquivo: 'd04-bruta-de-frente.html' },
    { id: 'd05', numero: 5, nome: 'Curva de Nível', arquivo: 'd05-curva-de-nivel.html' },
    { id: 'd06', numero: 6, nome: 'Estêncil', arquivo: 'd06-estencil.html' },
    { id: 'd07', numero: 7, nome: 'Patch de Expedição', arquivo: 'd07-patch-de-expedicao.html' },
    { id: 'd08', numero: 8, nome: 'Rabisco na Margem', arquivo: 'd08-rabisco-na-margem.html' },
    { id: 'd09', numero: 9, nome: 'Painel', arquivo: 'd09-painel.html' },
    { id: 'd10', numero: 10, nome: 'Planta Técnica', arquivo: 'd10-planta-tecnica.html' }
  ];

  /* Os itens do pedido, na ordem do pedido. O título vem daqui para ser igual nas 10 páginas. */
  var IDT = {
    '01': { titulo: 'Ideia central', pede: 'Desenho original e distinto das outras nove. Uma linha dizendo a ideia central.' },
    '02': { titulo: 'Logotipo completo', pede: 'Versão horizontal, versão empilhada, e em uma cor só (positivo e negativo).' },
    '03': { titulo: 'Ícone do app', pede: 'Em 1024, 180 e 48 px, lado a lado, em fundo claro e escuro.' },
    '04': { titulo: 'Reconhecível como 4x4 no tamanho do ícone', pede: 'O ícone de 48 px numa tela de celular simulada, entre outros ícones genéricos inventados.' },
    '05': { titulo: 'Paleta com função', pede: 'Fundo, texto, ação, "vence em breve", "vencido", "em dia" e "incompleto", em modo claro e escuro, com o contraste medido.' },
    '06': { titulo: 'Tipografia', pede: 'Família de título e de texto, com licença livre para app e web. Números grandes de km legíveis.' },
    '07': { titulo: 'A representação da Bruta', pede: 'Com personagem: 4 expressões (neutra, comemorando, em alerta, enlameada) e as vistas de frente e de três quartos. Sem personagem: como a voz aparece na tela (balão, cartão, assinatura).' },
    '08': { titulo: 'Aplicada nos usos reais', pede: 'Tela de abertura, tela inicial com um lembrete, um cartão de registro, cabeçalho do site, capa do relatório de venda e adesivo "oficina que confirma".' },
    '09': { titulo: 'A Bruta, O Bruto e apelido', pede: 'A mesma tela de lembrete nas três formas.' },
    '10': { titulo: 'Checagem de originalidade', pede: 'Declarar na página que a checagem foi feita.' }
  };

  var EIXOS = [
    { chave: 'tom', nome: 'Tom', de: 'oficina e ferramenta', ate: 'expedição e paisagem' },
    { chave: 'traco', nome: 'Traço', de: 'geométrico e mínimo', ate: 'manual, de caderno e carimbo' },
    { chave: 'bruta', nome: 'A Bruta', de: 'só no nome e na voz', ate: 'personagem desenhada' },
    { chave: 'logo', nome: 'Logotipo', de: 'só tipografia', ate: 'símbolo mais tipografia' },
    { chave: 'epoca', nome: 'Época', de: 'clássico, de emblema', ate: 'atual, de aplicativo' },
    { chave: 'cor', nome: 'Cor', de: 'terrosa e sóbria', ate: 'viva e de alto contraste' }
  ];

  /* Textos de exemplo, iguais nas 10 direções (seguem os exemplos do pedido e do PRD). */
  var TEXTOS = {
    marca: 'Diário da Bruta',
    subtitulo: 'Manutenção 4x4',
    lembrete: 'Faz 38 mil km que ninguém olha meu diferencial traseiro.',
    checklist: 'Antes de me levar para a lama, confere isso aqui.',
    odometro: '126.450 km',
    formas: [
      { chave: 'a', rotulo: '"A Bruta"', nome: 'A Bruta', curto: 'Bruta', pronta: 'Tô quase pronta pra trilha.' },
      { chave: 'o', rotulo: '"O Bruto"', nome: 'O Bruto', curto: 'Bruto', pronta: 'Tô quase pronto pra trilha.' },
      { chave: 'apelido', rotulo: 'Apelido livre ("Tatu")', nome: 'Tatu', curto: 'Tatu', pronta: 'Quase tudo certo pra trilha.' }
    ]
  };

  var registro = {};

  function registrar(d) {
    if (!d || !d.id) throw new Error('Identidade.registrar: falta o id da direção.');
    registro[d.id] = d;
  }

  /* ---------- utilidades ---------- */

  function el(tag, atributos, filhos) {
    var n = document.createElement(tag);
    if (atributos) {
      Object.keys(atributos).forEach(function (k) {
        if (k === 'html') n.innerHTML = atributos[k];
        else if (k === 'texto') n.textContent = atributos[k];
        else if (k === 'estilo') n.setAttribute('style', atributos[k]);
        else n.setAttribute(k, atributos[k]);
      });
    }
    (filhos || []).forEach(function (f) { if (f) n.appendChild(typeof f === 'string' ? document.createTextNode(f) : f); });
    return n;
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  function hexParaRgb(hex) {
    var h = String(hex).trim().replace('#', '');
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    if (!/^[0-9a-fA-F]{6}$/.test(h)) throw new Error('Cor inválida: ' + hex + ' (use #rrggbb).');
    return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); });
  }

  function luminancia(hex) {
    var c = hexParaRgb(hex).map(function (v) {
      v = v / 255;
      return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }

  /* Razão de contraste da WCAG 2.2, calculada a partir dos valores das cores. */
  function contraste(a, b) {
    var la = luminancia(a), lb = luminancia(b);
    var r = (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
    return Math.floor(r * 100) / 100;
  }

  function selo(r) {
    if (r >= 7) return '<span class="pg-selo aaa">AAA</span>';
    if (r >= 4.5) return '<span class="pg-selo aa">AA</span>';
    if (r >= 3) return '<span class="pg-selo grande">só texto grande</span>';
    return '<span class="pg-selo falha">falha</span>';
  }

  function svgUse(simbolo, viewBox, extra) {
    return '<svg viewBox="' + viewBox + '" ' + (extra || '') + ' aria-hidden="true" focusable="false"><use href="#' + simbolo + '"/></svg>';
  }

  function icone(d, px) {
    return '<span class="icone-app" style="width:' + px + 'px;height:' + px + 'px">' + svgUse(d.id + '-icone', '0 0 1024 1024') + '</span>';
  }

  /* Logotipo: tipo = 'logoH' | 'logoV' | 'logoHMono' | 'logoVMono', modo = 'claro' | 'escuro' */
  function logo(d, tipo, modo, altura) {
    var s = d.simbolos;
    var chave = tipo;
    if (modo === 'escuro' && (tipo === 'logoH' || tipo === 'logoV') && s[tipo + 'Escuro']) chave = tipo + 'Escuro';
    var item = s[chave];
    var vb = item.viewBox.split(/[\s,]+/).map(Number);
    var h = altura || 80;
    var w = Math.round(h * vb[2] / vb[3]);
    return '<svg viewBox="' + item.viewBox + '" width="' + w + '" height="' + h + '" role="img" aria-label="Logotipo ' + esc(d.nome) + '" style="max-width:100%;height:auto"><use href="#' + d.id + '-' + chave + '"/></svg>';
  }

  /* Monta o sprite com os símbolos de todas as direções registradas. */
  function montarSprite() {
    if (document.getElementById('sprite-identidade')) return;
    var partes = [];
    Object.keys(registro).forEach(function (id) {
      var d = registro[id], s = d.simbolos || {};
      partes.push('<symbol id="' + id + '-icone" viewBox="0 0 1024 1024">' + s.icone + '</symbol>');
      ['logoH', 'logoV', 'logoHMono', 'logoVMono', 'logoHEscuro', 'logoVEscuro'].forEach(function (k) {
        if (s[k]) partes.push('<symbol id="' + id + '-' + k + '" viewBox="' + s[k].viewBox + '">' + s[k].svg + '</symbol>');
      });
      if (s.extras) Object.keys(s.extras).forEach(function (k) {
        partes.push('<symbol id="' + id + '-' + k + '" viewBox="' + s.extras[k].viewBox + '">' + s.extras[k].svg + '</symbol>');
      });
    });
    var div = document.createElement('div');
    div.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" id="sprite-identidade" class="sprite-identidade" aria-hidden="true">' + partes.join('') + '</svg>';
    document.body.insertBefore(div.firstChild, document.body.firstChild);
  }

  /* ---------- navegação ---------- */

  function nav(atual) {
    var i = DIRECOES.findIndex(function (x) { return x.id === atual; });
    var html = '<a class="pg-nav-titulo" href="index.html">Diário da Bruta · 10 direções</a>';
    if (i >= 0) {
      var d = DIRECOES[i];
      html += '<span class="pg-nav-onde">Direção ' + d.numero + ' de 10 · ' + esc(d.nome) + '</span>';
    }
    html += '<span class="pg-nav-mais">';
    if (i > 0) html += '<a href="' + DIRECOES[i - 1].arquivo + '">← anterior</a>';
    if (i >= 0 && i < DIRECOES.length - 1) html += '<a href="' + DIRECOES[i + 1].arquivo + '">próxima →</a>';
    html += '<a href="comparacao.html">Comparação</a><a href="avaliacao.html">Avaliação</a></span>';
    return el('nav', { class: 'pg-nav', 'aria-label': 'Navegação', html: html });
  }

  function rodape(atual) {
    var i = DIRECOES.findIndex(function (x) { return x.id === atual; });
    var html = '<a href="index.html">← Todas as direções</a>';
    if (i >= 0 && i < DIRECOES.length - 1) html += '<a href="' + DIRECOES[i + 1].arquivo + '">Direção ' + DIRECOES[i + 1].numero + ': ' + esc(DIRECOES[i + 1].nome) + ' →</a>';
    else if (i === DIRECOES.length - 1) html += '<a href="comparacao.html">Comparação →</a>';
    return el('footer', { class: 'pg-rodape', html: html });
  }

  /* ---------- seções desenhadas pelo esqueleto ---------- */

  function renderEixos(alvo, d) {
    var html = '<p class="pg-ideia">' + esc(d.ideia) + '</p><ul class="pg-eixos">';
    EIXOS.forEach(function (e) {
      var v = d.eixos[e.chave];
      html += '<li><b>' + e.nome + '</b>' + esc(v.texto) +
        '<div class="pg-eixo-barra" aria-hidden="true"><span class="pg-eixo-ponto" style="left:' + (v.posicao * 100) + '%"></span></div>' +
        '<div class="pg-eixo-pontas"><span>' + e.de + '</span><span>' + e.ate + '</span></div></li>';
    });
    html += '</ul>';
    alvo.innerHTML = html;
  }

  function renderLogos(alvo, d) {
    var p = d.paleta, m = d.marca || {};
    var fc = m.fundoClaro || p.claro.fundo, fe = m.fundoEscuro || p.escuro.fundo;
    var mono = m.monoTinta || '#111111', monoFundo = m.monoFundo || '#ffffff';
    var cartoes = [
      ['logoH', 'claro', fc, null, 'Horizontal · cor · fundo claro'],
      ['logoH', 'escuro', fe, null, 'Horizontal · cor · fundo escuro'],
      ['logoV', 'claro', fc, null, 'Empilhada · cor · fundo claro'],
      ['logoV', 'escuro', fe, null, 'Empilhada · cor · fundo escuro'],
      ['logoHMono', 'claro', monoFundo, mono, 'Horizontal · uma cor · positivo'],
      ['logoHMono', 'escuro', mono, monoFundo, 'Horizontal · uma cor · negativo'],
      ['logoVMono', 'claro', monoFundo, mono, 'Empilhada · uma cor · positivo'],
      ['logoVMono', 'escuro', mono, monoFundo, 'Empilhada · uma cor · negativo']
    ];
    var html = '<div class="pg-grade-larga">';
    cartoes.forEach(function (c) {
      var vertical = c[0].indexOf('logoV') === 0;
      html += '<figure class="pg-cartao" style="margin:0"><div class="pg-cartao-arte" style="background:' + c[2] + (c[3] ? ';color:' + c[3] : '') + ';min-height:' + (vertical ? 220 : 150) + 'px">' +
        logo(d, c[0], c[1], vertical ? 170 : 72) + '</div><figcaption class="pg-cartao-rotulo">' + c[4] + '</figcaption></figure>';
    });
    html += '</div>';
    alvo.innerHTML = html;
  }

  function renderIcones(alvo, d) {
    var html = '';
    [['claro', 'Fundo claro'], ['escuro', 'Fundo escuro']].forEach(function (f) {
      html += '<h3 class="pg-sub">' + f[1] + '</h3><div class="pg-icones-fundo ' + f[0] + '">' +
        '<button type="button" class="pg-icone-1024" data-real="' + d.id + '" title="Abrir em 1024 px reais">' + icone(d, 256) + '<span>1024 px (mostrado a 1/4; toque para ver em tamanho real)</span></button>' +
        '<div class="pg-icone-item">' + icone(d, 180) + '<span>180 px</span></div>' +
        '<div class="pg-icone-item">' + icone(d, 48) + '<span>48 px</span></div></div>';
    });
    html += '<p class="pg-legenda">Tamanhos em px de tela (px de CSS). O canto arredondado é a máscara do sistema; a arte de 1024 é quadrada e cheia até a borda.</p>';
    alvo.innerHTML = html;
    alvo.querySelectorAll('[data-real]').forEach(function (b) {
      b.addEventListener('click', function () {
        var camada = el('div', { class: 'pg-real', role: 'dialog', 'aria-label': 'Ícone em 1024 px', html: '<div class="pg-real-dentro"><p>Ícone em 1024 × 1024 px reais. Clique em qualquer lugar para fechar.</p>' + icone(d, 1024) + '</div>' });
        camada.addEventListener('click', function () { camada.remove(); });
        document.body.appendChild(camada);
      });
    });
  }

  /* Ícones genéricos inventados para a tela de celular simulada. Cores e símbolos próprios deste teste:
     não copiam o conjunto nem nenhum ícone característico de sistema de celular ou de app real. */
  var GENERICOS = [
    ['Tempo', '<rect width="100" height="100" fill="#23395b"/><circle cx="68" cy="30" r="11" fill="#f4a261"/><g fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M20 52q8-8 16 0t16 0 16 0 12 0"/><path d="M20 70q8-8 16 0t16 0 16 0 12 0"/></g>'],
    ['Contas', '<rect width="100" height="100" fill="#e6e0f3"/><g fill="#4b2e83"><rect x="22" y="30" width="24" height="7" rx="3"/><rect x="30.5" y="21.5" width="7" height="24" rx="3"/><rect x="56" y="26" width="24" height="7" rx="3"/><rect x="56" y="36" width="24" height="7" rx="3"/><rect x="22" y="62" width="24" height="7" rx="3"/><rect x="56" y="62" width="24" height="7" rx="3"/><circle cx="68" cy="54" r="4"/><circle cx="68" cy="77" r="4"/></g>'],
    ['Câmera', '<rect width="100" height="100" fill="#ff6f59"/><g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M22 38V24h14M64 24h14v14M78 62v14H64M36 76H22V62"/></g><circle cx="50" cy="50" r="9" fill="#fff"/>'],
    ['Notas', '<rect width="100" height="100" fill="#2e7d6b"/><path d="M28 18h32l14 14v50H28z" fill="#fff"/><path d="M60 18v14h14z" fill="#bfe3d6"/><rect x="36" y="44" width="28" height="5" rx="2.5" fill="#2e7d6b"/><rect x="36" y="56" width="20" height="5" rx="2.5" fill="#2e7d6b"/>'],
    ['Meu Diário', '<rect width="100" height="100" fill="#8e3b6b"/><rect x="28" y="20" width="44" height="60" rx="6" fill="#fde7f1"/><rect x="28" y="20" width="9" height="60" fill="#e4b3cb"/><rect x="45" y="50" width="18" height="15" rx="3" fill="#8e3b6b"/><path d="M48 50v-5a6 6 0 0 1 12 0v5" stroke="#8e3b6b" stroke-width="3.5" fill="none"/>'],
    ['Mapa', '<rect width="100" height="100" fill="#cfe8d5"/><path d="M-5 70L105 30" stroke="#fff" stroke-width="12"/><path d="M30 -5L60 105" stroke="#fff" stroke-width="9"/><circle cx="66" cy="40" r="10" fill="#1d3557"/><circle cx="66" cy="40" r="4" fill="#cfe8d5"/>'],
    ['Música', '<rect width="100" height="100" fill="#ffd23f"/><g fill="#3a2e05"><rect x="22" y="44" width="10" height="34" rx="5"/><rect x="38" y="24" width="10" height="54" rx="5"/><rect x="54" y="36" width="10" height="42" rx="5"/><rect x="70" y="52" width="10" height="26" rx="5"/></g>'],
    ['Cronômetro', '<rect width="100" height="100" fill="#a8dadc"/><path d="M32 20h36M32 80h36" stroke="#1d3557" stroke-width="7" stroke-linecap="round"/><path d="M36 22q0 18 14 28q-14 10-14 28h28q0-18-14-28q14-10 14-28z" fill="#1d3557"/><path d="M42 72q4-8 8-10q4 2 8 10z" fill="#f1c453"/>'],
    ['Cofre', '<rect width="100" height="100" fill="#14213d"/><g fill="#fca311"><ellipse cx="50" cy="70" rx="24" ry="8"/><rect x="26" y="58" width="48" height="12"/><ellipse cx="50" cy="58" rx="24" ry="8" fill="#ffc65c"/><ellipse cx="50" cy="46" rx="24" ry="8"/><rect x="26" y="34" width="48" height="12"/><ellipse cx="50" cy="34" rx="24" ry="8" fill="#ffc65c"/></g>'],
    ['Agenda', '<rect width="100" height="100" fill="#f4a261"/><g fill="#fff"><circle cx="30" cy="30" r="7"/><circle cx="50" cy="30" r="7"/><circle cx="70" cy="30" r="7"/><circle cx="30" cy="50" r="7"/><circle cx="70" cy="50" r="7"/><circle cx="30" cy="70" r="7"/><circle cx="50" cy="70" r="7"/><circle cx="70" cy="70" r="7"/></g><circle cx="50" cy="50" r="9" fill="#6b2d0c"/>'],
    ['Livros', '<rect width="100" height="100" fill="#f1ead8"/><rect x="18" y="64" width="64" height="14" rx="3" fill="#264653"/><rect x="24" y="48" width="56" height="14" rx="3" fill="#e9c46a"/><rect x="20" y="32" width="58" height="14" rx="3" fill="#2a9d8f"/><rect x="28" y="20" width="44" height="10" rx="3" fill="#e76f51"/>'],
    ['Conversa', '<rect width="100" height="100" fill="#9b5de5"/><rect x="16" y="22" width="48" height="34" rx="12" fill="#fff"/><rect x="38" y="44" width="46" height="32" rx="12" fill="#dcc8f7"/><path d="M70 74l8 10v-12z" fill="#dcc8f7"/>'],
    ['Lanterna', '<rect width="100" height="100" fill="#3d405b"/><circle cx="50" cy="50" r="14" fill="#ffd166"/><g stroke="#ffd166" stroke-width="6" stroke-linecap="round"><path d="M50 18v8M50 74v8M18 50h8M74 50h8M27 27l6 6M67 67l6 6M27 73l6-6M67 33l6-6"/></g>'],
    ['Rádio', '<rect width="100" height="100" fill="#bc6c25"/><path d="M50 40L38 82h24z" fill="#fff"/><circle cx="50" cy="36" r="7" fill="#fff"/><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M34 24a20 20 0 0 0 0 24M66 24a20 20 0 0 1 0 24M24 16a32 32 0 0 0 0 40M76 16a32 32 0 0 1 0 40"/></g>'],
    ['Ajustes', '<rect width="100" height="100" fill="#2a9d8f"/><g stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M22 32h56M22 50h56M22 68h56"/></g><g fill="#264653" stroke="#fff" stroke-width="4"><circle cx="38" cy="32" r="7"/><circle cx="64" cy="50" r="7"/><circle cx="44" cy="68" r="7"/></g>']
  ];
  var DOCK = [
    ['Ligar', '<rect width="100" height="100" fill="#ef476f"/><g fill="#fff"><circle cx="34" cy="28" r="6"/><circle cx="50" cy="28" r="6"/><circle cx="66" cy="28" r="6"/><circle cx="34" cy="44" r="6"/><circle cx="50" cy="44" r="6"/><circle cx="66" cy="44" r="6"/><circle cx="34" cy="60" r="6"/><circle cx="50" cy="60" r="6"/><circle cx="66" cy="60" r="6"/><circle cx="50" cy="76" r="6"/></g>'],
    ['Internet', '<rect width="100" height="100" fill="#06a77d"/><g fill="none" stroke="#fff" stroke-width="5"><circle cx="50" cy="50" r="28"/><ellipse cx="50" cy="50" rx="12" ry="28"/><path d="M22 50h56"/></g>'],
    ['Entrada', '<rect width="100" height="100" fill="#118ab2"/><path d="M20 50l10-26h40l10 26v24H20z" fill="#fff"/><path d="M20 52h18l5 9h14l5-9h18" fill="none" stroke="#118ab2" stroke-width="5" stroke-linejoin="round"/>'],
    ['Retratos', '<rect width="100" height="100" fill="#ffb4a2"/><rect x="24" y="18" width="52" height="64" rx="3" fill="#fff"/><rect x="31" y="25" width="38" height="38" fill="#6d597a"/><circle cx="50" cy="44" r="8" fill="#ffb4a2"/>']
  ];
  var POSICAO_DIRECAO = 9; /* mesma posição nas 10 direções: 3ª linha, 2ª coluna */

  function appGenerico(par) {
    return '<div class="pg-app"><span class="icone-app" style="width:48px;height:48px"><svg viewBox="0 0 100 100" aria-hidden="true">' + par[1] + '</svg></span><span>' + par[0] + '</span></div>';
  }

  function celular(d, modo, semNomes) {
    var apps = GENERICOS.slice();
    var html = '';
    for (var i = 0; i < 16; i++) {
      if (i === POSICAO_DIRECAO) html += '<div class="pg-app">' + icone(d, 48) + '<span>Diário da Bruta</span></div>';
      else html += appGenerico(apps.shift());
    }
    var dock = DOCK.map(function (p) { return '<span class="icone-app" style="width:48px;height:48px"><svg viewBox="0 0 100 100" aria-hidden="true">' + p[1] + '</svg></span>'; }).join('');
    return '<div class="pg-celular"><div class="pg-celular-tela ' + modo + (semNomes ? ' sem-nomes' : '') + '"><div class="pg-status"><span>9:41</span><span>4G ▮▮▮</span></div><div class="pg-grade-apps">' + html + '</div><div class="pg-dock">' + dock + '</div></div></div>';
  }

  function renderCelular(alvo, d) {
    alvo.innerHTML = '<div class="pg-celulares">' +
      '<div class="pg-celular-bloco">' + celular(d, 'claro', false) + '<p class="pg-legenda">Fundo claro, com os nomes dos apps.</p></div>' +
      '<div class="pg-celular-bloco">' + celular(d, 'escuro', true) + '<p class="pg-legenda">Fundo escuro, sem nomes: o ícone tem que dizer "veículo" sozinho.</p></div>' +
      '</div><p class="pg-legenda">O ícone da direção está na 3ª linha, 2ª coluna, em 48 px reais, igual nas 10 direções. Os outros 19 ícones são genéricos e inventados para este teste; o "Meu Diário" com cadeado faz o papel dos apps de diário pessoal que dominam a busca por "diário".</p>';
  }

  var PAPEIS = [
    ['fundo', 'Fundo', null],
    ['superficie', 'Superfície (cartões)', null],
    ['texto', 'Texto', 'fs'],
    ['textoSuave', 'Texto secundário', 'fs'],
    ['acao', 'Ação', 'fs'],
    ['textoSobreAcao', 'Texto sobre a ação', 'acao'],
    ['venceEmBreve', 'Vence em breve', 'fs'],
    ['vencido', 'Vencido', 'fs'],
    ['emDia', 'Em dia', 'fs'],
    ['incompleto', 'Incompleto', 'fs']
  ];

  var ICONES_ESTADO = {
    venceEmBreve: '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M10 5v5l3 2" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>',
    vencido: '<svg viewBox="0 0 20 20"><path d="M10 2l9 16H1z" fill="currentColor"/><path d="M10 8v4" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="10" cy="15" r="1.3" fill="#fff"/></svg>',
    emDia: '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="currentColor"/><path d="M5.5 10.5l3 3 6-6.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>',
    incompleto: '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-dasharray="3.2 2.6"/></svg>'
  };

  function celulaMedida(p, papel, ref) {
    if (!ref) return '<td class="pg-legenda">referência</td>';
    if (ref === 'acao') {
      var r0 = contraste(p[papel], p.acao);
      return '<td><span class="pg-medida">' + r0.toFixed(2) + ':1</span>' + selo(r0) + '<br><span class="pg-legenda">sobre a ação</span></td>';
    }
    var a = contraste(p[papel], p.fundo), b = contraste(p[papel], p.superficie);
    return '<td><span class="pg-medida">' + a.toFixed(2) + ':1</span>' + selo(a) + '<br><span class="pg-legenda">no fundo</span><br>' +
      '<span class="pg-medida">' + b.toFixed(2) + ':1</span>' + selo(b) + '<br><span class="pg-legenda">na superfície</span></td>';
  }

  function renderPaleta(alvo, d) {
    var c = d.paleta.claro, e = d.paleta.escuro;
    var html = '<div class="pg-tabela-rolagem"><table class="pg-paleta"><thead><tr><th>Função</th><th>Claro</th><th>Contraste (claro)</th><th>Escuro</th><th>Contraste (escuro)</th></tr></thead><tbody>';
    PAPEIS.forEach(function (x) {
      html += '<tr><th scope="row">' + x[1] + '</th>' +
        '<td><span class="pg-amostra"><i style="background:' + c[x[0]] + '"></i><code>' + c[x[0]].toUpperCase() + '</code></span></td>' + celulaMedida(c, x[0], x[2]) +
        '<td><span class="pg-amostra"><i style="background:' + e[x[0]] + '"></i><code>' + e[x[0]].toUpperCase() + '</code></span></td>' + celulaMedida(e, x[0], x[2]) + '</tr>';
    });
    html += '</tbody></table></div>';
    var extras = (d.paleta.pares || []);
    if (extras.length) {
      html += '<h3 class="pg-sub">Outros pares usados nas telas</h3><div class="pg-tabela-rolagem"><table class="pg-paleta"><thead><tr><th>Par</th><th>Modo</th><th>Amostra</th><th>Contraste</th></tr></thead><tbody>';
      extras.forEach(function (x) {
        var r = contraste(x.frente, x.fundo);
        html += '<tr><th scope="row">' + esc(x.rotulo) + '</th><td>' + esc(x.modo || '') + '</td><td><span style="display:inline-block;padding:4px 10px;border-radius:5px;background:' + x.fundo + ';color:' + x.frente + ';font-weight:700">Aa 126.450</span> <code style="font-size:12px">' + x.frente.toUpperCase() + ' / ' + x.fundo.toUpperCase() + '</code></td><td><span class="pg-medida">' + r.toFixed(2) + ':1</span>' + selo(r) + '</td></tr>';
      });
      html += '</tbody></table></div>';
    }
    html += '<div class="pg-modos">';
    [['Modo claro (sol forte)', c], ['Modo escuro (noite no acampamento)', e]].forEach(function (m) {
      var p = m[1];
      html += '<div class="pg-modo" style="background:' + p.fundo + ';color:' + p.texto + '"><h3>' + m[0] + '</h3><div class="pg-estados">';
      [['venceEmBreve', 'Vence em breve', 'faltam 1.200 km'], ['vencido', 'Vencido', 'há 38 mil km'], ['emDia', 'Em dia', 'tudo certo'], ['incompleto', 'Incompleto', 'falta um dado']].forEach(function (s) {
        html += '<div class="pg-estado" style="background:' + p.superficie + ';color:' + p[s[0]] + '">' + ICONES_ESTADO[s[0]] + s[1] + '<small style="color:' + p.textoSuave + '">' + s[2] + '</small></div>';
      });
      html += '<div class="pg-estado" style="background:' + p.acao + ';color:' + p.textoSobreAcao + ';justify-content:center">Registrar serviço</div>';
      html += '</div></div>';
    });
    html += '</div><p class="pg-legenda">Contraste calculado pela fórmula da WCAG 2.2 a partir dos valores das cores, na hora em que a página abre. AA pede 4,5:1 para texto; AAA pede 7:1. Cada estado tem palavra e ícone próprios, para não depender só da cor.</p>';
    alvo.innerHTML = html;
  }

  function renderTipografia(alvo, d) {
    var f = d.fontes, p = d.paleta;
    function caixa(papel, rotulo, amostra) {
      var x = f[papel];
      return '<div class="pg-tipo-caixa"><h3>' + rotulo + '</h3><p class="pg-tipo-nome"><b>' + esc(x.familia) + '</b> · ' + esc(x.pesos) + '</p>' +
        '<div style="font-family:' + x.pilha + ';' + (x.estilo || '') + '">' + amostra + '</div>' +
        '<p class="pg-tipo-alfabeto" style="font-family:' + x.pilha + ';' + (x.estilo || '') + '">Aa Bb Cc Çç Ãã Éé Óô Úú<br>0123456789</p>' +
        '<p class="pg-licenca">Licença: ' + esc(x.licenca || 'SIL Open Font License 1.1') + ', livre para app e web. Arquivos e licença em <a href="fontes/' + x.pasta + '/OFL.txt">fontes/' + x.pasta + '/</a>.</p></div>';
    }
    var html = '<div class="pg-tipo">' +
      caixa('titulo', 'Título', '<div style="font-size:40px;line-height:1.1">Diário da Bruta</div><div style="font-size:22px;line-height:1.25;margin-top:10px">' + esc(TEXTOS.checklist) + '</div>') +
      caixa('texto', 'Texto', '<p style="font-size:17px;line-height:1.5;margin:0">' + esc(TEXTOS.lembrete) + ' Troca de óleo registrada em 12/10/2026, com nota anexada. Próxima revisão: faltam 1.200 km.</p><p style="font-size:14px;margin:8px 0 0">Texto pequeno: Oficina confirmou o serviço em 01/12/2026.</p>') +
      '</div>';
    var n = f[f.numeros || 'titulo'];
    html += '<div class="pg-km">';
    [['claro', p.claro], ['escuro', p.escuro]].forEach(function (m) {
      html += '<div style="background:' + m[1].fundo + ';color:' + m[1].texto + ';font-family:' + n.pilha + ';' + (n.estilo || '') + (n.estiloNumeros ? ';' + n.estiloNumeros : '') + '"><div class="grande">126.450 km</div><div class="pequeno">38.000 km · 1.200 km · 4.508 km</div></div>';
    });
    html += '</div><p class="pg-legenda">Números de km na família de ' + (f.numeros === 'texto' ? 'texto' : 'título') + ' (' + esc(n.familia) + '), com algarismos de mesma largura para não "dançar" quando o odômetro muda.</p>';
    if (f.nota) html += '<p class="pg-legenda">' + esc(f.nota) + '</p>';
    alvo.innerHTML = html;
  }

  var ELEMENTOS_DE_FABRICANTE = [
    'grade de fendas verticais (o desenho de fendas em fila na frente do carro)',
    'faróis redondos ao lado de grade de fendas',
    'para-lamas trapezoidais salientes com capô curto e para-brisa reto, no conjunto que lembra um jipe de fábrica específico',
    'carroceria quadrada com janelinhas no teto e estepe na porta lateral traseira',
    'logotipo, emblema, sigla ou nome de fabricante, inclusive letras grandes na tampa traseira',
    'formato de grade ou de faróis de uma picape específica do mercado',
    'desenho de banda de rodagem ou flanco de pneu comercial',
    'marca de peça, pneu, óleo, acessório ou preparadora',
    'personagens, mascotes ou figuras conhecidas de outras marcas'
  ];

  function renderOriginalidade(alvo, d) {
    var o = d.originalidade || {};
    var html = '<p><b>A checagem foi feita</b>, do jeito descrito abaixo. Ela cobre o que está nesta página; não é uma busca de marcas registradas.</p><ol class="pg-checagem">' +
      '<li><b>Desenho do zero.</b> Todo o visual desta direção foi escrito diretamente no código, forma por forma, em SVG e CSS, pelos agentes da squad Cinema. Não entrou foto, imagem de banco, imagem de gerador de imagens por IA, decalque nem arquivo de terceiros.</li>' +
      '<li><b>Conferência contra a lista de elementos de fabricante.</b> O ícone, o logotipo e cada desenho do veículo foram conferidos, um a um, contra a lista abaixo. Resultado: nenhum desses elementos aparece.' +
      '<ul class="pg-lista-elementos">' + ELEMENTOS_DE_FABRICANTE.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></li>' +
      '<li><b>Diferença entre as dez.</b> O símbolo e o logotipo foram postos lado a lado com os das outras nove direções (página de comparação) para confirmar que não repetem a mesma ideia.</li>' +
      '<li><b>Fontes.</b> Só famílias com licença SIL Open Font License 1.1, livres para app e web, com o texto da licença na pasta <code>fontes/</code>.</li>';
    if (o.notas) html += '<li><b>O que esta direção evitou de propósito.</b> ' + esc(o.notas) + '</li>';
    html += '</ol><p class="pg-nao-feito"><b>O que não foi feito nesta etapa:</b> busca de marcas no INPI e busca por imagens parecidas na internet. A busca no INPI está prevista para antes do lançamento.</p>';
    if (o.quem) html += '<p class="pg-legenda">' + esc(o.quem) + '</p>';
    alvo.innerHTML = html;
  }

  /* ---------- montagem de uma página de direção ---------- */

  function montarDirecao(id) {
    var d = registro[id];
    if (!d) throw new Error('Direção não registrada: ' + id);
    montarSprite();
    document.body.insertBefore(nav(id), document.getElementById('sprite-identidade').nextSibling);

    var ordem = [];
    document.querySelectorAll('section[data-idt]').forEach(function (s) {
      var n = s.getAttribute('data-idt');
      ordem.push(n);
      var info = IDT[n];
      s.id = 'idt-' + n;
      s.classList.add('pg-secao');
      var cab = el('div', { html: '<h2><span class="pg-idt">IDT-' + n + '</span>' + info.titulo + '</h2><p class="pg-pede">Pedido: ' + esc(info.pede) + '</p>' });
      s.insertBefore(cab.lastChild, s.firstChild);
      s.insertBefore(cab.firstChild, s.firstChild);
    });
    var esperado = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'];
    if (ordem.join() !== esperado.join()) console.error('[identidade] As seções IDT estão fora de ordem ou faltando:', ordem.join(), '≠', esperado.join());

    var mapa = { eixos: renderEixos, logos: renderLogos, icones: renderIcones, celular: renderCelular, paleta: renderPaleta, tipografia: renderTipografia, originalidade: renderOriginalidade };
    document.querySelectorAll('[data-render]').forEach(function (alvo) {
      var f = mapa[alvo.getAttribute('data-render')];
      if (f) f(alvo, d); else console.error('[identidade] data-render desconhecido:', alvo.getAttribute('data-render'));
    });
    var main = document.querySelector('main');
    if (main) main.appendChild(rodape(id));
  }

  /* ---------- página inicial e comparação ---------- */

  function montarSoSprite(atual) {
    montarSprite();
    document.body.insertBefore(nav(atual || ''), document.getElementById('sprite-identidade').nextSibling);
  }

  function miniaturas(alvo) {
    var html = '';
    DIRECOES.forEach(function (x) {
      var d = registro[x.id];
      if (!d) { html += '<li><div class="pg-mini"><div class="pg-mini-arte" style="background:#eee">Direção ' + x.numero + ' ainda não registrada</div></div></li>'; return; }
      var p = d.paleta.claro, fc = (d.marca && d.marca.fundoClaro) || p.fundo;
      html += '<li><a class="pg-mini" href="' + x.arquivo + '"><div class="pg-mini-arte" style="background:' + fc + '">' + icone(d, 72) +
        '<div class="pg-mini-logo">' + logo(d, 'logoH', 'claro', 56) + '</div></div>' +
        '<div class="pg-mini-cores" aria-hidden="true">' + ['fundo', 'texto', 'acao', 'emDia', 'venceEmBreve', 'vencido', 'incompleto'].map(function (k) { return '<i style="background:' + p[k] + '"></i>'; }).join('') + '</div>' +
        '<div class="pg-mini-texto"><b>' + x.numero + '. ' + esc(d.nome) + '</b><span>' + esc(d.ideia) + '</span></div></a></li>';
    });
    alvo.innerHTML = html;
  }

  function comparacaoIcones(alvo, modo, px) {
    var html = '<div class="pg-icones-fundo ' + modo + '">';
    DIRECOES.forEach(function (x) {
      var d = registro[x.id];
      if (!d) return;
      html += '<a class="pg-icone-item" href="' + x.arquivo + '" style="text-decoration:none">' + icone(d, px) + '<span>' + x.numero + '. ' + esc(d.nome) + '</span></a>';
    });
    alvo.innerHTML = html + '</div>';
  }

  function comparacaoLogos(alvo, modo) {
    var html = '<div class="pg-grade-larga">';
    DIRECOES.forEach(function (x) {
      var d = registro[x.id];
      if (!d) return;
      var p = d.paleta[modo], m = d.marca || {};
      var fundo = modo === 'claro' ? (m.fundoClaro || p.fundo) : (m.fundoEscuro || p.fundo);
      html += '<figure class="pg-cartao" style="margin:0"><a class="pg-cartao-arte" href="' + x.arquivo + '" style="background:' + fundo + '">' + logo(d, 'logoH', modo, 64) + '</a><figcaption class="pg-cartao-rotulo">' + x.numero + '. ' + esc(d.nome) + '</figcaption></figure>';
    });
    alvo.innerHTML = html + '</div>';
  }

  function tabelaEixos(alvo) {
    var html = '<thead><tr><th>Direção</th>' + EIXOS.map(function (e) { return '<th>' + e.nome + '<br><span style="text-transform:none;letter-spacing:0;font-weight:400">' + e.de + ' ↔ ' + e.ate + '</span></th>'; }).join('') + '<th>Diário</th></tr></thead><tbody>';
    DIRECOES.forEach(function (x) {
      var d = registro[x.id];
      if (!d) return;
      html += '<tr><th scope="row"><a href="' + x.arquivo + '">' + x.numero + '. ' + esc(d.nome) + '</a></th>' + EIXOS.map(function (e) {
        var v = d.eixos[e.chave];
        return '<td style="min-width:120px"><div class="pg-eixo-barra" aria-hidden="true"><span class="pg-eixo-ponto" style="left:' + (v.posicao * 100) + '%"></span></div><span class="pg-legenda">' + esc(v.texto) + '</span></td>';
      }).join('') + '<td>' + (d.diario ? 'sim' : '—') + '</td></tr>';
    });
    var n = DIRECOES.filter(function (x) { return registro[x.id]; });
    var diario = n.filter(function (x) { return registro[x.id].diario; }).length;
    var personagem = n.filter(function (x) { return registro[x.id].eixos.bruta.posicao >= 0.75; }).length;
    html += '</tbody><caption style="caption-side:bottom;text-align:left;padding-top:10px" class="pg-legenda">Direções que exploram a ideia de diário: ' + diario + '. Direções com a Bruta como personagem desenhada: ' + personagem + '.</caption>';
    alvo.innerHTML = html;
  }

  window.Identidade = {
    tabelaEixos: tabelaEixos,
    DIRECOES: DIRECOES,
    IDT: IDT,
    EIXOS: EIXOS,
    TEXTOS: TEXTOS,
    registro: registro,
    registrar: registrar,
    contraste: contraste,
    montarDirecao: montarDirecao,
    montarSoSprite: montarSoSprite,
    miniaturas: miniaturas,
    comparacaoIcones: comparacaoIcones,
    comparacaoLogos: comparacaoLogos,
    icone: icone,
    logo: logo
  };
})();
