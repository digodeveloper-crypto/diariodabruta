/* Diário da Bruta · Protótipo 5 · Trilha (proposta livre da Cinema).
   A tela inicial é o rastro do carro numa régua de km, de baixo para cima: o passado embaixo, o que vem pela frente
   em cima, e o marcador "você está aqui" no meio, com "Marcar no rastro" (lançar) preso nele.
   O que venceu fica preso no marcador, "ficou para trás". O que não tem km (primeiro uso) e a lacuna ficam
   numa faixa lateral, "fora do rastro". Tudo pensado em km, como quem tem 4x4 pensa.
   Fatos só de comum/dados.js; números derivados (84.200 + 1.800, 84.200 − 78.600) calculados aqui a partir deles.
   Contrato no topo de comum/prototipo.js. */
(function () {
  'use strict';

  var P = window.Proto, D = P.D, esc = P.esc, ic = P.ic;
  var V = D.veiculo;

  /* ---------- números derivados dos dados (nada fixo) ---------- */
  function n(s) { return parseInt(String(s).replace(/\./g, ''), 10); }
  function fmt(x) { return String(x).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  var KM = n(V.km), KM_DIF = n(D.ultimoRegistro.km), FALTA_OLEO = n(D.vencimentos[1].faltaKm), VIAGEM = n(D.viagem.distancia);
  var SEM_KM = D.historico.filter(function (h) { return h.primeiroUso; });

  /* ---------- ícones próprios (do zero: grade 24, traço 2,2, cantos de bloco) ---------- */
  var T = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  var ICP = {
    // marcar no rastro: a divisa do rastro com um sinal de mais
    marcar: '<path ' + T + ' d="M3 15l6-5 6 5 M3 20l6-5 6 5"/><path ' + T + ' stroke-width="2.6" d="M18.5 3v8 M14.5 7h8"/>',
    // régua de km
    regua: '<path ' + T + ' d="M8 2.5v19 M8 5h4 M8 9h6 M8 13h4 M8 17h6 M8 21h4"/>',
    // você está aqui: alvo com seta
    aqui: '<path ' + T + ' d="M3 12h4 M17 12h4"/><circle ' + T + ' cx="12" cy="12" r="5"/><circle fill="currentColor" cx="12" cy="12" r="2"/>'
  };
  function icp(nome, cls) { return '<svg class="' + (cls || 'ic') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICP[nome] + '</svg>'; }
  function pneu(cls) {
    return '<svg class="' + (cls || 'p5-pneu') + '" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false"><use href="#d01-pneu" x="-100" y="-100" width="200" height="200"/></svg>';
  }
  var TERRENO = { 'Água': 'agua', 'Lama': 'lama', 'Areia': 'areia', 'Serra': 'serra', 'Pedra': 'pedra', 'Poeira': 'poeira', 'Asfalto longo': 'asfalto' };

  /* ---------- peças ---------- */
  function topo(titulo, sobre, op) {
    op = op || {};
    var volta = op.semVoltar ? '<span class="p5-topo-esp"></span>' :
      '<button type="button" class="p5-ico-bt" data-voltar aria-label="Voltar">' + ic(op.fechar ? 'fechar' : 'voltar') + '</button>';
    return '<header class="p5-topo">' + volta + '<div class="p5-topo-tx">' + (sobre ? '<small>' + esc(sobre) + '</small>' : '') +
      '<h1>' + esc(titulo) + '</h1></div>' + (op.direita || '') + '</header>';
  }

  /* Barra curta: Rastro, Carro, Viagem, Conta. Lançar fica no marcador do rastro. */
  function nav(ativo) {
    function b(id, attr, nome, icone) {
      return '<button type="button" class="p5-nav-bt' + (ativo === id ? ' ativo' : '') + '" ' + attr + (ativo === id ? ' aria-current="page"' : '') + '>' + icone + '<span>' + nome + '</span></button>';
    }
    return '<nav class="p5-nav" aria-label="Navegação">' +
      b('rastro', 'data-ir="t04"', 'Rastro', ic('trilha')) + b('carro', 'data-ir="t12"', 'Carro', ic('carro')) +
      b('viagem', 'data-ir="t15"', 'Viagem', ic('bandeira')) + b('conta', 'data-alterna="#p5-conta"', 'Conta', ic('usuario')) + '</nav>';
  }

  function folha(id, titulo, corpo) {
    return '<div class="p5-folha-grupo" id="' + id + '">' +
      '<div class="pt-veu" data-alterna="#' + id + '"></div>' +
      '<section class="pt-folha" aria-label="' + esc(titulo) + '">' +
        '<div class="p5-folha-cab"><h2>' + esc(titulo) + '</h2><button type="button" class="p5-ico-bt" data-alterna="#' + id + '" aria-label="Fechar">' + ic('fechar') + '</button></div>' +
        corpo + '</section></div>';
  }
  function folhaConta() {
    var S = D.estadosTela.semSinal;
    return folha('p5-conta', 'Conta',
      '<div class="p5-conta-quem">' + ic('usuario') + '<span><b>' + esc(D.dono.nome) + '</b><em>Dono · ' + esc(V.apelido) + ', ' + esc(V.placa) + '</em></span></div>' +
      '<button type="button" class="p5-menu-it" data-ir="e2">' + ic('fila') + '<span><b>Fila de envio</b><em>' + S.fila.length + ' itens aguardando sinal</em></span>' + ic('avancar', 'ic p5-seta') + '</button>' +
      '<button type="button" class="p5-menu-it" data-aviso="Bia pode ver o carro e marcar o checklist.">' + ic('pessoas') + '<span><b>Motoristas convidados</b><em>' + esc(D.convidada.nome) + ' · ' + esc(D.convidada.papel) + '</em></span>' + ic('avancar', 'ic p5-seta') + '</button>' +
      '<button type="button" class="p5-menu-it" data-ir="t18">' + ic('enviar') + '<span><b>Transferir veículo</b><em>O rastro passa para quem comprar</em></span>' + ic('avancar', 'ic p5-seta') + '</button>');
  }

  function linha(rotulo, valor, cls) {
    return '<div class="p5-linha ' + (cls || '') + '"><span>' + esc(rotulo) + '</span><b>' + valor + '</b></div>';
  }
  function balao(texto, cls) {
    return '<div class="d01-balao p5-voz ' + (cls || '') + '">' + pneu('d01-balao-pneu') + '<p>' + esc(texto) + '</p></div>';
  }

  /* Trecho do rastro em miniatura, na horizontal: [início] ——[marcas]—— [fim]. marcas: {pos 0..1, rot, cls} */
  function trecho(ini, fim, marcas, cls) {
    return '<div class="p5-trecho ' + (cls || '') + '"><div class="p5-trecho-trilho"><span class="p5-trilho-h"></span>' +
      marcas.map(function (m) { return '<span class="p5-trecho-m ' + (m.cls || '') + '" style="left:' + (m.pos * 100).toFixed(1) + '%"><i></i><b>' + m.rot + '</b></span>'; }).join('') +
      '</div><div class="p5-trecho-pontas"><span>' + ini + '</span><span>' + fim + '</span></div></div>';
  }

  /* A viagem como trecho do rastro: saída em cima à esquerda, volta em cima à direita, o óleo embaixo, onde vence. */
  function trechoViagem(cls) {
    return trecho('', '', [
      { pos: 0, rot: 'Saída · ' + V.km + ' km', cls: 'aqui' },
      { pos: FALTA_OLEO / VIAGEM, rot: 'Óleo do motor vence · +' + D.vencimentos[1].faltaKm + ' km', cls: 'breve baixo' },
      { pos: 1, rot: 'Volta · ' + fmt(KM + VIAGEM) + ' km', cls: 'fim' }
    ], 'viagem ' + cls);
  }

  function escolhaUnica(raiz) {
    raiz.querySelectorAll('[data-p5-grupo]').forEach(function (g) {
      g.addEventListener('click', function (ev) {
        var b = ev.target.closest('.p5-opcao');
        if (!b || !g.contains(b)) return;
        g.querySelectorAll('.p5-opcao').forEach(function (o) { o.classList.toggle('marcado', o === b); o.setAttribute('aria-checked', String(o === b)); });
      });
    });
  }

  /* ---------- tela inicial: o rastro (t04) e sem sinal (e2) ---------- */
  function inicio(c, semSinal) {
    var venc = D.vencimentos[0], breve = D.vencimentos[1], lac = D.lacunas[0], ult = D.ultimoRegistro, S = D.estadosTela.semSinal;
    return '<div class="p5-tela">' +
      '<header class="p5-cab">' +
        '<div class="p5-cab-nome">' + pneu('p5-cab-pneu') + '<div><b>' + esc(V.apelido) + '</b><span>' + esc(V.modelo) + ' · ' + esc(V.placa) + '</span></div></div>' +
        '<button type="button" class="p5-lista-bt" data-ir="t10">' + ic('linhaTempo') + '<span>Em lista</span></button>' +
      '</header>' +
      (semSinal ? '<div class="pt-semsinal p5-semsinal">' + ic('semSinal') + '<span>' + esc(S.texto) + '</span></div>' : '') +
      '<div class="pt-rola"><div class="p5-casa">' +
        balao(D.voz.inicioCurta) +
        (semSinal ? '<section class="p5-fila"><p class="pt-rotulo">' + ic('fila', 'ic p5-rot-ic') + 'Fila de envio · ' + S.fila.length + ' itens</p>' +
          S.fila.map(function (f) { return '<div class="p5-fila-it">' + ic(f.tipo === 'foto' ? 'nota' : 'link') + '<span><b>' + esc(f.item) + '</b><em>' + esc(f.estado) + '</em></span></div>'; }).join('') +
          '<p class="p5-nota">' + esc(S.explica) + '</p></section>' : '') +
        '<div class="p5-mapa">' +
          '<div class="p5-faixa">' +
            '<div class="p5-regua">' +
              '<div class="p5-r fut topo"><span class="p5-r-km"></span><span class="p5-r-trilho"></span><span class="p5-r-o"><small>' + icp('regua', 'ic') + 'Pela frente</small></span></div>' +
              '<div class="p5-r fut"><span class="p5-r-km">' + fmt(KM + FALTA_OLEO) + '</span><span class="p5-r-trilho"></span>' +
                '<button type="button" class="p5-bloco breve" data-aviso="Óleo do motor: vence em 600 km. Quando trocar, marque no rastro.">' + P.selo('breve', 'Em ' + breve.faltaKm + ' km') + '<b>' + esc(breve.item) + '</b><em>' + esc(breve.componente) + '</em></button></div>' +
              '<div class="p5-r fut perto"><span class="p5-r-km"></span><span class="p5-r-trilho"></span><span></span></div>' +
            '</div>' +
            '<aside class="p5-fora" aria-label="Fora do rastro: sem km">' +
              '<p class="p5-fora-tit">Fora do rastro</p>' +
              '<div class="p5-fora-it lacuna">' + P.est('e-incompleto', 'ic') + '<b>' + esc(lac.item).replace('transferência', 'transfe&shy;rência') + '</b><em>' + esc(lac.texto) + '</em>' +
                '<button type="button" class="p5-fora-bt" data-aviso="Aqui você informa quando foi a última troca, mesmo aproximada.">' + esc(lac.acao) + '</button></div>' +
            '</aside>' +
          '</div>' +
          '<div class="p5-aqui">' +
            '<div class="p5-aqui-cab">' + icp('aqui', 'ic p5-aqui-ic') + '<span><small>Você está aqui</small><b>' + esc(V.km) + '<i> km</i></b></span><span class="pt-estimado">' + ic('info', 'pt-estimado-ic') + esc(V.kmRotulo) + '</span></div>' +
            '<button type="button" class="p5-marcar" data-ir="t05" data-caminho="lancar">' + icp('marcar') + 'Marcar no rastro</button>' +
            '<button type="button" class="p5-preso" data-ir="t14b">' + P.selo('vencido') + '<span><b>' + esc(venc.item) + '</b><em>Ficou para trás</em></span>' + ic('avancar', 'ic p5-seta') + '</button>' +
          '</div>' +
          '<div class="p5-faixa">' +
            '<div class="p5-regua">' +
              '<div class="p5-r pas salto"><span class="p5-r-km"></span><span class="p5-r-trilho"></span><span class="p5-r-o"><em>' + fmt(KM - KM_DIF) + ' km sem nada marcado</em></span></div>' +
              '<div class="p5-r pas"><span class="p5-r-km">' + esc(ult.km) + '</span><span class="p5-r-trilho"></span>' +
                '<button type="button" class="p5-bloco" data-ir="t11"><small>' + esc(ult.data) + '</small><b>' + esc(ult.item) + '</b><em>' + esc(ult.natureza) + ' · ' + esc(ult.viscosidade) + ' ' + esc(ult.especificacao) + '</em></button></div>' +
              '<div class="p5-r pas fim"><span class="p5-r-km"></span><span class="p5-r-trilho"></span><span class="p5-r-o"><small>Começo do rastro no app</small></span></div>' +
            '</div>' +
            '<aside class="p5-fora" aria-label="Fora do rastro: primeiro uso">' +
              '<button type="button" class="p5-fora-it semkm" data-ir="t10"><small>Primeiro uso</small><b class="p5-fora-n">' + SEM_KM.length + '</b><em>itens sem km</em><span class="p5-fora-ver">Ver ' + ic('avancar', 'ic') + '</span></button>' +
            '</aside>' +
          '</div>' +
        '</div>' +
      '</div></div>' +
      nav('rastro') + folhaConta() + '</div>';
  }

  var telas = {};

  /* 1 · Abertura */
  telas.t01 = {
    escura: true,
    html: function () {
      return '<div class="p5-abertura">' +
        '<span class="p5-abertura-rastro" aria-hidden="true"></span>' +
        '<div class="p5-abertura-logo">' + P.marca('logoVEscuro', '', 'Diário da Bruta, manutenção 4x4') + '</div>' +
        '<div class="p5-abertura-acoes">' +
          '<button type="button" class="pt-botao p5-bt-claro" data-ir="t02">' + esc(D.entrada.google) + '</button>' +
          '<button type="button" class="pt-botao p5-bt-contorno" data-ir="t02">' + esc(D.entrada.email) + '</button>' +
          '<button type="button" class="pt-botao texto p5-bt-link" data-ir="t02">' + esc(D.entrada.criar) + '</button>' +
          '<p class="p5-aceite">' + esc(D.entrada.aceite) + '</p>' +
        '</div></div>';
    }
  };

  /* 2 · Cadastro: o km do painel é o ponto de partida do rastro */
  telas.t02 = {
    html: function () {
      return '<div class="p5-tela">' + topo('Cadastrar veículo', 'Passo 1 de 2', { semVoltar: true }) +
        '<div class="pt-rola"><div class="p5-conteudo">' +
          '<section class="p5-km-partida"><span class="pt-rotulo">Km no painel hoje</span><b>' + esc(V.km) + '<i> km</i></b><em>É daqui que o rastro começa a contar.</em></section>' +
          '<label class="pt-campo"><span>Placa</span><span class="pt-entrada p5-placa">' + esc(V.placa) + '</span></label>' +
          '<div class="p5-dupla">' +
            '<label class="pt-campo"><span>Marca</span><span class="pt-entrada">' + esc(V.marca) + '</span></label>' +
            '<label class="pt-campo"><span>Modelo</span><span class="pt-entrada">' + esc(V.modelo) + '</span></label></div>' +
          '<div class="p5-dupla">' +
            '<label class="pt-campo"><span>Ano</span><span class="pt-entrada">' + esc(V.ano) + '</span></label>' +
            '<div class="pt-campo"><span>Combustível (opcional)</span><div class="p5-chips"><button type="button" class="pt-chip marcado" data-marca aria-pressed="true">' + esc(V.combustivel) + '</button></div></div></div>' +
          '<fieldset class="p5-apelido" data-p5-grupo><legend class="pt-rotulo">Como o carro fala com você</legend>' +
            D.formasApelido.map(function (f) {
              var m = f.rotulo === V.apelido;
              return '<button type="button" role="radio" aria-checked="' + m + '" class="p5-opcao' + (m ? ' marcado' : '') + '"><span class="p5-radio" aria-hidden="true"></span><span><b>' + esc(f.rotulo) + '</b><em>"' + esc(f.exemplo) + '"</em></span></button>';
            }).join('') +
          '</fieldset>' +
        '</div></div>' +
        '<div class="p5-pe"><button type="button" class="pt-botao" data-ir="t03">Salvar e continuar</button></div></div>';
    },
    ao: escolhaUnica
  };

  /* 3 · Primeiro uso */
  telas.t03 = {
    html: function () {
      var PU = D.primeiroUso;
      return '<div class="p5-tela">' + topo('O que já tem e já foi feito', 'Passo 2 de 2') +
        '<div class="pt-rola"><div class="p5-conteudo">' +
          '<section><p class="pt-rotulo">Upgrades · toque para marcar</p><div class="p5-chips">' +
            D.upgrades.map(function (u) { return '<button type="button" class="pt-chip p5-chip-check marcado" data-marca aria-pressed="true">' + ic('check') + esc(u.nome) + '</button>'; }).join('') +
            D.upgradesNaoMarcados.map(function (x) { return '<button type="button" class="pt-chip p5-chip-check" data-marca aria-pressed="false">' + ic('check') + esc(x) + '</button>'; }).join('') +
          '</div></section>' +
          '<section><p class="pt-rotulo">Últimas trocas</p>' +
            PU.trocas.map(function (t) {
              if (t.estado === 'nao-lembro') {
                return '<div class="p5-troca nl"><b>' + esc(t.item) + '</b><span class="p5-troca-acoes"><span class="pt-entrada vazio">dd/mm/aaaa · km</span>' +
                  '<button type="button" class="p5-naolembro marcado" data-marca aria-pressed="true"><span class="pt-caixa">' + ic('check') + '</span>' + esc(PU.naoLembro) + '</button></span></div>';
              }
              return '<div class="p5-troca"><b>' + esc(t.item) + '</b><span>' + ic('check', 'ic p5-ok') + esc(t.resposta) + '</span></div>';
            }).join('') +
            '<p class="p5-nota">' + esc(PU.explica) + '</p></section>' +
        '</div></div>' +
        '<div class="p5-pe"><button type="button" class="pt-botao" data-ir="t04">Concluir</button></div></div>';
    }
  };

  telas.t04 = { html: function (c) { return inicio(c, false); } };

  /* 5 · Lançar: marcar no rastro */
  telas.t05 = {
    html: function () {
      var L = D.lancar;
      return '<div class="p5-tela">' + topo('Marcar no rastro', 'Em ' + V.km + ' km · ' + V.kmRotulo, { fechar: true }) +
        '<div class="pt-rola"><div class="p5-conteudo">' +
          '<label class="pt-campo"><span>' + esc(L.campo) + '</span><span class="pt-entrada p5-digitando">' + ic('busca') + '<span>' + esc(L.digitado) + '</span><i class="p5-cursor" aria-hidden="true"></i></span></label>' +
          '<div class="p5-sugs">' +
            L.sugestoes.map(function (s, k) {
              return '<button type="button" class="p5-sug' + (s.principal ? ' principal' : '') + '"' + (k === 0 ? ' data-ir="t06" data-caminho="sugestao"' : ' data-aviso="Abre a ficha de ' + esc(s.item.toLowerCase()) + '."') + '>' +
                '<span><b>' + esc(s.item) + '</b><em>' + esc(s.detalhe) + '</em></span>' + ic('avancar', 'ic p5-seta') + '</button>';
            }).join('') +
            '<button type="button" class="p5-sug criar" data-aviso="Item novo criado. Ele entra no dicionário do aparelho.">' + ic('mais') + '<span><b>' + esc(L.criar) + '</b></span></button>' +
          '</div>' +
          '<p class="p5-nota">' + ic('info', 'ic p5-nota-ic') + esc(L.semIA) + '</p>' +
        '</div></div>' +
        '<div class="p5-pe p5-atalhos">' +
          '<button type="button" class="p5-atalho" data-ir="t05c" data-caminho="foto">' + ic('camera') + '<span><b>Foto</b><em>' + esc(L.foto) + '</em></span></button>' +
          '<button type="button" class="p5-atalho" data-ir="t05v">' + ic('microfone') + '<span><b>Voz</b><em>' + esc(L.voz) + '</em></span></button></div></div>';
    }
  };

  telas.t05c = {
    escura: true,
    html: function () {
      return '<div class="p5-camera">' +
        '<header class="p5-camera-topo"><button type="button" class="p5-ico-bt claro" data-voltar aria-label="Fechar a câmera">' + ic('fechar') + '</button><b>Foto da nota ou do rótulo</b></header>' +
        '<div class="p5-visor">' + P.foto('nota', 'Nota fiscal da Preparadora Serra Azul no visor') + '<span class="p5-mira" aria-hidden="true"></span></div>' +
        '<p class="p5-camera-dica">Enquadre a nota inteira, com boa luz.</p>' +
        '<div class="p5-camera-pe">' +
          '<button type="button" class="p5-disparo" data-ir="t08" data-caminho="disparar" aria-label="Tirar a foto"><span></span></button>' +
          '<button type="button" class="p5-camera-link" data-ir="e3">Simular foto ilegível</button></div></div>';
    }
  };

  telas.t05v = {
    html: function () {
      var barras = '';
      [10, 22, 34, 18, 40, 28, 14, 36, 24, 12, 30, 20, 8].forEach(function (h) { barras += '<i style="height:' + h + 'px"></i>'; });
      return '<div class="p5-tela">' + topo('Falar o que foi feito', 'Em ' + V.km + ' km · ' + V.kmRotulo, { fechar: true }) +
        '<div class="pt-rola"><div class="p5-conteudo">' +
          '<div class="p5-ouvindo"><span class="p5-mic">' + ic('microfone') + '</span><b>Ouvindo…</b><div class="p5-ondas" aria-hidden="true">' + barras + '</div></div>' +
          '<label class="pt-campo"><span>O que entendi · toque para corrigir</span><span class="pt-entrada p5-transcricao">troquei o óleo do diferencial traseiro' + ic('editar', 'ic p5-editar') + '</span></label>' +
          '<p class="p5-nota">' + ic('info', 'ic p5-nota-ic') + 'O áudio é apagado assim que vira texto. Só o texto fica no registro.</p>' +
        '</div></div>' +
        '<div class="p5-pe"><button type="button" class="pt-botao" data-ir="t06">Continuar</button></div></div>';
    }
  };

  /* 6 · Ficha de fluido: o ponto do rastro primeiro (km e data), depois os campos */
  telas.t06 = {
    html: function () {
      var F = D.fichaFluido;
      var ess = F.essenciais.map(function (e) {
        if (e.valor) return linha(e.campo, esc(e.valor));
        return '<div class="p5-falta"><div class="p5-falta-cab"><span class="pt-rotulo">' + esc(e.campo) + '</span>' + P.selo('incompleto', 'Faltando') + '</div>' +
          '<span class="pt-entrada falta">' + esc(e.pergunta) + '</span><p class="p5-ajuda">' + esc(e.ajuda) + '</p>' +
          '<div class="p5-dupla"><button type="button" class="pt-botao sec pequeno" data-ir="t11" data-aviso="Salvo com a marca &quot;não informado&quot;.">' + esc(F.botaoNaoSei) + '</button>' +
          '<button type="button" class="pt-botao sec pequeno" data-aviso="Abre a câmera para o rótulo.">' + ic('camera') + esc(F.botaoFoto) + '</button></div></div>';
      }).join('');
      return '<div class="p5-tela">' + topo(F.titulo, 'Ficha de fluido') +
        '<div class="pt-rola"><div class="p5-conteudo">' +
          '<section class="p5-ponto"><span class="p5-ponto-trilho" aria-hidden="true"></span><div><small>No rastro em</small><b>' + esc(F.km) + '<i> km</i></b><em>' + esc(F.data) + ' · ' + esc(F.natureza) + '</em></div></section>' +
          '<section class="p5-essenciais"><p class="pt-rotulo">Essenciais · 3 de 4</p>' + ess + '</section>' +
          '<div class="pt-campo"><span>O que foi feito</span><div class="p5-chips">' +
            F.naturezas.map(function (x) { var m = x === F.natureza; return '<button type="button" class="pt-chip' + (m ? ' marcado' : '') + '" data-marca aria-pressed="' + m + '">' + esc(x) + '</button>'; }).join('') + '</div></div>' +
          linha('Quem fez', esc(F.quemFez)) +
          '<div class="p5-sanfona" id="p5-opc"><button type="button" class="p5-sanfona-bt" data-alterna="#p5-opc"><span>Mais detalhes (opcionais)</span>' + ic('abaixo', 'ic p5-sanfona-ic') + '</button>' +
            '<div class="p5-sanfona-corpo">' + F.opcionais.map(function (o) { return '<div class="p5-linha"><span>' + esc(o) + '</span><b class="p5-vazio">Adicionar</b></div>'; }).join('') + '</div></div>' +
        '</div></div>' +
        '<div class="p5-pe"><p class="p5-pe-nota">' + esc(F.explicaDepois) + '</p>' +
          '<button type="button" class="pt-botao" data-ir="t11" data-caminho="depois" data-aviso="Salvo como incompleto: falta a marca">' + esc(F.botaoDepois) + '</button></div></div>';
    }
  };

  /* 7 · Ficha de elétrico */
  telas.t07 = {
    html: function () {
      var Tm = D.tomada;
      return '<div class="p5-tela">' + topo(Tm.titulo, 'Ficha de elétrico · fora do rastro') +
        '<div class="pt-rola"><div class="p5-conteudo">' +
          '<section class="p5-fusivel">' + ic('fusivel', 'ic p5-fusivel-ic') + '<div><small>Fusível</small><b>' + esc(Tm.fusivel) + '</b><em>' + esc(Tm.fusivelLocal) + '</em></div></section>' +
          '<div class="p5-ficha">' + linha('Local', esc(Tm.local)) + linha('Origem da energia', esc(Tm.origem)) + linha('Ligação', esc(Tm.ligacao)) + linha('Item', esc(Tm.item)) + linha('O que foi feito', esc(Tm.natureza)) + '</div>' +
          '<section><p class="pt-rotulo">Fotos · ' + Tm.fotos.length + '</p><div class="p5-fotos">' +
            Tm.fotos.map(function (f) { return '<figure>' + P.foto(f.id, f.legenda) + '<figcaption>' + esc(f.legenda) + '</figcaption></figure>'; }).join('') + '</div></section>' +
        '</div></div>' +
        '<div class="p5-pe"><button type="button" class="pt-botao sec" data-ir="t13">' + ic('raio') + 'Ver no mapa elétrico</button></div></div>';
    }
  };

  /* 8 · Revisão da leitura */
  telas.t08 = {
    html: function () {
      var N = D.nota;
      var lido = '<span class="p5-lido">' + ic('nota', 'ic') + esc(N.destaque) + '</span>';
      function campo(k) {
        if (k.valor) return '<div class="pt-campo p5-campo-ia"><span>' + esc(k.campo) + lido + '</span><span class="pt-entrada ia">' + esc(k.valor) + '</span></div>';
        return '<div class="pt-campo"><span>' + esc(k.campo) + '</span><span class="pt-entrada falta">Não veio na nota</span></div>';
      }
      return '<div class="p5-tela">' + topo('Conferir a leitura', 'Foto da nota') +
        '<div class="pt-rola"><div class="p5-conteudo">' +
          '<p class="p5-aviso-ia">' + ic('info', 'ic') + esc(N.aviso) + '</p>' +
          '<div class="p5-nota-cab"><div class="p5-nota-mini">' + P.foto('nota', 'A nota fotografada') + '</div><div class="p5-nota-campos">' +
            '<div class="pt-campo p5-campo-ia"><span>Oficina' + lido + '</span><span class="pt-entrada ia">' + esc(N.oficina) + '</span></div>' +
            '<div class="pt-campo p5-campo-ia"><span>Data' + lido + '</span><span class="pt-entrada ia">' + esc(N.data) + '</span></div></div></div>' +
          '<section class="p5-km-falta">' + icp('regua', 'ic') + '<div><b>' + esc(N.kmTexto) + '</b><p>Sem o km, a visita fica na faixa "fora do rastro" até você informar.</p>' +
            '<button type="button" class="pt-botao sec pequeno" data-aviso="Abre a câmera para o hodômetro.">' + ic('hodometro') + esc(N.kmAcao) + '</button></div></section>' +
          N.itens.map(function (it, k) {
            return '<article class="p5-item-nota"><header><span class="p5-item-n">' + (k + 1) + '</span><span><b>' + esc(it.item) + '</b><em>' + esc(it.ficha) + ' · ' + esc(it.componente) + '</em></span></header>' +
              it.campos.map(campo).join('') +
              (k === 0 ? '<div class="p5-pergunta"><p>' + ic('info', 'ic') + esc(N.pergunta) + '</p><div class="p5-respostas">' +
                N.respostas.map(function (r) { return '<button type="button" class="pt-botao leve pequeno" data-marca aria-pressed="false">' + esc(r) + '</button>'; }).join('') + '</div></div>' : '') +
              '<button type="button" class="pt-botao texto p5-descartar" data-aviso="Item descartado. Ele não será salvo.">' + ic('lixeira') + esc(N.descartar) + '</button></article>';
          }).join('') +
          '<p class="p5-nota">' + esc(N.visita) + '</p>' +
        '</div></div>' +
        '<div class="p5-pe"><button type="button" class="pt-botao" data-ir="t09" data-caminho="confirmar">' + ic('check') + esc(N.confirmar) + '</button></div></div>';
    }
  };

  /* 9 · Registro salvo */
  telas.t09 = {
    html: function () {
      var R = D.registroSalvo;
      return '<div class="p5-tela">' + topo(R.titulo, null, { semVoltar: true }) +
        '<div class="pt-rola"><div class="p5-conteudo">' +
          '<section class="p5-salvo"><span class="p5-salvo-ok">' + ic('check') + '</span><div><b>' + esc(R.oficina) + '</b><em>' + esc(R.data) + '</em></div></section>' +
          '<div class="p5-ficha">' + R.itens.map(function (i) { return '<div class="p5-linha"><span>' + ic('check', 'ic p5-ok') + esc(i) + '</span><b>' + P.selo('dia', 'Salvo') + '</b></div>'; }).join('') + '</div>' +
          '<div class="p5-evid">' + P.evidencia(R.evidencia) + '<span>' + esc(R.evidenciaPor) + '</span></div>' +
          '<p class="p5-autor">' + ic('usuario', 'ic') + esc(R.criadoEm) + '</p>' +
          '<div class="p5-onde">' + icp('regua', 'ic') + '<span><b>Fora do rastro, por enquanto</b><em>A nota não traz o km. Informe o km para a visita entrar no rastro.</em></span></div>' +
          '<div class="p5-pendente">' + P.selo('incompleto', 'Pendente') + '<p>' + esc(R.pendente) + '</p></div>' +
          '<p class="p5-nota">' + esc(R.sobe) + '</p>' +
        '</div></div>' +
        '<div class="p5-pe"><button type="button" class="pt-botao" data-alterna="#p5-enviar">' + ic('oficina') + esc(R.enviar) + '</button>' +
          '<button type="button" class="pt-botao texto" data-ir="t04">Voltar ao rastro</button></div>' +
        folha('p5-enviar', 'Enviar à oficina',
          '<p class="p5-folha-tx">' + esc(R.enviarExplica) + '</p>' +
          '<div class="p5-link">' + ic('link') + '<span>' + esc(D.site.endereco) + '/<wbr>oficina/<wbr>confirmar</span></div>' +
          '<button type="button" class="pt-botao" data-aviso="Link pronto para enviar pelo WhatsApp.">' + ic('enviar') + 'Enviar pelo WhatsApp</button>' +
          '<button type="button" class="pt-botao sec" data-aviso="Link copiado.">' + ic('link') + 'Copiar o link</button>' +
          '<button type="button" class="pt-botao texto" data-ir="t20">Ver a página que a oficina recebe</button>') +
        '</div>';
    }
  };

  /* 10 · Histórico: o rastro em lista, do km mais alto para o mais baixo, e o que está fora do rastro */
  telas.t10 = {
    html: function () {
      var comKm = D.historico.filter(function (h) { return !h.primeiroUso; });
      return '<div class="p5-tela">' + topo('Histórico em lista', 'Ordenado por km') +
        '<div class="p5-busca"><label class="pt-campo"><span>Buscar</span><span class="pt-entrada vazio">' + ic('busca') + esc(D.buscaRotulo) + '</span></label>' +
          '<div class="p5-filtros" role="group" aria-label="Filtrar por componente">' +
            D.filtrosComponente.map(function (f, k) { return '<button type="button" class="pt-chip' + (k === 0 ? ' marcado' : '') + '" data-marca aria-pressed="' + (k === 0) + '">' + esc(f) + '</button>'; }).join('') + '</div></div>' +
        '<div class="pt-rola"><div class="p5-conteudo p5-lista">' +
          '<p class="pt-rotulo">No rastro</p>' +
          comKm.map(function (h) {
            return '<button type="button" class="p5-reg" data-ir="t11"><span class="p5-reg-km"><b>' + esc(h.km) + '</b><small>km</small></span>' +
              '<span class="p5-reg-o"><b>' + esc(h.item) + '</b><em>' + esc(h.data) + ' · ' + esc(h.natureza) + ' · ' + esc(h.detalhe) + '</em>' + P.evidencia(h.evidencia) + '</span>' + ic('avancar', 'ic p5-seta') + '</button>';
          }).join('') +
          '<p class="pt-rotulo p5-sep">Fora do rastro · sem km</p>' +
          SEM_KM.map(function (h) { return '<div class="p5-semkm"><span><b>' + esc(h.item) + '</b><em>' + esc(h.componente) + ' · primeiro uso</em></span>' + P.evidencia(h.evidencia) + '</div>'; }).join('') +
        '</div></div>' + nav('rastro') + folhaConta() + '</div>';
    }
  };

  /* 11 · Componente: o diferencial no rastro */
  telas.t11 = {
    html: function () {
      var C = D.componente, U = D.ultimoRegistro;
      return '<div class="p5-tela">' + topo(C.nome, 'Componente') +
        '<div class="pt-rola"><div class="p5-conteudo">' +
          trecho(U.km + ' km', V.km + ' km · hoje', [
            { pos: 0.02, rot: 'Troca', cls: 'feito' },
            { pos: 0.98, rot: 'Aqui', cls: 'aqui' }
          ], 'comp') +
          '<div class="p5-dupla">' +
            '<div class="p5-leit"><small>Último registro</small><b>' + esc(U.km) + ' km</b><em>' + esc(U.data) + '</em></div>' +
            '<div class="p5-leit branco"><small>Próximo vencimento</small><b>' + esc(C.proximo) + '</b><em>' + esc(C.proximoExplica) + '</em></div></div>' +
          '<section class="p5-intervalo"><p class="pt-rotulo">Intervalo</p><p>' + P.selo('sem-registro', C.intervaloTexto) + '</p><p>' + esc(C.intervaloExplica) + '</p>' +
            '<p class="p5-manual">' + ic('documento', 'ic') + esc(C.manual) + '</p>' +
            '<button type="button" class="pt-botao sec" data-aviso="' + esc(C.proximoExplica) + '">' + ic('calendario') + esc(C.acaoIntervalo) + '</button></section>' +
          '<section><p class="pt-rotulo">Último registro</p><div class="p5-ficha">' +
            linha('Item', esc(U.item)) + linha('O que foi feito', esc(U.natureza)) + linha('Viscosidade', esc(U.viscosidade)) + linha('Especificação', esc(U.especificacao)) +
            linha('Marca', 'não informada', 'falta') + linha('Quem informou', esc(U.autor)) + '<div class="p5-linha"><span>Evidência</span><b>' + P.evidencia(U.evidencia) + '</b></div></div></section>' +
          '<section><p class="pt-rotulo">Histórico do componente</p>' +
            '<div class="p5-reg"><span class="p5-reg-km"><b>' + esc(U.km) + '</b><small>km</small></span><span class="p5-reg-o"><b>' + esc(U.natureza) + ' de óleo</b><em>' + esc(U.data) + ' · ' + esc(U.viscosidade) + ' · ' + esc(U.especificacao) + ' · marca não informada</em></span></div></section>' +
        '</div></div>' +
        '<div class="p5-pe"><button type="button" class="pt-botao" data-ir="t05">' + icp('marcar') + 'Marcar neste componente</button></div></div>';
    }
  };

  /* 12 · Ficha do carro e upgrades */
  telas.t12 = {
    html: function () {
      var U = D.ultimoRegistro, Pz = D.pesoAdicionado;
      return '<div class="p5-tela">' + topo(V.apelido, V.tipo + ' · ' + V.ano + ' · ' + V.combustivel.toLowerCase(), { semVoltar: true }) +
        '<div class="pt-rola"><div class="p5-conteudo">' +
          '<div class="p5-carro">' + P.marca('picape', 'p5-carro-desenho', 'Picape genérica de perfil') + '<span class="p5-carro-rastro" aria-hidden="true"></span></div>' +
          '<div class="p5-dupla"><div class="p5-leit"><small>Placa</small><b>' + esc(V.placa) + '</b></div><div class="p5-leit"><small>Km · ' + esc(V.kmRotulo) + '</small><b>' + esc(V.km) + '</b></div></div>' +
          '<section><p class="pt-rotulo">Upgrades · ' + D.upgrades.length + ' · fora do rastro</p>' +
            D.upgrades.map(function (u) {
              var abre = u.id === 'tomada' ? ' data-ir="t07"' : ' data-aviso="' + esc(u.item) + ': ' + esc(u.detalhe) + '."';
              return '<button type="button" class="p5-upg"' + abre + '><span><b>' + esc(u.nome) + '</b><em>' + esc(u.ficha) + ' · ' + esc(u.detalhe) + '</em>' +
                (u.seguranca ? '<span class="p5-seg">' + ic('aviso', 'ic') + 'Segurança</span>' : '') + '</span>' + ic('avancar', 'ic p5-seta') + '</button>';
            }).join('') + '</section>' +
          '<button type="button" class="pt-botao sec" data-ir="t13">' + ic('raio') + 'Mapa elétrico</button>' +
          '<section><p class="pt-rotulo">Último fluido</p><button type="button" class="p5-reg" data-ir="t11"><span class="p5-reg-km"><b>' + esc(U.km) + '</b><small>km</small></span><span class="p5-reg-o"><b>' + esc(U.componente) + '</b><em>' + esc(U.viscosidade) + ' ' + esc(U.especificacao) + ' · ' + esc(U.data) + '</em></span>' + ic('avancar', 'ic p5-seta') + '</button></section>' +
          '<section class="p5-peso"><p class="pt-rotulo">Peso adicionado</p><b>' + esc(Pz.texto) + '</b><p class="p5-nota">' + esc(Pz.explica) + '</p>' +
            '<button type="button" class="pt-botao leve pequeno" data-aviso="Informe o peso de cada acessório, se souber.">' + esc(Pz.acao) + '</button></section>' +
        '</div></div>' + nav('carro') + folhaConta() + '</div>';
    }
  };

  /* 13 · Mapa elétrico */
  telas.t13 = {
    html: function () {
      var Tm = D.tomada, M = D.mapaEletrico;
      return '<div class="p5-tela">' + topo('Mapa elétrico', 'O que foi adicionado') +
        '<div class="pt-rola"><div class="p5-conteudo">' +
          '<p class="pt-semsinal">' + ic('semSinal') + '<span>' + esc(M.semSinal) + '</span></p>' +
          '<button type="button" class="p5-eletrico" data-ir="t07">' +
            '<span class="p5-eletrico-cab">' + ic('tomada') + '<b>' + esc(Tm.titulo) + '</b>' + ic('avancar', 'ic p5-seta') + '</span>' +
            '<span class="p5-circuito" aria-hidden="true"><span class="p5-c-no">' + ic('bateria', 'ic') + 'Bateria</span><span class="p5-c-fio"></span><span class="p5-c-no fus">' + ic('fusivel', 'ic') + esc(Tm.fusivel) + '</span><span class="p5-c-fio"></span><span class="p5-c-no">' + ic('tomada', 'ic') + 'Tomada</span></span>' +
            '<span class="p5-eletrico-fus"><small>Fusível</small><b>' + esc(Tm.fusivel) + ' · ' + esc(Tm.fusivelLocal) + '</b></span>' +
            '<span class="p5-eletrico-ln"><span><small>Local</small><b>' + esc(Tm.local) + '</b></span><span><small>Origem</small><b>' + esc(Tm.origem) + '</b></span></span>' +
          '</button>' +
          M.semLigacaoInformada.map(function (s) {
            return '<div class="p5-eletrico sem"><span class="p5-eletrico-cab">' + ic('raio') + '<b>' + esc(s.item) + '</b></span>' + P.selo('sem-registro', s.texto) +
              '<button type="button" class="pt-botao leve pequeno" data-aviso="Anote fusível, local e origem da energia do guincho.">' + esc(s.acao) + '</button></div>';
          }).join('') +
        '</div></div></div>';
    }
  };

  /* 14 · Lembrete: notificação, numa tela bloqueada desenhada aqui (o hodômetro, não o relógio, é o destaque) */
  telas.t14 = {
    status: false,
    html: function () {
      var L = D.lembrete;
      return '<div class="p5-bloqueio">' +
        '<div class="p5-bloq-linha"><b>07:40</b><span>terça, 1 de dezembro</span></div>' +
        '<span class="p5-bloq-rastro" aria-hidden="true"></span>' +
        '<button type="button" class="p5-notif" data-ir="t14b">' +
          '<span class="p5-notif-cab">' + P.iconeApp(30, 'no-escuro') + '<b>' + esc(L.notificacaoApp) + '</b><em>' + esc(L.notificacaoHora) + '</em></span>' +
          '<span class="p5-notif-tx">' + esc(D.voz.lembreteNotificacao) + '</span>' +
          '<span class="p5-notif-pe">' + P.selo('vencido') + '<span>— ' + esc(D.voz.assinatura) + '</span></span>' +
        '</button>' +
        '<p class="p5-bloq-dica">Toque na notificação para abrir</p></div>';
    }
  };

  telas.t14b = {
    html: function () {
      var L = D.lembrete;
      return '<div class="p5-tela">' + topo('Lembrete', L.componente) +
        '<div class="pt-rola"><div class="p5-conteudo">' +
          balao(D.voz.lembrete, 'grande') +
          '<p class="d01-assina p5-assina">' + pneu('') + esc(D.voz.assinatura) + '</p>' +
          '<section class="p5-ficou">' + P.selo('vencido') + '<b>' + esc(L.item) + '</b><em>Ficou para trás no rastro · você está em ' + esc(V.km) + ' km</em></section>' +
          '<div class="p5-silenciar"><button type="button" class="pt-botao texto" data-aviso="Filtro de ar silenciado. O histórico continua.">' + ic('silenciar') + esc(L.acoes.silenciar) + '</button>' +
            '<p>' + esc(L.silenciarExplica) + ' Você não recebe mais avisos deste item até reativar.</p></div>' +
        '</div></div>' +
        '<div class="p5-pe"><button type="button" class="pt-botao" data-ir="t05">' + icp('marcar') + esc(L.acoes.registrar) + '</button>' +
          '<button type="button" class="pt-botao sec" data-alterna="#p5-adiar">' + ic('adiar') + esc(L.acoes.adiar) + '</button></div>' +
        folha('p5-adiar', 'Adiar o lembrete', '<p class="p5-folha-tx">Avisar de novo daqui a:</p><div class="p5-dupla">' +
          L.adiarOpcoes.map(function (o) { return '<button type="button" class="pt-botao leve" data-alterna="#p5-adiar" data-aviso="Lembrete adiado: ' + esc(o) + '.">' + esc(o) + '</button>'; }).join('') + '</div>') +
        '</div>';
    }
  };

  /* 15 · Nova viagem: a viagem como um trecho do rastro, com o que vence dentro dele */
  telas.t15 = {
    html: function () {
      var Vg = D.viagem;
      return '<div class="p5-tela">' + topo('Nova viagem', 'O trecho que vem pela frente', { semVoltar: true }) +
        '<div class="pt-rola"><div class="p5-conteudo">' +
          '<div class="p5-dupla">' +
            '<label class="p5-leit campo"><small>Distância</small><b>' + esc(Vg.distancia) + '<i> km</i></b></label>' +
            '<label class="p5-leit campo"><small>Dias</small><b>' + esc(Vg.dias) + '<i> dias</i></b></label></div>' +
          trechoViagem('') +
          '<section><p class="pt-rotulo">Terrenos · toque para marcar</p><div class="p5-terrenos">' +
            Vg.terrenos.map(function (t) { var m = Vg.terrenosMarcados.indexOf(t) >= 0; return '<button type="button" class="p5-terreno' + (m ? ' marcado' : '') + '" data-marca aria-pressed="' + m + '">' + ic(TERRENO[t]) + '<span>' + esc(t) + '</span></button>'; }).join('') +
          '</div></section>' +
          '<p class="p5-nota">' + esc(D.checklist.regraFixa) + '</p>' +
        '</div></div>' +
        '<div class="p5-pe p5-pe-nav"><button type="button" class="pt-botao" data-ir="t16">' + ic('check') + esc(Vg.gerar) + '</button></div>' +
        nav('viagem') + folhaConta() + '</div>';
    }
  };

  /* 16 · Checklist */
  function itemCheck(it) {
    var seg = it.seguranca ? '<span class="p5-seg">' + ic('aviso', 'ic') + esc(D.checklist.seguranca) + '</span>' : '';
    if (it.tipo === 'lacuna') {
      return '<div class="p5-chk lacuna"><span class="p5-chk-ic">' + P.est('e-incompleto', 'ic') + '</span><span class="p5-chk-tx">' + esc(it.texto) + '</span>' +
        '<button type="button" class="pt-botao leve pequeno" data-aviso="Informe a data ou o km, mesmo aproximados.">' + esc(it.acao) + '</button></div>';
    }
    return '<button type="button" class="p5-chk' + (it.marcado ? ' marcado' : '') + '" data-marca aria-pressed="' + it.marcado + '"><span class="pt-caixa">' + ic('check') + '</span>' +
      '<span class="p5-chk-tx">' + seg + esc(it.texto) + (it.marcadoPor ? '<em class="p5-quem">' + ic('check', 'ic') + 'Marcado por ' + esc(it.marcadoPor) + '</em>' : '') + '</span></button>';
  }
  telas.t16 = {
    html: function () {
      var K = D.checklist, Vg = D.viagem;
      return '<div class="p5-tela">' + topo('Checklist da viagem', Vg.distancia + ' km · ' + Vg.dias + ' dias · ' + Vg.terrenosMarcados.join(' e ')) +
        '<div class="pt-rola"><div class="p5-conteudo">' +
          '<div class="d01-cartao-trilha p5-cartao-voz"><p class="d01-faixa">Na trilha</p><p class="d01-cartao-texto">' + esc(D.voz.checklist) + '</p>' +
            '<div class="d01-trilha" aria-hidden="true"></div><p class="d01-assina">' + pneu('') + esc(D.voz.assinatura) + '</p></div>' +
          trechoViagem('curto') +
          '<p class="p5-resumo">' + esc(K.resumo) + '</p>' +
          K.blocos.map(function (b, k) {
            var m = b.itens.filter(function (x) { return x.marcado; }).length;
            return '<section class="p5-bloco-chk"><header><span class="p5-bloco-n">' + (k + 1) + '</span><h2>' + esc(b.titulo) + '</h2><span class="p5-bloco-cont">' + (b.itens.length ? m + '/' + b.itens.length : '0') + '</span></header>' +
              (b.itens.length ? b.itens.map(itemCheck).join('') : '<p class="p5-bloco-vazio">' + P.est('e-dia', 'ic') + esc(b.vazio) + '</p>') + '</section>';
          }).join('') +
          '<section class="p5-calibragem"><b>' + esc(K.calibragem.titulo) + '</b><p>' + esc(K.calibragem.texto) + '</p>' +
            '<button type="button" class="pt-botao leve pequeno" data-aviso="Cartão de calibragem aberto. Os valores são seus.">Abrir o cartão</button></section>' +
          '<p class="p5-nota">' + ic('info', 'ic p5-nota-ic') + esc(K.regraFixa) + '</p>' +
          '<button type="button" class="pt-botao texto" data-ir="t19">Ver como fica no plano gratuito</button>' +
        '</div></div>' +
        '<div class="p5-pe"><button type="button" class="pt-botao" data-ir="t17">' + ic('bandeira') + 'Voltei da viagem</button></div></div>';
    }
  };

  /* 17 · Volta da viagem */
  telas.t17 = {
    html: function () {
      var Vt = D.volta;
      return '<div class="p5-tela">' + topo('Volta da viagem', D.viagem.distancia + ' km · ' + D.viagem.dias + ' dias') +
        '<div class="pt-rola"><div class="p5-conteudo">' +
          '<p class="p5-pergunta-g">' + esc(Vt.pergunta) + '</p>' +
          '<div class="p5-ocorr">' + Vt.ocorrencias.map(function (o) { var m = Vt.marcadas.indexOf(o) >= 0; return '<button type="button" class="p5-oc' + (m ? ' marcado' : '') + '" data-marca aria-pressed="' + m + '"><span class="pt-caixa">' + ic('check') + '</span>' + esc(o) + '</button>'; }).join('') + '</div>' +
          '<label class="pt-campo"><span>' + esc(Vt.kmChegadaRotulo) + '</span><span class="pt-entrada vazio">' + ic('hodometro') + 'Digite o km do painel para ajustar o rastro</span></label>' +
          '<section><p class="pt-rotulo">' + esc(Vt.revisoesTitulo) + ' · ' + Vt.revisoes.length + '</p>' +
            Vt.revisoes.map(function (r) { return '<div class="p5-revisao">' + P.selo('breve', r.prazo) + '<b>' + esc(r.texto) + '</b><em>' + esc(r.motivo) + '</em></div>'; }).join('') +
            '<p class="p5-nota">' + esc(Vt.explica) + '</p></section>' +
        '</div></div>' +
        '<div class="p5-pe"><button type="button" class="pt-botao" data-ir="t04" data-aviso="Viagem encerrada. 1 revisão marcada no rastro.">Salvar</button></div></div>';
    }
  };

  /* 18 · Transferência (tom neutro) */
  telas.t18 = {
    html: function () {
      var Tr = D.transferencia;
      return '<div class="p5-tela">' + topo(Tr.titulo, V.apelido + ' · ' + V.placa) +
        '<div class="pt-rola"><div class="p5-conteudo">' +
          '<label class="pt-campo"><span>Novo dono</span><span class="pt-entrada">' + ic('usuario') + esc(Tr.para) + '</span></label>' +
          '<label class="pt-campo"><span>' + esc(Tr.campos[0]) + '</span><span class="pt-entrada">' + esc(Tr.email) + '</span></label>' +
          '<div class="p5-dupla"><label class="pt-campo"><span>' + esc(Tr.campos[1]) + '</span><span class="pt-entrada vazio">dd/mm/aaaa</span></label>' +
            '<label class="pt-campo"><span>' + esc(Tr.campos[2]) + '</span><span class="pt-entrada vazio">km</span></label></div>' +
          '<section class="p5-previa"><div class="vai"><p class="pt-rotulo">' + ic('enviar', 'ic p5-rot-ic') + 'Vai para a ' + esc(Tr.para) + '</p><ul>' + Tr.vai.map(function (x) { return '<li>' + ic('check', 'ic') + esc(x) + '</li>'; }).join('') + '</ul></div>' +
            '<div class="fica"><p class="pt-rotulo">' + ic('cadeado', 'ic p5-rot-ic') + 'Fica com você</p><ul>' + Tr.fica.map(function (x) { return '<li>' + ic('cadeado', 'ic') + esc(x) + '</li>'; }).join('') + '</ul></div></section>' +
          '<button type="button" class="p5-chave" data-marca aria-pressed="false"><span><b>' + esc(Tr.opcaoNotas) + '</b><em>Desligado</em></span><span class="p5-chave-trilho"><i></i></span></button>' +
          '<button type="button" class="p5-menu-it" data-aviso="Escolha foto por foto o que vai junto.">' + ic('foto') + '<span><b>' + esc(Tr.fotos) + '</b><em>Nenhuma foto escolhida</em></span>' + ic('avancar', 'ic p5-seta') + '</button>' +
          '<p class="p5-nota">' + esc(Tr.prazos) + '</p>' +
        '</div></div>' +
        '<div class="p5-pe"><button type="button" class="pt-botao" data-aviso="Convite enviado para juliana@example.com.">' + ic('enviar') + esc(Tr.enviar) + '</button></div></div>';
    }
  };

  /* 19 · Oferta dentro do checklist (tom neutro) */
  telas.t19 = {
    html: function () {
      var O = D.oferta, K = D.checklist;
      return '<div class="p5-tela">' + topo(O.contexto, D.viagem.distancia + ' km · ' + D.viagem.dias + ' dias') +
        '<div class="p5-oferta-fundo" aria-label="Checklist no plano gratuito">' +
          K.blocos.map(function (b, k) {
            var seg = b.itens.filter(function (i) { return i.seguranca; }).length;
            return '<p class="p5-of-ln"><span class="p5-bloco-n">' + (k + 1) + '</span><b>' + esc(b.titulo) + '</b><span>' + b.itens.length + (b.itens.length === 1 ? ' item' : ' itens') + (seg ? ' · ' + seg + ' de segurança' : '') + '</span></p>';
          }).join('') +
          '<p class="p5-of-ocultos">' + ic('cadeado', 'ic') + esc(O.ocultos) + '</p></div>' +
        '<section class="p5-oferta" aria-label="Plano pago"><div class="pt-rola"><div class="p5-oferta-in">' +
          '<p class="p5-oferta-gratis">' + esc(O.gratis) + '</p>' +
          '<p class="pt-rotulo">O plano pago libera</p><ul class="p5-libera">' + O.libera.map(function (x) { return '<li>' + ic('check', 'ic') + esc(x) + '</li>'; }).join('') + '</ul>' +
          '<div class="p5-precos"><div class="p5-preco"><span>' + esc(O.anual.rotulo) + '</span><b>' + esc(O.anual.preco) + '</b><em>' + esc(O.anual.faixa) + '</em></div>' +
            '<div class="p5-preco"><span>' + esc(O.passe.rotulo) + '</span><b>' + esc(O.passe.preco) + '</b><em>' + esc(O.passe.explica) + '</em></div></div>' +
          '<p class="p5-nota">' + esc(O.saidaExplica) + '</p></div></div>' +
          '<div class="p5-pe"><p class="p5-pe-nota">' + esc(O.teste) + '</p>' +
            '<button type="button" class="pt-botao" data-aviso="Teste de 30 dias começado.">Testar 30 dias grátis</button>' +
            '<button type="button" class="pt-botao sec" data-ir="t16">' + esc(O.saida) + '</button></div></section></div>';
    }
  };

  /* ---------- web ---------- */
  function webCab(op) {
    op = op || {};
    return '<header class="p5-web-cab' + (op.escuro ? ' escuro' : '') + '"><span class="p5-web-logo">' + P.marca(op.escuro ? 'logoHEscuro' : 'logoH', '', 'Diário da Bruta, manutenção 4x4') + '</span>' + (op.direita || '') + '</header>';
  }

  telas.t20 = {
    web: true,
    html: function () {
      var O = D.oficina;
      return '<div class="p5-web">' + webCab() +
        '<main class="p5-web-main">' +
          '<div class="p5-web-tit"><h1>' + esc(O.titulo) + '</h1><p>' + esc(O.pedido) + '</p></div>' +
          '<div class="p5-web-dois">' +
            '<section class="p5-web-cartao"><p class="pt-rotulo">Serviço a confirmar</p>' +
              '<ul class="p5-web-itens">' + O.itens.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>' +
              '<div class="p5-web-tres"><span><small>Data</small><b>' + esc(O.data) + '</b></span><span><small>Km</small><b>' + esc(O.km) + '</b></span><span><small>Veículo</small><b>' + esc(O.veiculo) + '</b></span></div>' +
              '<p class="p5-web-peq">' + ic('olhoFechado', 'ic') + esc(O.naoVe) + '</p></section>' +
            '<section class="p5-web-cartao"><p class="pt-rotulo">Dados da oficina</p>' +
              '<label class="pt-campo"><span>' + esc(O.campos[0]) + '</span><span class="pt-entrada">' + esc(O.nomeOficina) + '</span></label>' +
              '<label class="pt-campo"><span>' + esc(O.campos[1]) + '</span><span class="pt-entrada vazio">(00) 00000-0000</span></label>' +
              '<label class="pt-campo"><span>' + esc(O.campos[2]) + '</span><span class="pt-entrada vazio">00.000.000/0000-00</span></label>' +
              '<label class="pt-campo"><span>' + esc(O.campos[3]) + '</span><span class="pt-entrada vazio">Até 140 caracteres. Aparece no registro como da oficina.</span></label>' +
              '<p class="p5-web-aviso">' + ic('info', 'ic') + esc(O.aviso) + '</p>' +
              '<button type="button" class="pt-botao" data-aviso="Serviço confirmado. Obrigado.">' + ic('check') + esc(O.confirmar) + '</button>' +
              '<button type="button" class="pt-botao sec" data-aviso="Registrado: a oficina não reconhece este serviço.">' + esc(O.naoReconheco) + '</button></section></div>' +
          '<p class="p5-web-peq">' + esc(O.validade) + ' ' + esc(O.remocao) + '</p>' +
        '</main></div>';
    }
  };

  /* 21 · Relatório: o histórico como um rastro vertical, com o nível de evidência em cada marca */
  telas.t21 = {
    web: true,
    html: function () {
      var R = D.relatorio;
      return '<div class="p5-web">' + webCab({ direita: '<span class="p5-web-tag">' + ic('documento', 'ic') + 'Relatório</span>' }) +
        '<main class="p5-web-main">' +
          '<section class="p5-rel-capa"><div><p class="pt-rotulo">' + esc(R.titulo) + '</p><h1>' + esc(R.carro) + '</h1>' +
            '<div class="p5-web-tres"><span><small>Placa</small><b>' + esc(R.placa) + '</b></span><span><small>Km</small><b>' + esc(R.km) + '</b></span></div>' +
            '<p class="p5-web-peq">' + esc(R.geradoPor) + '</p></div>' + P.marca('picape-cinza', 'p5-rel-picape', 'Picape genérica de perfil') + '</section>' +
          '<div class="p5-web-dois">' +
            '<section class="p5-web-cartao"><p class="pt-rotulo">Ficha do carro</p>' + linha('Tipo', esc(V.tipo)) + linha('Ano', esc(V.ano)) + linha('Combustível', esc(V.combustivel)) +
              '<p class="pt-rotulo">' + esc(R.upgradesTexto) + '</p><ul class="p5-web-itens">' + D.upgrades.map(function (u) { return '<li>' + esc(u.nome) + '</li>'; }).join('') + '</ul></section>' +
            '<section class="p5-web-cartao"><p class="pt-rotulo">Resumo por nível de evidência</p>' +
              R.resumo.map(function (r) { return '<div class="p5-rel-nivel"><b>' + r.n + '</b><span>' + P.evidencia(r.nivel) + '<em>' + esc(D.evidencia[r.nivel].explica) + '</em></span></div>'; }).join('') +
              '<ul class="p5-web-extra">' + R.resumoExtra.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section></div>' +
          '<section class="p5-web-cartao"><p class="pt-rotulo">Histórico</p><div class="p5-rel-rastro">' +
            R.historico.map(function (h) {
              return '<div class="p5-rel-marca"><span class="p5-rel-ponto" aria-hidden="true"></span><div><p class="p5-rel-quando"><b>' + esc(h.data) + '</b> · ' + (h.km ? esc(h.km) + ' km' : 'km não informado') + '</p>' +
                '<p class="p5-rel-item">' + esc(h.item) + '</p><p class="p5-rel-det">' + esc(h.detalhe) + '</p>' +
                (h.incompleto ? '<p class="p5-rel-inc">' + P.est('e-incompleto', 'ic') + esc(h.incompleto) + '</p>' : '') +
                '<p class="p5-rel-ev">' + P.evidencia(h.evidencia) + (h.criado ? '<small>' + esc(h.criado) + '</small>' : '') + '</p></div></div>';
            }).join('') + '</div></section>' +
          '<section class="p5-rel-limite"><h2>' + esc(R.limiteTitulo) + '</h2><p>' + esc(R.limite) + '</p></section>' +
          '<p class="p5-web-peq">' + ic('cadeado', 'ic') + esc(R.validade) + '</p>' +
        '</main></div>';
    }
  };

  telas.t22 = {
    web: true,
    html: function () {
      var S = D.site;
      return '<div class="p5-web p5-site">' +
        webCab({ escuro: true, direita: '<nav class="p5-site-menu">' + S.menu.map(function (m) { return '<button type="button" data-aviso="' + esc(m) + '">' + esc(m) + '</button>'; }).join('') + '<button type="button" class="p5-site-baixar" data-aviso="' + esc(S.baixarExplica) + '">' + esc(S.baixar) + '</button></nav>' }) +
        '<section class="p5-site-heroi"><div class="p5-site-tx"><p class="pt-rotulo">' + esc(S.titulo) + '</p><h1>' + esc(S.oQue) + '</h1><p>' + esc(S.paraQuem) + '</p>' +
          '<button type="button" class="pt-botao p5-site-cta" data-aviso="' + esc(S.baixarExplica) + '">' + esc(S.baixar) + '</button><small>' + esc(S.baixarExplica) + '</small></div>' +
          '<div class="p5-site-arte">' + P.marca('picape', 'p5-site-picape', 'Picape genérica de perfil') + '<div class="d01-trilha" aria-hidden="true"></div></div></section>' +
        '<section class="p5-site-pontos"><span class="p5-site-fio" aria-hidden="true"></span>' + S.pontos.map(function (p, k) { return '<article><span class="p5-site-n">' + (k + 1) + '</span><div><h2>' + esc(p.titulo) + '</h2><p>' + esc(p.texto) + '</p></div></article>'; }).join('') + '</section>' +
        '<section class="p5-site-gratis"><p>' + esc(S.gratis) + '</p><button type="button" class="pt-botao" data-aviso="' + esc(S.baixarExplica) + '">' + esc(S.baixar) + '</button></section>' +
        '<footer class="p5-site-pe">' + P.marca('logoHEscuro', 'p5-site-pe-logo', 'Diário da Bruta') + '<nav>' + S.rodape.map(function (r) { return '<button type="button" data-aviso="' + esc(r) + '">' + esc(r) + '</button>'; }).join('') + '</nav><small>' + esc(S.endereco) + '</small></footer>' +
        '</div>';
    }
  };

  /* ---------- estados ---------- */
  telas.e1 = {
    html: function () {
      var E = D.estadosTela.vazia;
      return '<div class="p5-tela">' +
        '<header class="p5-cab"><div class="p5-cab-nome">' + pneu('p5-cab-pneu') + '<div><b>Garagem</b><span>' + esc(D.dono.nome) + '</span></div></div></header>' +
        '<div class="pt-rola"><div class="p5-conteudo p5-vazia">' +
          '<div class="p5-vazia-regua" aria-hidden="true"><span class="p5-r-trilho vazio"></span><span class="p5-vazia-aqui">?</span></div>' +
          '<h1>' + esc(E.titulo) + '</h1><p>' + esc(E.texto) + '</p>' +
        '</div></div>' +
        '<div class="p5-pe"><button type="button" class="pt-botao" data-ir="t02">' + ic('lancar') + esc(E.acao) + '</button></div></div>';
    }
  };
  telas.e2 = { semSinal: true, html: function (c) { return inicio(c, true); } };
  telas.e3 = {
    html: function () {
      var E = D.estadosTela.erroFoto;
      return '<div class="p5-tela">' + topo('Foto da nota', null, { fechar: true }) +
        '<div class="pt-rola"><div class="p5-conteudo p5-erro">' +
          '<div class="p5-erro-foto">' + P.foto('notaIlegivel', 'Foto da nota ilegível') + '</div>' +
          '<h1>' + ic('aviso', 'ic') + esc(E.titulo) + '</h1><p>' + esc(E.texto) + '</p></div></div>' +
        '<div class="p5-pe"><button type="button" class="pt-botao" data-ir="t05">' + ic('teclado') + esc(E.acao) + '</button>' +
          '<button type="button" class="pt-botao sec" data-ir="t05c">' + ic('camera') + esc(E.outra) + '</button></div></div>';
    }
  };

  P.prototipo({
    id: 'p5', numero: 5, nome: 'Trilha', arquivo: 'p5-trilha.html',
    ideia: 'A tela inicial é o rastro do carro numa régua de km, de baixo para cima: o passado embaixo, o que vem pela frente em cima e "você está aqui" no meio. Cada bloco do rastro é um serviço; o que não tem km fica numa faixa ao lado, fora do rastro.',
    nav: 'Barra curta embaixo (Rastro, Carro, Viagem, Conta). Lançar é "Marcar no rastro", preso no marcador "você está aqui", na altura do polegar. "Em lista" no topo abre o histórico com busca.',
    caminhos: [
      { id: 'foto', titulo: 'Lançar por foto da nota', fim: 't09', passos: [
        { tela: 't04', alvo: '[data-caminho="lancar"]', explica: 'Toque em Marcar no rastro' },
        { tela: 't05', alvo: '[data-caminho="foto"]', explica: 'Toque em Foto' },
        { tela: 't05c', alvo: '[data-caminho="disparar"]', explica: 'Tire a foto da nota' },
        { tela: 't08', alvo: '[data-caminho="confirmar"]', explica: 'Confira e toque em Confirmar e salvar' } ] },
      { id: 'mao', titulo: 'Lançar à mão', fim: 't11', passos: [
        { tela: 't04', alvo: '[data-caminho="lancar"]', explica: 'Toque em Marcar no rastro' },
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
