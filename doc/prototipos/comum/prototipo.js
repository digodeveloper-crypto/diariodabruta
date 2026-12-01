/* Diário da Bruta · protótipos navegáveis. Motor comum dos 5 protótipos.
   Faz, do mesmo jeito para os cinco: a moldura de celular de 360 x 800, a barra de status, o índice das
   22 telas e dos 3 estados, o modo claro e escuro, a largura de computador nas telas 20 a 22,
   a navegação pelos toques, o contador de toques e o "caminho de lançar" guiado.
   Funciona sem internet, aberto direto do arquivo.

   CONTRATO DE CADA PROTÓTIPO (pN/telas.js):
     Proto.prototipo({
       id: 'p1', numero: 1, nome: 'Painel', arquivo: 'p1-painel.html', ideia: 'uma frase',
       nav: 'como se navega, em uma frase',
       caminhos: [ { id: 'foto', titulo: 'Lançar por foto da nota', passos: [
                     { tela: 't04', alvo: '[data-caminho="lancar"]', explica: 'Toque em Lançar' }, ... ], fim: 't09' } ],
       telas: { t01: { html: function (c) { return '...'; }, ao: function (raiz, c) {} }, ... },
       extras: [ { id: 't05c', nome: 'Câmera' } ]   // telas de passagem do fluxo, fora das 22
     });
   Cada tela: html(c) devolve o conteúdo do corpo; c = { D: DADOS, modo, largura, estatico, param, p: Proto }.
   Opções da tela: web: true (página de navegador; t20 a t22), escura: true (barra de status clara sobre fundo escuro,
   ex.: abertura), semSinal: true (barra de status sem sinal), status: false (sem barra, ex.: tela bloqueada desenhada pelo protótipo).
   Toques (atributos em qualquer elemento clicável):
     data-ir="t06"          vai para a tela (data-param="x" passa c.param)
     data-voltar            volta para a tela anterior
     data-aviso="texto"     mostra um aviso curto embaixo
     data-alterna="#id"     liga/desliga a classe "aberto" no alvo (ou em si mesmo, se vazio): folhas, sanfonas
     data-marca             liga/desliga a classe "marcado" em si mesmo (aria-pressed): caixas, chips
   Todo seletor de CSS do protótipo começa com .pN. */
(function () {
  'use strict';

  var D = window.DADOS;
  var REG = {};          // protótipos registrados
  var ORDEM = [];
  var LARG = 360, ALT = 800, LARG_PC = 1280, ALT_PC = 800;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  /* ---------- marca da identidade 01 (lida de doc/identidade/d01/marca.js, sem alterar nada) ---------- */
  var VB = {};
  function montarSprite() {
    if (document.getElementById('pt-sprite')) return;
    var d = window.Identidade && Identidade.registro && Identidade.registro.d01;
    if (!d) throw new Error('Identidade 01 não carregada: inclua ../identidade/comum/identidade.js e ../identidade/d01/marca.js.');
    var s = d.simbolos, partes = [];
    partes.push('<symbol id="d01-icone" viewBox="0 0 1024 1024">' + s.icone + '</symbol>'); VB.icone = '0 0 1024 1024';
    ['logoH', 'logoV', 'logoHMono', 'logoVMono', 'logoHEscuro', 'logoVEscuro'].forEach(function (k) {
      if (s[k]) { partes.push('<symbol id="d01-' + k + '" viewBox="' + s[k].viewBox + '">' + s[k].svg + '</symbol>'); VB[k] = s[k].viewBox; }
    });
    Object.keys(s.extras).forEach(function (k) {
      partes.push('<symbol id="d01-' + k + '" viewBox="' + s.extras[k].viewBox + '">' + s.extras[k].svg + '</symbol>'); VB[k] = s.extras[k].viewBox;
    });
    var div = document.createElement('div');
    div.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" id="pt-sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">' + partes.join('') + '</svg>';
    document.body.insertBefore(div.firstChild, document.body.firstChild);
  }

  /* Proto.marca('logoH' | 'logoHEscuro' | 'logoV' | 'logoVEscuro' | 'simbolo' | 'pneu' | 'rastroH' | 'picape' | 'picape-cinza' | 'jipe' | 'icone', classe, rótulo) */
  function marca(nome, cls, rotulo) {
    var vb = VB[nome] || (function () { montarSprite(); return VB[nome]; })();
    if (!vb) throw new Error('Peça da marca desconhecida: ' + nome);
    var a = rotulo ? 'role="img" aria-label="' + esc(rotulo) + '"' : 'aria-hidden="true" focusable="false"';
    // o <use> recebe a caixa do símbolo: símbolos com origem fora de 0 0 (ex.: o pneu, -100 -100) aparecem inteiros
    var n = vb.split(/[\s,]+/);
    return '<svg class="' + (cls || '') + '" viewBox="' + vb + '" ' + a + '><use href="#d01-' + nome + '" x="' + n[0] + '" y="' + n[1] + '" width="' + n[2] + '" height="' + n[3] + '"/></svg>';
  }

  /* Ícone do app. No fundo escuro ganha um contorno fino, porque o ícone grafite some no escuro
     (ponto fraco conhecido da direção 01; resolvido aqui, na aplicação, sem mexer na identidade). */
  function iconeApp(px, cls) {
    return '<span class="pt-icone-app ' + (cls || '') + '" style="width:' + px + 'px;height:' + px + 'px">' + marca('icone', '', 'Ícone do Diário da Bruta') + '</span>';
  }

  /* Selo de estado (texto + ícone, nunca só cor) e selo de evidência. */
  function selo(estado, texto, cls) {
    var e = D.estados[estado];
    return '<span class="pt-selo s-' + estado + ' ' + (cls || '') + '">' + Icones.estado(e.icone, 'pt-selo-ic') + '<span>' + esc(texto || e.rotulo) + '</span></span>';
  }
  function evidencia(nivel, cls) {
    var e = D.evidencia[nivel];
    return '<span class="pt-ev ev-' + nivel + ' ' + (cls || '') + '">' + Icones.svg(e.icone, 'pt-ev-ic') + '<span>' + esc(e.rotulo) + '</span></span>';
  }
  function km(valor, estimado) {
    return '<span class="pt-km"><b>' + esc(valor) + '</b> km' + (estimado ? ' <span class="pt-estimado">' + Icones.svg('info', 'pt-estimado-ic') + 'estimado</span>' : '') + '</span>';
  }

  /* ---------- barra de status (desenhada do zero: blocos inclinados do rastro e uma pílula de carga) ---------- */
  function barraStatus(semSinal) {
    var sinal = semSinal
      ? '<span class="pt-st-semsinal"><svg viewBox="0 0 30 14" aria-hidden="true"><path fill="currentColor" opacity=".35" d="M0 14h4l3-4H3zM8 14h4l5-7h-4zM16 14h4l7-10h-4z"/><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M3 2l24 11"/></svg>sem sinal</span>'
      : '<svg class="pt-st-sinal" viewBox="0 0 30 14" role="img" aria-label="Sinal bom"><path fill="currentColor" d="M0 14h4l3-4H3zM8 14h4l5-7h-4zM16 14h4l7-10h-4z"/></svg>';
    return '<div class="pt-status" aria-hidden="true"><span class="pt-st-hora">07:40</span><span class="pt-st-dir">' + sinal +
      '<svg class="pt-st-carga" viewBox="0 0 30 14" role="img" aria-label="Carga 80%"><rect x="1" y="2" width="24" height="10" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="3.5" y="4.5" width="15" height="5" rx="2.5" fill="currentColor"/><path fill="currentColor" d="M26.5 5h2v4h-2z"/></svg></span></div>';
  }

  function barraNavegador(tela) {
    var caminho = { t20: '/oficina/confirmar', t21: '/relatorio', t22: '' }[tela] || '';
    return '<div class="pt-navegador" aria-hidden="true"><span class="pt-nav-endereco">' + Icones.svg('cadeado', 'pt-nav-ic') +
      '<span>' + D.site.endereco + caminho + '</span></span></div>';
  }

  /* ---------- montar uma tela ---------- */
  function definicao(pid, tid) {
    var p = REG[pid];
    if (!p) throw new Error('Protótipo não registrado: ' + pid);
    var t = p.telas[tid];
    if (!t) throw new Error(pid + ': tela ' + tid + ' não existe.');
    return t;
  }

  function renderizar(pid, tid, op) {
    op = op || {};
    montarSprite();
    var t = definicao(pid, tid);
    var web = !!t.web;
    var modo = web ? 'claro' : (op.modo || 'claro');
    var largura = web ? (op.largura || 'celular') : 'celular';
    var c = { D: D, modo: modo, largura: largura, estatico: !!op.estatico, param: op.param || null, p: Proto, tela: tid };
    var raiz = document.createElement('div');
    raiz.className = 'pt-tela ' + pid + ' t-' + modo + (web ? ' pt-web' : ' pt-app') + (largura === 'computador' ? ' pt-pc' : '') + (op.estatico ? ' pt-estatico' : '');
    raiz.setAttribute('data-tela', tid);
    raiz.style.width = (largura === 'computador' ? LARG_PC : LARG) + 'px';
    raiz.style.height = (largura === 'computador' ? ALT_PC : ALT) + 'px';
    var topo = web ? barraNavegador(tid) : (t.status === false ? '' : barraStatus(t.semSinal));
    raiz.innerHTML = topo + '<div class="pt-corpo' + (t.escura ? ' pt-corpo-escuro' : '') + '">' + t.html(c) + '</div><div class="pt-aviso" role="status" aria-live="polite"></div>';
    if (t.escura) raiz.classList.add('pt-escura');
    if (typeof t.ao === 'function') t.ao(raiz, c);
    return raiz;
  }

  function aviso(raiz, texto) {
    var a = raiz.querySelector('.pt-aviso');
    if (!a) return;
    a.textContent = texto;
    a.classList.add('visivel');
    clearTimeout(a._t);
    a._t = setTimeout(function () { a.classList.remove('visivel'); }, 2400);
  }

  /* ---------- visualizador (página de cada protótipo) ---------- */
  var V = null; // estado do visualizador

  function lerHash() {
    var h = decodeURIComponent(location.hash.replace(/^#/, ''));
    var partes = h.split('~');
    return { tela: partes[0] || null, modo: partes.indexOf('escuro') > 0 ? 'escuro' : 'claro', largura: partes.indexOf('computador') > 0 ? 'computador' : 'celular' };
  }
  function escreverHash() {
    var h = '#' + V.tela + (V.modo === 'escuro' ? '~escuro' : '') + (V.largura === 'computador' ? '~computador' : '');
    if (location.hash !== h) history.replaceState(null, '', h);
  }

  function nomeTela(p, tid) {
    var t = D.telas.filter(function (x) { return x.id === tid; })[0];
    if (t) return t.n + '. ' + t.nome;
    var e = D.estadosLista.filter(function (x) { return x.id === tid; })[0];
    if (e) return 'Estado: ' + e.nome;
    var x = (p.extras || []).filter(function (x) { return x.id === tid; })[0];
    return x ? 'Passagem: ' + x.nome : tid;
  }

  function montar(pid) {
    var p = REG[pid];
    if (!p) throw new Error('Protótipo não registrado: ' + pid);
    montarSprite();
    var h = lerHash();
    V = { p: p, tela: (h.tela && p.telas[h.tela]) ? h.tela : 't01', modo: h.modo, largura: h.largura, pilha: [], toques: 0, trilha: [], caminho: null, passo: 0 };

    var i = ORDEM.indexOf(pid);
    var ant = ORDEM[i - 1] && REG[ORDEM[i - 1]], prox = ORDEM[i + 1] && REG[ORDEM[i + 1]];
    var pag = document.createElement('div');
    pag.className = 'pt-pagina';
    pag.innerHTML =
      '<nav class="pt-topo" aria-label="Entrega"><a class="pt-topo-titulo" href="index.html">Diário da Bruta · 5 protótipos</a>' +
      '<span class="pt-topo-onde">Protótipo ' + p.numero + ' de 5 · ' + esc(p.nome) + '</span>' +
      '<span class="pt-topo-mais">' + (ant ? '<a href="' + ant.arquivo + '">← ' + ant.numero + '. ' + esc(ant.nome) + '</a>' : '') +
      (prox ? '<a href="' + prox.arquivo + '">' + prox.numero + '. ' + esc(prox.nome) + ' →</a>' : '') +
      '<a href="comparacao.html">Comparação</a><a href="avaliacao.html">Avaliação</a></span></nav>' +
      '<div class="pt-visor">' +
        '<section class="pt-palco" aria-label="Protótipo"><div class="pt-palco-caixa"><div class="pt-aparelho"></div></div>' +
          '<p class="pt-legenda-tela" aria-live="polite"></p></section>' +
        '<aside class="pt-lado">' +
          '<header class="pt-cabeca"><h1>' + p.numero + '. ' + esc(p.nome) + '</h1><p>' + esc(p.ideia) + '</p>' + (p.nav ? '<p class="pt-nav-como"><b>Como se navega:</b> ' + esc(p.nav) + '</p>' : '') + '</header>' +
          '<div class="pt-controles">' +
            '<div class="pt-grupo" role="group" aria-label="Modo"><span>Modo</span><button type="button" data-v-modo="claro">Claro</button><button type="button" data-v-modo="escuro">Escuro</button></div>' +
            '<div class="pt-grupo" role="group" aria-label="Largura"><span>Largura</span><button type="button" data-v-larg="celular">Celular</button><button type="button" data-v-larg="computador">Computador</button></div>' +
          '</div>' +
          '<div class="pt-contador" aria-live="polite"></div>' +
          '<div class="pt-caminhos"><h2>Lançar em até 4 toques</h2>' + (p.caminhos || []).map(function (k, n) {
            return '<button type="button" class="pt-caminho-bt" data-v-caminho="' + n + '">' + esc(k.titulo) + ' · ' + k.passos.length + ' toques</button>';
          }).join('') + '<p class="pt-caminho-msg" aria-live="polite"></p></div>' +
          '<nav class="pt-indice" aria-label="Índice das telas"><h2>As 22 telas</h2><ol>' +
            D.telas.map(function (t) { return '<li><a href="#' + t.id + '" data-v-ir="' + t.id + '"><span>' + t.n + '</span>' + esc(t.nome) + (t.modos ? ' <small>claro e escuro</small>' : '') + (t.web ? ' <small>web</small>' : '') + '</a></li>'; }).join('') +
          '</ol><h2>Os 3 estados</h2><ul>' +
            D.estadosLista.map(function (e) { return '<li><a href="#' + e.id + '" data-v-ir="' + e.id + '">' + esc(e.nome) + '</a></li>'; }).join('') +
          '</ul>' + ((p.extras && p.extras.length) ? '<h2>Telas de passagem do fluxo</h2><ul>' +
            p.extras.map(function (e) { return '<li><a href="#' + e.id + '" data-v-ir="' + e.id + '">' + esc(e.nome) + '</a></li>'; }).join('') + '</ul>' : '') +
          '</nav>' +
        '</aside>' +
      '</div>';
    document.body.appendChild(pag);
    V.pag = pag;
    V.aparelho = pag.querySelector('.pt-aparelho');

    pag.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-v-ir],[data-v-modo],[data-v-larg],[data-v-caminho]');
      if (!b) return;
      ev.preventDefault();
      if (b.hasAttribute('data-v-ir')) { pararCaminho(); V.pilha = []; irPara(b.getAttribute('data-v-ir'), null, true); }
      else if (b.hasAttribute('data-v-modo')) { V.modo = b.getAttribute('data-v-modo'); desenhar(); }
      else if (b.hasAttribute('data-v-larg')) { V.largura = b.getAttribute('data-v-larg'); desenhar(); }
      else if (b.hasAttribute('data-v-caminho')) { comecarCaminho(+b.getAttribute('data-v-caminho')); }
    });
    window.addEventListener('hashchange', function () {
      var h2 = lerHash();
      if (h2.tela && h2.tela !== V.tela && p.telas[h2.tela]) { V.pilha = []; irPara(h2.tela, null, true); }
    });
    window.addEventListener('resize', ajustarEscala);
    desenhar();
    verificarCaminhos(pid);
  }

  function irPara(tid, param, doIndice) {
    if (!V.p.telas[tid]) { console.warn('Tela inexistente: ' + tid); return; }
    if (!doIndice && V.tela) V.pilha.push(V.tela);
    V.tela = tid; V.param = param || null;
    if (tid === 't04') { V.toques = 0; V.trilha = ['t04']; } else if (V.trilha.length) V.trilha.push(tid);
    desenhar();
  }

  function desenhar() {
    var t = V.p.telas[V.tela];
    var raiz = renderizar(V.p.id, V.tela, { modo: V.modo, largura: V.largura, param: V.param });
    raiz.addEventListener('click', toqueNaTela);
    V.aparelho.innerHTML = '';
    V.aparelho.appendChild(raiz);
    V.raiz = raiz;
    V.aparelho.className = 'pt-aparelho' + (t.web ? ' web' : '') + (V.largura === 'computador' && t.web ? ' pc' : '');
    ajustarEscala();
    escreverHash();
    // controles
    V.pag.querySelectorAll('[data-v-modo]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-v-modo') === V.modo)); b.disabled = !!t.web; });
    V.pag.querySelectorAll('[data-v-larg]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-v-larg') === (t.web ? V.largura : 'celular'))); b.disabled = !t.web; });
    V.pag.querySelectorAll('[data-v-ir]').forEach(function (a) { if (a.getAttribute('data-v-ir') === V.tela) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var info = D.telas.filter(function (x) { return x.id === V.tela; })[0];
    V.pag.querySelector('.pt-legenda-tela').innerHTML = '<b>' + esc(nomeTela(V.p, V.tela)) + '</b>' + (info ? ' · o pedido: ' + esc(info.pede) : '') +
      (t.web ? ' <span class="pt-dica">Use "Largura: Computador" para ver no computador.</span>' : '');
    contador();
    marcarProximo();
  }

  function contador() {
    var el = V.pag.querySelector('.pt-contador');
    if (!V.trilha.length) { el.innerHTML = 'Contador de toques: abra a tela inicial (tela 4) para começar a contar.'; return; }
    el.innerHTML = '<b>' + V.toques + (V.toques === 1 ? ' toque' : ' toques') + '</b> desde a tela inicial<br><small>' +
      V.trilha.map(function (x) { return esc(nomeTela(V.p, x).replace(/^Passagem: /, '')); }).join(' → ') + '</small>';
  }

  function ajustarEscala() {
    if (!V || !V.raiz) return;
    var caixa = V.pag.querySelector('.pt-palco-caixa');
    var w = V.raiz.offsetWidth, h = V.raiz.offsetHeight;
    var disp = caixa.clientWidth;
    var s = Math.min(1, disp / (w + 24));
    V.aparelho.style.transform = s < 1 ? 'scale(' + s + ')' : '';
    caixa.style.height = Math.ceil((h + 24) * s) + 'px';
  }

  function toqueNaTela(ev) {
    var raiz = V.raiz;
    var alvo = ev.target.closest('[data-ir],[data-voltar],[data-aviso],[data-alterna],[data-marca]');
    if (!alvo || !raiz.contains(alvo)) return;
    if (alvo.tagName === 'A') ev.preventDefault();
    var passoOk = V.caminho && esperado() && alvo.matches(esperado().alvo);
    if (V.trilha.length) V.toques++;
    if (alvo.hasAttribute('data-marca')) {
      var m = alvo.classList.toggle('marcado');
      alvo.setAttribute('aria-pressed', String(m));
    }
    if (alvo.hasAttribute('data-alterna')) {
      var sel = alvo.getAttribute('data-alterna');
      var a = sel ? raiz.querySelector(sel) : alvo;
      if (a) { var ab = a.classList.toggle('aberto'); alvo.setAttribute('aria-expanded', String(ab)); }
    }
    var txt = alvo.getAttribute('data-aviso');
    if (V.caminho) avancarCaminho(passoOk);
    // com data-ir ou data-voltar, o aviso aparece já na tela de chegada (ex.: "Salvo como incompleto")
    if (alvo.hasAttribute('data-ir')) { irPara(alvo.getAttribute('data-ir'), alvo.getAttribute('data-param')); if (txt) aviso(V.raiz, txt); return; }
    if (alvo.hasAttribute('data-voltar')) { var v = V.pilha.pop() || 't04'; V.tela = v; if (V.trilha.length) V.trilha.push(v); desenhar(); if (txt) aviso(V.raiz, txt); return; }
    if (txt) aviso(raiz, txt);
    contador();
    marcarProximo();
  }

  /* ---------- caminho de lançar, guiado ---------- */
  function esperado() { return V.caminho && V.caminho.passos[V.passo]; }

  function comecarCaminho(n) {
    var k = V.p.caminhos[n];
    V.caminho = k; V.passo = 0; V.pilha = [];
    V.tela = null; irPara(k.passos[0].tela, null, true);
    msgCaminho('Siga o contorno laranja. ' + esc(k.passos[0].explica) + '.');
  }
  function pararCaminho() { V.caminho = null; V.passo = 0; msgCaminho(''); }
  function msgCaminho(t) { var m = V.pag.querySelector('.pt-caminho-msg'); if (m) m.innerHTML = t; }

  function avancarCaminho(ok) {
    if (!ok) { msgCaminho('Saiu do caminho guiado. Toque de novo no botão para recomeçar.'); V.caminho = null; return; }
    V.passo++;
    if (V.passo >= V.caminho.passos.length) {
      msgCaminho('<b>Pronto: registro lançado em ' + V.caminho.passos.length + ' toques.</b> Chegou em "' + esc(nomeTela(V.p, V.caminho.fim)) + '".');
      V.caminho = null;
    } else msgCaminho('Toque ' + (V.passo + 1) + ' de ' + V.caminho.passos.length + ': ' + esc(esperado().explica) + '.');
  }
  function marcarProximo() {
    if (!V.raiz) return;
    V.raiz.querySelectorAll('.pt-proximo').forEach(function (x) { x.classList.remove('pt-proximo'); });
    var e = esperado();
    if (!e || e.tela !== V.tela) return;
    var a = V.raiz.querySelector(e.alvo);
    if (a) { a.classList.add('pt-proximo'); if (a.scrollIntoView) a.scrollIntoView({ block: 'nearest' }); }
  }

  /* Confere sozinho cada caminho: o alvo existe, é clicável e leva à tela do passo seguinte (ou ao fim). */
  function verificarCaminhos(pid) {
    var p = REG[pid], erros = [];
    (p.caminhos || []).forEach(function (k) {
      if (k.passos.length > 4) erros.push(k.titulo + ': mais de 4 toques.');
      if (k.passos[0].tela !== 't04') erros.push(k.titulo + ': não começa na tela inicial.');
      k.passos.forEach(function (s, n) {
        var raiz = renderizar(pid, s.tela, { estatico: true });
        var a = raiz.querySelector(s.alvo);
        var prox = n + 1 < k.passos.length ? k.passos[n + 1].tela : k.fim;
        if (!a) { erros.push(k.titulo + ', toque ' + (n + 1) + ': alvo ' + s.alvo + ' não existe em ' + s.tela + '.'); return; }
        var vai = a.getAttribute('data-ir');
        if (vai !== prox) erros.push(k.titulo + ', toque ' + (n + 1) + ': leva a ' + vai + ', esperado ' + prox + '.');
      });
    });
    var el = V && V.pag.querySelector('.pt-caminhos');
    if (erros.length) { console.error('[caminhos ' + pid + ']', erros); if (el) el.insertAdjacentHTML('beforeend', '<p class="pt-erro">Caminho com erro: ' + esc(erros.join(' ')) + '</p>'); }
    else if (el) el.insertAdjacentHTML('beforeend', '<p class="pt-ok">Caminhos conferidos: cada toque leva à tela seguinte.</p>');
    return erros;
  }

  /* ---------- páginas estáticas (índice e comparação) ---------- */
  /* Desenha a tela numa moldura já reduzida por escala; devolve o elemento da moldura. */
  function moldura(pid, tid, op) {
    op = op || {};
    var t = definicao(pid, tid);
    var largura = t.web ? (op.largura || 'celular') : 'celular';
    var raiz = renderizar(pid, tid, { modo: op.modo, largura: largura, estatico: true, param: op.param });
    var w = largura === 'computador' ? LARG_PC : LARG, h = largura === 'computador' ? ALT_PC : ALT;
    var s = op.escala || 0.5;
    var caixa = document.createElement('div');
    caixa.className = 'pt-mini' + (t.web ? ' web' : '');
    caixa.style.width = Math.round((w + 16) * s) + 'px';
    caixa.style.height = Math.round((h + 16) * s) + 'px';
    var ap = document.createElement('div');
    ap.className = 'pt-aparelho' + (t.web ? ' web' : '') + (largura === 'computador' ? ' pc' : '');
    ap.style.transform = 'scale(' + s + ')';
    ap.appendChild(raiz);
    caixa.appendChild(ap);
    return caixa;
  }

  function prototipo(def) {
    ['id', 'numero', 'nome', 'arquivo', 'ideia', 'telas'].forEach(function (k) { if (!def[k]) throw new Error('Protótipo sem ' + k + '.'); });
    D.telas.concat(D.estadosLista).forEach(function (t) { if (!def.telas[t.id]) console.warn(def.id + ': falta a tela ' + t.id + '.'); });
    REG[def.id] = def;
    if (ORDEM.indexOf(def.id) < 0) { ORDEM.push(def.id); ORDEM.sort(function (a, b) { return REG[a].numero - REG[b].numero; }); }
  }

  /* Lista fixa dos 5, para navegar entre eles mesmo quando só um está carregado. */
  var LISTA = [
    { id: 'p1', numero: 1, nome: 'Painel', arquivo: 'p1-painel.html' },
    { id: 'p2', numero: 2, nome: 'Diário', arquivo: 'p2-diario.html' },
    { id: 'p3', numero: 3, nome: 'O carro', arquivo: 'p3-o-carro.html' },
    { id: 'p4', numero: 4, nome: 'Conversa', arquivo: 'p4-conversa.html' },
    { id: 'p5', numero: 5, nome: 'Trilha', arquivo: 'p5-trilha.html' }
  ];
  LISTA.forEach(function (x) { if (!REG[x.id]) { REG[x.id] = x; ORDEM.push(x.id); } });
  var registrarOriginal = prototipo;
  prototipo = function (def) { delete REG[def.id]; ORDEM = ORDEM.filter(function (x) { return x !== def.id; }); registrarOriginal(def); ORDEM.sort(function (a, b) { return REG[a].numero - REG[b].numero; }); };

  window.Proto = {
    D: D, esc: esc, ic: function (n, c, r) { return Icones.svg(n, c, r); }, est: function (n, c) { return Icones.estado(n, c); },
    foto: function (id, r) { return Icones.foto(id, r); },
    marca: marca, iconeApp: iconeApp, selo: selo, evidencia: evidencia, km: km,
    prototipo: function (d) { prototipo(d); }, montar: montar, renderizar: renderizar, moldura: moldura,
    montarSprite: montarSprite, verificarCaminhos: verificarCaminhos, LISTA: LISTA,
    registro: REG
  };
})();
