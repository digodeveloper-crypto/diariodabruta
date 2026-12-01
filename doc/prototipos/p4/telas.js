/* Diário da Bruta · Protótipo 4 · Conversa.
   A tela inicial é a Bruta falando: cartões em balão (o balão do pneu da identidade 01), cada um com 1 ou 2 botões
   grandes, e embaixo UMA caixa única "Conta o que foi feito…", com foto e voz.
   A voz da Bruta aparece SÓ nas telas 4, 14 e 16. No resto a conversa segue como um fio neutro: quem responde é o
   app ("Diário da Bruta"), em terceira pessoa, sem o balão do pneu; ou a tela vira ficha normal.
   Navegação: botão de menu no topo (folha com Histórico, Carro, Viagem e Conta); sem barra inferior.
   Todos os fatos vêm de comum/dados.js. Contrato em comum/prototipo.js. */
(function () {
  'use strict';

  var P = window.Proto, D = P.D, esc = P.esc, V = D.veiculo;

  function ic(n, c) { return P.ic(n, c || 'ic'); }
  function est(n, c) { return P.est(n, c || 'ic'); }
  function pneu(cls) { return '<svg class="' + cls + '" aria-hidden="true" focusable="false"><use href="#d01-pneu"/></svg>'; }
  var T = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  var MEUS = {
    menu: '<path ' + T + ' stroke-width="2.6" d="M4 6.5h16M4 12h16M4 17.5h16"/>',
    ok: '<circle ' + T + ' cx="12" cy="12" r="9"/><path ' + T + ' stroke-width="2.6" d="M7.5 12.5l3 3 6-7"/>',
    guincho: '<path ' + T + ' d="M3 7h8v10H3z M7 7v10 M11 12h7v3.5a2.5 2.5 0 0 1-5 0"/>'
  };
  function meu(n, c) { return '<svg class="' + (c || 'ic') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + MEUS[n] + '</svg>'; }

  var FILTRO = D.vencimentos[0], MOTOR = D.vencimentos[1], LACUNA = D.lacunas[0], U = D.ultimoRegistro;
  var AVISO_INFORMAR = 'Informe a data e o km aproximados da última troca.';

  /* ---------- peças da conversa ---------- */
  /* A Bruta fala (só nas telas 4, 14 e 16): o balão do pneu da identidade. */
  function bruta(texto, cls) {
    return '<div class="d01-balao p4-bruta ' + (cls || '') + '">' + pneu('d01-balao-pneu') + '<p>' + esc(texto) + '</p></div>';
  }
  /* O app responde, em terceira pessoa, sem balão do pneu: um cartão reto com o fio do rastro na margem. */
  function app(corpo, cls) {
    return '<div class="p4-app ' + (cls || '') + '"><p class="p4-quem">' + P.marca('rastroH', 'p4-quem-ic') + 'Diário da Bruta</p><div class="p4-app-corpo">' + corpo + '</div></div>';
  }
  /* O que a pessoa contou: balão à direita, cheio. */
  function eu(corpo, cls) { return '<div class="p4-eu ' + (cls || '') + '"><p class="p4-quem">Você</p><div class="p4-eu-corpo">' + corpo + '</div></div>'; }
  function respostas(lista) { return '<div class="p4-resps">' + lista.join('') + '</div>'; }
  function resp(txt, attrs, cls) { return '<button type="button" class="p4-resp ' + (cls || '') + '" ' + (attrs || '') + '>' + txt + '</button>'; }

  function cab(sobre, titulo, op) {
    op = op || {};
    return '<header class="p4-cab"><button type="button" class="p4-redondo" data-voltar aria-label="' + (op.fechar ? 'Fechar' : 'Voltar') + '">' + ic(op.fechar ? 'fechar' : 'voltar') + '</button>' +
      '<div class="p4-cab-txt">' + (sobre ? '<p>' + esc(sobre) + '</p>' : '') + '<h1>' + esc(titulo) + '</h1></div>' + (op.dir || '') + '</header>';
  }
  function pe(html, cls) { return '<div class="p4-pe ' + (cls || '') + '">' + html + '</div>'; }
  function folha(id, conteudo, cls) {
    return '<div class="p4-fw" id="' + id + '"><div class="pt-veu" data-alterna="#' + id + '"></div>' +
      '<div class="pt-folha p4-folha ' + (cls || '') + '" role="dialog" aria-modal="true">' + conteudo + '</div></div>';
  }
  function folhaTopo(id, titulo) {
    return '<div class="p4-folha-topo"><h2>' + esc(titulo) + '</h2><button type="button" class="p4-redondo leve" data-alterna="#' + id + '" aria-label="Fechar">' + ic('fechar') + '</button></div>';
  }
  function linha(icone, titulo, sub, attrs) {
    return '<button type="button" class="p4-linha" ' + attrs + '>' + icone + '<span><b>' + esc(titulo) + '</b>' + (sub ? '<em>' + esc(sub) + '</em>' : '') + '</span>' + ic('avancar') + '</button>';
  }
  function folhaMenu() {
    return folha('f-menu', folhaTopo('f-menu', 'Menu') +
      '<nav class="p4-menu" aria-label="Menu">' +
      linha(ic('linhaTempo'), 'Histórico', D.historico.length + ' registros', 'data-ir="t10"') +
      linha(ic('carro'), 'Carro', 'Ficha, upgrades e mapa elétrico', 'data-ir="t12"') +
      linha(ic('bandeira'), 'Viagem', 'Checklist antes de sair', 'data-ir="t15"') +
      '</nav><h3 class="p4-rot">Conta</h3>' +
      '<div class="p4-conta-eu">' + ic('usuario') + '<p><b>' + esc(D.dono.nome) + '</b><span>Dono · ' + esc(V.apelido) + ' · ' + esc(V.placa) + '</span></p></div>' +
      linha(ic('pessoas'), 'Motoristas convidados', D.convidada.nome + ' · ' + D.convidada.papel, 'data-aviso="' + esc(D.convidada.nome + ': ' + D.convidada.papel.toLowerCase()) + '"') +
      linha(ic('fila'), 'Fila de envio', D.estadosTela.semSinal.fila.length + ' itens esperando sinal', 'data-ir="e2"') +
      linha(ic('compartilhar'), 'Transferir veículo', 'Para o novo dono, quando vender', 'data-ir="t18"'));
  }
  function folhaAdiar(id) {
    return folha(id, folhaTopo(id, 'Adiar o lembrete') + '<p class="p4-folha-txt">' + esc(FILTRO.item) + '</p><div class="p4-grade2">' +
      D.lembrete.adiarOpcoes.map(function (o) { return '<button type="button" class="pt-botao sec" data-ir="t04" data-aviso="' + esc('Lembrete adiado: ' + o + '.') + '">' + esc(o) + '</button>'; }).join('') + '</div>');
  }
  /* A caixa única: tocar no texto é lançar; foto e voz ao lado. */
  function caixa(op) {
    op = op || {};
    return '<div class="p4-caixa-faixa">' +
      '<div class="p4-caixa">' +
      '<button type="button" class="p4-caixa-txt" data-ir="t05" data-caminho="lancar">' + ic('lancar') + '<span>Conta o que foi feito…</span></button>' +
      '<button type="button" class="p4-caixa-bt" data-ir="t05c" aria-label="Foto da nota ou do rótulo">' + ic('camera') + '</button>' +
      '<button type="button" class="p4-caixa-bt" data-ir="t05v" aria-label="Falar o que foi feito">' + ic('microfone') + '</button>' +
      '</div>' + (op.nota ? '<p class="p4-caixa-nota">' + esc(op.nota) + '</p>' : '') + '</div>';
  }
  function radios(raiz) {
    raiz.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-grupo]');
      if (!b) return;
      var g = b.getAttribute('data-grupo');
      raiz.querySelectorAll('[data-grupo="' + g + '"]').forEach(function (x) { x.classList.remove('marcado'); x.setAttribute('aria-pressed', 'false'); });
    });
  }
  function dado(rotulo, valor, cls) { return '<div class="p4-dado ' + (cls || '') + '"><span>' + esc(rotulo) + '</span><b>' + valor + '</b></div>'; }

  /* ---------- tela inicial (t04) e sem sinal (e2) ---------- */
  function inicio(c, semSinal) {
    var S = D.estadosTela.semSinal;
    var h = '<header class="p4-topo"><button type="button" class="p4-redondo" data-alterna="#f-menu" aria-label="Menu">' + meu('menu') + '</button>' +
      '<div class="p4-topo-nome"><p>' + esc(V.apelido) + '</p><span>' + esc(V.marca) + ' · ' + esc(V.placa) + '</span></div>' +
      '<div class="p4-topo-km"><b>' + esc(V.km) + '<small> km</small></b><span class="pt-estimado">' + ic('info', 'pt-estimado-ic') + esc(V.kmRotulo) + '</span></div></header>';
    h += '<div class="pt-rola p4-fio p4-fio-inicio">';
    if (semSinal) {
      h += '<div class="pt-semsinal">' + ic('semSinal') + '<span>' + esc(S.texto) + '</span></div>' +
        app('<p class="p4-app-tit">' + ic('fila') + 'Fila de envio · ' + S.fila.length + '</p><ul class="p4-fila">' +
          S.fila.map(function (f) { return '<li>' + ic(f.tipo === 'foto' ? 'foto' : 'link') + '<p><b>' + esc(f.item) + '</b><span>' + esc(f.estado) + '</span></p></li>'; }).join('') +
          '</ul><p class="p4-nota">' + esc(S.explica) + '</p>');
    }
    /* 1 · vencido */
    h += '<article class="p4-cartao venc">' +
      '<button type="button" class="p4-cartao-fala" data-ir="t14b">' + P.selo('vencido') + bruta(D.voz.inicioCurta) + '<span class="p4-cartao-sobre">' + esc(FILTRO.item) + ' · ' + esc(FILTRO.componente) + '</span></button>' +
      '<div class="p4-cartao-bts"><button type="button" class="pt-botao" data-ir="t05">' + ic('lancar') + 'Registrar</button>' +
      '<button type="button" class="pt-botao sec" data-alterna="#f-adiar">' + ic('adiar') + 'Adiar</button></div></article>';
    /* 2 · vence em breve (parte da frase de início) */
    h += '<article class="p4-cartao breve">' +
      '<div class="p4-cartao-fala">' + P.selo('breve', MOTOR.texto) + bruta('O óleo do motor vence em ' + MOTOR.faltaKm + ' km.') + '<span class="p4-cartao-sobre">' + esc(MOTOR.item) + ' · ' + esc(MOTOR.componente) + '</span></div>' +
      '<div class="p4-cartao-bts um"><button type="button" class="pt-botao sec" data-ir="t05">' + ic('lancar') + 'Registrar a troca</button></div></article>';
    /* 3 · lacuna */
    h += '<article class="p4-cartao lacuna">' +
      '<div class="p4-cartao-fala">' + P.selo('sem-registro') + bruta(D.voz.lacuna) + '<span class="p4-cartao-sobre">Lacuna · ' + esc(LACUNA.item) + '</span></div>' +
      '<div class="p4-cartao-bts"><button type="button" class="pt-botao sec" data-aviso="' + esc(AVISO_INFORMAR) + '">' + ic('editar') + esc(LACUNA.acao) + '</button>' +
      '<button type="button" class="pt-botao sec" data-aviso="Fica como lacuna, sem travar nada.">' + esc(D.primeiroUso.naoLembro) + '</button></div></article>';
    /* 4 · o resto */
    h += '<div class="p4-resto">' + bruta('O resto tá anotado.', 'pequeno') +
      respostas([resp(ic('linhaTempo') + 'Histórico', 'data-ir="t10"'), resp(ic('carro') + 'Ficha do carro', 'data-ir="t12"'), resp(ic('bandeira') + 'Nova viagem', 'data-ir="t15"')]) + '</div>';
    h += '</div>';
    h += caixa() + folhaMenu() + folhaAdiar('f-adiar');
    return h;
  }

  var telas = {};

  /* 1 · Abertura */
  telas.t01 = { escura: true, html: function () {
    var E = D.entrada;
    return '<div class="p4-abertura">' +
      '<div class="p4-ab-logo">' + P.marca('logoVEscuro', '', 'Diário da Bruta, manutenção 4x4') + '</div>' +
      '<div class="p4-ab-fio"><span class="a">Conte o que foi feito. O app anota e lembra.</span><span class="b" aria-hidden="true"></span></div>' +
      '<div class="p4-ab-bts">' +
        '<button type="button" class="p4-ab-bt claro" data-ir="t02">' + esc(E.google) + '</button>' +
        '<button type="button" class="p4-ab-bt contorno" data-ir="t02">' + esc(E.email) + '</button>' +
        '<button type="button" class="p4-ab-bt texto" data-ir="t02">' + esc(E.criar) + '</button>' +
        '<p class="p4-ab-aceite">' + esc(E.aceite) + '</p></div></div>';
  } };

  /* 2 · Cadastro: perguntas e respostas */
  function qa(pergunta, resposta) {
    return '<div class="p4-qa"><p class="p4-qa-p">' + esc(pergunta) + '</p><div class="p4-qa-r">' + resposta + '</div></div>';
  }
  function entrada(valor, rotulo, attrs) { return '<input class="p4-in" value="' + esc(valor) + '" aria-label="' + esc(rotulo) + '" ' + (attrs || '') + '>'; }
  telas.t02 = { ao: radios, html: function () {
    return cab('Passo 1 de 2', 'Cadastrar veículo') +
      '<div class="pt-rola p4-fio">' +
      app('<p class="p4-app-txt">Seis perguntas rápidas sobre o carro. Dá para mudar depois.</p>') +
      qa('Qual é a placa?', entrada(V.placa, 'Placa', 'style="text-transform:uppercase;letter-spacing:.08em"')) +
      qa('Marca e modelo?', '<div class="p4-dois">' + entrada(V.marca, 'Marca') + entrada(V.modelo, 'Modelo') + '</div>') +
      qa('Ano e km atual?', '<div class="p4-dois">' + entrada(V.ano, 'Ano', 'inputmode="numeric"') + entrada(V.km, 'Km atual', 'inputmode="numeric"') + '</div>') +
      qa('Combustível? (opcional)', entrada(V.combustivel, 'Combustível')) +
      qa('Como o app chama o carro?', '<div class="p4-opcoes">' + D.formasApelido.map(function (f) {
        var on = f.rotulo === V.apelido;
        return '<button type="button" class="p4-opcao' + (on ? ' marcado' : '') + '" data-marca data-grupo="apelido" aria-pressed="' + on + '"><b>' + esc(f.rotulo) + '</b><em>"' + esc(f.exemplo) + '"</em></button>';
      }).join('') + '</div>') +
      '</div>' + pe('<button type="button" class="pt-botao" data-ir="t03">Salvar</button>');
  } };

  /* 3 · Primeiro uso */
  telas.t03 = { html: function () {
    var PU = D.primeiroUso;
    return cab('Passo 2 de 2', 'Primeiro uso') +
      '<div class="pt-rola p4-fio">' +
      app('<p class="p4-app-txt">Quais upgrades o carro já tem? Toque para marcar.</p>') +
      '<div class="p4-chips eu-lado">' +
      D.upgrades.map(function (u) { return '<button type="button" class="pt-chip marcado" data-marca aria-pressed="true">' + ic('check') + esc(u.nome) + '</button>'; }).join('') +
      D.upgradesNaoMarcados.map(function (u) { return '<button type="button" class="pt-chip" data-marca aria-pressed="false">' + esc(u) + '</button>'; }).join('') + '</div>' +
      app('<p class="p4-app-txt">Quando foram as últimas trocas?</p><p class="p4-nota">' + esc(PU.explica) + '</p>') +
      '<ul class="p4-trocas">' + PU.trocas.map(function (t) {
        var nl = t.estado === 'nao-lembro';
        return '<li class="' + (nl ? 'nl' : '') + '"><p><b>' + esc(t.item) + '</b><span>' + (nl ? 'Sem resposta' : esc(t.resposta)) + '</span></p>' +
          '<button type="button" class="pt-chip p4-nl' + (nl ? ' marcado' : '') + '" data-marca aria-pressed="' + nl + '">' + esc(PU.naoLembro) + '</button></li>';
      }).join('') + '</ul></div>' +
      pe('<button type="button" class="pt-botao" data-ir="t04">Concluir</button>');
  } };

  /* 4 · Tela inicial */
  telas.t04 = { html: function (c) { return inicio(c, false); } };

  /* 5 · Lançar: a caixa cresce com as sugestões */
  telas.t05 = { html: function () {
    var L = D.lancar, aviso = esc('Neste protótipo, siga por "' + L.sugestoes[0].item + '".');
    return cab(V.apelido, 'Contar o que foi feito', { fechar: true }) +
      '<div class="pt-rola p4-fio">' +
      '<div class="p4-caixa-grande"><label class="p4-rot" for="p4-o-que">' + esc(L.campo) + '</label>' +
        '<input id="p4-o-que" class="p4-caixa-in" value="' + esc(L.digitado) + '">' +
        '<div class="p4-anexos"><button type="button" class="p4-anexo" data-ir="t05c" data-caminho="foto">' + ic('camera') + esc(L.foto) + '</button>' +
        '<button type="button" class="p4-anexo" data-ir="t05v">' + ic('microfone') + esc(L.voz) + '</button></div></div>' +
      app('<p class="p4-app-txt">No dicionário:</p><ul class="p4-sug">' +
        L.sugestoes.map(function (s, i) {
          return '<li><button type="button" class="p4-sug-bt' + (s.principal ? ' principal' : '') + '" ' + (i === 0 ? 'data-ir="t06" data-caminho="sugestao"' : 'data-aviso="' + aviso + '"') + '>' +
            '<span><b>' + esc(s.item) + '</b><em>' + esc(s.detalhe) + '</em></span>' + ic('avancar') + '</button></li>';
        }).join('') +
        '<li><button type="button" class="p4-sug-bt criar" data-aviso="' + aviso + '">' + ic('mais') + '<span><b>' + esc(L.criar) + '</b><em>Entra no seu dicionário</em></span></button></li></ul>' +
        '<p class="p4-nota">' + ic('info') + esc(L.semIA) + '</p>') +
      '</div>';
  } };

  /* 5 · passagem: câmera */
  telas.t05c = { escura: true, html: function () {
    return '<div class="p4-camera">' +
      '<div class="p4-cam-topo"><button type="button" class="p4-redondo escuro" data-voltar aria-label="Fechar a câmera">' + ic('fechar') + '</button><b>Foto da nota</b></div>' +
      '<div class="p4-visor">' + P.foto('nota', 'A nota fiscal da ' + D.nota.oficina + ' no visor') + '</div>' +
      '<p class="p4-cam-dica">Nota inteira no quadro. Nada é salvo antes de você conferir.</p>' +
      '<p class="p4-cam-dica peq">' + ic('local') + 'A foto perde a localização antes do envio.</p>' +
      '<div class="p4-cam-pe"><button type="button" class="p4-cam-link" data-ir="e3">Simular foto ilegível</button>' +
      '<button type="button" class="p4-disparo" data-ir="t08" data-caminho="disparar" aria-label="Tirar a foto"><span></span></button><span class="p4-cam-vazio"></span></div></div>';
  } };

  /* 5 · passagem: voz */
  telas.t05v = { html: function () {
    var barras = '';
    for (var i = 0; i < 26; i++) barras += '<i style="height:' + (10 + Math.round(Math.abs(Math.sin(i * 2.3)) * 30)) + 'px"></i>';
    return cab('Contar o que foi feito', 'Falar', { fechar: true }) +
      '<div class="pt-rola p4-fio">' +
      eu('<textarea class="p4-transcricao" rows="2" aria-label="Transcrição, dá para corrigir">troquei o óleo do diferencial traseiro</textarea>', 'largo') +
      app('<p class="p4-app-txt">Transcrição pronta. Dá para corrigir o texto antes de continuar.</p><p class="p4-nota">' + ic('info') + 'O áudio é apagado depois da transcrição.</p>') +
      '</div>' +
      pe('<div class="p4-gravando"><span class="p4-mic">' + ic('microfone') + '</span><div class="p4-onda" aria-hidden="true">' + barras + '</div><b>Ouvindo…</b></div>' +
        '<button type="button" class="pt-botao" data-ir="t06">Continuar</button>');
  } };

  /* 6 · Ficha de fluido: a ficha como resposta, o campo que falta como pergunta */
  telas.t06 = { ao: radios, html: function () {
    var F = D.fichaFluido, ess = F.essenciais, falta = ess.filter(function (e) { return !e.valor; })[0];
    return cab(ess[0].valor, F.titulo) +
      '<div class="pt-rola p4-fio">' +
      eu('<p>' + esc(D.lancar.sugestoes[0].item) + '</p>') +
      app('<p class="p4-app-tit">' + ic('gota') + 'Ficha de fluido</p>' +
        '<div class="p4-ficha">' + ess.map(function (e) {
          return e.valor ? dado(e.campo, esc(e.valor)) : '<div class="p4-dado falta"><span>' + esc(e.campo) + '</span><b>' + est('e-incompleto') + 'Faltando</b></div>';
        }).join('') + '</div>' +
        '<div class="p4-ficha">' + dado('Data', esc(F.data)) + dado('Km', esc(F.km)) + '</div>' +
        '<p class="p4-rot">Natureza</p><div class="p4-chips">' + F.naturezas.map(function (n) { var on = n === F.natureza; return '<button type="button" class="pt-chip' + (on ? ' marcado' : '') + '" data-marca data-grupo="nat" aria-pressed="' + on + '">' + esc(n) + '</button>'; }).join('') + '</div>' +
        dado('Quem fez', esc(F.quemFez)) +
        '<div class="p4-sanfona" id="opc"><button type="button" class="p4-sanfona-bt" data-alterna="#opc" aria-expanded="false">' + ic('abaixo') + '<span>Mais detalhes (opcional)</span><em>' + F.opcionais.length + '</em></button>' +
        '<ul>' + F.opcionais.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul></div>') +
      app('<p class="p4-app-pergunta">' + esc(falta.campo) + ' faltando. ' + esc(falta.pergunta) + '</p><p class="p4-nota">' + esc(falta.ajuda) + '</p>', 'pergunta') +
      respostas([resp(esc(F.botaoNaoSei), 'data-ir="t11" data-aviso="Salvo com a marca não informada."'), resp(ic('camera') + esc(F.botaoFoto), 'data-aviso="A câmera abre para fotografar o rótulo."')]) +
      '<p class="p4-nota direita">' + esc(F.explicaNaoSei) + '</p>' +
      '</div>' +
      pe('<div class="p4-caixa pequena"><span class="p4-caixa-txt vazio">' + ic('editar') + '<span>Escreva a marca…</span></span><button type="button" class="p4-caixa-bt" data-aviso="A câmera abre para fotografar o rótulo." aria-label="Foto do rótulo">' + ic('camera') + '</button></div>' +
        '<button type="button" class="pt-botao" data-ir="t11" data-caminho="depois" data-aviso="Salvo como incompleto: falta a marca">' + esc(F.botaoDepois) + '</button>' +
        '<p class="p4-pe-nota">' + esc(F.explicaDepois) + '</p>');
  } };

  /* 7 · Ficha de elétrico */
  telas.t07 = { html: function () {
    var Tm = D.tomada;
    return cab('Elétrico · ' + Tm.natureza, Tm.titulo) +
      '<div class="pt-rola p4-folhas">' +
      '<div class="p4-fusivel">' + ic('fusivel') + '<p><span>Fusível</span><b>' + esc(Tm.fusivel) + '</b><em>' + esc(Tm.fusivelLocal) + '</em></p></div>' +
      '<div class="p4-bloco">' + dado('Local', esc(Tm.local)) + dado('Origem da energia', esc(Tm.origem)) + dado('Ligação', esc(Tm.ligacao)) + dado('Natureza', esc(Tm.natureza)) + '</div>' +
      '<h2 class="p4-rot">Fotos · ' + Tm.fotos.length + '</h2><div class="p4-fotos">' +
      Tm.fotos.map(function (f, i) { return '<figure class="' + (i === 0 ? 'larga' : '') + '">' + P.foto(f.id, f.legenda) + '<figcaption>' + esc(f.legenda) + '</figcaption></figure>'; }).join('') + '</div>' +
      '</div>' + pe('<button type="button" class="pt-botao sec" data-ir="t13">' + ic('raio') + 'Ver no mapa elétrico</button>');
  } };

  /* 8 · Revisão do que a leitura achou */
  telas.t08 = { html: function () {
    var N = D.nota;
    function campo(f) {
      if (!f.valor) return '<div class="p4-lido falta"><span>' + esc(f.campo) + '</span><b>Não veio na nota</b></div>';
      return '<div class="p4-lido ia"><span>' + esc(f.campo) + '<i>' + esc(N.destaque) + '</i></span><b>' + esc(f.valor) + '</b></div>';
    }
    return cab('Foto da nota', 'Confira a leitura') +
      '<div class="pt-rola p4-fio">' +
      eu('<div class="p4-eu-foto">' + P.foto('nota', 'A foto da nota enviada') + '</div>', 'foto') +
      app('<p class="p4-aviso-ia">' + ic('info') + esc(N.aviso) + '</p>' +
        '<div class="p4-ficha">' + campo({ campo: 'Oficina', valor: N.oficina }) + campo({ campo: 'Data', valor: N.data }) + '</div>' +
        N.itens.map(function (it) {
          return '<section class="p4-item-lido"><header><b>' + esc(it.item) + '</b><span>' + esc(it.ficha) + ' · ' + esc(it.componente) + '</span></header>' +
            it.campos.map(campo).join('') +
            '<button type="button" class="p4-descartar" data-aviso="' + esc(it.item + ': item descartado.') + '">' + ic('lixeira') + esc(N.descartar) + '</button></section>';
        }).join('') +
        '<p class="p4-nota">' + esc(N.visita) + '</p>') +
      app('<p class="p4-app-pergunta">' + esc(N.pergunta) + '</p>', 'pergunta') +
      respostas(N.respostas.map(function (r) { return resp(esc(r), 'data-marca aria-pressed="false"'); })) +
      app('<p class="p4-app-txt">' + esc(N.kmTexto) + '</p><button type="button" class="pt-botao sec pequeno" data-aviso="A câmera abre para fotografar o hodômetro.">' + ic('hodometro') + esc(N.kmAcao) + '</button>') +
      '</div>' +
      pe('<button type="button" class="pt-botao" data-ir="t09" data-caminho="confirmar">' + ic('check') + esc(N.confirmar) + '</button>');
  } };

  /* 9 · Registro salvo */
  telas.t09 = { html: function () {
    var R = D.registroSalvo;
    return cab(V.apelido, R.titulo, { fechar: true }) +
      '<div class="pt-rola p4-fio">' +
      eu('<p>' + ic('check') + esc(D.nota.confirmar) + '</p>') +
      app('<p class="p4-app-tit ok">' + meu('ok') + esc(R.titulo) + '</p>' +
        '<div class="p4-registro"><p class="p4-reg-onde">' + esc(R.oficina) + ' · ' + esc(R.data) + '</p><ul>' +
        R.itens.map(function (i) { return '<li>' + ic('gota') + '<b>' + esc(i) + '</b></li>'; }).join('') + '</ul>' +
        '<div class="p4-selos">' + P.evidencia(R.evidencia) + '<span class="p4-anexo-txt">' + ic('nota') + esc(R.evidenciaPor) + '</span></div>' +
        '<p class="p4-autor">' + ic('usuario') + esc(R.criadoEm) + '</p></div>') +
      app('<p class="p4-app-txt">' + P.selo('incompleto') + ' ' + esc(R.pendente) + '</p>' +
        '<button type="button" class="pt-botao sec pequeno" data-aviso="Responda quando tiver o rótulo em mãos.">Completar agora</button>') +
      app('<p class="p4-app-txt">' + esc(R.enviarExplica) + '</p><p class="p4-nota">' + esc(R.sobe) + '</p>') +
      '</div>' +
      pe('<button type="button" class="pt-botao" data-alterna="#f-oficina">' + ic('oficina') + esc(R.enviar) + '</button>' +
        '<button type="button" class="pt-botao texto" data-ir="t04">Voltar ao início</button>') +
      folha('f-oficina', folhaTopo('f-oficina', R.enviar) +
        '<p class="p4-folha-txt">' + esc(R.enviarExplica) + '</p>' +
        '<button type="button" class="pt-botao" data-aviso="Link enviado pelo WhatsApp.">' + ic('enviar') + 'Enviar pelo WhatsApp</button>' +
        '<button type="button" class="pt-botao sec" data-aviso="Link copiado.">' + ic('link') + 'Copiar o link</button>' +
        '<button type="button" class="pt-botao texto" data-ir="t20">Ver a página que a oficina recebe</button>');
  } };

  /* 10 · Histórico */
  telas.t10 = { ao: radios, html: function () {
    var com = D.historico.filter(function (h) { return !h.primeiroUso; }), pu = D.historico.filter(function (h) { return h.primeiroUso; });
    function item(h, dif) {
      return '<li><button type="button" class="p4-hist" ' + (dif ? 'data-ir="t11"' : 'data-aviso="' + esc(h.item + ': ' + h.detalhe) + '"') + '>' +
        '<span class="p4-hist-txt"><em>' + esc(h.componente) + '</em><b>' + esc(h.item) + '</b><span>' + esc(h.detalhe) + '</span></span>' + P.evidencia(h.evidencia) + '</button></li>';
    }
    return cab(V.apelido + ' · ' + D.historico.length + ' registros', 'Histórico') +
      '<div class="p4-busca"><label class="p4-rot" for="p4-busca">Buscar</label><span class="p4-busca-campo">' + ic('busca') + '<input id="p4-busca" placeholder="' + esc(D.buscaRotulo) + '"></span>' +
      '<div class="p4-filtros" role="group" aria-label="Filtrar por componente">' + D.filtrosComponente.map(function (f, i) { return '<button type="button" class="pt-chip' + (i === 0 ? ' marcado' : '') + '" data-marca data-grupo="filtro" aria-pressed="' + (i === 0) + '">' + esc(f) + '</button>'; }).join('') + '</div></div>' +
      '<div class="pt-rola p4-folhas">' +
      com.map(function (h) { return '<p class="p4-dia">' + esc(h.data) + ' · ' + esc(h.km) + ' km</p><ul class="p4-hist-lista">' + item(h, true) + '</ul>'; }).join('') +
      '<p class="p4-dia">Primeiro uso · sem data</p><ul class="p4-hist-lista">' + pu.map(function (h) { return item(h, false); }).join('') + '</ul>' +
      '</div>';
  } };

  /* 11 · Componente */
  telas.t11 = { html: function () {
    var C = D.componente;
    return cab('Componente', C.nome) +
      '<div class="pt-rola p4-folhas">' +
      '<section class="p4-bloco forte"><h2 class="p4-rot">Último registro</h2><p class="p4-grande">' + esc(U.item) + '</p>' +
        '<div class="p4-ficha">' + dado('Data', esc(U.data)) + dado('Km', esc(U.km)) + dado('Viscosidade', esc(U.viscosidade)) + dado('Especificação', esc(U.especificacao)) + dado('Natureza', esc(U.natureza)) + dado('Marca', 'não informada', 'falta') + '</div>' +
        '<div class="p4-selos">' + P.evidencia(U.evidencia) + '<span class="p4-anexo-txt">' + ic('usuario') + 'Lançado por ' + esc(U.autor) + '</span></div></section>' +
      '<section class="p4-bloco"><div class="p4-ficha">' + dado('Próximo vencimento', '<span class="p4-medio">' + esc(C.proximo) + '</span>') + dado('Intervalo', esc(C.intervaloTexto)) + '</div>' +
        '<p class="p4-texto">' + esc(C.intervaloExplica) + '</p><p class="p4-manual">' + ic('documento') + esc(C.manual) + '</p>' +
        '<p class="p4-nota">' + esc(C.proximoExplica) + '</p>' +
        '<button type="button" class="pt-botao sec" data-aviso="Escolha o intervalo do manual: por km, por data ou os dois.">' + esc(C.acaoIntervalo) + '</button></section>' +
      '<h2 class="p4-rot">Histórico do componente</h2><ol class="p4-linha-tempo"><li><b>' + esc(U.data) + ' · ' + esc(U.km) + ' km</b><span>' + esc(U.item) + ' · ' + esc(U.viscosidade) + ' ' + esc(U.especificacao) + '</span></li></ol>' +
      '</div>' +
      pe('<button type="button" class="pt-botao" data-ir="t06" data-caminho="lancar-aqui">' + ic('lancar') + 'Lançar neste componente</button>');
  } };

  /* 12 · Ficha do carro */
  telas.t12 = { html: function () {
    return cab(V.apelido + ' · ' + V.placa, 'Ficha do carro') +
      '<div class="pt-rola p4-folhas">' +
      '<section class="p4-bloco forte p4-carro-cab">' + P.marca('picape', 'p4-picape', 'Picape genérica, de perfil') +
        '<div class="p4-ficha">' + dado('Veículo', esc(V.tipo)) + dado('Ano', esc(V.ano)) + dado('Combustível', esc(V.combustivel)) + dado('Km', esc(V.km) + ' <span class="pt-estimado">' + esc(V.kmRotulo) + '</span>') + '</div></section>' +
      '<h2 class="p4-rot">Upgrades · ' + D.upgrades.length + '</h2><ul class="p4-ups">' +
      D.upgrades.map(function (u) {
        var dentro = '<span><b>' + esc(u.nome) + '</b><em>' + esc(u.ficha) + ' · ' + esc(u.detalhe) + '</em></span>' + (u.seguranca ? '<span class="p4-seg">' + esc(D.checklist.seguranca) + '</span>' : '');
        return '<li>' + (u.id === 'tomada' ? '<button type="button" class="p4-up" data-ir="t07">' + dentro + ic('avancar') + '</button>' : '<div class="p4-up">' + dentro + '</div>') + '</li>';
      }).join('') + '</ul>' +
      linha(ic('gota'), 'Último fluido do diferencial traseiro', U.viscosidade + ' · ' + U.especificacao + ' · ' + U.data, 'data-ir="t11"') +
      '<section class="p4-bloco"><h2 class="p4-rot">Peso adicionado</h2><p class="p4-medio">' + esc(D.pesoAdicionado.texto) + '</p><p class="p4-nota">' + esc(D.pesoAdicionado.explica) + '</p>' +
        '<button type="button" class="pt-botao sec pequeno" data-aviso="Informe o peso de cada acessório.">' + esc(D.pesoAdicionado.acao) + '</button></section>' +
      '</div>' + pe('<button type="button" class="pt-botao" data-ir="t13">' + ic('raio') + 'Mapa elétrico</button>');
  } };

  /* 13 · Mapa elétrico */
  telas.t13 = { html: function () {
    var Tm = D.tomada, G = D.mapaEletrico.semLigacaoInformada[0];
    return cab('Ficha do carro', 'Mapa elétrico') +
      '<div class="pt-rola p4-folhas">' +
      '<div class="pt-semsinal">' + ic('semSinal') + '<span>' + esc(D.mapaEletrico.semSinal) + '</span></div>' +
      '<h2 class="p4-rot">O que foi adicionado · 2</h2>' +
      '<button type="button" class="p4-mapa" data-ir="t07"><span class="p4-mapa-tit">' + ic('tomada') + '<b>' + esc(Tm.titulo) + '</b>' + ic('avancar') + '</span>' +
        '<span class="p4-mapa-fus">' + ic('fusivel') + '<span><em>Fusível</em><b>' + esc(Tm.fusivel) + '</b></span><span><em>Onde fica</em><b>' + esc(Tm.fusivelLocal) + '</b></span></span>' +
        '<span class="p4-mapa-li">' + ic('local') + esc(Tm.local) + '</span><span class="p4-mapa-li">' + ic('bateria') + esc(Tm.origem) + '</span></button>' +
      '<div class="p4-mapa sem"><span class="p4-mapa-tit">' + meu('guincho') + '<b>' + esc(G.item) + '</b></span>' + P.selo('incompleto', G.texto) +
        '<button type="button" class="pt-botao sec pequeno" data-aviso="Informe de onde vem a energia, o fusível e o local.">' + esc(G.acao) + '</button></div>' +
      '</div>';
  } };

  /* 14 · Notificação: tela bloqueada desenhada aqui */
  telas.t14 = { status: false, html: function () {
    var Lm = D.lembrete;
    return '<div class="p4-bloqueio">' +
      '<p class="p4-bl-data">Terça-feira, 1 de dezembro</p><p class="p4-bl-hora">07:40</p>' +
      '<button type="button" class="p4-notif" data-ir="t14b">' + P.iconeApp(44) +
        '<span class="p4-notif-txt"><span class="p4-notif-app">' + esc(Lm.notificacaoApp) + ' · ' + esc(Lm.notificacaoHora) + '</span>' +
        '<b>' + esc(V.apelido) + '</b><span>' + esc(D.voz.lembreteNotificacao) + '</span></span></button>' +
      '<p class="p4-bl-dica">Toque na notificação para abrir</p></div>';
  } };

  /* 14 · passagem: o lembrete aberto, na voz do carro, com respostas rápidas */
  telas.t14b = { html: function () {
    var Lm = D.lembrete;
    return cab('Lembrete', Lm.item) +
      '<div class="pt-rola p4-fio p4-fio-inicio">' +
      '<article class="p4-cartao venc solo">' + P.selo('vencido') + bruta(D.voz.lembrete, 'grande') +
        '<p class="d01-assina p4-assina">' + pneu('') + esc(D.voz.assinatura) + '</p><span class="p4-cartao-sobre">' + esc(Lm.item) + ' · ' + esc(Lm.componente) + '</span></article>' +
      '<p class="p4-nota direita">Responda com um toque:</p>' +
      '<div class="p4-resps coluna">' +
        resp(ic('lancar') + esc(Lm.acoes.registrar), 'data-ir="t05"', 'forte') +
        resp(ic('adiar') + esc(Lm.acoes.adiar), 'data-alterna="#f-adiar14"') +
        resp(ic('silenciar') + esc(Lm.acoes.silenciar), 'data-ir="t04" data-aviso="Filtro de ar silenciado."') + '</div>' +
      '<p class="p4-nota direita">' + esc(Lm.silenciarExplica) + '</p>' +
      '</div>' + folhaAdiar('f-adiar14');
  } };

  /* 15 · Nova viagem: três perguntas */
  var IC_TERRENO = { 'Água': 'agua', 'Lama': 'lama', 'Areia': 'areia', 'Serra': 'serra', 'Pedra': 'pedra', 'Poeira': 'poeira', 'Asfalto longo': 'asfalto' };
  telas.t15 = { html: function () {
    var Vg = D.viagem;
    return cab('Viagem', 'Nova viagem') +
      '<div class="pt-rola p4-fio">' +
      qa('Qual a distância?', '<span class="p4-num"><input class="p4-in" value="' + esc(Vg.distancia) + '" inputmode="numeric" aria-label="Distância"><em>km</em></span>') +
      qa('Quantos dias?', '<span class="p4-num"><input class="p4-in" value="' + esc(Vg.dias) + '" inputmode="numeric" aria-label="Dias"><em>dias</em></span>') +
      qa('Que terrenos vêm pela frente?', '<div class="p4-chips direita">' + Vg.terrenos.map(function (t) {
        var on = Vg.terrenosMarcados.indexOf(t) >= 0;
        return '<button type="button" class="pt-chip' + (on ? ' marcado' : '') + '" data-marca aria-pressed="' + on + '">' + ic(IC_TERRENO[t]) + esc(t) + '</button>';
      }).join('') + '</div>') +
      app('<p class="p4-app-txt">O checklist sai com os dados do carro: ' + D.upgrades.map(function (u) { return esc(u.nome); }).join(', ') + '.</p>') +
      '</div>' + pe('<button type="button" class="pt-botao" data-ir="t16">' + ic('check') + esc(Vg.gerar) + '</button>');
  } };

  /* 16 · Checklist pré-expedição */
  function contaChk() { var t = 0, f = 0; D.checklist.blocos.forEach(function (b) { b.itens.forEach(function (i) { t++; if (i.marcado) f++; }); }); return { t: t, f: f }; }
  function itemChk(it) {
    var quem = it.marcado && it.marcadoPor ? '<span class="p4-quem-marcou">' + esc(it.marcadoPor.charAt(0)) + '</span><em>' + esc(it.marcadoPor) + ' marcou</em>' : '';
    var bt = '<button type="button" class="p4-chk-bt' + (it.marcado ? ' marcado' : '') + '" data-marca aria-pressed="' + !!it.marcado + '"><span class="pt-caixa">' + ic('check') + '</span>' +
      '<span class="p4-chk-txt">' + (it.seguranca ? '<span class="p4-seg">' + esc(D.checklist.seguranca) + '</span>' : '') + '<b>' + esc(it.texto) + '</b>' + (quem ? '<span class="p4-chk-quem">' + quem + '</span>' : '') + '</span></button>';
    if (it.tipo === 'lacuna') return '<li class="p4-chk lacuna">' + bt + '<button type="button" class="pt-botao sec pequeno" data-aviso="' + esc(AVISO_INFORMAR) + '">' + esc(it.acao) + '</button></li>';
    return '<li class="p4-chk">' + bt + '</li>';
  }
  telas.t16 = { html: function () {
    var Ck = D.checklist, n = contaChk(), Vg = D.viagem;
    return cab(Vg.distancia + ' km · ' + Vg.dias + ' dias · ' + Vg.terrenosMarcados.join(' e '), 'Checklist da viagem') +
      '<div class="pt-rola p4-fio">' +
      '<div class="d01-cartao-trilha p4-trilha-cartao"><p class="d01-faixa">Na trilha</p><p class="d01-cartao-texto">' + esc(D.voz.checklist) + '</p>' +
        '<div class="d01-trilha" aria-hidden="true"></div><p class="d01-assina">' + pneu('') + esc(D.voz.assinatura) + '</p></div>' +
      bruta(D.voz.checklistFalta, 'pequeno') +
      '<div class="p4-resumo"><b>' + esc(Ck.resumo) + '</b><span class="p4-barra"><span style="width:' + Math.round(n.f / n.t * 100) + '%"></span></span></div>' +
      Ck.blocos.map(function (b, i) {
        return '<section class="p4-chk-bloco"><h2><span>' + (i + 1) + '</span>' + esc(b.titulo) + '<em>' + b.itens.length + '</em></h2>' +
          (b.itens.length ? '<ul>' + b.itens.map(itemChk).join('') + '</ul>' : '<p class="p4-vazio">' + meu('ok') + esc(b.vazio) + '</p>') + '</section>';
      }).join('') +
      '<section class="p4-bloco"><h2 class="p4-rot">' + esc(Ck.calibragem.titulo) + '</h2><p class="p4-texto">' + esc(Ck.calibragem.texto) + '</p>' +
        '<button type="button" class="pt-botao sec pequeno" data-aviso="Cartão de calibragem aberto: anote as suas pressões.">Abrir o cartão</button></section>' +
      '<p class="p4-nota">' + ic('info') + esc(Ck.regraFixa) + '</p>' +
      '<button type="button" class="pt-botao texto" data-ir="t19">Ver como fica no plano gratuito</button>' +
      '</div>' + pe('<button type="button" class="pt-botao" data-ir="t17">' + ic('bandeira') + 'Voltei da viagem</button>');
  } };

  /* 17 · Volta da viagem */
  telas.t17 = { html: function () {
    var Vo = D.volta, r = Vo.revisoes[0];
    return cab('Viagem', 'Volta da viagem') +
      '<div class="pt-rola p4-fio">' +
      app('<p class="p4-app-pergunta">' + esc(Vo.pergunta) + '</p>', 'pergunta') +
      '<div class="p4-chips direita">' + Vo.ocorrencias.map(function (o) { var on = Vo.marcadas.indexOf(o) >= 0; return '<button type="button" class="pt-chip' + (on ? ' marcado' : '') + '" data-marca aria-pressed="' + on + '">' + (on ? ic('check') : '') + esc(o) + '</button>'; }).join('') + '</div>' +
      qa(Vo.kmChegadaRotulo + '?', '<input class="p4-in" inputmode="numeric" placeholder="O que o hodômetro mostra" aria-label="' + esc(Vo.kmChegadaRotulo) + '">') +
      app('<p class="p4-app-tit">' + esc(Vo.revisoesTitulo) + ' · ' + Vo.revisoes.length + '</p>' +
        '<div class="p4-revisao"><b>' + esc(r.texto) + '</b><span>' + esc(r.motivo) + '</span>' + P.selo('breve', r.prazo) + '</div>' +
        '<p class="p4-nota">' + esc(Vo.explica) + '</p>') +
      '</div>' + pe('<button type="button" class="pt-botao" data-ir="t04" data-aviso="Viagem salva. ' + Vo.revisoes.length + ' revisão criada.">Salvar</button>');
  } };

  /* 18 · Transferência (tom neutro, ficha normal) */
  telas.t18 = { html: function () {
    var Tr = D.transferencia;
    return cab('Conta', Tr.titulo) +
      '<div class="pt-rola p4-folhas">' +
      '<div class="p4-para">' + ic('usuario') + '<p><span>Novo dono</span><b>' + esc(Tr.para) + '</b></p></div>' +
      '<label class="p4-campo"><span>' + esc(Tr.campos[0]) + '</span><input class="p4-in" type="email" value="' + esc(Tr.email) + '"></label>' +
      '<div class="p4-dois"><label class="p4-campo"><span>' + esc(Tr.campos[1]) + '</span><input class="p4-in" placeholder="dd/mm/aaaa"></label>' +
      '<label class="p4-campo"><span>' + esc(Tr.campos[2]) + '</span><input class="p4-in" inputmode="numeric" placeholder="km"></label></div>' +
      '<div class="p4-previa"><section><h2 class="p4-rot">' + ic('check') + 'Vai</h2><ul>' + Tr.vai.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section>' +
        '<section class="fica"><h2 class="p4-rot">' + ic('cadeado') + 'Fica com você</h2><ul>' + Tr.fica.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section></div>' +
      '<button type="button" class="p4-chave" data-marca aria-pressed="false"><span><b>' + esc(Tr.opcaoNotas) + '</b><em>Desligado</em></span><span class="p4-chave-trilho" aria-hidden="true"><span></span></span></button>' +
      linha(ic('foto'), Tr.fotos, 'Nenhuma foto escolhida', 'data-aviso="Escolha cada foto que vai junto."') +
      '<p class="p4-nota">' + esc(Tr.prazos) + '</p></div>' +
      pe('<button type="button" class="pt-botao" data-aviso="' + esc('Convite enviado à ' + Tr.para + '.') + '">' + ic('enviar') + esc(Tr.enviar) + '</button>');
  } };

  /* 19 · Oferta do plano pago, dentro do checklist (tom neutro) */
  telas.t19 = { html: function () {
    var O = D.oferta, Ck = D.checklist;
    var visiveis = { viagem: true };
    var oferta = app('<p class="p4-app-tit">' + ic('cadeado') + esc(O.ocultos) + '</p>' +
        '<div class="p4-planos"><div><span>' + esc(O.anual.rotulo) + '</span><b>' + esc(O.anual.preco) + '</b><em>' + esc(O.anual.faixa) + '</em></div>' +
        '<div><span>' + esc(O.passe.rotulo) + '</span><b>' + esc(O.passe.preco) + '</b><em>' + esc(O.passe.explica) + '</em></div></div>' +
        '<p class="p4-nota">' + esc(O.teste) + '</p>' +
        '<p class="p4-rot">O plano libera</p><ul class="p4-libera">' + O.libera.map(function (l) { return '<li>' + ic('check') + esc(l) + '</li>'; }).join('') + '</ul>' +
        '<p class="p4-texto">' + esc(O.gratis) + '</p>');
    return cab(O.contexto, 'Checklist da viagem') +
      '<div class="pt-rola p4-fio">' +
      '<p class="p4-resumo"><b>' + esc(Ck.resumo) + '</b></p>' +
      Ck.blocos.map(function (b, n) {
        var vis = b.itens.filter(function (i) { return visiveis[b.id] || i.seguranca; }), oc = b.itens.length - vis.length;
        return '<section class="p4-chk-bloco mini"><h2>' + esc(b.titulo) + '<em>' + b.itens.length + '</em></h2>' +
          vis.map(function (i) { return '<p class="p4-mini-item">' + esc(i.texto) + '</p>'; }).join('') +
          (oc ? '<p class="p4-oculto">' + ic('cadeado') + oc + (oc === 1 ? ' item' : ' itens') + ' com detalhe no plano pago</p>' : '') + '</section>' + (n === 0 ? oferta : '');
      }).join('') +
      '</div>' +
      pe('<p class="p4-pe-nota">' + esc(O.saidaExplica) + '</p><div class="p4-grade2">' +
        '<button type="button" class="pt-botao sec" data-ir="t16">' + esc(O.saida) + '</button>' +
        '<button type="button" class="pt-botao" data-aviso="O teste de 30 dias começaria aqui, sem cartão.">Testar 30 dias</button></div>', 'oferta');
  } };

  /* ---------- web (tom neutro) ---------- */
  function webTopo(acao) { return '<header class="p4w-topo"><span class="p4w-logo">' + P.marca('logoH', '', 'Diário da Bruta') + '</span>' + (acao || '') + '</header>'; }

  telas.t20 = { web: true, html: function () {
    var O = D.oficina, vals = [O.nomeOficina, '', '', ''];
    return '<div class="p4w">' + webTopo() +
      '<main class="p4w-meio"><p class="p4w-rot">' + esc(O.titulo) + '</p><h1>' + esc(O.pedido) + '</h1>' +
      '<div class="p4w-duas"><section class="p4w-cartao escuro"><h2>Serviço a confirmar</h2><ul class="p4w-itens">' + O.itens.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>' +
        '<dl><div><dt>Veículo</dt><dd>' + esc(O.veiculo) + '</dd></div><div><dt>Data</dt><dd>' + esc(O.data) + '</dd></div><div><dt>Km</dt><dd>' + esc(O.km) + '</dd></div></dl>' +
        '<p class="p4w-nota claro">' + esc(O.naoVe) + '</p></section>' +
      '<section class="p4w-cartao"><h2>Dados da oficina</h2>' +
        O.campos.map(function (c, i) { return '<label class="p4w-campo"><span>' + esc(c) + '</span><input value="' + esc(vals[i]) + '"></label>'; }).join('') +
        '<p class="p4w-aviso">' + esc(O.aviso) + '</p>' +
        '<div class="p4w-bts"><button type="button" class="p4w-bt" data-aviso="Serviço confirmado. Obrigado.">' + esc(O.confirmar) + '</button>' +
        '<button type="button" class="p4w-bt sec" data-aviso="Registrado: a oficina não reconhece este serviço.">' + esc(O.naoReconheco) + '</button></div>' +
        '<p class="p4w-nota">' + esc(O.validade) + ' ' + esc(O.remocao) + '</p></section></div></main></div>';
  } };

  telas.t21 = { web: true, html: function () {
    var R = D.relatorio;
    return '<div class="p4w">' +
      '<section class="p4w-capa"><div class="p4w-capa-txt"><span class="p4w-logo">' + P.marca('logoH', '', 'Diário da Bruta') + '</span>' +
        '<p class="p4w-rot">Relatório de venda</p><h1>' + esc(R.titulo) + '</h1><p class="p4w-sub">' + esc(R.carro) + '</p>' +
        '<div class="p4w-num"><p><span>Placa</span><b>' + esc(R.placa) + '</b></p><p><span>Km</span><b>' + esc(R.km) + '</b></p></div></div>' +
        P.marca('picape-cinza', 'p4w-capa-picape', 'Picape genérica, de perfil') + '</section>' +
      '<main class="p4w-meio">' +
      '<section class="p4w-resumo">' + R.resumo.map(function (r) { return '<div><b>' + r.n + '</b>' + P.evidencia(r.nivel) + '<span>' + esc(D.evidencia[r.nivel].explica) + '</span></div>'; }).join('') + '</section>' +
      '<ul class="p4w-extra">' + R.resumoExtra.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<div class="p4w-duas"><section><h2>Histórico</h2><ol class="p4w-hist">' + R.historico.map(function (h) {
          return '<li><p class="p4w-hist-data">' + esc(h.data) + ' · ' + (h.km ? esc(h.km) + ' km' : 'km não informado') + '</p><b>' + esc(h.item) + '</b><span>' + esc(h.detalhe) + '</span>' +
            (h.incompleto ? '<span class="p4w-inc">' + esc(h.incompleto) + '</span>' : '') + (h.criado ? '<span>' + esc(h.criado) + '</span>' : '') + P.evidencia(h.evidencia) + '</li>';
        }).join('') + '</ol></section>' +
      '<section><h2>Ficha do carro</h2><p class="p4w-sub">' + esc(R.upgradesTexto) + '</p><ul class="p4w-ups">' + D.upgrades.map(function (u) { return '<li><b>' + esc(u.nome) + '</b><span>' + esc(u.detalhe) + '</span></li>'; }).join('') + '</ul></section></div>' +
      '<section class="p4w-limite"><h2>' + esc(R.limiteTitulo) + '</h2><p>' + esc(R.limite) + '</p></section>' +
      '<p class="p4w-nota">' + esc(R.geradoPor) + ' · ' + esc(R.validade) + '</p></main></div>';
  } };

  telas.t22 = { web: true, html: function () {
    var S = D.site, icones = ['sino', 'conversa', 'fusivel', 'check'];
    return '<div class="p4w p4w-site">' +
      webTopo('<nav class="p4w-menu">' + S.menu.map(function (m) { return '<a href="#t22">' + esc(m) + '</a>'; }).join('') + '<button type="button" class="p4w-bt pequeno" data-aviso="Em breve nas lojas.">' + esc(S.baixar) + '</button></nav>') +
      '<section class="p4w-hero"><div><p class="p4w-rot">' + esc(S.titulo) + '</p><h1>' + esc(S.oQue) + '</h1><p class="p4w-sub">' + esc(S.paraQuem) + '</p>' +
        '<button type="button" class="p4w-bt laranja" data-aviso="Em breve nas lojas.">' + esc(S.baixar) + '</button><p class="p4w-nota">' + esc(S.baixarExplica) + '</p></div>' +
        '<div class="p4w-demo" aria-hidden="true"><div class="p4w-demo-eu">troquei o óleo do diferencial traseiro</div>' +
          '<div class="p4w-demo-app"><span>Diário da Bruta</span><b>' + esc(U.item) + '</b><em>' + esc(U.viscosidade + ' · ' + U.especificacao + ' · ' + U.km + ' km') + '</em></div>' +
          '<div class="p4w-demo-caixa">' + ic('lancar') + 'Conta o que foi feito…' + ic('camera') + ic('microfone') + '</div></div></section>' +
      '<section class="p4w-pontos">' + S.pontos.map(function (p, i) { return '<article>' + ic(icones[i]) + '<h2>' + esc(p.titulo) + '</h2><p>' + esc(p.texto) + '</p></article>'; }).join('') + '</section>' +
      '<section class="p4w-gratis"><p>' + esc(S.gratis) + '</p></section>' +
      '<footer class="p4w-pe"><nav>' + S.rodape.map(function (r) { return '<a href="#t22">' + esc(r) + '</a>'; }).join('') + '</nav><p>' + esc(S.endereco) + '</p></footer></div>';
  } };

  /* ---------- estados ---------- */
  telas.e1 = { html: function () {
    var E = D.estadosTela.vazia;
    return '<header class="p4-topo"><div class="p4-topo-nome"><p>Garagem</p><span>' + esc(D.dono.nome) + '</span></div></header>' +
      '<div class="pt-rola p4-fio p4-vazia">' + P.marca('simbolo', 'p4-vazia-simbolo') +
      app('<p class="p4-app-tit">' + esc(E.titulo) + '</p><p class="p4-app-txt">' + esc(E.texto) + '</p>') + '</div>' +
      pe('<button type="button" class="pt-botao" data-ir="t02">' + ic('mais') + esc(E.acao) + '</button>');
  } };
  telas.e2 = { semSinal: true, html: function (c) { return inicio(c, true); } };
  telas.e3 = { html: function () {
    var E = D.estadosTela.erroFoto;
    return cab('Foto da nota', E.titulo, { fechar: true }) +
      '<div class="pt-rola p4-fio">' +
      eu('<div class="p4-eu-foto">' + P.foto('notaIlegivel', 'A foto da nota, ilegível') + '</div>', 'foto') +
      app('<p class="p4-app-tit">' + ic('aviso') + esc(E.titulo) + '</p><p class="p4-app-txt">' + esc(E.texto) + '</p>') +
      '</div>' + pe('<button type="button" class="pt-botao" data-ir="t05">' + ic('teclado') + esc(E.acao) + '</button>' +
        '<button type="button" class="pt-botao sec" data-ir="t05c">' + ic('camera') + esc(E.outra) + '</button>');
  } };

  P.prototipo({
    id: 'p4', numero: 4, nome: 'Conversa', arquivo: 'p4-conversa.html',
    ideia: 'A tela inicial é a Bruta falando: cartões com o que ela precisa, cada um com um ou dois botões, e uma caixa única para contar o que foi feito.',
    nav: 'Menu no topo (Histórico, Carro, Viagem e Conta) e a caixa "Conta o que foi feito…" embaixo, com foto e voz. Sem barra inferior. Fora das telas 4, 14 e 16, quem responde é o app, em tom neutro.',
    caminhos: [
      { id: 'foto', titulo: 'Lançar por foto da nota', fim: 't09', passos: [
        { tela: 't04', alvo: '[data-caminho="lancar"]', explica: 'Toque na caixa "Conta o que foi feito"' },
        { tela: 't05', alvo: '[data-caminho="foto"]', explica: 'Toque em Foto da nota' },
        { tela: 't05c', alvo: '[data-caminho="disparar"]', explica: 'Tire a foto' },
        { tela: 't08', alvo: '[data-caminho="confirmar"]', explica: 'Confira e toque em Confirmar e salvar' } ] },
      { id: 'mao', titulo: 'Lançar à mão', fim: 't11', passos: [
        { tela: 't04', alvo: '[data-caminho="lancar"]', explica: 'Toque na caixa "Conta o que foi feito"' },
        { tela: 't05', alvo: '[data-caminho="sugestao"]', explica: 'Toque na sugestão Óleo do diferencial' },
        { tela: 't06', alvo: '[data-caminho="depois"]', explica: 'Toque em Completar depois' } ] }
    ],
    telas: telas,
    extras: [ { id: 't05c', nome: 'Câmera' }, { id: 't05v', nome: 'Voz' }, { id: 't14b', nome: 'Lembrete aberto' } ]
  });
})();
