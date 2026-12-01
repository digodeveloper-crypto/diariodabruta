/* Diário da Bruta · Protótipo 1 · Painel.
   A tela inicial é um painel de instrumentos: hodômetro grande no alto, uma luz de alerta acesa para o que venceu,
   um mostrador de ponteiro para o que vence em breve e um mostrador apagado para o que não tem registro.
   As telas internas seguem a mesma lógica de instrumento: números grandes, leitura em um segundo.
   Fatos só de comum/dados.js; textos de interface escritos aqui. Contrato no topo de comum/prototipo.js. */
(function () {
  'use strict';

  var P = window.Proto, D = P.D, esc = P.esc, ic = P.ic;
  var V = D.veiculo;

  /* ---------- ícones próprios do protótipo (desenhados do zero: grade 24, traço 2,2, cantos de bloco) ---------- */
  var T = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  var ICP = {
    // filtro de ar: moldura com as pregas do elemento filtrante
    filtroAr: '<path ' + T + ' d="M3.5 6.5h17v11h-17z M6 6.5l1.5 11 1.5-11 1.5 11 1.5-11 1.5 11 1.5-11 1.5 11 1.5-11"/>',
    // óleo: galão com bico e uma gota
    oleo: '<path ' + T + ' d="M3.5 9.5h9l3-2.5h3l-3.5 4.5v7.5H3.5z M6.5 9.5V6.5h4v3"/><path ' + T + ' d="M20 13.5s1.6 2 1.6 3a1.6 1.6 0 0 1-3.2 0c0-1 1.6-3 1.6-3z"/>',
    // caixa de transferência: carcaça com duas saídas de eixo
    caixa: '<path ' + T + ' d="M6 6.5h12v11H6z M2.5 10h3.5 M18 10h3.5 M2.5 14h3.5"/><circle ' + T + ' cx="12" cy="12" r="2.6"/>',
    // diferencial: coroa redonda e os semieixos
    diferencial: '<circle ' + T + ' cx="12" cy="12" r="5.5"/><circle ' + T + ' cx="12" cy="12" r="1.8"/><path ' + T + ' d="M2.5 12h4 M17.5 12h4 M12 6.5V3.5"/>',
    // lift: a mola da suspensão
    mola: '<path ' + T + ' d="M7 3.5h10 M7 20.5h10 M7 6.5l10 2.5-10 2.5 10 2.5-10 2.5 10 2.5"/>',
    // pneu de garras visto de lado
    pneu: '<circle ' + T + ' cx="12" cy="12" r="8.5"/><circle ' + T + ' cx="12" cy="12" r="3.5"/><path ' + T + ' d="M12 1.8v2.4 M12 19.8v2.4 M1.8 12h2.4 M19.8 12h2.4 M4.8 4.8l1.7 1.7 M17.5 17.5l1.7 1.7 M4.8 19.2l1.7-1.7 M17.5 6.5l1.7-1.7"/>',
    // guincho: tambor com o cabo e o gancho
    guincho: '<path ' + T + ' d="M3.5 7.5h10v9h-10z M6.5 7.5v9 M10.5 7.5v9 M13.5 10h5v6.5 M16 16.5a2.5 2.5 0 1 0 5 0"/>',
    // snorkel: o tubo que sobe pela coluna e a boca virada para frente
    snorkel: '<path ' + T + ' d="M7 21.5V9.5a5 5 0 0 1 5-5h5.5 M11.5 21.5V10a1.5 1.5 0 0 1 1.5-1.5h4.5 M17.5 3v7"/>',
    // peso: anilha
    peso: '<path ' + T + ' d="M5.5 9h13l2 11.5h-17z M9.5 9a2.5 2.5 0 1 1 5 0"/>',
    // velocímetro de viagem
    rota: '<path ' + T + ' d="M5 20.5c0-4 4-4 7-6.5s2.5-7-1-7.5 M14 4.5h6.5v5"/><circle ' + T + ' cx="5" cy="20.5" r="1"/>',
    // lista de conferir
    lista: '<path ' + T + ' d="M10 6h10.5M10 12h10.5M10 18h10.5 M3.5 6l1.5 1.5 2.5-3 M3.5 12l1.5 1.5 2.5-3 M3.5 18l1.5 1.5 2.5-3"/>'
  };
  function icp(n, cls) {
    return '<svg class="' + (cls || 'ic') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICP[n] + '</svg>';
  }
  /* O pneu da identidade. Desenhado aqui com x/y/largura no <use>, porque o símbolo tem a origem em -100
     e Proto.marca('pneu') mostra só um quarto dele (avisado ao diretor). */
  function pneuMarca(cls) {
    return '<svg class="' + (cls || 'p1-pneu') + '" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false"><use href="#d01-pneu" x="-100" y="-100" width="200" height="200"/></svg>';
  }

  var TERRENO = { 'Água': 'agua', 'Lama': 'lama', 'Areia': 'areia', 'Serra': 'serra', 'Pedra': 'pedra', 'Poeira': 'poeira', 'Asfalto longo': 'asfalto' };
  var ICONE_UPG = { lift: 'mola', pneus: 'pneu', guincho: 'guincho', snorkel: 'snorkel', tomada: null };

  /* ---------- peças do painel ---------- */

  /* Hodômetro de tambores: um algarismo por janela. */
  function hodometro(valor, grande) {
    var cels = String(valor).split('').map(function (ch) {
      return ch === '.' ? '<span class="p1-odo-ponto" aria-hidden="true">.</span>' : '<span class="p1-odo-cel" aria-hidden="true">' + esc(ch) + '</span>';
    }).join('');
    return '<div class="p1-odo' + (grande ? ' grande' : '') + '" role="img" aria-label="Hodômetro: ' + esc(valor) + ' quilômetros, estimado">' +
      '<div class="p1-odo-num">' + cels + '</div>' +
      '<div class="p1-odo-un"><b>km</b><span class="pt-estimado">' + ic('info', 'pt-estimado-ic') + esc(V.kmRotulo) + '</span></div></div>';
  }

  /* Mostrador de ponteiro em meia-lua. frac: 0 a 1 do arco preenchido; apagado: tracejado, sem ponteiro.
     Sem números na escala: o arco só mostra que está perto do fim, o número vem escrito embaixo. */
  function mostrador(frac, apagado) {
    var r = 48, cx = 60, cy = 60, i, riscos = '';
    for (i = 0; i <= 8; i++) {
      var a = Math.PI * (1 - i / 8), x1 = cx + (r - 13) * Math.cos(a), y1 = cy - (r - 13) * Math.sin(a), x2 = cx + (r - 19) * Math.cos(a), y2 = cy - (r - 19) * Math.sin(a);
      riscos += 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1);
    }
    var trilho = '<path class="p1-arco-trilho" d="M12 60A48 48 0 0 1 108 60"/>';
    if (apagado) {
      return '<svg class="p1-arco apagado" viewBox="0 0 120 66" aria-hidden="true">' +
        '<path class="p1-arco-tracejado" d="M12 60A48 48 0 0 1 108 60"/>' +
        '<path class="p1-arco-riscos" d="' + riscos + '"/></svg>';
    }
    var ang = Math.PI * (1 - frac), fx = cx + r * Math.cos(ang), fy = cy - r * Math.sin(ang);
    var px = cx + (r - 10) * Math.cos(ang), py = cy - (r - 10) * Math.sin(ang);
    return '<svg class="p1-arco" viewBox="0 0 120 66" aria-hidden="true">' + trilho +
      '<path class="p1-arco-fim" d="M103.6 39.3A48 48 0 0 1 108 60"/>' +
      '<path class="p1-arco-cheio" d="M12 60A48 48 0 0 1 ' + fx.toFixed(1) + ' ' + fy.toFixed(1) + '"/>' +
      '<path class="p1-arco-riscos" d="' + riscos + '"/>' +
      '<path class="p1-arco-ponteiro" d="M' + cx + ' ' + cy + 'L' + px.toFixed(1) + ' ' + py.toFixed(1) + '"/>' +
      '<circle class="p1-arco-eixo" cx="60" cy="60" r="6"/></svg>';
  }

  /* Luz de alerta acesa (vencido) */
  function luz(nome, cls) { return '<span class="p1-luz ' + (cls || '') + '">' + icp(nome, 'p1-luz-ic') + '</span>'; }

  /* Barra do topo das telas internas: voltar, título e, opcional, uma ação à direita. */
  function topo(titulo, sobre, op) {
    op = op || {};
    var volta = op.semVoltar ? '<span class="p1-topo-esp"></span>' :
      '<button type="button" class="p1-ico-bt" data-voltar aria-label="Voltar">' + ic(op.fechar ? 'fechar' : 'voltar') + '</button>';
    return '<header class="p1-topo">' + volta + '<div class="p1-topo-tx">' + (sobre ? '<small>' + esc(sobre) + '</small>' : '') +
      '<h1>' + esc(titulo) + '</h1></div>' + (op.direita || '') + '</header>';
  }

  /* Barra inferior: Painel, Histórico, [Lançar], Carro, Viagem. */
  function nav(ativo) {
    function b(id, tela, nome, icone) {
      return '<button type="button" class="p1-nav-bt' + (ativo === id ? ' ativo' : '') + '" data-ir="' + tela + '"' + (ativo === id ? ' aria-current="page"' : '') + '>' +
        ic(icone) + '<span>' + nome + '</span></button>';
    }
    return '<nav class="p1-nav" aria-label="Navegação">' +
      b('painel', 't04', 'Painel', 'painel') + b('historico', 't10', 'Histórico', 'linhaTempo') +
      '<button type="button" class="p1-nav-lancar" data-ir="t05" data-caminho="lancar">' + ic('lancar') + '<span>Lançar</span></button>' +
      b('carro', 't12', 'Carro', 'carro') + b('viagem', 't15', 'Viagem', 'bandeira') + '</nav>';
  }

  /* Leitura de instrumento: rótulo pequeno e valor grande. */
  function leitura(rotulo, valor, cls) {
    return '<div class="p1-leit ' + (cls || '') + '"><span>' + esc(rotulo) + '</span><b>' + valor + '</b></div>';
  }
  /* Linha de ficha: rótulo à esquerda, valor à direita. */
  function linha(rotulo, valor, cls) {
    return '<div class="p1-linha ' + (cls || '') + '"><span>' + esc(rotulo) + '</span><b>' + valor + '</b></div>';
  }

  /* Folha que sobe de baixo, com véu: o grupo inteiro abre e fecha com data-alterna. */
  function folha(id, titulo, corpo) {
    return '<div class="p1-folha-grupo" id="' + id + '">' +
      '<div class="pt-veu" data-alterna="#' + id + '"></div>' +
      '<section class="pt-folha" aria-label="' + esc(titulo) + '">' +
        '<div class="p1-folha-cab"><h2>' + esc(titulo) + '</h2><button type="button" class="p1-ico-bt" data-alterna="#' + id + '" aria-label="Fechar">' + ic('fechar') + '</button></div>' +
        corpo + '</section></div>';
  }

  function vozFaixa(texto, cls) {
    return '<div class="d01-balao p1-voz ' + (cls || '') + '">' + pneuMarca('d01-balao-pneu') + '<p>' + esc(texto) + '</p></div>';
  }

  /* Grupo de escolha única (apelido): marca só a opção tocada. */
  function escolhaUnica(raiz) {
    raiz.querySelectorAll('[data-p1-grupo]').forEach(function (g) {
      g.addEventListener('click', function (ev) {
        var b = ev.target.closest('.p1-opcao');
        if (!b || !g.contains(b)) return;
        g.querySelectorAll('.p1-opcao').forEach(function (o) { o.classList.toggle('marcado', o === b); o.setAttribute('aria-checked', String(o === b)); });
      });
    });
  }

  /* ---------- tela inicial (t04) e a mesma sem sinal (e2) ---------- */
  function inicio(c, semSinal) {
    var venc = D.vencimentos[0], breve = D.vencimentos[1], lac = D.lacunas[0], ult = D.ultimoRegistro;
    var S = D.estadosTela.semSinal;
    var filaHtml = semSinal ?
      '<div class="pt-semsinal p1-semsinal">' + ic('semSinal') + '<span>' + esc(S.texto) + '</span></div>' : '';
    var filaCartao = semSinal ?
      '<section class="p1-fila" aria-label="Fila de envio">' +
        '<p class="pt-rotulo">' + ic('fila', 'p1-rot-ic') + 'Fila de envio · ' + S.fila.length + ' itens</p>' +
        S.fila.map(function (f) {
          return '<div class="p1-fila-item">' + ic(f.tipo === 'foto' ? 'nota' : 'link') + '<span><b>' + esc(f.item) + '</b><em>' + esc(f.estado) + '</em></span></div>';
        }).join('') +
        '<p class="p1-nota">' + esc(S.explica) + '</p></section>' : '';
    return '<div class="p1-tela p1-casa">' +
      '<header class="p1-cab">' +
        '<div class="p1-cab-nome">' + pneuMarca('p1-cab-pneu') + '<div><b>' + esc(V.apelido) + '</b><span>' + esc(V.modelo) + ' · ' + esc(V.placa) + '</span></div></div>' +
        '<button type="button" class="p1-conta-bt" data-alterna="#p1-conta" aria-label="Conta">' + ic('usuario') + '<span>Conta</span></button>' +
      '</header>' + filaHtml +
      '<div class="pt-rola"><div class="p1-conteudo p1-painel">' +
        '<section class="p1-odo-bloco" aria-label="Hodômetro">' + hodometro(V.km) + '</section>' +
        vozFaixa(D.voz.inicio) +
        filaCartao +
        '<button type="button" class="p1-alerta" data-ir="t14b">' +
          luz('filtroAr') +
          '<span class="p1-alerta-tx"><span class="p1-alerta-sobre">' + P.selo('vencido') + '</span><b>' + esc(venc.item) + '</b><em>' + esc(venc.componente) + '</em></span>' +
          ic('avancar', 'ic p1-seta') +
        '</button>' +
        '<div class="p1-instrumentos">' +
          '<button type="button" class="p1-instr breve" data-aviso="Óleo do motor: vence em 600 km. Quando trocar, toque em Lançar.">' +
            '<span class="p1-instr-cab">' + icp('oleo') + '<b>' + esc(breve.item) + '</b></span>' +
            mostrador(0.88) +
            '<span class="p1-instr-valor"><small>faltam</small><b>' + esc(breve.faltaKm) + '</b><small>km</small></span>' +
            P.selo('breve', 'Vence em breve', 'p1-instr-selo') +
          '</button>' +
          '<div class="p1-instr apagado">' +
            '<span class="p1-instr-cab">' + icp('caixa') + '<b>Óleo da caixa de transferência</b></span>' +
            mostrador(0, true) +
            P.selo('sem-registro', lac.texto, 'p1-instr-selo') +
            '<button type="button" class="pt-botao leve pequeno p1-informar" data-aviso="Aqui você informa quando foi a última troca, mesmo aproximada.">' + esc(lac.acao) + '</button>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="p1-ultimo" data-ir="t11">' + icp('diferencial') +
          '<span><small>Último registro</small><b>' + esc(ult.item) + '</b><em>' + esc(ult.data) + ' · ' + esc(ult.km) + ' km</em></span>' + ic('avancar', 'ic p1-seta') + '</button>' +
      '</div></div>' +
      nav('painel') +
      folha('p1-conta', 'Conta',
        '<div class="p1-conta-quem">' + ic('usuario') + '<span><b>' + esc(D.dono.nome) + '</b><em>Dono · ' + esc(V.apelido) + ', ' + esc(V.placa) + '</em></span></div>' +
        '<button type="button" class="p1-menu-it" data-ir="e2">' + ic('fila') + '<span><b>Fila de envio</b><em>' + S.fila.length + ' itens aguardando sinal</em></span>' + ic('avancar', 'ic p1-seta') + '</button>' +
        '<button type="button" class="p1-menu-it" data-aviso="Bia pode ver o carro e marcar o checklist.">' + ic('pessoas') + '<span><b>Motoristas convidados</b><em>' + esc(D.convidada.nome) + ' · ' + esc(D.convidada.papel) + '</em></span>' + ic('avancar', 'ic p1-seta') + '</button>' +
        '<button type="button" class="p1-menu-it" data-ir="t18">' + ic('enviar') + '<span><b>Transferir veículo</b><em>Para quem comprar ' + esc(V.apelido) + '</em></span>' + ic('avancar', 'ic p1-seta') + '</button>') +
      '</div>';
  }

  /* ---------- as telas ---------- */
  var telas = {};

  /* 1 · Abertura e entrada */
  telas.t01 = {
    escura: true,
    html: function () {
      return '<div class="p1-abertura">' +
        '<svg class="p1-abertura-rastro" viewBox="0 0 360 772" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g transform="translate(-30 820) rotate(-62)" style="color:#ff6b1f"><use href="#d01-rastroH" width="289" height="110" x="0" y="-55"/><use href="#d01-rastroH" width="289" height="110" x="289" y="-55"/><use href="#d01-rastroH" width="289" height="110" x="578" y="-55"/></g></svg>' +
        '<div class="p1-abertura-logo">' + P.marca('logoVEscuro', '', 'Diário da Bruta, manutenção 4x4') + '</div>' +
        '<div class="p1-abertura-acoes">' +
          '<button type="button" class="pt-botao p1-bt-claro" data-ir="t02">' + esc(D.entrada.google) + '</button>' +
          '<button type="button" class="pt-botao p1-bt-contorno" data-ir="t02">' + ic('enviar') + esc(D.entrada.email) + '</button>' +
          '<button type="button" class="pt-botao texto p1-bt-link" data-ir="t02">' + esc(D.entrada.criar) + '</button>' +
          '<p class="p1-aceite">' + esc(D.entrada.aceite) + '</p>' +
        '</div></div>';
    }
  };

  /* 2 · Cadastro do veículo */
  telas.t02 = {
    html: function () {
      return '<div class="p1-tela">' + topo('Cadastrar veículo', 'Passo 1 de 2', { semVoltar: true }) +
        '<div class="pt-rola"><div class="p1-conteudo">' +
          '<div class="p1-placa-campo"><span class="pt-rotulo">Placa</span><div class="p1-placa"><small>BRASIL</small><b>' + esc(V.placa) + '</b></div></div>' +
          '<div class="p1-dupla">' +
            '<label class="pt-campo"><span>Marca</span><span class="pt-entrada">' + esc(V.marca) + '</span></label>' +
            '<label class="pt-campo"><span>Modelo</span><span class="pt-entrada">' + esc(V.modelo) + '</span></label>' +
          '</div>' +
          '<div class="p1-dupla p1-dupla-ano">' +
            '<label class="pt-campo"><span>Ano</span><span class="pt-entrada">' + esc(V.ano) + '</span></label>' +
            '<label class="pt-campo"><span>Km atual no painel</span><span class="pt-entrada p1-entrada-km"><b>' + esc(V.km) + '</b> km</span></label>' +
          '</div>' +
          '<fieldset class="p1-apelido" data-p1-grupo><legend class="pt-rotulo">Como o carro fala com você</legend>' +
            D.formasApelido.map(function (f) {
              var m = f.rotulo === V.apelido;
              return '<button type="button" role="radio" aria-checked="' + m + '" class="p1-opcao' + (m ? ' marcado' : '') + '">' +
                '<span class="p1-radio" aria-hidden="true"></span><span><b>' + esc(f.rotulo) + '</b><em>"' + esc(f.exemplo) + '"</em></span></button>';
            }).join('') +
          '</fieldset>' +
          '<div class="pt-campo"><span>Combustível (opcional)</span><div class="p1-chips">' +
            '<button type="button" class="pt-chip marcado" data-marca aria-pressed="true">' + ic('gota') + esc(V.combustivel) + '</button>' +
            '<button type="button" class="pt-chip" data-marca aria-pressed="false">Gasolina</button>' +
            '<button type="button" class="pt-chip" data-marca aria-pressed="false">Flex</button></div></div>' +
        '</div></div>' +
        '<div class="p1-pe"><button type="button" class="pt-botao" data-ir="t03">Salvar e continuar</button></div></div>';
    },
    ao: escolhaUnica
  };

  /* 3 · Primeiro uso */
  telas.t03 = {
    html: function () {
      var PU = D.primeiroUso;
      return '<div class="p1-tela">' + topo('O que ' + V.apelido + ' já tem', 'Passo 2 de 2') +
        '<div class="pt-rola"><div class="p1-conteudo">' +
          '<section><p class="pt-rotulo">Upgrades que já tem · toque para marcar</p><div class="p1-chips">' +
            D.upgrades.map(function (u) {
              return '<button type="button" class="pt-chip p1-chip-check marcado" data-marca aria-pressed="true">' + ic('check') + esc(u.nome) + '</button>';
            }).join('') +
            D.upgradesNaoMarcados.map(function (n) {
              return '<button type="button" class="pt-chip p1-chip-check" data-marca aria-pressed="false">' + ic('check') + esc(n) + '</button>';
            }).join('') +
          '</div></section>' +
          '<section><p class="pt-rotulo">Últimas trocas</p><div class="p1-trocas">' +
            PU.trocas.map(function (t) {
              var nl = t.estado === 'nao-lembro';
              return '<div class="p1-troca' + (nl ? ' nl' : '') + '"><b>' + esc(t.item) + '</b>' +
                (nl ? '<span class="p1-troca-acoes"><span class="pt-entrada vazio">dd/mm/aaaa · km</span>' +
                        '<button type="button" class="p1-naolembro marcado" data-marca aria-pressed="true"><span class="pt-caixa">' + ic('check') + '</span>' + esc(PU.naoLembro) + '</button></span>'
                    : '<span class="p1-troca-resp">' + ic('check', 'ic p1-ok') + esc(t.resposta) + '</span>') +
                '</div>';
            }).join('') +
          '</div><p class="p1-nota">' + esc(PU.explica) + '</p></section>' +
        '</div></div>' +
        '<div class="p1-pe"><button type="button" class="pt-botao" data-ir="t04">Concluir</button></div></div>';
    }
  };

  /* 4 · Tela inicial: o painel */
  telas.t04 = { html: function (c) { return inicio(c, false); } };

  /* 5 · Lançar: escolha do item */
  telas.t05 = {
    html: function () {
      var L = D.lancar;
      return '<div class="p1-tela">' + topo('Lançar', null, { fechar: true }) +
        '<div class="pt-rola"><div class="p1-conteudo">' +
          '<label class="pt-campo"><span>' + esc(L.campo) + '</span><span class="pt-entrada p1-digitando">' + ic('busca') + '<span>' + esc(L.digitado) + '</span><i class="p1-cursor" aria-hidden="true"></i></span></label>' +
          '<div class="p1-sugestoes" role="list" aria-label="Sugestões do dicionário">' +
            L.sugestoes.map(function (s, n) {
              return '<button type="button" role="listitem" class="p1-sug' + (s.principal ? ' principal' : '') + '"' + (n === 0 ? ' data-ir="t06" data-caminho="sugestao"' : ' data-aviso="Abre a ficha de ' + esc(s.item.toLowerCase()) + '."') + '>' +
                (s.principal ? icp('diferencial') : ic('mais')) + '<span><b>' + esc(s.item) + '</b><em>' + esc(s.detalhe) + '</em></span>' + ic('avancar', 'ic p1-seta') + '</button>';
            }).join('') +
            '<button type="button" class="p1-sug criar" data-aviso="Item novo criado. Ele entra no dicionário do aparelho.">' + ic('lancar') + '<span><b>' + esc(L.criar) + '</b></span></button>' +
          '</div>' +
          '<p class="p1-nota">' + ic('info', 'ic p1-nota-ic') + esc(L.semIA) + '</p>' +
        '</div></div>' +
        '<div class="p1-pe p1-atalhos">' +
          '<button type="button" class="p1-atalho" data-ir="t05c" data-caminho="foto">' + ic('camera') + '<span><b>Foto</b><em>' + esc(L.foto) + '</em></span></button>' +
          '<button type="button" class="p1-atalho" data-ir="t05v">' + ic('microfone') + '<span><b>Voz</b><em>' + esc(L.voz) + '</em></span></button>' +
        '</div></div>';
    }
  };

  /* 5c · Câmera (passagem) */
  telas.t05c = {
    escura: true,
    html: function () {
      return '<div class="p1-camera">' +
        '<header class="p1-camera-topo"><button type="button" class="p1-ico-bt claro" data-voltar aria-label="Fechar a câmera">' + ic('fechar') + '</button><b>Foto da nota ou do rótulo</b></header>' +
        '<div class="p1-visor">' + P.foto('nota', 'Nota fiscal da Preparadora Serra Azul no visor') +
          '<span class="p1-canto a"></span><span class="p1-canto b"></span><span class="p1-canto c"></span><span class="p1-canto d"></span></div>' +
        '<p class="p1-camera-dica">Enquadre a nota inteira, com boa luz.</p>' +
        '<div class="p1-camera-pe">' +
          '<button type="button" class="p1-disparo" data-ir="t08" data-caminho="disparar" aria-label="Tirar a foto"><span></span></button>' +
          '<button type="button" class="p1-camera-link" data-ir="e3">Simular foto ilegível</button>' +
        '</div></div>';
    }
  };

  /* 5v · Voz (passagem) */
  telas.t05v = {
    html: function () {
      var barras = '';
      [10, 22, 34, 18, 40, 28, 14, 36, 24, 12, 30, 20, 8].forEach(function (h) { barras += '<i style="height:' + h + 'px"></i>'; });
      return '<div class="p1-tela">' + topo('Falar o que foi feito', null, { fechar: true }) +
        '<div class="pt-rola"><div class="p1-conteudo p1-voz-tela">' +
          '<div class="p1-ouvindo"><span class="p1-mic">' + ic('microfone') + '</span><b>Ouvindo…</b><div class="p1-ondas" aria-hidden="true">' + barras + '</div></div>' +
          '<label class="pt-campo"><span>O que entendi · toque para corrigir</span>' +
            '<span class="pt-entrada p1-transcricao">troquei o óleo do diferencial traseiro' + ic('editar', 'ic p1-editar') + '</span></label>' +
          '<p class="p1-nota">' + ic('info', 'ic p1-nota-ic') + 'O áudio é apagado assim que vira texto. Só o texto fica no registro.</p>' +
        '</div></div>' +
        '<div class="p1-pe"><button type="button" class="pt-botao" data-ir="t06">Continuar</button></div></div>';
    }
  };

  /* 6 · Ficha de fluido */
  telas.t06 = {
    html: function () {
      var F = D.fichaFluido;
      var ess = F.essenciais.map(function (e) {
        if (e.valor) return '<div class="p1-campo-ok">' + linha(e.campo, esc(e.valor)) + '</div>';
        return '<div class="p1-falta">' +
          '<div class="p1-falta-cab"><span class="pt-rotulo">' + esc(e.campo) + '</span>' + P.selo('incompleto', 'Faltando') + '</div>' +
          '<span class="pt-entrada falta">' + esc(e.pergunta) + '</span>' +
          '<p class="p1-ajuda">' + esc(e.ajuda) + '</p>' +
          '<div class="p1-dupla">' +
            '<button type="button" class="pt-botao sec pequeno" data-ir="t11" data-aviso="Salvo com a marca &quot;não informado&quot;.">' + esc(F.botaoNaoSei) + '</button>' +
            '<button type="button" class="pt-botao sec pequeno" data-aviso="Abre a câmera para o rótulo.">' + ic('camera') + esc(F.botaoFoto) + '</button>' +
          '</div></div>';
      }).join('');
      return '<div class="p1-tela">' + topo(F.titulo, 'Ficha de fluido') +
        '<div class="pt-rola"><div class="p1-conteudo">' +
          '<div class="p1-leituras">' + leitura('Data', esc(F.data)) + leitura('Km', esc(F.km) + '<small> km</small>') + '</div>' +
          '<section class="p1-essenciais"><p class="pt-rotulo">Essenciais · 3 de 4</p>' + ess + '</section>' +
          '<div class="pt-campo"><span>O que foi feito</span><div class="p1-chips">' +
            F.naturezas.map(function (n) { var m = n === F.natureza; return '<button type="button" class="pt-chip' + (m ? ' marcado' : '') + '" data-marca aria-pressed="' + m + '">' + esc(n) + '</button>'; }).join('') +
          '</div></div>' +
          linha('Quem fez', esc(F.quemFez)) +
          '<div class="p1-sanfona" id="p1-opc"><button type="button" class="p1-sanfona-bt" data-alterna="#p1-opc"><span>Mais detalhes (opcionais)</span>' + ic('abaixo', 'ic p1-sanfona-ic') + '</button>' +
            '<div class="p1-sanfona-corpo">' + F.opcionais.map(function (o) { return '<div class="p1-linha"><span>' + esc(o) + '</span><b class="p1-vazio">Adicionar</b></div>'; }).join('') + '</div></div>' +
        '</div></div>' +
        '<div class="p1-pe"><p class="p1-pe-nota">' + esc(F.explicaDepois) + '</p>' +
          '<button type="button" class="pt-botao" data-ir="t11" data-caminho="depois" data-aviso="Salvo como incompleto: falta a marca">' + esc(F.botaoDepois) + '</button></div></div>';
    }
  };

  /* 7 · Ficha de elétrico */
  telas.t07 = {
    html: function () {
      var Tm = D.tomada;
      return '<div class="p1-tela">' + topo(Tm.titulo, 'Ficha de elétrico') +
        '<div class="pt-rola"><div class="p1-conteudo">' +
          '<section class="p1-fusivel" aria-label="Fusível">' + ic('fusivel', 'ic p1-fusivel-ic') +
            '<div><span>Fusível</span><b>' + esc(Tm.fusivel) + '</b><em>' + esc(Tm.fusivelLocal) + '</em></div></section>' +
          '<div class="p1-ficha">' +
            linha('Local', esc(Tm.local)) + linha('Origem da energia', esc(Tm.origem)) + linha('Ligação', esc(Tm.ligacao)) +
            linha('Item', esc(Tm.item)) + linha('O que foi feito', esc(Tm.natureza)) +
          '</div>' +
          '<section><p class="pt-rotulo">Fotos · ' + Tm.fotos.length + '</p><div class="p1-fotos">' +
            Tm.fotos.map(function (f) { return '<figure>' + P.foto(f.id, f.legenda) + '<figcaption>' + esc(f.legenda) + '</figcaption></figure>'; }).join('') +
          '</div></section>' +
        '</div></div>' +
        '<div class="p1-pe"><button type="button" class="pt-botao sec" data-ir="t13">' + ic('raio') + 'Ver no mapa elétrico</button></div></div>';
    }
  };

  /* 8 · Revisão do que a leitura achou */
  telas.t08 = {
    html: function () {
      var N = D.nota;
      var lido = '<span class="p1-lido">' + ic('nota', 'ic') + esc(N.destaque) + '</span>';
      function campo(k) {
        if (k.valor) return '<div class="pt-campo p1-campo-ia"><span>' + esc(k.campo) + lido + '</span><span class="pt-entrada ia">' + esc(k.valor) + '</span></div>';
        return '<div class="pt-campo"><span>' + esc(k.campo) + '</span><span class="pt-entrada falta">Não veio na nota</span></div>';
      }
      var itens = N.itens.map(function (it, n) {
        return '<article class="p1-item-nota">' +
          '<header><span class="p1-item-n">' + (n + 1) + '</span><span><b>' + esc(it.item) + '</b><em>' + esc(it.ficha) + ' · ' + esc(it.componente) + '</em></span></header>' +
          it.campos.map(campo).join('') +
          (n === 0 ? '<div class="p1-pergunta"><p>' + ic('info', 'ic') + esc(N.pergunta) + '</p><div class="p1-respostas">' +
            N.respostas.map(function (r) { return '<button type="button" class="pt-botao leve pequeno" data-marca aria-pressed="false">' + esc(r) + '</button>'; }).join('') + '</div></div>' : '') +
          '<button type="button" class="pt-botao texto p1-descartar" data-aviso="Item descartado. Ele não será salvo.">' + ic('lixeira') + esc(N.descartar) + '</button>' +
          '</article>';
      }).join('');
      return '<div class="p1-tela">' + topo('Conferir a leitura', 'Foto da nota') +
        '<div class="pt-rola"><div class="p1-conteudo">' +
          '<p class="p1-aviso-ia">' + ic('info', 'ic') + esc(N.aviso) + '</p>' +
          '<div class="p1-nota-cab"><div class="p1-nota-mini">' + P.foto('nota', 'A nota fotografada') + '</div>' +
            '<div class="p1-nota-campos">' +
              '<div class="pt-campo p1-campo-ia"><span>Oficina' + lido + '</span><span class="pt-entrada ia">' + esc(N.oficina) + '</span></div>' +
              '<div class="pt-campo p1-campo-ia"><span>Data' + lido + '</span><span class="pt-entrada ia">' + esc(N.data) + '</span></div>' +
            '</div></div>' +
          '<div class="p1-km-falta"><p><b>Km</b> · ' + esc(N.kmTexto) + '</p><button type="button" class="pt-botao sec pequeno" data-aviso="Abre a câmera para o hodômetro.">' + ic('hodometro') + esc(N.kmAcao) + '</button></div>' +
          itens +
          '<p class="p1-nota">' + esc(N.visita) + '</p>' +
        '</div></div>' +
        '<div class="p1-pe"><button type="button" class="pt-botao" data-ir="t09" data-caminho="confirmar">' + ic('check') + esc(N.confirmar) + '</button></div></div>';
    }
  };

  /* 9 · Registro salvo */
  telas.t09 = {
    html: function () {
      var R = D.registroSalvo;
      return '<div class="p1-tela">' + topo(R.titulo, null, { semVoltar: true }) +
        '<div class="pt-rola"><div class="p1-conteudo">' +
          '<section class="p1-salvo">' +
            '<span class="p1-salvo-ok">' + ic('check') + '</span>' +
            '<div><b>' + esc(R.oficina) + '</b><em>' + esc(R.data) + '</em></div>' +
          '</section>' +
          '<div class="p1-ficha">' +
            R.itens.map(function (i) { return '<div class="p1-linha"><span>' + ic('check', 'ic p1-ok') + esc(i) + '</span><b>' + P.selo('dia', 'Salvo') + '</b></div>'; }).join('') +
          '</div>' +
          '<div class="p1-evid">' + P.evidencia(R.evidencia) + '<span>' + esc(R.evidenciaPor) + '</span></div>' +
          '<p class="p1-autor">' + ic('usuario', 'ic') + esc(R.criadoEm) + '</p>' +
          '<div class="p1-pendente">' + P.selo('incompleto', 'Pendente') + '<p>' + esc(R.pendente) + '</p></div>' +
          '<p class="p1-nota">' + esc(R.sobe) + '</p>' +
        '</div></div>' +
        '<div class="p1-pe">' +
          '<button type="button" class="pt-botao" data-alterna="#p1-enviar">' + ic('oficina') + esc(R.enviar) + '</button>' +
          '<button type="button" class="pt-botao texto" data-ir="t04">Voltar ao painel</button></div>' +
        folha('p1-enviar', 'Enviar à oficina',
          '<p class="p1-folha-tx">' + esc(R.enviarExplica) + '</p>' +
          '<div class="p1-link">' + ic('link') + '<span>' + esc(D.site.endereco) + '/<wbr>oficina/<wbr>confirmar</span></div>' +
          '<button type="button" class="pt-botao" data-aviso="Link pronto para enviar pelo WhatsApp.">' + ic('enviar') + 'Enviar pelo WhatsApp</button>' +
          '<button type="button" class="pt-botao sec" data-aviso="Link copiado.">' + ic('link') + 'Copiar o link</button>' +
          '<button type="button" class="pt-botao texto" data-ir="t20">Ver a página que a oficina recebe</button>') +
        '</div>';
    }
  };

  /* 10 · Histórico */
  telas.t10 = {
    html: function () {
      var comData = D.historico.filter(function (h) { return !h.primeiroUso; });
      var semData = D.historico.filter(function (h) { return h.primeiroUso; });
      return '<div class="p1-tela">' + topo('Histórico', V.apelido + ' · ' + D.historico.length + ' registros', { semVoltar: true }) +
        '<div class="p1-busca"><label class="pt-campo"><span>Buscar</span><span class="pt-entrada vazio">' + ic('busca') + esc(D.buscaRotulo) + '</span></label>' +
          '<div class="p1-filtros" role="group" aria-label="Filtrar por componente">' +
            D.filtrosComponente.map(function (f, n) { return '<button type="button" class="pt-chip' + (n === 0 ? ' marcado' : '') + '" data-marca aria-pressed="' + (n === 0) + '">' + esc(f) + '</button>'; }).join('') +
          '</div></div>' +
        '<div class="pt-rola"><div class="p1-conteudo p1-tempo">' +
          comData.map(function (h) {
            return '<button type="button" class="p1-reg" data-ir="t11">' +
              '<span class="p1-reg-quando"><b>' + esc(h.data.slice(0, 5)) + '</b><small>' + esc(h.data.slice(6)) + '</small><em>' + esc(h.km) + ' km</em></span>' +
              '<span class="p1-reg-o"><b>' + esc(h.item) + '</b><em>' + esc(h.natureza) + ' · ' + esc(h.detalhe) + '</em>' + P.evidencia(h.evidencia) + '</span>' + ic('avancar', 'ic p1-seta') + '</button>';
          }).join('') +
          '<p class="pt-rotulo p1-sep">Informado no primeiro uso · sem data</p>' +
          semData.map(function (h) {
            return '<div class="p1-pu"><span class="p1-reg-o"><b>' + esc(h.item) + '</b><em>' + esc(h.componente) + ' · sem data</em></span>' + P.evidencia(h.evidencia) + '</div>';
          }).join('') +
        '</div></div>' + nav('historico') + '</div>';
    }
  };

  /* 11 · Componente: diferencial traseiro */
  telas.t11 = {
    html: function () {
      var C = D.componente, U = D.ultimoRegistro;
      return '<div class="p1-tela">' + topo(C.nome, 'Componente') +
        '<div class="pt-rola"><div class="p1-conteudo">' +
          '<div class="p1-leituras">' +
            leitura('Último registro', esc(U.data) + '<small>' + esc(U.km) + ' km</small>') +
            leitura('Próximo vencimento', esc(C.proximo), 'apagado') +
          '</div>' +
          '<section class="p1-intervalo">' +
            '<p class="pt-rotulo">Intervalo</p>' +
            '<p class="p1-intervalo-tx">' + P.selo('sem-registro', C.intervaloTexto) + '</p>' +
            '<p>' + esc(C.intervaloExplica) + '</p>' +
            '<p class="p1-manual">' + ic('documento', 'ic') + esc(C.manual) + '</p>' +
            '<button type="button" class="pt-botao sec" data-aviso="' + esc(C.proximoExplica) + '">' + ic('calendario') + esc(C.acaoIntervalo) + '</button>' +
          '</section>' +
          '<section><p class="pt-rotulo">Último registro</p><div class="p1-ficha">' +
            linha('Item', esc(U.item)) + linha('O que foi feito', esc(U.natureza)) +
            linha('Viscosidade', esc(U.viscosidade)) + linha('Especificação', esc(U.especificacao)) +
            linha('Marca', 'não informada', 'falta') + linha('Quem informou', esc(U.autor)) +
            '<div class="p1-linha"><span>Evidência</span><b>' + P.evidencia(U.evidencia) + '</b></div>' +
          '</div></section>' +
          '<section><p class="pt-rotulo">Histórico do componente</p>' +
            '<div class="p1-reg"><span class="p1-reg-quando"><b>' + esc(U.data.slice(0, 5)) + '</b><small>' + esc(U.data.slice(6)) + '</small><em>' + esc(U.km) + ' km</em></span>' +
            '<span class="p1-reg-o"><b>' + esc(U.natureza) + ' de óleo</b><em>' + esc(U.viscosidade) + ' · ' + esc(U.especificacao) + ' · marca não informada</em></span></div>' +
          '</section>' +
        '</div></div>' +
        '<div class="p1-pe"><button type="button" class="pt-botao" data-ir="t05">' + ic('lancar') + 'Lançar neste componente</button></div></div>';
    }
  };

  /* 12 · Ficha do carro e upgrades */
  telas.t12 = {
    html: function () {
      var U = D.ultimoRegistro, Pz = D.pesoAdicionado;
      return '<div class="p1-tela">' + topo(V.apelido, V.tipo + ' · ' + V.ano + ' · ' + V.combustivel.toLowerCase(), { semVoltar: true }) +
        '<div class="pt-rola"><div class="p1-conteudo">' +
          '<div class="p1-carro-cab">' + P.marca('picape', 'p1-carro-desenho', 'Picape genérica de perfil') +
            '<div class="p1-carro-dados">' + leitura('Placa', esc(V.placa)) + leitura('Km · ' + V.kmRotulo, esc(V.km))  + '</div></div>' +
          '<section><p class="pt-rotulo">Upgrades · ' + D.upgrades.length + '</p><div class="p1-upgs">' +
            D.upgrades.map(function (u) {
              var ico = ICONE_UPG[u.id] ? icp(ICONE_UPG[u.id]) : ic('tomada');
              var abre = u.id === 'tomada' ? ' data-ir="t07"' : ' data-aviso="' + esc(u.item) + ': ' + esc(u.detalhe) + '."';
              return '<button type="button" class="p1-upg-card"' + abre + '>' + ico + '<span><b>' + esc(u.nome) + '</b><em>' + esc(u.ficha) + ' · ' + esc(u.detalhe) + '</em></span>' +
                (u.seguranca ? '<span class="p1-seg">' + ic('aviso', 'ic') + 'Segurança</span>' : '') + ic('avancar', 'ic p1-seta') + '</button>';
            }).join('') +
          '</div></section>' +
          '<button type="button" class="pt-botao sec" data-ir="t13">' + ic('raio') + 'Mapa elétrico</button>' +
          '<section><p class="pt-rotulo">Último fluido</p>' +
            '<button type="button" class="p1-ultimo" data-ir="t11">' + icp('diferencial') + '<span><small>' + esc(U.componente) + '</small><b>' + esc(U.viscosidade) + ' ' + esc(U.especificacao) + '</b><em>' + esc(U.data) + ' · ' + esc(U.km) + ' km</em></span>' + ic('avancar', 'ic p1-seta') + '</button></section>' +
          '<section class="p1-peso"><p class="pt-rotulo">Peso adicionado</p>' +
            '<div class="p1-peso-linha">' + icp('peso') + '<b>' + esc(Pz.texto) + '</b></div>' +
            '<p class="p1-nota">' + esc(Pz.explica) + '</p>' +
            '<button type="button" class="pt-botao leve pequeno" data-aviso="Informe o peso de cada acessório, se souber.">' + esc(Pz.acao) + '</button></section>' +
        '</div></div>' + nav('carro') + '</div>';
    }
  };

  /* 13 · Mapa elétrico */
  telas.t13 = {
    html: function () {
      var Tm = D.tomada, M = D.mapaEletrico;
      var esquema = '<svg class="p1-esquema" viewBox="0 0 300 64" role="img" aria-label="Bateria, fusível de 15 A ao lado, fio até a tomada da caçamba">' +
        '<path class="p1-esq-fio" d="M58 32H122M178 32H242"/>' +
        '<rect class="p1-esq-caixa" x="6" y="12" width="52" height="40" rx="5"/><text x="32" y="37" text-anchor="middle">BAT</text>' +
        '<rect class="p1-esq-fus" x="122" y="10" width="56" height="44" rx="6"/><text x="150" y="38" text-anchor="middle" class="forte">15 A</text>' +
        '<rect class="p1-esq-caixa" x="242" y="12" width="52" height="40" rx="5"/><text x="268" y="37" text-anchor="middle">12 V</text></svg>';
      return '<div class="p1-tela">' + topo('Mapa elétrico', 'O que foi adicionado') +
        '<div class="pt-rola"><div class="p1-conteudo">' +
          '<p class="pt-semsinal">' + ic('semSinal') + '<span>' + esc(M.semSinal) + '</span></p>' +
          '<button type="button" class="p1-eletrico" data-ir="t07">' +
            '<span class="p1-eletrico-cab">' + ic('tomada') + '<b>' + esc(Tm.titulo) + '</b>' + ic('avancar', 'ic p1-seta') + '</span>' +
            '<span class="p1-eletrico-fus">' + ic('fusivel', 'ic') + '<span><small>Fusível</small><b>' + esc(Tm.fusivel) + '</b></span><span><small>Onde</small><b>' + esc(Tm.fusivelLocal) + '</b></span></span>' +
            esquema +
            '<span class="p1-eletrico-linhas">' +
              '<span><small>Local</small><b>' + esc(Tm.local) + '</b></span>' +
              '<span><small>Origem</small><b>' + esc(Tm.origem) + '</b></span></span>' +
          '</button>' +
          M.semLigacaoInformada.map(function (s) {
            return '<div class="p1-eletrico sem"><span class="p1-eletrico-cab">' + icp('guincho') + '<b>' + esc(s.item) + '</b></span>' +
              '<span class="p1-sem-lig">' + P.selo('sem-registro', s.texto) + '</span>' +
              '<button type="button" class="pt-botao leve pequeno" data-aviso="Anote fusível, local e origem da energia do guincho.">' + esc(s.acao) + '</button></div>';
          }).join('') +
        '</div></div></div>';
    }
  };

  /* 14 · Lembrete: a notificação, numa tela de bloqueio desenhada para o protótipo */
  telas.t14 = {
    status: false,
    html: function () {
      var L = D.lembrete;
      return '<div class="p1-bloqueio">' +
        '<svg class="p1-bloq-rastro" viewBox="0 0 360 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g transform="translate(120 900) rotate(-70)" style="color:#f4f4f2"><use href="#d01-rastroH" width="289" height="110" x="0" y="-55"/><use href="#d01-rastroH" width="289" height="110" x="289" y="-55"/><use href="#d01-rastroH" width="289" height="110" x="578" y="-55"/></g></svg>' +
        '<div class="p1-bloq-hora"><b>07:40</b><span>Terça · 1 de dezembro</span></div>' +
        '<p class="p1-bloq-rot">' + ic('sino', 'ic') + '1 aviso novo</p>' +
        '<button type="button" class="p1-notif" data-ir="t14b">' +
          '<span class="p1-notif-cab">' + P.iconeApp(28, 'no-escuro') + '<b>' + esc(L.notificacaoApp) + '</b><em>' + esc(L.notificacaoHora) + '</em></span>' +
          '<span class="p1-notif-tx">' + esc(D.voz.lembreteNotificacao) + '</span>' +
          '<span class="p1-notif-assina">' + pneuMarca('p1-notif-pneu') + esc(D.voz.assinatura) + '</span>' +
        '</button>' +
        '<p class="p1-bloq-dica">Toque na notificação para abrir</p>' +
        '</div>';
    }
  };

  /* 14b · Lembrete aberto (passagem da tela 14) */
  telas.t14b = {
    html: function () {
      var L = D.lembrete;
      return '<div class="p1-tela">' + topo('Lembrete', L.componente) +
        '<div class="pt-rola"><div class="p1-conteudo p1-lembrete">' +
          '<div class="p1-lembrete-luz">' + luz('filtroAr', 'grande') + '<div>' + P.selo('vencido') + '<b>' + esc(L.item) + '</b></div></div>' +
          vozFaixa(D.voz.lembrete, 'grande') +
          '<p class="d01-assina p1-assina">' + pneuMarca('') + esc(D.voz.assinatura) + '</p>' +
          '<div class="p1-silenciar"><button type="button" class="pt-botao texto" data-aviso="Filtro de ar silenciado. O histórico continua.">' + ic('silenciar') + esc(L.acoes.silenciar) + '</button>' +
          '<p>' + esc(L.silenciarExplica) + ' Você não recebe mais avisos deste item até reativar.</p></div>' +
        '</div></div>' +
        '<div class="p1-pe">' +
          '<button type="button" class="pt-botao" data-ir="t05">' + ic('lancar') + esc(L.acoes.registrar) + '</button>' +
          '<button type="button" class="pt-botao sec" data-alterna="#p1-adiar">' + ic('adiar') + esc(L.acoes.adiar) + '</button></div>' +
        folha('p1-adiar', 'Adiar o lembrete',
          '<p class="p1-folha-tx">Avisar de novo daqui a:</p><div class="p1-adiar-grade">' +
          L.adiarOpcoes.map(function (o) { return '<button type="button" class="pt-botao leve" data-alterna="#p1-adiar" data-aviso="Lembrete adiado: ' + esc(o) + '.">' + esc(o) + '</button>'; }).join('') + '</div>') +
        '</div>';
    }
  };

  /* 15 · Nova viagem */
  telas.t15 = {
    html: function () {
      var Vg = D.viagem;
      return '<div class="p1-tela">' + topo('Nova viagem', 'Checklist antes de sair', { semVoltar: true }) +
        '<div class="pt-rola"><div class="p1-conteudo">' +
          '<div class="p1-leituras grande">' +
            '<label class="p1-leit-campo"><span>Distância</span><b>' + esc(Vg.distancia) + '<small> km</small></b></label>' +
            '<label class="p1-leit-campo"><span>Dias</span><b>' + esc(Vg.dias) + '<small> dias</small></b></label>' +
          '</div>' +
          '<section><p class="pt-rotulo">Terrenos · toque para marcar</p><div class="p1-terrenos">' +
            Vg.terrenos.map(function (t) {
              var m = Vg.terrenosMarcados.indexOf(t) >= 0;
              return '<button type="button" class="p1-terreno' + (m ? ' marcado' : '') + '" data-marca aria-pressed="' + m + '">' + ic(TERRENO[t]) + '<span>' + esc(t) + '</span></button>';
            }).join('') +
          '</div></section>' +
          '<p class="p1-nota">' + esc(D.checklist.regraFixa) + '</p>' +
        '</div></div>' +
        '<div class="p1-pe p1-pe-nav"><button type="button" class="pt-botao" data-ir="t16">' + icp('lista') + esc(Vg.gerar) + '</button></div>' +
        nav('viagem') + '</div>';
    }
  };

  /* 16 · Checklist pré-expedição */
  function itemCheck(it) {
    var quem = it.marcado && it.marcadoPor ? '<em class="p1-quem">' + ic('check', 'ic') + 'Marcado por ' + esc(it.marcadoPor) + '</em>' : '';
    var seg = it.seguranca ? '<span class="p1-seg">' + ic('aviso', 'ic') + esc(D.checklist.seguranca) + '</span>' : '';
    if (it.tipo === 'lacuna') {
      return '<div class="p1-chk lacuna"><span class="p1-chk-ic">' + P.est('e-incompleto', 'ic') + '</span><span class="p1-chk-tx">' + esc(it.texto) + '</span>' +
        '<button type="button" class="pt-botao leve pequeno" data-aviso="Informe a data ou o km, mesmo aproximados.">' + esc(it.acao) + '</button></div>';
    }
    return '<button type="button" class="p1-chk' + (it.marcado ? ' marcado' : '') + '" data-marca aria-pressed="' + it.marcado + '">' +
      '<span class="pt-caixa">' + ic('check') + '</span><span class="p1-chk-tx">' + seg + esc(it.texto) + quem + '</span></button>';
  }
  telas.t16 = {
    html: function () {
      var K = D.checklist, Vg = D.viagem;
      var total = 0, marc = 0;
      K.blocos.forEach(function (b) { b.itens.forEach(function (i) { total++; if (i.marcado) marc++; }); });
      var segs = '';
      for (var i = 0; i < total; i++) segs += '<i class="' + (i < marc ? 'cheio' : '') + '"></i>';
      return '<div class="p1-tela">' + topo('Checklist da viagem', Vg.distancia + ' km · ' + Vg.dias + ' dias · ' + Vg.terrenosMarcados.join(' e ')) +
        '<div class="pt-rola"><div class="p1-conteudo">' +
          '<div class="d01-cartao-trilha p1-cartao-voz"><p class="d01-faixa">Na trilha</p><p class="d01-cartao-texto">' + esc(D.voz.checklist) + '</p>' +
            '<div class="d01-trilha" aria-hidden="true"></div><p class="d01-assina">' + pneuMarca('') + esc(D.voz.assinatura) + '</p></div>' +
          '<div class="p1-progresso"><div class="p1-progresso-num"><b>' + marc + '</b><span>de ' + total + ' conferidos</span></div><div class="p1-progresso-barra" aria-hidden="true">' + segs + '</div></div>' +
          K.blocos.map(function (b, n) {
            var m = b.itens.filter(function (x) { return x.marcado; }).length;
            return '<section class="p1-bloco"><header><span class="p1-bloco-n">' + (n + 1) + '</span><h2>' + esc(b.titulo) + '</h2><span class="p1-bloco-cont">' + (b.itens.length ? m + '/' + b.itens.length : '0') + '</span></header>' +
              (b.itens.length ? b.itens.map(itemCheck).join('') : '<p class="p1-bloco-vazio">' + P.est('e-dia', 'ic') + esc(b.vazio) + '</p>') + '</section>';
          }).join('') +
          '<section class="p1-calibragem">' + icp('pneu') + '<div><b>' + esc(K.calibragem.titulo) + '</b><p>' + esc(K.calibragem.texto) + '</p>' +
            '<button type="button" class="pt-botao leve pequeno" data-aviso="Cartão de calibragem aberto. Os valores são seus.">Abrir o cartão</button></div></section>' +
          '<p class="p1-nota">' + ic('info', 'ic p1-nota-ic') + esc(K.regraFixa) + '</p>' +
          '<button type="button" class="pt-botao texto" data-ir="t19">Ver como fica no plano gratuito</button>' +
        '</div></div>' +
        '<div class="p1-pe"><button type="button" class="pt-botao" data-ir="t17">' + ic('bandeira') + 'Voltei da viagem</button></div></div>';
    }
  };

  /* 17 · Volta da viagem */
  telas.t17 = {
    html: function () {
      var Vt = D.volta;
      return '<div class="p1-tela">' + topo('Volta da viagem', D.viagem.distancia + ' km · ' + D.viagem.dias + ' dias') +
        '<div class="pt-rola"><div class="p1-conteudo">' +
          '<section><p class="p1-pergunta-grande">' + esc(Vt.pergunta) + '</p><div class="p1-ocorr">' +
            Vt.ocorrencias.map(function (o) { var m = Vt.marcadas.indexOf(o) >= 0; return '<button type="button" class="p1-oc' + (m ? ' marcado' : '') + '" data-marca aria-pressed="' + m + '"><span class="pt-caixa">' + ic('check') + '</span>' + esc(o) + '</button>'; }).join('') +
          '</div></section>' +
          '<label class="pt-campo"><span>' + esc(Vt.kmChegadaRotulo) + '</span><span class="pt-entrada vazio">' + ic('hodometro') + 'Digite o km do painel</span></label>' +
          '<section><p class="pt-rotulo">' + esc(Vt.revisoesTitulo) + ' · ' + Vt.revisoes.length + '</p>' +
            Vt.revisoes.map(function (r) {
              return '<div class="p1-revisao">' + icp('diferencial') + '<div><b>' + esc(r.texto) + '</b><em>' + esc(r.motivo) + '</em>' + P.selo('breve', r.prazo) + '</div></div>';
            }).join('') +
            '<p class="p1-nota">' + esc(Vt.explica) + '</p></section>' +
        '</div></div>' +
        '<div class="p1-pe"><button type="button" class="pt-botao" data-ir="t04" data-aviso="Viagem encerrada. 1 revisão criada no painel.">Salvar</button></div></div>';
    }
  };

  /* 18 · Transferência (tom neutro) */
  telas.t18 = {
    html: function () {
      var Tr = D.transferencia;
      return '<div class="p1-tela">' + topo(Tr.titulo, V.apelido + ' · ' + V.placa) +
        '<div class="pt-rola"><div class="p1-conteudo">' +
          '<label class="pt-campo"><span>Novo dono</span><span class="pt-entrada">' + ic('usuario') + esc(Tr.para) + '</span></label>' +
          '<label class="pt-campo"><span>' + esc(Tr.campos[0]) + '</span><span class="pt-entrada">' + esc(Tr.email) + '</span></label>' +
          '<div class="p1-dupla">' +
            '<label class="pt-campo"><span>' + esc(Tr.campos[1]) + '</span><span class="pt-entrada vazio">dd/mm/aaaa</span></label>' +
            '<label class="pt-campo"><span>' + esc(Tr.campos[2]) + '</span><span class="pt-entrada vazio">km</span></label>' +
          '</div>' +
          '<section class="p1-previa"><div class="p1-previa-col vai"><p class="pt-rotulo">' + ic('enviar', 'ic p1-rot-ic') + 'Vai para a ' + esc(Tr.para) + '</p><ul>' +
            Tr.vai.map(function (x) { return '<li>' + ic('check', 'ic') + esc(x) + '</li>'; }).join('') + '</ul></div>' +
            '<div class="p1-previa-col fica"><p class="pt-rotulo">' + ic('cadeado', 'ic p1-rot-ic') + 'Fica com você</p><ul>' +
            Tr.fica.map(function (x) { return '<li>' + ic('cadeado', 'ic') + esc(x) + '</li>'; }).join('') + '</ul></div></section>' +
          '<button type="button" class="p1-chave" data-marca aria-pressed="false"><span><b>' + esc(Tr.opcaoNotas) + '</b><em>Desligado</em></span><span class="p1-chave-trilho"><i></i></span></button>' +
          '<button type="button" class="p1-menu-it" data-aviso="Escolha foto por foto o que vai junto.">' + ic('foto') + '<span><b>' + esc(Tr.fotos) + '</b><em>Nenhuma foto escolhida</em></span>' + ic('avancar', 'ic p1-seta') + '</button>' +
          '<p class="p1-nota">' + esc(Tr.prazos) + '</p>' +
        '</div></div>' +
        '<div class="p1-pe"><button type="button" class="pt-botao" data-aviso="Convite enviado para juliana@example.com.">' + ic('enviar') + esc(Tr.enviar) + '</button></div></div>';
    }
  };

  /* 19 · Oferta do plano pago, dentro do checklist (tom neutro) */
  telas.t19 = {
    html: function () {
      var O = D.oferta, K = D.checklist;
      return '<div class="p1-tela p1-oferta-tela">' + topo(O.contexto, D.viagem.distancia + ' km · ' + D.viagem.dias + ' dias') +
        '<div class="p1-oferta-fundo" aria-label="Checklist no plano gratuito">' +
          K.blocos.map(function (b, n) {
            var seg = b.itens.filter(function (i) { return i.seguranca; }).length;
            return '<div class="p1-of-bloco"><span class="p1-bloco-n">' + (n + 1) + '</span><b>' + esc(b.titulo) + '</b><span>' + b.itens.length + (b.itens.length === 1 ? ' item' : ' itens') + (seg ? ' · ' + seg + ' de segurança' : '') + '</span></div>';
          }).join('') +
          '<p class="p1-of-ocultos">' + ic('cadeado', 'ic') + esc(O.ocultos) + '</p>' +
        '</div>' +
        '<section class="p1-oferta" aria-label="Plano pago">' +
          '<div class="pt-rola"><div class="p1-oferta-in">' +
            '<p class="p1-oferta-gratis">' + esc(O.gratis) + '</p>' +
            '<p class="pt-rotulo">O plano pago libera</p><ul class="p1-libera">' + O.libera.map(function (x) { return '<li>' + ic('check', 'ic') + esc(x) + '</li>'; }).join('') + '</ul>' +
            '<div class="p1-precos">' +
              '<div class="p1-preco"><span>' + esc(O.anual.rotulo) + '</span><b>' + esc(O.anual.preco) + '</b><em>' + esc(O.anual.faixa) + '</em></div>' +
              '<div class="p1-preco"><span>' + esc(O.passe.rotulo) + '</span><b>' + esc(O.passe.preco) + '</b><em>' + esc(O.passe.explica) + '</em></div>' +
            '</div>' +
            '<p class="p1-nota">' + esc(O.saidaExplica) + '</p>' +
          '</div></div>' +
          '<div class="p1-pe p1-oferta-pe"><p class="p1-pe-nota">' + esc(O.teste) + '</p>' +
            '<button type="button" class="pt-botao" data-aviso="Teste de 30 dias começado.">Testar 30 dias grátis</button>' +
            '<button type="button" class="pt-botao sec" data-ir="t16">' + esc(O.saida) + '</button>' +
            '</div>' +
        '</section></div>';
    }
  };

  /* ---------- telas web (fundo branco, sem modo escuro, tom neutro) ---------- */
  function webCab(op) {
    op = op || {};
    return '<header class="p1-web-cab' + (op.escuro ? ' escuro' : '') + '"><span class="p1-web-logo">' + P.marca(op.escuro ? 'logoHEscuro' : 'logoH', '', 'Diário da Bruta, manutenção 4x4') + '</span>' + (op.direita || '') + '</header>';
  }

  /* 20 · Página da oficina */
  telas.t20 = {
    web: true,
    html: function () {
      var O = D.oficina;
      return '<div class="p1-web">' + webCab() +
        '<main class="p1-web-main p1-web-dois">' +
          '<div><h1 class="p1-web-h1">' + esc(O.titulo) + '</h1><p class="p1-web-lead">' + esc(O.pedido) + '</p>' +
            '<section class="p1-web-cartao"><p class="pt-rotulo">Serviço a confirmar</p>' +
              '<div class="p1-web-linhas">' + linha('Veículo', esc(O.veiculo)) + linha('Data', esc(O.data)) + linha('Km', esc(O.km)) + '</div>' +
              '<p class="pt-rotulo">Itens</p><ul class="p1-web-itens">' + O.itens.map(function (i) { return '<li>' + ic('check', 'ic') + esc(i) + '</li>'; }).join('') + '</ul>' +
            '</section>' +
            '<p class="p1-web-pequeno">' + ic('olhoFechado', 'ic') + esc(O.naoVe) + '</p>' +
          '</div>' +
          '<div><section class="p1-web-cartao"><p class="pt-rotulo">Dados da oficina</p>' +
            '<label class="pt-campo"><span>' + esc(O.campos[0]) + '</span><span class="pt-entrada">' + esc(O.nomeOficina) + '</span></label>' +
            '<label class="pt-campo"><span>' + esc(O.campos[1]) + '</span><span class="pt-entrada vazio">(00) 00000-0000</span></label>' +
            '<label class="pt-campo"><span>' + esc(O.campos[2]) + '</span><span class="pt-entrada vazio">00.000.000/0000-00</span></label>' +
            '<label class="pt-campo"><span>' + esc(O.campos[3]) + '</span><span class="pt-entrada vazio">Até 140 caracteres. Aparece no registro como da oficina.</span></label>' +
            '<p class="p1-web-aviso">' + ic('info', 'ic') + esc(O.aviso) + '</p>' +
            '<button type="button" class="pt-botao" data-aviso="Serviço confirmado. Obrigado.">' + ic('check') + esc(O.confirmar) + '</button>' +
            '<button type="button" class="pt-botao sec" data-aviso="Registrado: a oficina não reconhece este serviço.">' + esc(O.naoReconheco) + '</button>' +
          '</section>' +
          '<p class="p1-web-pequeno">' + esc(O.validade) + ' ' + esc(O.remocao) + '</p></div>' +
        '</main></div>';
    }
  };

  /* 21 · Relatório de venda */
  telas.t21 = {
    web: true,
    html: function () {
      var R = D.relatorio;
      return '<div class="p1-web">' + webCab({ direita: '<span class="p1-web-tag">' + ic('documento', 'ic') + 'Relatório</span>' }) +
        '<main class="p1-web-main">' +
          '<section class="p1-rel-capa">' +
            '<div><p class="pt-rotulo">' + esc(R.titulo) + '</p><h1 class="p1-web-h1">' + esc(R.carro) + '</h1>' +
              '<div class="p1-rel-num">' + leitura('Placa', esc(R.placa)) + leitura('Km', esc(V.km) + '<small> estimado</small>') + '</div>' +
              '<p class="p1-web-pequeno">' + esc(R.geradoPor) + '</p></div>' +
            P.marca('picape-cinza', 'p1-rel-picape', 'Picape genérica de perfil') +
          '</section>' +
          '<div class="p1-web-dois">' +
            '<section class="p1-web-cartao"><p class="pt-rotulo">Ficha do carro</p>' +
              '<div class="p1-web-linhas">' + linha('Tipo', esc(V.tipo)) + linha('Ano', esc(V.ano)) + linha('Combustível', esc(V.combustivel)) + linha('Km', esc(R.km)) + '</div>' +
              '<p class="pt-rotulo">' + esc(R.upgradesTexto) + '</p><ul class="p1-web-itens">' + D.upgrades.map(function (u) { return '<li>' + ic('check', 'ic') + esc(u.nome) + '</li>'; }).join('') + '</ul>' +
            '</section>' +
            '<section class="p1-web-cartao"><p class="pt-rotulo">Resumo por nível de evidência</p>' +
              '<div class="p1-rel-resumo">' + R.resumo.map(function (r) { return '<div><b>' + r.n + '</b>' + P.evidencia(r.nivel) + '<em>' + esc(D.evidencia[r.nivel].explica) + '</em></div>'; }).join('') + '</div>' +
              '<ul class="p1-web-extra">' + R.resumoExtra.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
            '</section>' +
          '</div>' +
          '<section class="p1-web-cartao"><p class="pt-rotulo">Histórico</p>' +
            R.historico.map(function (h) {
              return '<div class="p1-rel-reg"><span class="p1-reg-quando"><b>' + esc(h.data.slice(0, 5)) + '</b><small>' + esc(h.data.slice(6)) + '</small><em>' + (h.km ? esc(h.km) + ' km' : 'km não informado') + '</em></span>' +
                '<span class="p1-reg-o"><b>' + esc(h.item) + '</b><em>' + esc(h.detalhe) + '</em>' + (h.incompleto ? '<em class="p1-rel-inc">' + P.est('e-incompleto', 'ic') + esc(h.incompleto) + '</em>' : '') +
                '<span class="p1-rel-ev">' + P.evidencia(h.evidencia) + (h.criado ? '<small>' + esc(h.criado) + '</small>' : '') + '</span></span></div>';
            }).join('') +
          '</section>' +
          '<section class="p1-rel-limite"><h2>' + esc(R.limiteTitulo) + '</h2><p>' + esc(R.limite) + '</p></section>' +
          '<p class="p1-web-pequeno">' + ic('cadeado', 'ic') + esc(R.validade) + '</p>' +
        '</main></div>';
    }
  };

  /* 22 · Página inicial do site */
  telas.t22 = {
    web: true,
    html: function () {
      var S = D.site;
      return '<div class="p1-web p1-site">' +
        webCab({ escuro: true, direita: '<nav class="p1-site-menu">' + S.menu.map(function (m) { return '<button type="button" data-aviso="' + esc(m) + '">' + esc(m) + '</button>'; }).join('') + '<button type="button" class="p1-site-baixar" data-aviso="' + esc(S.baixarExplica) + '">' + esc(S.baixar) + '</button></nav>' }) +
        '<section class="p1-site-heroi"><div class="p1-site-heroi-tx"><p class="pt-rotulo">' + esc(S.titulo) + '</p><h1>' + esc(S.oQue) + '</h1><p>' + esc(S.paraQuem) + '</p>' +
          '<button type="button" class="pt-botao p1-site-cta" data-aviso="' + esc(S.baixarExplica) + '">' + esc(S.baixar) + '</button><small>' + esc(S.baixarExplica) + '</small></div>' +
          '<div class="p1-site-arte">' + P.marca('picape', 'p1-site-picape', 'Picape genérica de perfil') + '<div class="d01-trilha" aria-hidden="true"></div></div></section>' +
        '<section class="p1-site-pontos">' + S.pontos.map(function (p, n) { return '<article><span class="p1-site-n">' + (n + 1) + '</span><h2>' + esc(p.titulo) + '</h2><p>' + esc(p.texto) + '</p></article>'; }).join('') + '</section>' +
        '<section class="p1-site-gratis"><p>' + esc(S.gratis) + '</p><button type="button" class="pt-botao" data-aviso="' + esc(S.baixarExplica) + '">' + esc(S.baixar) + '</button></section>' +
        '<footer class="p1-site-pe">' + P.marca('logoHEscuro', 'p1-site-pe-logo', 'Diário da Bruta') + '<nav>' + S.rodape.map(function (r) { return '<button type="button" data-aviso="' + esc(r) + '">' + esc(r) + '</button>'; }).join('') + '</nav><small>' + esc(S.endereco) + '</small></footer>' +
        '</div>';
    }
  };

  /* ---------- os três estados ---------- */
  telas.e1 = {
    html: function () {
      var E = D.estadosTela.vazia;
      return '<div class="p1-tela p1-casa">' +
        '<header class="p1-cab"><div class="p1-cab-nome">' + pneuMarca('p1-cab-pneu') + '<div><b>Garagem</b><span>' + esc(D.dono.nome) + '</span></div></div></header>' +
        '<div class="pt-rola"><div class="p1-conteudo p1-vazia">' +
          '<div class="p1-odo apagado" role="img" aria-label="Hodômetro apagado"><div class="p1-odo-num">' + '<span class="p1-odo-cel">–</span><span class="p1-odo-cel">–</span><span class="p1-odo-ponto">.</span><span class="p1-odo-cel">–</span><span class="p1-odo-cel">–</span><span class="p1-odo-cel">–</span></div><div class="p1-odo-un"><b>km</b></div></div>' +
          '<div class="p1-instrumentos">' +
            '<div class="p1-instr apagado">' + mostrador(0, true) + '</div><div class="p1-instr apagado">' + mostrador(0, true) + '</div></div>' +
          '<h1 class="p1-vazia-tit">' + esc(E.titulo) + '</h1><p class="p1-vazia-tx">' + esc(E.texto) + '</p>' +
        '</div></div>' +
        '<div class="p1-pe"><button type="button" class="pt-botao" data-ir="t02">' + ic('lancar') + esc(E.acao) + '</button></div></div>';
    }
  };
  telas.e2 = { semSinal: true, html: function (c) { return inicio(c, true); } };
  telas.e3 = {
    html: function () {
      var E = D.estadosTela.erroFoto;
      return '<div class="p1-tela">' + topo('Foto da nota', null, { fechar: true }) +
        '<div class="pt-rola"><div class="p1-conteudo p1-erro">' +
          '<div class="p1-erro-foto">' + P.foto('notaIlegivel', 'Foto da nota ilegível') + '</div>' +
          '<h1>' + ic('aviso', 'ic') + esc(E.titulo) + '</h1><p>' + esc(E.texto) + '</p>' +
        '</div></div>' +
        '<div class="p1-pe"><button type="button" class="pt-botao" data-ir="t05">' + ic('teclado') + esc(E.acao) + '</button>' +
          '<button type="button" class="pt-botao sec" data-ir="t05c">' + ic('camera') + esc(E.outra) + '</button></div></div>';
    }
  };

  P.prototipo({
    id: 'p1', numero: 1, nome: 'Painel', arquivo: 'p1-painel.html',
    ideia: 'A tela inicial é um painel de instrumentos: hodômetro grande, luz de alerta para o que venceu, ponteiro para o que vence em breve e mostrador apagado para o que não tem registro.',
    nav: 'Barra inferior com Painel, Histórico, Carro e Viagem, e o botão Lançar no centro, no polegar. A Conta fica no topo do painel.',
    caminhos: [
      { id: 'foto', titulo: 'Lançar por foto da nota', fim: 't09', passos: [
        { tela: 't04', alvo: '[data-caminho="lancar"]', explica: 'Toque em Lançar, no centro da barra' },
        { tela: 't05', alvo: '[data-caminho="foto"]', explica: 'Toque em Foto' },
        { tela: 't05c', alvo: '[data-caminho="disparar"]', explica: 'Tire a foto da nota' },
        { tela: 't08', alvo: '[data-caminho="confirmar"]', explica: 'Confira e toque em Confirmar e salvar' } ] },
      { id: 'mao', titulo: 'Lançar à mão', fim: 't11', passos: [
        { tela: 't04', alvo: '[data-caminho="lancar"]', explica: 'Toque em Lançar, no centro da barra' },
        { tela: 't05', alvo: '[data-caminho="sugestao"]', explica: 'Toque na sugestão Óleo do diferencial' },
        { tela: 't06', alvo: '[data-caminho="depois"]', explica: 'Toque em Completar depois' } ] }
    ],
    telas: telas,
    extras: [
      { id: 't05c', nome: 'Câmera (foto da nota)' },
      { id: 't05v', nome: 'Voz (falar o que foi feito)' },
      { id: 't14b', nome: 'Lembrete aberto' }
    ]
  });
})();
