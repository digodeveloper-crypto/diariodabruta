/* Diário da Bruta · Protótipo 2 · Diário.
   A tela inicial é uma página de caderno: folha pautada, margem com o fio do rastro, a próxima linha em branco
   no topo ("Escreva a próxima linha…": tocar nela é lançar) e, abaixo, as linhas já escritas.
   Vencimentos e a lacuna são lembretes colados na página de hoje. Navegação por divisórias de caderno, embaixo.
   Sem fonte manuscrita: o caderno vem da pauta, da margem e do ritmo das linhas (Archivo, a família da identidade).
   Fatos só de comum/dados.js; textos de interface escritos aqui. Contrato no topo de comum/prototipo.js. */
(function () {
  'use strict';

  var P = window.Proto, D = P.D, esc = P.esc, ic = P.ic;
  var V = D.veiculo;

  /* ---------- ícones próprios (do zero: grade 24, traço 2,2, cantos de bloco) ---------- */
  var T = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  var ICP = {
    // lápis escrevendo numa linha
    escrever: '<path ' + T + ' d="M5 16.5l1-4L15.5 3l3 3L9 15.5z M12.5 6l3 3 M3 21h18"/>',
    // clipe de papel
    clipe: '<path ' + T + ' d="M15.5 7.5l-6.8 6.8a2 2 0 0 0 2.8 2.8l7.4-7.4a3.6 3.6 0 0 0-5.1-5.1L6.3 12a5.2 5.2 0 0 0 7.4 7.4l5.3-5.3"/>',
    // caderno aberto
    caderno: '<path ' + T + ' d="M12 6.5C10 5 6.5 4.5 3 5v13.5c3.5-.5 7 0 9 1.5 2-1.5 5.5-2 9-1.5V5c-3.5-.5-7 0-9 1.5z M12 6.5V20"/>',
    // marca-texto
    marcatexto: '<path ' + T + ' d="M14 4l6 6-8 8H6v-6z M10 8l6 6 M3 21h8"/>'
  };
  function icp(n, cls) { return '<svg class="' + (cls || 'ic') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICP[n] + '</svg>'; }

  /* O pneu da identidade (o símbolo tem origem em -100: o <use> leva x, y e tamanho). */
  function pneu(cls) {
    return '<svg class="' + (cls || 'p2-pneu') + '" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false"><use href="#d01-pneu" x="-100" y="-100" width="200" height="200"/></svg>';
  }

  var TERRENO = { 'Água': 'agua', 'Lama': 'lama', 'Areia': 'areia', 'Serra': 'serra', 'Pedra': 'pedra', 'Poeira': 'poeira', 'Asfalto longo': 'asfalto' };

  /* ---------- peças do caderno ---------- */

  /* Topo das páginas internas: voltar e o título da página, como o cabeçalho de uma folha. */
  function topo(titulo, sobre, op) {
    op = op || {};
    var volta = op.semVoltar ? '<span class="p2-topo-esp"></span>' :
      '<button type="button" class="p2-ico-bt" data-voltar aria-label="Voltar">' + ic(op.fechar ? 'fechar' : 'voltar') + '</button>';
    return '<header class="p2-topo">' + volta + '<div class="p2-topo-tx">' + (sobre ? '<small>' + esc(sobre) + '</small>' : '') +
      '<h1>' + esc(titulo) + '</h1></div>' + (op.direita || '') + '</header>';
  }

  /* Divisórias do caderno, na borda de baixo: Diário, Carro, Viagem, Conta, e o lápis para escrever. */
  function abas(ativa) {
    function a(id, nome, attr) {
      return '<button type="button" class="p2-aba' + (ativa === id ? ' ativa' : '') + '" ' + attr + (ativa === id ? ' aria-current="page"' : '') + '><span>' + nome + '</span></button>';
    }
    return '<nav class="p2-abas" aria-label="Divisórias do caderno">' +
      a('diario', 'Diário', 'data-ir="t04"') + a('carro', 'Carro', 'data-ir="t12"') + a('viagem', 'Viagem', 'data-ir="t15"') +
      a('conta', 'Conta', 'data-alterna="#p2-conta"') +
      '<button type="button" class="p2-lapis" data-ir="t05" aria-label="Escrever a próxima linha">' + icp('escrever') + '<span>Escrever</span></button>' +
      '</nav>';
  }

  function folhaConta() {
    var S = D.estadosTela.semSinal;
    return folha('p2-conta', 'Conta',
      '<div class="p2-conta-quem">' + ic('usuario') + '<span><b>' + esc(D.dono.nome) + '</b><em>Dono · ' + esc(V.apelido) + ', ' + esc(V.placa) + '</em></span></div>' +
      '<button type="button" class="p2-menu-it" data-ir="e2">' + ic('fila') + '<span><b>Fila de envio</b><em>' + S.fila.length + ' itens aguardando sinal</em></span>' + ic('avancar', 'ic p2-seta') + '</button>' +
      '<button type="button" class="p2-menu-it" data-aviso="Bia pode ver o carro e marcar o checklist.">' + ic('pessoas') + '<span><b>Motoristas convidados</b><em>' + esc(D.convidada.nome) + ' · ' + esc(D.convidada.papel) + '</em></span>' + ic('avancar', 'ic p2-seta') + '</button>' +
      '<button type="button" class="p2-menu-it" data-ir="t18">' + ic('enviar') + '<span><b>Transferir veículo</b><em>Passar o caderno a quem comprar</em></span>' + ic('avancar', 'ic p2-seta') + '</button>');
  }

  function folha(id, titulo, corpo) {
    return '<div class="p2-folha-grupo" id="' + id + '">' +
      '<div class="pt-veu" data-alterna="#' + id + '"></div>' +
      '<section class="pt-folha" aria-label="' + esc(titulo) + '">' +
        '<div class="p2-folha-cab"><h2>' + esc(titulo) + '</h2><button type="button" class="p2-ico-bt" data-alterna="#' + id + '" aria-label="Fechar">' + ic('fechar') + '</button></div>' +
        corpo + '</section></div>';
  }

  /* Uma linha da pauta: rótulo pequeno à esquerda e o que está escrito. */
  function ln(rotulo, valor, cls) {
    return '<div class="p2-ln ' + (cls || '') + '"><span class="p2-ln-rot">' + esc(rotulo) + '</span><span class="p2-ln-val">' + valor + '</span></div>';
  }

  /* Lembrete colado na página (post-it): tipo = vencido | breve | lacuna */
  function colado(tipo, titulo, corpo, attr, rot) {
    var tag = attr ? 'button type="button" ' + attr : 'div';
    return '<' + tag + ' class="p2-colado ' + tipo + '"' + (rot ? ' style="--giro:' + rot + 'deg"' : '') + '>' +
      '<span class="p2-fita" aria-hidden="true"></span>' + titulo + corpo + '</' + (attr ? 'button' : 'div') + '>';
  }

  function balao(texto, cls) {
    return '<div class="d01-balao p2-voz ' + (cls || '') + '">' + pneu('d01-balao-pneu') + '<p>' + esc(texto) + '</p></div>';
  }

  /* Linha já escrita no diário, com data e km na frente. */
  function escrita(h, attr) {
    var tag = attr ? 'button type="button" ' + attr : 'div';
    return '<' + tag + ' class="p2-escrita' + (attr ? ' toca' : '') + '">' +
      '<span class="p2-escrita-quando">' + (h.data ? '<b>' + esc(h.data) + '</b> · ' + esc(h.km) + ' km' : '<b>Sem data</b> · primeiro uso') + '</span>' +
      '<span class="p2-escrita-o">' + esc(h.natureza) + ': ' + esc(h.item) + '</span>' +
      '<span class="p2-escrita-det">' + esc(h.detalhe) + ' ' + P.evidencia(h.evidencia) + '</span>' +
      (attr ? ic('avancar', 'ic p2-seta') : '') + '</' + (attr ? 'button' : 'div') + '>';
  }

  function escolhaUnica(raiz) {
    raiz.querySelectorAll('[data-p2-grupo]').forEach(function (g) {
      g.addEventListener('click', function (ev) {
        var b = ev.target.closest('.p2-opcao');
        if (!b || !g.contains(b)) return;
        g.querySelectorAll('.p2-opcao').forEach(function (o) { o.classList.toggle('marcado', o === b); o.setAttribute('aria-checked', String(o === b)); });
      });
    });
  }

  /* ---------- tela inicial (t04) e sem sinal (e2) ---------- */
  function inicio(c, semSinal) {
    var venc = D.vencimentos[0], breve = D.vencimentos[1], lac = D.lacunas[0], S = D.estadosTela.semSinal;
    var escritas = D.historico.filter(function (h) { return !h.primeiroUso; });
    var pu = D.historico.filter(function (h) { return h.primeiroUso; });
    return '<div class="p2-tela">' +
      '<header class="p2-cab">' +
        '<div class="p2-cab-nome">' + pneu('p2-cab-pneu') + '<div><b>' + esc(V.apelido) + '</b><span>' + esc(V.modelo) + ' · ' + esc(V.placa) + '</span></div></div>' +
        '<button type="button" class="p2-ico-bt p2-buscar" data-ir="t10" aria-label="Buscar no diário">' + ic('busca') + '</button>' +
      '</header>' +
      (semSinal ? '<div class="pt-semsinal p2-semsinal">' + ic('semSinal') + '<span>' + esc(S.texto) + '</span></div>' : '') +
      '<div class="pt-rola p2-pauta"><div class="p2-pagina">' +
        '<div class="p2-hoje"><span class="p2-hoje-dia"><small>Hoje</small><b>' + esc(D.hoje) + '</b></span>' +
          '<span class="p2-hoje-km">' + P.km(V.km, V.kmEstimado) + '</span></div>' +
        '<button type="button" class="p2-proxima" data-ir="t05" data-caminho="lancar">' + icp('escrever') + '<span>Escreva a próxima linha…</span><i class="p2-cursor" aria-hidden="true"></i></button>' +
        balao(D.voz.inicio) +
        (semSinal ? '<div class="p2-fila"><p class="p2-sub">' + ic('fila', 'ic') + 'Na fila, esperando sinal</p>' +
          S.fila.map(function (f) { return '<div class="p2-fila-it">' + ic(f.tipo === 'foto' ? 'nota' : 'link') + '<span><b>' + esc(f.item) + '</b><em>' + esc(f.estado) + '</em></span></div>'; }).join('') +
          '<p class="p2-pequeno">' + esc(S.explica) + '</p></div>' : '') +
        '<div class="p2-colados">' +
          colado('vencido', '<span class="p2-colado-selo">' + P.selo('vencido') + '</span><b>' + esc(venc.item) + '</b>', '<em>' + esc(venc.componente) + '</em><span class="p2-colado-acao">Ver lembrete ' + ic('avancar', 'ic') + '</span>', 'data-ir="t14b"', -1.5) +
          colado('breve', '<span class="p2-colado-selo">' + P.selo('breve', 'Em breve') + '</span><b>' + esc(breve.item) + '</b>', '<em>Vence em <strong>' + esc(breve.faltaKm) + ' km</strong></em>', 'data-aviso="Óleo do motor: vence em 600 km. Quando trocar, escreva a linha."', 1.2) +
        '</div>' +
        colado('lacuna', '<span class="p2-colado-selo">' + P.selo('sem-registro', 'Lacuna') + '</span><b>' + esc(lac.item) + '</b>',
          '<em>Sem registro. Quando foi a última troca?</em><span class="p2-colado-bts"><button type="button" class="pt-botao leve pequeno" data-aviso="Aqui você informa a data ou o km, mesmo aproximados.">' + esc(lac.acao) + '</button></span>', null, -0.6) +
        '<p class="p2-sub">Já escrito</p>' +
        escritas.map(function (h) { return escrita(h, 'data-ir="t11"'); }).join('') +
        '<p class="p2-sub">Primeiro uso · sem data</p>' +
        pu.slice(0, 2).map(function (h) { return escrita(h); }).join('') +
        '<button type="button" class="p2-mais" data-ir="t10">Ver o diário inteiro · ' + D.historico.length + ' linhas ' + ic('avancar', 'ic') + '</button>' +
      '</div></div>' +
      abas('diario') + folhaConta() +
      '</div>';
  }

  var telas = {};

  /* 1 · Abertura: a capa do caderno */
  telas.t01 = {
    escura: true,
    html: function () {
      return '<div class="p2-capa">' +
        '<span class="p2-capa-elastico" aria-hidden="true"></span>' +
        '<div class="p2-capa-logo">' + P.marca('logoVEscuro', '', 'Diário da Bruta, manutenção 4x4') + '</div>' +
        '<div class="p2-capa-acoes">' +
          '<button type="button" class="pt-botao p2-bt-claro" data-ir="t02">' + esc(D.entrada.google) + '</button>' +
          '<button type="button" class="pt-botao p2-bt-contorno" data-ir="t02">' + esc(D.entrada.email) + '</button>' +
          '<button type="button" class="pt-botao texto p2-bt-link" data-ir="t02">' + esc(D.entrada.criar) + '</button>' +
          '<p class="p2-aceite">' + esc(D.entrada.aceite) + '</p>' +
        '</div></div>';
    }
  };

  /* 2 · Cadastro: a primeira folha do caderno */
  telas.t02 = {
    html: function () {
      return '<div class="p2-tela">' + topo('Primeira folha', 'Cadastro do veículo', { semVoltar: true }) +
        '<div class="pt-rola p2-pauta"><div class="p2-pagina">' +
          '<p class="p2-pertence">Este caderno é do carro de placa</p>' +
          '<p class="p2-placa">' + esc(V.placa) + '</p>' +
          ln('Marca', esc(V.marca)) + ln('Modelo', esc(V.modelo)) + ln('Ano', esc(V.ano)) +
          ln('Km no painel', '<b class="p2-grande">' + esc(V.km) + '</b> km') +
          '<fieldset class="p2-apelido" data-p2-grupo><legend class="p2-sub">Como o carro fala com você</legend>' +
            D.formasApelido.map(function (f) {
              var m = f.rotulo === V.apelido;
              return '<button type="button" role="radio" aria-checked="' + m + '" class="p2-opcao' + (m ? ' marcado' : '') + '"><span class="p2-radio" aria-hidden="true"></span>' +
                '<span><b>' + esc(f.rotulo) + '</b><em>"' + esc(f.exemplo) + '"</em></span></button>';
            }).join('') +
          '</fieldset>' +
          '<p class="p2-sub">Combustível (opcional)</p><div class="p2-chips">' +
            '<button type="button" class="pt-chip marcado" data-marca aria-pressed="true">' + esc(V.combustivel) + '</button>' +
            '<button type="button" class="pt-chip" data-marca aria-pressed="false">Gasolina</button>' +
            '<button type="button" class="pt-chip" data-marca aria-pressed="false">Flex</button></div>' +
        '</div></div>' +
        '<div class="p2-pe"><button type="button" class="pt-botao" data-ir="t03">Salvar</button></div></div>';
    },
    ao: escolhaUnica
  };

  /* 3 · Primeiro uso */
  telas.t03 = {
    html: function () {
      var PU = D.primeiroUso;
      return '<div class="p2-tela">' + topo('O que já foi feito', 'Primeiro uso') +
        '<div class="pt-rola p2-pauta"><div class="p2-pagina">' +
          '<p class="p2-sub">Upgrades que ' + esc(V.apelido) + ' já tem</p>' +
          '<div class="p2-checks">' +
            D.upgrades.map(function (u) { return '<button type="button" class="p2-check marcado" data-marca aria-pressed="true"><span class="pt-caixa">' + ic('check') + '</span>' + esc(u.nome) + '</button>'; }).join('') +
            D.upgradesNaoMarcados.map(function (n) { return '<button type="button" class="p2-check" data-marca aria-pressed="false"><span class="pt-caixa">' + ic('check') + '</span>' + esc(n) + '</button>'; }).join('') +
          '</div>' +
          '<p class="p2-sub">Últimas trocas</p>' +
          PU.trocas.map(function (t) {
            if (t.estado === 'nao-lembro') {
              return '<div class="p2-troca nl"><b>' + esc(t.item) + '</b><span class="p2-troca-linha"><span class="p2-em-branco">dd/mm/aaaa · km</span>' +
                '<button type="button" class="p2-naolembro marcado" data-marca aria-pressed="true"><span class="pt-caixa">' + ic('check') + '</span>' + esc(PU.naoLembro) + '</button></span></div>';
            }
            return '<div class="p2-troca"><b>' + esc(t.item) + '</b><span class="p2-troca-resp">' + esc(t.resposta) + '</span></div>';
          }).join('') +
          '<p class="p2-pequeno">' + esc(PU.explica) + '</p>' +
        '</div></div>' +
        '<div class="p2-pe"><button type="button" class="pt-botao" data-ir="t04">Concluir</button></div></div>';
    }
  };

  /* 4 · Tela inicial: a página de hoje */
  telas.t04 = { html: function (c) { return inicio(c, false); } };

  /* 5 · Lançar: a próxima linha sendo escrita, com as sugestões embaixo */
  telas.t05 = {
    html: function () {
      var L = D.lancar;
      return '<div class="p2-tela">' + topo('Nova linha', D.hoje, { fechar: true }) +
        '<div class="pt-rola p2-pauta"><div class="p2-pagina">' +
          '<label class="p2-escrevendo"><span class="p2-sub">' + esc(L.campo) + '</span><span class="p2-escrevendo-linha">' + esc(L.digitado) + '<i class="p2-cursor" aria-hidden="true"></i></span></label>' +
          '<p class="p2-sub">Do dicionário</p>' +
          L.sugestoes.map(function (s, n) {
            return '<button type="button" class="p2-sug' + (s.principal ? ' principal' : '') + '"' + (n === 0 ? ' data-ir="t06" data-caminho="sugestao"' : ' data-aviso="Abre a ficha de ' + esc(s.item.toLowerCase()) + '."') + '>' +
              '<span><b>' + esc(s.item) + '</b><em>' + esc(s.detalhe) + '</em></span>' + ic('avancar', 'ic p2-seta') + '</button>';
          }).join('') +
          '<button type="button" class="p2-sug criar" data-aviso="Item novo criado. Ele entra no dicionário do aparelho.">' + ic('mais') + '<span><b>' + esc(L.criar) + '</b></span></button>' +
          '<p class="p2-pequeno">' + esc(L.semIA) + '</p>' +
        '</div></div>' +
        '<div class="p2-pe p2-atalhos"><p class="p2-pe-nota">Ou, em vez de escrever:</p><div class="p2-dupla">' +
          '<button type="button" class="pt-botao" data-ir="t05c" data-caminho="foto">' + ic('camera') + 'Foto</button>' +
          '<button type="button" class="pt-botao" data-ir="t05v">' + ic('microfone') + 'Voz</button></div>' +
          '<p class="p2-pe-nota p2-atalho-leg"><span>' + esc(L.foto) + '</span><span>' + esc(L.voz) + '</span></p></div></div>';
    }
  };

  /* 5c · Câmera (passagem) */
  telas.t05c = {
    escura: true,
    html: function () {
      return '<div class="p2-camera">' +
        '<header class="p2-camera-topo"><button type="button" class="p2-ico-bt claro" data-voltar aria-label="Fechar a câmera">' + ic('fechar') + '</button><b>Foto da nota ou do rótulo</b></header>' +
        '<div class="p2-visor">' + P.foto('nota', 'Nota fiscal da Preparadora Serra Azul no visor') + '<span class="p2-moldura" aria-hidden="true"></span></div>' +
        '<p class="p2-camera-dica">Enquadre a nota inteira. A leitura vira linhas para você conferir.</p>' +
        '<div class="p2-camera-pe">' +
          '<button type="button" class="p2-disparo" data-ir="t08" data-caminho="disparar" aria-label="Tirar a foto"><span></span></button>' +
          '<button type="button" class="p2-camera-link" data-ir="e3">Simular foto ilegível</button>' +
        '</div></div>';
    }
  };

  /* 5v · Voz (passagem) */
  telas.t05v = {
    html: function () {
      var barras = '';
      [8, 18, 30, 14, 36, 24, 12, 32, 20, 10, 26, 16, 6].forEach(function (h) { barras += '<i style="height:' + h + 'px"></i>'; });
      return '<div class="p2-tela">' + topo('Falar a linha', D.hoje, { fechar: true }) +
        '<div class="pt-rola p2-pauta"><div class="p2-pagina">' +
          '<div class="p2-ouvindo"><span class="p2-mic">' + ic('microfone') + '</span><div><b>Ouvindo…</b><div class="p2-ondas" aria-hidden="true">' + barras + '</div></div></div>' +
          '<label class="p2-escrevendo"><span class="p2-sub">Escrito a partir da sua fala · toque para corrigir</span>' +
            '<span class="p2-escrevendo-linha voz">troquei o óleo do diferencial traseiro' + ic('editar', 'ic p2-editar') + '</span></label>' +
          '<p class="p2-pequeno">' + ic('info', 'ic p2-pequeno-ic') + 'O áudio é apagado assim que vira texto. Fica só a linha escrita.</p>' +
        '</div></div>' +
        '<div class="p2-pe"><button type="button" class="pt-botao" data-ir="t06">Continuar</button></div></div>';
    }
  };

  /* 6 · Ficha de fluido */
  telas.t06 = {
    html: function () {
      var F = D.fichaFluido;
      var ess = F.essenciais.map(function (e) {
        if (e.valor) return ln(e.campo, esc(e.valor));
        return '<div class="p2-falta">' +
          '<div class="p2-falta-cab"><span class="p2-ln-rot">' + esc(e.campo) + '</span>' + P.selo('incompleto', 'Em branco') + '</div>' +
          '<p class="p2-falta-perg">' + esc(e.pergunta) + '</p>' +
          '<span class="p2-em-branco largo">Escreva a marca</span>' +
          '<p class="p2-pequeno">' + esc(e.ajuda) + '</p>' +
          '<div class="p2-dupla">' +
            '<button type="button" class="pt-botao sec pequeno" data-ir="t11" data-aviso="Salvo com a marca &quot;não informado&quot;.">' + esc(F.botaoNaoSei) + '</button>' +
            '<button type="button" class="pt-botao sec pequeno" data-aviso="Abre a câmera para o rótulo.">' + ic('camera') + esc(F.botaoFoto) + '</button>' +
          '</div></div>';
      }).join('');
      return '<div class="p2-tela">' + topo(F.titulo, 'Ficha de fluido') +
        '<div class="pt-rola p2-pauta"><div class="p2-pagina">' +
          '<div class="p2-data-km"><span><small>Data</small><b>' + esc(F.data) + '</b></span><span><small>Km</small><b>' + esc(F.km) + '</b></span></div>' +
          '<p class="p2-sub">Essenciais</p>' + ess +
          '<p class="p2-sub">O que foi feito</p><div class="p2-chips">' +
            F.naturezas.map(function (n) { var m = n === F.natureza; return '<button type="button" class="pt-chip' + (m ? ' marcado' : '') + '" data-marca aria-pressed="' + m + '">' + esc(n) + '</button>'; }).join('') + '</div>' +
          ln('Quem fez', esc(F.quemFez)) +
          '<div class="p2-sanfona" id="p2-opc"><button type="button" class="p2-sanfona-bt" data-alterna="#p2-opc"><span>Mais linhas (opcionais)</span>' + ic('abaixo', 'ic p2-sanfona-ic') + '</button>' +
            '<div class="p2-sanfona-corpo">' + F.opcionais.map(function (o) { return ln(o, '<span class="p2-em-branco">em branco</span>'); }).join('') + '</div></div>' +
        '</div></div>' +
        '<div class="p2-pe"><p class="p2-pe-nota">' + esc(F.explicaDepois) + '</p>' +
          '<button type="button" class="pt-botao" data-ir="t11" data-caminho="depois" data-aviso="Salvo como incompleto: falta a marca">' + esc(F.botaoDepois) + '</button></div></div>';
    }
  };

  /* 7 · Ficha de elétrico */
  telas.t07 = {
    html: function () {
      var Tm = D.tomada;
      return '<div class="p2-tela">' + topo(Tm.titulo, 'Ficha de elétrico') +
        '<div class="pt-rola p2-pauta"><div class="p2-pagina">' +
          '<div class="p2-destaque">' + ic('fusivel', 'ic p2-destaque-ic') + '<div><small>Fusível</small><b><mark>' + esc(Tm.fusivel) + '</mark></b><span><mark>' + esc(Tm.fusivelLocal) + '</mark></span></div></div>' +
          ln('Local', esc(Tm.local)) + ln('Origem da energia', esc(Tm.origem)) + ln('Ligação', esc(Tm.ligacao)) +
          ln('Item', esc(Tm.item)) + ln('O que foi feito', esc(Tm.natureza)) +
          '<p class="p2-sub">' + icp('clipe', 'ic p2-sub-ic') + 'Fotos presas na página · ' + Tm.fotos.length + '</p>' +
          '<div class="p2-fotos">' + Tm.fotos.map(function (f, n) {
            return '<figure style="--giro:' + [-1.5, 1.2, -0.8][n] + 'deg"><span class="p2-fita" aria-hidden="true"></span>' + P.foto(f.id, f.legenda) + '<figcaption>' + esc(f.legenda) + '</figcaption></figure>';
          }).join('') + '</div>' +
        '</div></div>' +
        '<div class="p2-pe"><button type="button" class="pt-botao sec" data-ir="t13">' + ic('raio') + 'Ver no mapa elétrico</button></div></div>';
    }
  };

  /* 8 · Revisão da leitura */
  telas.t08 = {
    html: function () {
      var N = D.nota;
      var lido = '<span class="p2-lido">' + icp('marcatexto', 'ic') + esc(N.destaque) + '</span>';
      function campo(k) {
        if (k.valor) return '<div class="p2-ln ia"><span class="p2-ln-rot">' + esc(k.campo) + lido + '</span><span class="p2-ln-val"><mark class="p2-ia">' + esc(k.valor) + '</mark></span></div>';
        return '<div class="p2-ln falta"><span class="p2-ln-rot">' + esc(k.campo) + '</span><span class="p2-ln-val"><span class="p2-em-branco">não veio na nota</span></span></div>';
      }
      return '<div class="p2-tela">' + topo('Conferir a leitura', 'Foto da nota') +
        '<div class="pt-rola p2-pauta"><div class="p2-pagina">' +
          '<p class="p2-aviso-ia">' + ic('info', 'ic') + esc(N.aviso) + '</p>' +
          '<div class="p2-nota-presa"><figure style="--giro:-2deg"><span class="p2-fita" aria-hidden="true"></span>' + P.foto('nota', 'A nota fotografada') + '</figure>' +
            '<div>' + '<div class="p2-ln ia"><span class="p2-ln-rot">Oficina' + lido + '</span><span class="p2-ln-val"><mark class="p2-ia">' + esc(N.oficina) + '</mark></span></div>' +
            '<div class="p2-ln ia"><span class="p2-ln-rot">Data' + lido + '</span><span class="p2-ln-val"><mark class="p2-ia">' + esc(N.data) + '</mark></span></div></div></div>' +
          '<div class="p2-ln falta"><span class="p2-ln-rot">Km</span><span class="p2-ln-val"><span class="p2-em-branco">' + esc(N.kmTexto) + '</span></span></div>' +
          '<button type="button" class="pt-botao sec pequeno p2-largo" data-aviso="Abre a câmera para o hodômetro.">' + ic('hodometro') + esc(N.kmAcao) + '</button>' +
          N.itens.map(function (it, n) {
            return '<section class="p2-item-nota"><p class="p2-item-tit"><span class="p2-item-n">' + (n + 1) + '</span><b>' + esc(it.item) + '</b><em>' + esc(it.ficha) + '</em></p>' +
              it.campos.map(campo).join('') +
              (n === 0 ? '<div class="p2-margem-nota"><p>' + esc(N.pergunta) + '</p><div class="p2-respostas">' +
                N.respostas.map(function (r) { return '<button type="button" class="pt-chip" data-marca aria-pressed="false">' + esc(r) + '</button>'; }).join('') + '</div></div>' : '') +
              '<button type="button" class="pt-botao texto p2-descartar" data-aviso="Item descartado. Ele não será salvo.">' + ic('lixeira') + esc(N.descartar) + '</button></section>';
          }).join('') +
          '<p class="p2-pequeno">' + esc(N.visita) + '</p>' +
        '</div></div>' +
        '<div class="p2-pe"><button type="button" class="pt-botao" data-ir="t09" data-caminho="confirmar">' + ic('check') + esc(N.confirmar) + '</button></div></div>';
    }
  };

  /* 9 · Registro salvo */
  telas.t09 = {
    html: function () {
      var R = D.registroSalvo;
      return '<div class="p2-tela">' + topo(R.titulo, 'Escrito no diário', { semVoltar: true }) +
        '<div class="pt-rola p2-pauta"><div class="p2-pagina">' +
          '<div class="p2-salvo"><span class="p2-salvo-ok">' + ic('check') + '</span><span><b>' + esc(R.data) + '</b><em>' + esc(R.oficina) + '</em></span></div>' +
          R.itens.map(function (i) { return '<div class="p2-ln"><span class="p2-ln-rot">Troca</span><span class="p2-ln-val"><b>' + esc(i) + '</b></span></div>'; }).join('') +
          '<div class="p2-carimbo">' + P.evidencia(R.evidencia) + '<span>' + icp('clipe', 'ic') + esc(R.evidenciaPor) + '</span></div>' +
          '<p class="p2-assinado">' + esc(R.criadoEm) + '</p>' +
          colado('lacuna', '<span class="p2-colado-selo">' + P.selo('incompleto', 'Pendente') + '</span>', '<b>' + esc(R.pendente) + '</b>', null, -0.8) +
          '<p class="p2-pequeno">' + esc(R.sobe) + '</p>' +
        '</div></div>' +
        '<div class="p2-pe">' +
          '<button type="button" class="pt-botao" data-alterna="#p2-enviar">' + ic('oficina') + esc(R.enviar) + '</button>' +
          '<button type="button" class="pt-botao texto" data-ir="t04">Voltar ao diário</button></div>' +
        folha('p2-enviar', 'Enviar à oficina',
          '<p class="p2-folha-tx">' + esc(R.enviarExplica) + '</p>' +
          '<div class="p2-link">' + ic('link') + '<span>' + esc(D.site.endereco) + '/<wbr>oficina/<wbr>confirmar</span></div>' +
          '<button type="button" class="pt-botao" data-aviso="Link pronto para enviar pelo WhatsApp.">' + ic('enviar') + 'Enviar pelo WhatsApp</button>' +
          '<button type="button" class="pt-botao sec" data-aviso="Link copiado.">' + ic('link') + 'Copiar o link</button>' +
          '<button type="button" class="pt-botao texto" data-ir="t20">Ver a página que a oficina recebe</button>') +
        '</div>';
    }
  };

  /* 10 · Histórico: o diário inteiro, com busca e filtro */
  telas.t10 = {
    html: function () {
      var comData = D.historico.filter(function (h) { return !h.primeiroUso; });
      var semData = D.historico.filter(function (h) { return h.primeiroUso; });
      return '<div class="p2-tela">' + topo('O diário inteiro', D.historico.length + ' linhas') +
        '<div class="p2-busca"><label class="p2-busca-campo"><span class="p2-sub">Buscar</span><span class="p2-busca-entrada">' + ic('busca') + '<span>' + esc(D.buscaRotulo) + '</span></span></label>' +
          '<div class="p2-filtros" role="group" aria-label="Filtrar por componente">' +
            D.filtrosComponente.map(function (f, n) { return '<button type="button" class="pt-chip' + (n === 0 ? ' marcado' : '') + '" data-marca aria-pressed="' + (n === 0) + '">' + esc(f) + '</button>'; }).join('') +
          '</div></div>' +
        '<div class="pt-rola p2-pauta"><div class="p2-pagina">' +
          '<p class="p2-mes">Agosto de 2026</p>' +
          comData.map(function (h) { return escrita(h, 'data-ir="t11"'); }).join('') +
          '<p class="p2-mes">Primeiro uso · sem data</p>' +
          semData.map(function (h) { return escrita(h); }).join('') +
        '</div></div>' + abas('diario') + folhaConta() + '</div>';
    }
  };

  /* 11 · Componente: diferencial traseiro */
  telas.t11 = {
    html: function () {
      var C = D.componente, U = D.ultimoRegistro;
      return '<div class="p2-tela">' + topo(C.nome, 'Página do componente') +
        '<div class="pt-rola p2-pauta"><div class="p2-pagina">' +
          '<div class="p2-data-km"><span><small>Último registro</small><b>' + esc(U.data) + '</b><em>' + esc(U.km) + ' km</em></span>' +
            '<span class="branco"><small>Próximo vencimento</small><b>' + esc(C.proximo) + '</b><em>' + esc(C.proximoExplica) + '</em></span></div>' +
          '<p class="p2-sub">Intervalo</p>' +
          '<p class="p2-intervalo">' + P.selo('sem-registro', C.intervaloTexto) + '</p>' +
          '<div class="p2-margem-nota"><p>' + esc(C.intervaloExplica) + '</p><p class="p2-manual">' + ic('documento', 'ic') + esc(C.manual) + '</p>' +
            '<button type="button" class="pt-botao sec pequeno p2-largo" data-aviso="' + esc(C.proximoExplica) + '">' + ic('calendario') + esc(C.acaoIntervalo) + '</button></div>' +
          '<p class="p2-sub">Último registro</p>' +
          ln('Natureza', esc(U.natureza)) + ln('Viscosidade', esc(U.viscosidade)) + ln('Especificação', esc(U.especificacao)) +
          '<div class="p2-ln falta"><span class="p2-ln-rot">Marca</span><span class="p2-ln-val"><span class="p2-em-branco">não informada</span></span></div>' +
          ln('Quem informou', esc(U.autor) + ' ' + P.evidencia(U.evidencia)) +
          '<p class="p2-sub">Histórico do componente</p>' +
          escrita(D.historico[0]) +
        '</div></div>' +
        '<div class="p2-pe"><button type="button" class="pt-botao" data-ir="t05">' + icp('escrever') + 'Lançar neste componente</button></div></div>';
    }
  };

  /* 12 · Ficha do carro e upgrades */
  telas.t12 = {
    html: function () {
      var U = D.ultimoRegistro, Pz = D.pesoAdicionado;
      return '<div class="p2-tela">' + topo('Ficha do carro', V.apelido, { semVoltar: true }) +
        '<div class="pt-rola p2-pauta"><div class="p2-pagina">' +
          '<figure class="p2-carro" style="--giro:-1deg"><span class="p2-fita" aria-hidden="true"></span>' + P.marca('picape', 'p2-carro-desenho', 'Picape genérica de perfil') + '</figure>' +
          ln('Placa', '<b>' + esc(V.placa) + '</b>') + ln('Veículo', esc(V.tipo) + ', ' + esc(V.ano)) + ln('Combustível', esc(V.combustivel)) +
          ln('Km', P.km(V.km, V.kmEstimado)) +
          '<p class="p2-sub">Upgrades · ' + D.upgrades.length + '</p>' +
          D.upgrades.map(function (u) {
            var abre = u.id === 'tomada' ? ' data-ir="t07"' : ' data-aviso="' + esc(u.item) + ': ' + esc(u.detalhe) + '."';
            return '<button type="button" class="p2-upg"' + abre + '><span><b>' + esc(u.nome) + '</b><em>' + esc(u.ficha) + ' · ' + esc(u.detalhe) + '</em></span>' +
              (u.seguranca ? '<span class="p2-seg">' + ic('aviso', 'ic') + 'Segurança</span>' : '') + ic('avancar', 'ic p2-seta') + '</button>';
          }).join('') +
          '<button type="button" class="pt-botao sec p2-largo" data-ir="t13">' + ic('raio') + 'Mapa elétrico</button>' +
          '<p class="p2-sub">Último fluido</p>' +
          '<button type="button" class="p2-upg" data-ir="t11"><span><b>' + esc(U.componente) + ': ' + esc(U.viscosidade) + ' ' + esc(U.especificacao) + '</b><em>' + esc(U.data) + ' · ' + esc(U.km) + ' km</em></span>' + ic('avancar', 'ic p2-seta') + '</button>' +
          '<p class="p2-sub">Peso adicionado</p>' +
          '<div class="p2-ln falta"><span class="p2-ln-rot">Peso</span><span class="p2-ln-val"><span class="p2-em-branco">' + esc(Pz.texto) + '</span></span></div>' +
          '<p class="p2-pequeno">' + esc(Pz.explica) + '</p>' +
          '<button type="button" class="pt-botao leve pequeno" data-aviso="Informe o peso de cada acessório, se souber.">' + esc(Pz.acao) + '</button>' +
        '</div></div>' + abas('carro') + folhaConta() + '</div>';
    }
  };

  /* 13 · Mapa elétrico */
  telas.t13 = {
    html: function () {
      var Tm = D.tomada, M = D.mapaEletrico;
      return '<div class="p2-tela">' + topo('Mapa elétrico', 'O que foi adicionado') +
        '<div class="pt-rola p2-pauta"><div class="p2-pagina">' +
          '<p class="pt-semsinal p2-semsinal-in">' + ic('semSinal') + '<span>' + esc(M.semSinal) + '</span></p>' +
          '<button type="button" class="p2-eletrico" data-ir="t07">' +
            '<span class="p2-eletrico-tit">' + ic('tomada') + '<b>' + esc(Tm.titulo) + '</b>' + ic('avancar', 'ic p2-seta') + '</span>' +
            '<span class="p2-eletrico-fus">' + ic('fusivel', 'ic') + '<span><small>Fusível</small><b><mark>' + esc(Tm.fusivel) + '</mark> · <mark>' + esc(Tm.fusivelLocal) + '</mark></b></span></span>' +
            '<span class="p2-eletrico-ln"><small>Local</small><b>' + esc(Tm.local) + '</b></span>' +
            '<span class="p2-eletrico-ln"><small>Origem</small><b>' + esc(Tm.origem) + '</b></span>' +
          '</button>' +
          M.semLigacaoInformada.map(function (s) {
            return '<div class="p2-eletrico sem"><span class="p2-eletrico-tit">' + ic('raio') + '<b>' + esc(s.item) + '</b></span>' +
              '<span class="p2-eletrico-ln"><small>Ligação</small><span class="p2-em-branco">' + esc(s.texto) + '</span></span>' +
              '<button type="button" class="pt-botao leve pequeno" data-aviso="Anote fusível, local e origem da energia do guincho.">' + esc(s.acao) + '</button></div>';
          }).join('') +
        '</div></div></div>';
    }
  };

  /* 14 · Lembrete: notificação numa tela bloqueada desenhada aqui */
  telas.t14 = {
    status: false,
    html: function () {
      var L = D.lembrete;
      return '<div class="p2-bloqueio">' +
        '<div class="p2-bloq-hora"><span>terça-feira</span><b>07:40</b><span>1 de dezembro</span></div>' +
        '<div class="p2-bloq-fio" aria-hidden="true"></div>' +
        '<button type="button" class="p2-notif" data-ir="t14b">' +
          '<span class="p2-notif-cab">' + P.iconeApp(32, 'no-escuro') + '<span><b>' + esc(L.notificacaoApp) + '</b><em>' + esc(L.notificacaoHora) + '</em></span></span>' +
          '<span class="p2-notif-tx">' + esc(D.voz.lembreteNotificacao) + '</span>' +
          '<span class="p2-notif-assina">— ' + esc(D.voz.assinatura) + '</span>' +
        '</button>' +
        '<p class="p2-bloq-dica">' + ic('abaixo', 'ic') + 'Toque para abrir</p>' +
        '</div>';
    }
  };

  /* 14b · Lembrete aberto */
  telas.t14b = {
    html: function () {
      var L = D.lembrete;
      return '<div class="p2-tela">' + topo('Lembrete', L.componente) +
        '<div class="pt-rola p2-pauta"><div class="p2-pagina">' +
          balao(D.voz.lembrete, 'grande') +
          '<p class="d01-assina p2-assina">' + pneu('') + esc(D.voz.assinatura) + '</p>' +
          colado('vencido grande', '<span class="p2-colado-selo">' + P.selo('vencido') + '</span><b>' + esc(L.item) + '</b>', '<em>' + esc(L.componente) + '</em>', null, -1) +
          '<button type="button" class="pt-botao texto p2-silenciar" data-aviso="Filtro de ar silenciado. O histórico continua.">' + ic('silenciar') + esc(L.acoes.silenciar) + '</button>' +
          '<p class="p2-pequeno">' + esc(L.silenciarExplica) + ' Você não recebe mais avisos deste item até reativar.</p>' +
        '</div></div>' +
        '<div class="p2-pe">' +
          '<button type="button" class="pt-botao" data-ir="t05">' + icp('escrever') + esc(L.acoes.registrar) + '</button>' +
          '<button type="button" class="pt-botao sec" data-alterna="#p2-adiar">' + ic('adiar') + esc(L.acoes.adiar) + '</button></div>' +
        folha('p2-adiar', 'Adiar o lembrete', '<p class="p2-folha-tx">Lembrar de novo daqui a:</p><div class="p2-grade2">' +
          L.adiarOpcoes.map(function (o) { return '<button type="button" class="pt-botao leve" data-alterna="#p2-adiar" data-aviso="Lembrete adiado: ' + esc(o) + '.">' + esc(o) + '</button>'; }).join('') + '</div>') +
        '</div>';
    }
  };

  /* 15 · Nova viagem */
  telas.t15 = {
    html: function () {
      var Vg = D.viagem;
      return '<div class="p2-tela">' + topo('Nova viagem', 'Página da viagem', { semVoltar: true }) +
        '<div class="pt-rola p2-pauta"><div class="p2-pagina">' +
          '<div class="p2-data-km grande"><span><small>Distância</small><b>' + esc(Vg.distancia) + '</b><em>km</em></span><span><small>Dias</small><b>' + esc(Vg.dias) + '</b><em>dias</em></span></div>' +
          '<p class="p2-sub">Terrenos · toque para marcar</p><div class="p2-chips">' +
            Vg.terrenos.map(function (t) { var m = Vg.terrenosMarcados.indexOf(t) >= 0; return '<button type="button" class="pt-chip' + (m ? ' marcado' : '') + '" data-marca aria-pressed="' + m + '">' + ic(TERRENO[t]) + esc(t) + '</button>'; }).join('') +
          '</div>' +
          '<p class="p2-pequeno">' + esc(D.checklist.regraFixa) + '</p>' +
        '</div></div>' +
        '<div class="p2-pe p2-pe-abas"><button type="button" class="pt-botao" data-ir="t16">' + ic('check') + esc(Vg.gerar) + '</button></div>' +
        abas('viagem') + folhaConta() + '</div>';
    }
  };

  /* 16 · Checklist */
  function itemCheck(it) {
    var seg = it.seguranca ? '<span class="p2-seg">' + ic('aviso', 'ic') + esc(D.checklist.seguranca) + '</span>' : '';
    if (it.tipo === 'lacuna') {
      return '<div class="p2-chk lacuna"><span class="p2-chk-ic">' + P.est('e-incompleto', 'ic') + '</span><span class="p2-chk-tx">' + esc(it.texto) + '</span>' +
        '<button type="button" class="pt-botao leve pequeno" data-aviso="Informe a data ou o km, mesmo aproximados.">' + esc(it.acao) + '</button></div>';
    }
    return '<button type="button" class="p2-chk' + (it.marcado ? ' marcado' : '') + '" data-marca aria-pressed="' + it.marcado + '">' +
      '<span class="pt-caixa">' + ic('check') + '</span><span class="p2-chk-tx">' + seg + '<span class="p2-chk-texto">' + esc(it.texto) + '</span>' +
      (it.marcadoPor ? '<em class="p2-quem">marcado por ' + esc(it.marcadoPor) + '</em>' : '') + '</span></button>';
  }
  telas.t16 = {
    html: function () {
      var K = D.checklist, Vg = D.viagem;
      return '<div class="p2-tela">' + topo('Checklist da viagem', Vg.distancia + ' km · ' + Vg.dias + ' dias · ' + Vg.terrenosMarcados.join(' e ')) +
        '<div class="pt-rola p2-pauta"><div class="p2-pagina">' +
          '<div class="d01-cartao-trilha p2-cartao-voz" style="--giro:-0.8deg"><p class="d01-faixa">Na trilha</p><p class="d01-cartao-texto">' + esc(D.voz.checklist) + '</p>' +
            '<div class="d01-trilha" aria-hidden="true"></div><p class="d01-assina">' + pneu('') + esc(D.voz.assinatura) + '</p></div>' +
          '<p class="p2-resumo">' + esc(K.resumo) + '</p>' +
          K.blocos.map(function (b, n) {
            return '<section class="p2-bloco"><h2><span>' + (n + 1) + '.</span> ' + esc(b.titulo) + '</h2>' +
              (b.itens.length ? b.itens.map(itemCheck).join('') : '<p class="p2-bloco-vazio">' + P.est('e-dia', 'ic') + esc(b.vazio) + '</p>') + '</section>';
          }).join('') +
          '<div class="p2-cartaocal" style="--giro:0.8deg"><span class="p2-fita" aria-hidden="true"></span><b>' + esc(K.calibragem.titulo) + '</b><p>' + esc(K.calibragem.texto) + '</p>' +
            '<button type="button" class="pt-botao leve pequeno" data-aviso="Cartão de calibragem aberto. Os valores são seus.">Abrir o cartão</button></div>' +
          '<p class="p2-pequeno">' + esc(K.regraFixa) + '</p>' +
          '<button type="button" class="pt-botao texto" data-ir="t19">Ver como fica no plano gratuito</button>' +
        '</div></div>' +
        '<div class="p2-pe"><button type="button" class="pt-botao" data-ir="t17">' + ic('bandeira') + 'Voltei da viagem</button></div></div>';
    }
  };

  /* 17 · Volta da viagem */
  telas.t17 = {
    html: function () {
      var Vt = D.volta;
      return '<div class="p2-tela">' + topo('Volta da viagem', D.viagem.distancia + ' km · ' + D.viagem.dias + ' dias') +
        '<div class="pt-rola p2-pauta"><div class="p2-pagina">' +
          '<p class="p2-pergunta">' + esc(Vt.pergunta) + '</p>' +
          '<div class="p2-checks">' + Vt.ocorrencias.map(function (o) { var m = Vt.marcadas.indexOf(o) >= 0; return '<button type="button" class="p2-check' + (m ? ' marcado' : '') + '" data-marca aria-pressed="' + m + '"><span class="pt-caixa">' + ic('check') + '</span>' + esc(o) + '</button>'; }).join('') + '</div>' +
          '<div class="p2-ln falta"><span class="p2-ln-rot">' + esc(Vt.kmChegadaRotulo) + '</span><span class="p2-ln-val"><span class="p2-em-branco">escreva o km do painel</span></span></div>' +
          '<p class="p2-sub">' + esc(Vt.revisoesTitulo) + '</p>' +
          Vt.revisoes.map(function (r) {
            return colado('breve', '<span class="p2-colado-selo">' + P.selo('breve', r.prazo) + '</span><b>' + esc(r.texto) + '</b>', '<em>' + esc(r.motivo) + '</em>', null, 0.8);
          }).join('') +
          '<p class="p2-pequeno">' + esc(Vt.explica) + '</p>' +
        '</div></div>' +
        '<div class="p2-pe"><button type="button" class="pt-botao" data-ir="t04" data-aviso="Viagem anotada. 1 revisão colada no diário.">Salvar</button></div></div>';
    }
  };

  /* 18 · Transferência (tom neutro) */
  telas.t18 = {
    html: function () {
      var Tr = D.transferencia;
      return '<div class="p2-tela">' + topo(Tr.titulo, V.apelido + ' · ' + V.placa) +
        '<div class="pt-rola p2-pauta"><div class="p2-pagina">' +
          ln('Novo dono', '<b>' + esc(Tr.para) + '</b>') +
          ln(Tr.campos[0], esc(Tr.email), 'empilha') +
          '<div class="p2-ln falta"><span class="p2-ln-rot">' + esc(Tr.campos[1]) + '</span><span class="p2-ln-val"><span class="p2-em-branco">dd/mm/aaaa</span></span></div>' +
          '<div class="p2-ln falta"><span class="p2-ln-rot">' + esc(Tr.campos[2]) + '</span><span class="p2-ln-val"><span class="p2-em-branco">km</span></span></div>' +
          '<p class="p2-sub">' + ic('enviar', 'ic p2-sub-ic') + 'Vai para a ' + esc(Tr.para) + '</p>' +
          '<ul class="p2-lista vai">' + Tr.vai.map(function (x) { return '<li>' + ic('check', 'ic') + esc(x) + '</li>'; }).join('') + '</ul>' +
          '<p class="p2-sub">' + ic('cadeado', 'ic p2-sub-ic') + 'Fica com você</p>' +
          '<ul class="p2-lista fica">' + Tr.fica.map(function (x) { return '<li>' + ic('cadeado', 'ic') + esc(x) + '</li>'; }).join('') + '</ul>' +
          '<button type="button" class="p2-chave" data-marca aria-pressed="false"><span><b>' + esc(Tr.opcaoNotas) + '</b><em>Desligado</em></span><span class="p2-chave-trilho"><i></i></span></button>' +
          '<button type="button" class="p2-menu-it" data-aviso="Escolha foto por foto o que vai junto.">' + ic('foto') + '<span><b>' + esc(Tr.fotos) + '</b><em>Nenhuma foto escolhida</em></span>' + ic('avancar', 'ic p2-seta') + '</button>' +
          '<p class="p2-pequeno">' + esc(Tr.prazos) + '</p>' +
        '</div></div>' +
        '<div class="p2-pe"><button type="button" class="pt-botao" data-aviso="Convite enviado para juliana@example.com.">' + ic('enviar') + esc(Tr.enviar) + '</button></div></div>';
    }
  };

  /* 19 · Oferta, dentro do checklist (tom neutro) */
  telas.t19 = {
    html: function () {
      var O = D.oferta, K = D.checklist;
      return '<div class="p2-tela">' + topo(O.contexto, D.viagem.distancia + ' km · ' + D.viagem.dias + ' dias') +
        '<div class="p2-oferta-fundo" aria-label="Checklist no plano gratuito">' +
          K.blocos.map(function (b, n) {
            var seg = b.itens.filter(function (i) { return i.seguranca; }).length;
            return '<p class="p2-of-ln"><b>' + (n + 1) + '. ' + esc(b.titulo) + '</b><span>' + b.itens.length + (b.itens.length === 1 ? ' item' : ' itens') + (seg ? ' · ' + seg + ' de segurança' : '') + '</span></p>';
          }).join('') +
          '<p class="p2-of-ocultos">' + ic('cadeado', 'ic') + esc(O.ocultos) + '</p>' +
        '</div>' +
        '<section class="p2-oferta" aria-label="Plano pago"><div class="pt-rola"><div class="p2-oferta-in">' +
          '<p class="p2-oferta-gratis">' + esc(O.gratis) + '</p>' +
          '<p class="p2-sub">O plano pago libera</p><ul class="p2-lista vai">' + O.libera.map(function (x) { return '<li>' + ic('check', 'ic') + esc(x) + '</li>'; }).join('') + '</ul>' +
          '<div class="p2-precos">' +
            '<div class="p2-preco"><span>' + esc(O.anual.rotulo) + '</span><b>' + esc(O.anual.preco) + '</b><em>' + esc(O.anual.faixa) + '</em></div>' +
            '<div class="p2-preco"><span>' + esc(O.passe.rotulo) + '</span><b>' + esc(O.passe.preco) + '</b><em>' + esc(O.passe.explica) + '</em></div></div>' +
          '<p class="p2-pequeno">' + esc(O.saidaExplica) + '</p>' +
        '</div></div>' +
        '<div class="p2-pe"><p class="p2-pe-nota">' + esc(O.teste) + '</p>' +
          '<button type="button" class="pt-botao" data-aviso="Teste de 30 dias começado.">Testar 30 dias grátis</button>' +
          '<button type="button" class="pt-botao sec" data-ir="t16">' + esc(O.saida) + '</button></div></section></div>';
    }
  };

  /* ---------- web (fundo branco, tom neutro) ---------- */
  function webCab(op) {
    op = op || {};
    return '<header class="p2-web-cab' + (op.escuro ? ' escuro' : '') + '"><span class="p2-web-logo">' + P.marca(op.escuro ? 'logoHEscuro' : 'logoH', '', 'Diário da Bruta, manutenção 4x4') + '</span>' + (op.direita || '') + '</header>';
  }
  function wl(rot, val) { return '<div class="p2-wl"><span>' + esc(rot) + '</span><b>' + val + '</b></div>'; }

  telas.t20 = {
    web: true,
    html: function () {
      var O = D.oficina;
      return '<div class="p2-web">' + webCab() +
        '<main class="p2-web-main">' +
          '<div class="p2-web-tit"><p class="p2-sub">' + esc(O.nomeOficina) + '</p><h1>' + esc(O.titulo) + '</h1><p>' + esc(O.pedido) + '</p></div>' +
          '<div class="p2-web-dois">' +
            '<section class="p2-web-papel"><h2>O serviço</h2>' + wl('Veículo', esc(O.veiculo)) + wl('Data', esc(O.data)) + wl('Km', esc(O.km)) +
              '<div class="p2-wl"><span>Itens</span><b>' + O.itens.map(esc).join('<br>') + '</b></div>' +
              '<p class="p2-web-peq">' + ic('olhoFechado', 'ic') + esc(O.naoVe) + '</p></section>' +
            '<section class="p2-web-papel"><h2>Quem fez</h2>' +
              '<label class="pt-campo"><span>' + esc(O.campos[0]) + '</span><span class="pt-entrada">' + esc(O.nomeOficina) + '</span></label>' +
              '<label class="pt-campo"><span>' + esc(O.campos[1]) + '</span><span class="pt-entrada vazio">(00) 00000-0000</span></label>' +
              '<label class="pt-campo"><span>' + esc(O.campos[2]) + '</span><span class="pt-entrada vazio">00.000.000/0000-00</span></label>' +
              '<label class="pt-campo"><span>' + esc(O.campos[3]) + '</span><span class="pt-entrada vazio">Até 140 caracteres. Aparece no registro como da oficina.</span></label>' +
              '<p class="p2-web-aviso">' + ic('info', 'ic') + esc(O.aviso) + '</p>' +
              '<button type="button" class="pt-botao" data-aviso="Serviço confirmado. Obrigado.">' + ic('check') + esc(O.confirmar) + '</button>' +
              '<button type="button" class="pt-botao sec" data-aviso="Registrado: a oficina não reconhece este serviço.">' + esc(O.naoReconheco) + '</button>' +
            '</section></div>' +
          '<p class="p2-web-peq">' + esc(O.validade) + ' ' + esc(O.remocao) + '</p>' +
        '</main></div>';
    }
  };

  telas.t21 = {
    web: true,
    html: function () {
      var R = D.relatorio;
      return '<div class="p2-web">' + webCab({ direita: '<span class="p2-web-tag">' + ic('documento', 'ic') + 'Relatório</span>' }) +
        '<main class="p2-web-main">' +
          '<section class="p2-rel-capa"><div><p class="p2-sub">' + esc(R.titulo) + '</p><h1>' + esc(R.carro) + '</h1>' +
            '<p class="p2-rel-num"><span><small>Placa</small><b>' + esc(R.placa) + '</b></span><span><small>Km</small><b>' + esc(V.km) + '</b><em>estimado</em></span></p>' +
            '<p class="p2-web-peq">' + esc(R.geradoPor) + '</p></div>' + P.marca('picape-cinza', 'p2-rel-picape', 'Picape genérica de perfil') + '</section>' +
          '<div class="p2-web-dois">' +
            '<section class="p2-web-papel"><h2>Ficha do carro</h2>' + wl('Tipo', esc(V.tipo)) + wl('Ano', esc(V.ano)) + wl('Combustível', esc(V.combustivel)) + wl('Km', esc(R.km)) +
              '<h3>' + esc(R.upgradesTexto) + '</h3><ul class="p2-web-lista">' + D.upgrades.map(function (u) { return '<li>' + esc(u.nome) + '</li>'; }).join('') + '</ul></section>' +
            '<section class="p2-web-papel"><h2>Resumo por nível de evidência</h2>' +
              R.resumo.map(function (r) { return '<div class="p2-rel-nivel"><b>' + r.n + '</b><span>' + P.evidencia(r.nivel) + '<em>' + esc(D.evidencia[r.nivel].explica) + '</em></span></div>'; }).join('') +
              '<ul class="p2-web-lista">' + R.resumoExtra.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section>' +
          '</div>' +
          '<section class="p2-web-papel"><h2>Histórico</h2>' +
            R.historico.map(function (h) {
              return '<div class="p2-rel-ln"><span class="p2-rel-quando"><b>' + esc(h.data) + '</b><em>' + (h.km ? esc(h.km) + ' km' : 'km não informado') + '</em></span>' +
                '<span class="p2-rel-o"><b>' + esc(h.item) + '</b><em>' + esc(h.detalhe) + '</em>' + (h.incompleto ? '<em class="p2-rel-inc">' + P.est('e-incompleto', 'ic') + esc(h.incompleto) + '</em>' : '') + '</span>' +
                '<span class="p2-rel-ev">' + P.evidencia(h.evidencia) + (h.criado ? '<small>' + esc(h.criado) + '</small>' : '') + '</span></div>';
            }).join('') +
          '</section>' +
          '<section class="p2-rel-limite"><h2>' + esc(R.limiteTitulo) + '</h2><p>' + esc(R.limite) + '</p></section>' +
          '<p class="p2-web-peq">' + ic('cadeado', 'ic') + esc(R.validade) + '</p>' +
        '</main></div>';
    }
  };

  telas.t22 = {
    web: true,
    html: function () {
      var S = D.site;
      return '<div class="p2-web p2-site">' +
        webCab({ escuro: true, direita: '<nav class="p2-site-menu">' + S.menu.map(function (m) { return '<button type="button" data-aviso="' + esc(m) + '">' + esc(m) + '</button>'; }).join('') + '</nav>' }) +
        '<section class="p2-site-heroi p2-pauta-web"><div class="p2-site-tx"><p class="p2-sub">' + esc(S.titulo) + '</p><h1>' + esc(S.oQue) + '</h1><p>' + esc(S.paraQuem) + '</p>' +
          '<button type="button" class="pt-botao p2-site-cta" data-aviso="' + esc(S.baixarExplica) + '">' + esc(S.baixar) + '</button><small>' + esc(S.baixarExplica) + '</small></div>' +
          '<div class="p2-site-pagina" aria-hidden="true"><p class="p2-site-pg-data">12/08/2026 · 78.600 km</p><p class="p2-site-pg-ln">Troca: Óleo do diferencial traseiro</p><p class="p2-site-pg-ln suave">75W-90 · GL-5</p>' +
            '<span class="p2-site-pg-colado">' + P.selo('vencido') + '<b>Filtro de ar</b></span></div></section>' +
        '<section class="p2-site-pontos">' + S.pontos.map(function (p, n) { return '<article><p class="p2-site-n">' + (n + 1) + '</p><h2>' + esc(p.titulo) + '</h2><p>' + esc(p.texto) + '</p></article>'; }).join('') + '</section>' +
        '<section class="p2-site-gratis"><p>' + esc(S.gratis) + '</p><button type="button" class="pt-botao" data-aviso="' + esc(S.baixarExplica) + '">' + esc(S.baixar) + '</button></section>' +
        '<footer class="p2-site-pe">' + P.marca('logoHEscuro', 'p2-site-pe-logo', 'Diário da Bruta') + '<nav>' + S.rodape.map(function (r) { return '<button type="button" data-aviso="' + esc(r) + '">' + esc(r) + '</button>'; }).join('') + '</nav><small>' + esc(S.endereco) + '</small></footer>' +
        '</div>';
    }
  };

  /* ---------- estados ---------- */
  telas.e1 = {
    html: function () {
      var E = D.estadosTela.vazia;
      return '<div class="p2-tela">' +
        '<header class="p2-cab"><div class="p2-cab-nome">' + pneu('p2-cab-pneu') + '<div><b>Garagem</b><span>' + esc(D.dono.nome) + '</span></div></div></header>' +
        '<div class="pt-rola p2-pauta"><div class="p2-pagina p2-vazia">' +
          '<p class="p2-vazia-cab">' + icp('caderno', 'ic') + 'Caderno em branco</p>' +
          '<h1>' + esc(E.titulo) + '</h1><p class="p2-vazia-tx">' + esc(E.texto) + '</p>' +
          '<span class="p2-em-branco largo">placa</span><span class="p2-em-branco largo">marca e modelo</span><span class="p2-em-branco largo">km</span>' +
        '</div></div>' +
        '<div class="p2-pe"><button type="button" class="pt-botao" data-ir="t02">' + icp('escrever') + esc(E.acao) + '</button></div></div>';
    }
  };
  telas.e2 = { semSinal: true, html: function (c) { return inicio(c, true); } };
  telas.e3 = {
    html: function () {
      var E = D.estadosTela.erroFoto;
      return '<div class="p2-tela">' + topo('Foto da nota', null, { fechar: true }) +
        '<div class="pt-rola p2-pauta"><div class="p2-pagina p2-erro">' +
          '<figure class="p2-erro-foto" style="--giro:-2deg"><span class="p2-fita" aria-hidden="true"></span>' + P.foto('notaIlegivel', 'Foto da nota ilegível') + '</figure>' +
          '<h1>' + ic('aviso', 'ic') + esc(E.titulo) + '</h1><p>' + esc(E.texto) + '</p>' +
        '</div></div>' +
        '<div class="p2-pe"><button type="button" class="pt-botao" data-ir="t05">' + icp('escrever') + esc(E.acao) + '</button>' +
          '<button type="button" class="pt-botao sec" data-ir="t05c">' + ic('camera') + esc(E.outra) + '</button></div></div>';
    }
  };

  P.prototipo({
    id: 'p2', numero: 2, nome: 'Diário', arquivo: 'p2-diario.html',
    ideia: 'A tela inicial é a página de hoje de um caderno: folha pautada, margem com o fio do rastro, a próxima linha em branco no topo e as linhas já escritas embaixo. Lançar é escrever a próxima linha.',
    nav: 'Divisórias de caderno na borda de baixo (Diário, Carro, Viagem, Conta) e o lápis "Escrever" no canto, no polegar. A lupa no topo abre o diário inteiro, com busca.',
    caminhos: [
      { id: 'foto', titulo: 'Lançar por foto da nota', fim: 't09', passos: [
        { tela: 't04', alvo: '[data-caminho="lancar"]', explica: 'Toque em "Escreva a próxima linha…"' },
        { tela: 't05', alvo: '[data-caminho="foto"]', explica: 'Toque em Foto' },
        { tela: 't05c', alvo: '[data-caminho="disparar"]', explica: 'Tire a foto da nota' },
        { tela: 't08', alvo: '[data-caminho="confirmar"]', explica: 'Confira e toque em Confirmar e salvar' } ] },
      { id: 'mao', titulo: 'Lançar à mão', fim: 't11', passos: [
        { tela: 't04', alvo: '[data-caminho="lancar"]', explica: 'Toque em "Escreva a próxima linha…"' },
        { tela: 't05', alvo: '[data-caminho="sugestao"]', explica: 'Toque na sugestão Óleo do diferencial' },
        { tela: 't06', alvo: '[data-caminho="depois"]', explica: 'Toque em Completar depois' } ] }
    ],
    telas: telas,
    extras: [
      { id: 't05c', nome: 'Câmera (foto da nota)' },
      { id: 't05v', nome: 'Voz (falar a linha)' },
      { id: 't14b', nome: 'Lembrete aberto' }
    ]
  });
})();
