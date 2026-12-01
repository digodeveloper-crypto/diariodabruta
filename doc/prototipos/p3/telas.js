/* Diário da Bruta · Protótipo 3 · O carro.
   A tela inicial é o próprio veículo, de perfil e grande: cada componente é um ponto tocável com o estado
   (ícone + palavra). Tocar abre a folha do componente com "Lançar aqui"; o diferencial vai direto à tela 11.
   O desenho é a picape genérica da identidade 01 (mesma geometria de doc/identidade/d01/marca.js), redesenhada
   aqui em cores de token para funcionar no claro e no escuro, com os upgrades do Rafael: snorkel, guincho e tomada.
   Todos os fatos vêm de comum/dados.js. Contrato em comum/prototipo.js. */
(function () {
  'use strict';

  var P = window.Proto, D = P.D, esc = P.esc, V = D.veiculo;

  /* ---------- peças pequenas ---------- */
  function ic(n, c) { return P.ic(n, c || 'ic'); }
  function est(n, c) { return P.est(n, c || 'ic'); }
  function pneu(cls) { return '<svg class="' + cls + '" aria-hidden="true" focusable="false"><use href="#d01-pneu"/></svg>'; }

  /* Ícones que faltavam, desenhados do zero (grade 24, traço 2,2, mesmo estilo de comum/icones.js). */
  var T = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  var MEUS = {
    lift: '<path ' + T + ' d="M12 3.5v12 M8.5 7L12 3.5 15.5 7 M8.5 12L12 15.5 15.5 12 M4 20h16"/>',
    guincho: '<path ' + T + ' d="M3 7h8v10H3z M7 7v10 M11 12h7v3.5a2.5 2.5 0 0 1-5 0"/>',
    menu: '<path ' + T + ' stroke-width="2.6" d="M4 6.5h16M4 12h16M4 17.5h16"/>',
    ok: '<circle ' + T + ' cx="12" cy="12" r="9"/><path ' + T + ' stroke-width="2.6" d="M7.5 12.5l3 3 6-7"/>'
  };
  function meu(n, c) { return '<svg class="' + (c || 'ic') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + MEUS[n] + '</svg>'; }

  function vencimento(id) { return D.vencimentos.filter(function (v) { return v.id === id; })[0]; }
  function upgrade(id) { return D.upgrades.filter(function (u) { return u.id === id; })[0]; }
  var FILTRO = vencimento('filtro-ar'), MOTOR = vencimento('oleo-motor'), LACUNA = D.lacunas[0], U = D.ultimoRegistro;

  /* ---------- o carro ---------- */
  var CACAMBA = 'M24 140V102q0-8 8-8h134v48H146a46 46 0 0 0-92 0z';
  var FRENTE = 'M170 142V50q0-10 10-10h64q9 0 13 8l22 40 80 4q14 1 14 14v26h8v10h-35a46 46 0 0 0-92 0z';
  var VIDRO = 'M182 50h30v34h-30zM220 50h22q5 0 8 5l14 29h-44z';
  var HALO = {
    motor: [[322, 100]], diferencial: [[100, 150]], diferenciais: [[100, 150], [300, 150]], transferencia: [[217, 151]],
    admissao: [[262, 26]], guincho: [[394, 133]], tomada: [[152, 106], [356, 101]], cacamba: [], pneus: [], suspensao: []
  };
  /* op: { acesa: 'motor' | 'diferencial' | 'diferenciais' | 'transferencia' | 'admissao' | 'cacamba' | 'tomada' | 'pneus' | 'suspensao' | 'guincho',
           mini: true (corpo claro, peça acesa em laranja), vazio: true (só contorno), cls, rotulo } */
  function carro(op) {
    op = op || {};
    var a = op.acesa || '', mini = op.mini || !!a;
    function ac(nome) { return a === nome ? ' aceso' : ''; }
    var s = '<svg class="p3-carro' + (mini ? ' mini' : '') + (op.vazio ? ' vazio' : '') + (op.cls ? ' ' + op.cls : '') + '" viewBox="0 14 404 186" ' +
      (op.rotulo ? 'role="img" aria-label="' + esc(op.rotulo) + '"' : 'aria-hidden="true" focusable="false"') + '>';
    s += '<path class="c-carda' + (a === 'transferencia' || a === 'diferencial' || a === 'diferenciais' ? ' aceso' : '') + '" d="M120 152H280"/>';
    s += '<rect class="c-transf' + ac('transferencia') + '" x="200" y="142" width="34" height="18" rx="3"/>';
    s += '<path class="c-corpo' + ac('cacamba') + '" d="' + CACAMBA + '"/><path class="c-corpo" d="' + FRENTE + '"/>';
    s += '<path class="c-vidro" d="' + VIDRO + '"/>';
    s += '<path class="c-barra" d="M40 94V70h112v24"/>';
    s += '<path class="c-snorkel' + ac('admissao') + '" d="M290 92L268 50V30"/><rect class="c-boca' + ac('admissao') + '" x="256" y="21" width="24" height="10" rx="3"/>';
    s += '<rect class="c-luz" x="366" y="118" width="22" height="22" rx="3"/>';
    s += '<rect class="c-guincho' + ac('guincho') + '" x="388" y="126" width="12" height="14" rx="2"/>';
    s += '<rect class="c-tomada' + ac('tomada') + '" x="146" y="100" width="12" height="12" rx="2"/>';
    if (a === 'tomada') {
      s += '<path class="c-fio" d="M330 100H326V93H152V100"/>' +
        '<rect class="c-bat" x="330" y="95" width="18" height="11" rx="1.5"/><rect class="c-fus" x="352" y="96" width="8" height="10" rx="1"/>';
    }
    s += '<use class="c-roda' + ac('pneus') + '" href="#d01-pneu" x="54" y="104" width="92" height="92"/>' +
      '<use class="c-roda' + ac('pneus') + '" href="#d01-pneu" x="254" y="104" width="92" height="92"/>';
    if (a === 'suspensao') s += '<path class="c-arco" d="M54 142a46 46 0 0 1 92 0M254 142a46 46 0 0 1 92 0"/>';
    (HALO[a] || []).forEach(function (p) {
      s += '<circle class="c-halo" cx="' + p[0] + '" cy="' + p[1] + '" r="19"/><circle class="c-ponto" cx="' + p[0] + '" cy="' + p[1] + '" r="7"/>';
    });
    return s + '</svg>';
  }

  /* Faixa do mini-carro nas telas internas: o carro com o componente aceso e o nome dele. */
  function miniFaixa(acesa, nome, detalhe) {
    return '<div class="p3-minifaixa">' + carro({ acesa: acesa, rotulo: 'A picape com ' + nome + ' em destaque' }) +
      '<p><b>' + esc(nome) + '</b>' + (detalhe ? '<span>' + esc(detalhe) + '</span>' : '') + '</p></div>';
  }

  /* ---------- pontos tocáveis do carro (tela inicial) ---------- */
  var K = 344 / 404, TOPO_CARRO = 72, LIN = { T: 0, B1: 244, B2: 314 }, ALT_PINO = 60;
  function px(v) { return Math.round(v * K * 10) / 10; }
  function py(v) { return Math.round((TOPO_CARRO + (v - 14) * K) * 10) / 10; }
  var PINOS = [
    { id: 'cacamba', nome: 'Caçamba', estado: 'info', txt: 'Tomada 12V', icone: ic('tomada'), x: 0, w: 108, lin: 'T', ax: 40, ay: 110 },
    { id: 'admissao', nome: 'Admissão de ar', estado: 'vencido', txt: FILTRO.texto, x: 116, w: 114, lin: 'T', ax: 262, ay: 26 },
    { id: 'motor', nome: 'Motor', estado: 'breve', txt: 'Em ' + MOTOR.faltaKm + ' km', x: 238, w: 106, lin: 'T', ax: 322, ay: 98 },
    { id: 'diferencial', nome: 'Diferencial', estado: 'info', txt: D.componente.proximo, icone: ic('calendario'), x: 0, w: 100, lin: 'B1', ax: 100, ay: 150, ir: 't11' },
    { id: 'transferencia', nome: 'Transferência', estado: 'sem-registro', txt: LACUNA.texto, x: 108, w: 124, lin: 'B1', ax: 217, ay: 151 },
    { id: 'suspensao', nome: 'Suspensão', estado: 'info', txt: upgrade('lift').nome, icone: meu('lift'), x: 240, w: 104, lin: 'B1', ax: 348, ay: 138 },
    { id: 'pneus', nome: 'Rodas e pneus', estado: 'info', txt: '265/70 R17 AT', icone: pneu('ic'), x: 0, w: 170, lin: 'B2', ax: 122, ay: 188 }
  ];
  function iconeEstado(p) {
    if (p.estado === 'vencido') return est('e-vencido');
    if (p.estado === 'breve') return est('e-breve');
    if (p.estado === 'sem-registro') return est('e-incompleto');
    return p.icone;
  }
  function palco() {
    var fios = '', pinos = '';
    PINOS.forEach(function (p) {
      var x = px(p.ax), y = py(p.ay), y0 = p.lin === 'T' ? ALT_PINO : LIN[p.lin];
      var d = 'M' + x + ' ' + y0 + 'V' + y;
      fios += '<path class="p3-fio-halo" d="' + d + '"/><path class="p3-fio" d="' + d + '"/>' +
        '<circle class="p3-ponto' + (p.estado === 'vencido' ? ' venc' : '') + '" cx="' + x + '" cy="' + y + '" r="6.5"/>';
      var alvo = p.ir ? 'data-ir="' + p.ir + '" data-caminho="' + p.id + '"' : 'data-alterna="#f-' + p.id + '"';
      pinos += '<button type="button" class="p3-pino s-' + p.estado + '" style="left:' + p.x + 'px;top:' + LIN[p.lin] + 'px;width:' + p.w + 'px" ' + alvo +
        ' aria-label="' + esc(p.nome + ': ' + p.txt) + '">' +
        '<span class="p3-pino-nome">' + esc(p.nome) + '</span><span class="p3-pino-est">' + iconeEstado(p) + '<span>' + esc(p.txt) + '</span></span></button>';
    });
    return '<div class="p3-palco">' +
      carro({ rotulo: V.apelido + ', ' + V.tipo + ', de perfil' }) +
      '<div class="d01-trilha p3-chao" aria-hidden="true"></div>' +
      '<svg class="p3-fios" viewBox="0 0 344 374" aria-hidden="true" focusable="false">' + fios + '</svg>' +
      pinos +
      '<p class="p3-dica">' + ic('info') + '<span>Toque numa peça para ver e lançar.</span></p>' +
      '</div>';
  }

  /* ---------- moldura comum ---------- */
  function cab(sobre, titulo, op) {
    op = op || {};
    return '<header class="p3-cab"><button type="button" class="p3-cab-volta" data-voltar aria-label="' + (op.fechar ? 'Fechar' : 'Voltar') + '">' + ic(op.fechar ? 'fechar' : 'voltar') + '</button>' +
      '<div class="p3-cab-txt">' + (sobre ? '<p class="p3-cab-sobre">' + esc(sobre) + '</p>' : '') + '<h1 class="p3-cab-tit">' + esc(titulo) + '</h1></div>' + (op.dir || '') + '</header>';
  }
  function nav(ativo) {
    function b(id, icone, txt) {
      return '<button type="button" class="' + (ativo === id ? 'ativo' : '') + '" data-ir="' + id + '"' + (ativo === id ? ' aria-current="page"' : '') + '>' + icone + '<span>' + txt + '</span></button>';
    }
    return '<nav class="p3-nav" aria-label="Navegação principal">' +
      b('t04', ic('carro'), 'Carro') + b('t10', ic('linhaTempo'), 'Histórico') +
      '<button type="button" class="p3-nav-lancar" data-ir="t05" data-caminho="lancar">' + ic('lancar') + '<span>Lançar</span></button>' +
      b('t15', ic('bandeira'), 'Viagem') +
      '<button type="button" data-alterna="#f-conta">' + ic('usuario') + '<span>Conta</span></button>' +
      '</nav>' + folhaConta();
  }
  function folha(id, conteudo, cls) {
    return '<div class="p3-fw" id="' + id + '"><div class="pt-veu" data-alterna="#' + id + '"></div>' +
      '<div class="pt-folha p3-folha ' + (cls || '') + '" role="dialog" aria-modal="true">' + conteudo + '</div></div>';
  }
  function fecharFolha(id, titulo) {
    return '<div class="p3-folha-topo"><h2>' + esc(titulo) + '</h2><button type="button" class="p3-x" data-alterna="#' + id + '" aria-label="Fechar">' + ic('fechar') + '</button></div>';
  }
  function folhaConta() {
    return folha('f-conta', fecharFolha('f-conta', 'Conta') +
      '<div class="p3-conta-eu">' + ic('usuario') + '<p><b>' + esc(D.dono.nome) + '</b><span>Dono · ' + esc(V.apelido) + ' · ' + esc(V.placa) + '</span></p></div>' +
      '<button type="button" class="p3-linha-bt" data-aviso="' + esc(D.convidada.nome + ': ' + D.convidada.papel.toLowerCase()) + '">' + ic('pessoas') + '<span><b>Motoristas convidados</b><em>' + esc(D.convidada.nome) + ' · ' + esc(D.convidada.papel) + '</em></span>' + ic('avancar') + '</button>' +
      '<button type="button" class="p3-linha-bt" data-ir="e2">' + ic('fila') + '<span><b>Fila de envio</b><em>' + D.estadosTela.semSinal.fila.length + ' itens esperando sinal</em></span>' + ic('avancar') + '</button>' +
      '<button type="button" class="p3-linha-bt" data-ir="t18">' + ic('compartilhar') + '<span><b>Transferir veículo</b><em>Para o novo dono, quando vender</em></span>' + ic('avancar') + '</button>');
  }
  function pe(html) { return '<div class="p3-pe">' + html + '</div>'; }
  function dado(rotulo, valor, cls) { return '<div class="p3-dado ' + (cls || '') + '"><span>' + esc(rotulo) + '</span><b>' + valor + '</b></div>'; }
  function balao(texto, cls) {
    return '<div class="d01-balao p3-balao ' + (cls || '') + '">' + pneu('d01-balao-pneu') + '<p>' + esc(texto) + '</p></div>';
  }
  function cartaoTrilha(texto) {
    return '<div class="d01-cartao-trilha p3-trilha-cartao"><p class="d01-faixa">Na trilha</p><p class="d01-cartao-texto">' + esc(texto) + '</p>' +
      '<div class="d01-trilha" aria-hidden="true"></div><p class="d01-assina">' + pneu('') + esc(D.voz.assinatura) + '</p></div>';
  }
  /* rastro de progresso: um bloco do rastro por item, cheio quando marcado */
  function rastroProgresso(total, feitos) {
    var s = '<svg class="p3-progresso" viewBox="0 0 ' + (total * 30) + ' 28" role="img" aria-label="' + feitos + ' de ' + total + ' marcados">';
    for (var i = 0; i < total; i++) {
      var x = i * 30;
      s += '<path class="' + (i < feitos ? 'cheio' : 'vazio') + '" d="M' + x + ' 0h12l9 12H' + (x + 9) + 'zM' + x + ' 28h12l9-12H' + (x + 9) + 'z"/>';
    }
    return s + '</svg>';
  }
  /* grupo exclusivo (apelido, natureza, filtros): só um marcado por vez */
  function radios(raiz) {
    raiz.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-grupo]');
      if (!b) return;
      var g = b.getAttribute('data-grupo');
      raiz.querySelectorAll('[data-grupo="' + g + '"]').forEach(function (x) { x.classList.remove('marcado'); x.setAttribute('aria-pressed', 'false'); });
    });
  }

  /* ---------- folhas dos componentes (tela inicial) ---------- */
  function folhaPeca(id, titulo, acesa, corpo, botoes) {
    return folha('f-' + id, fecharFolha('f-' + id, titulo) +
      '<div class="p3-folha-carro">' + carro({ acesa: acesa, rotulo: 'A picape com ' + titulo.toLowerCase() + ' em destaque' }) + '</div>' +
      corpo + '<div class="p3-folha-bts">' + botoes + '</div>');
  }
  function linhaItem(nome, detalhe, seloHtml) {
    return '<div class="p3-fitem"><p><b>' + esc(nome) + '</b>' + (detalhe ? '<span>' + esc(detalhe) + '</span>' : '') + '</p>' + (seloHtml || '') + '</div>';
  }
  var BT_LANCAR = '<button type="button" class="pt-botao" data-ir="t05">' + ic('lancar') + 'Lançar aqui</button>';
  function folhasPecas() {
    var tom = upgrade('tomada'), lift = upgrade('lift'), pn = upgrade('pneus'), sn = upgrade('snorkel');
    return folhaPeca('cacamba', 'Caçamba', 'tomada',
        linhaItem(tom.nome, D.tomada.local) +
        '<div class="p3-fusivel pequeno">' + ic('fusivel') + '<p><b>Fusível ' + esc(D.tomada.fusivel) + '</b><span>' + esc(D.tomada.fusivelLocal) + '</span></p></div>',
        '<div class="p3-dois"><button type="button" class="pt-botao sec" data-ir="t07">Ficha da tomada</button><button type="button" class="pt-botao sec" data-ir="t13">Mapa elétrico</button></div>' + BT_LANCAR) +
      folhaPeca('admissao', 'Admissão de ar', 'admissao',
        linhaItem(FILTRO.item, FILTRO.componente, P.selo('vencido')) + linhaItem(sn.nome, sn.detalhe + ' · upgrade'),
        '<button type="button" class="pt-botao sec" data-ir="t14b">' + ic('sino') + 'Ver o lembrete</button>' +
        '<button type="button" class="pt-botao" data-ir="t05">' + ic('lancar') + D.lembrete.acoes.registrar + '</button>') +
      folhaPeca('motor', 'Motor', 'motor',
        linhaItem(MOTOR.item, 'Faltam ' + MOTOR.faltaKm + ' km', P.selo('breve', MOTOR.texto)),
        BT_LANCAR) +
      folhaPeca('transferencia', 'Caixa de transferência', 'transferencia',
        linhaItem(LACUNA.item, 'No primeiro uso: "' + D.primeiroUso.naoLembro + '"', P.selo('sem-registro')) +
        '<p class="p3-nota">' + esc(D.primeiroUso.explica) + '</p>',
        '<button type="button" class="pt-botao sec" data-aviso="Informe a data e o km aproximados da última troca.">' + ic('editar') + LACUNA.acao + '</button>' + BT_LANCAR) +
      folhaPeca('suspensao', 'Suspensão', 'suspensao',
        linhaItem(lift.nome, lift.item + ' · ' + lift.detalhe),
        '<button type="button" class="pt-botao sec" data-ir="t12">' + ic('documento') + 'Ficha do carro</button>' + BT_LANCAR) +
      folhaPeca('pneus', 'Rodas e pneus', 'pneus',
        linhaItem(pn.nome, pn.detalhe, '<span class="p3-seg">' + D.checklist.seguranca + '</span>'),
        '<button type="button" class="pt-botao sec" data-ir="t12">' + ic('documento') + 'Ficha do carro</button>' + BT_LANCAR);
  }

  /* ---------- tela inicial (t04) e a mesma sem sinal (e2) ---------- */
  function inicio(c, semSinal) {
    var S = D.estadosTela.semSinal;
    var h = '<header class="p3-topo">' + pneu('p3-topo-pneu') +
      '<div class="p3-topo-txt"><p class="p3-nome">' + esc(V.apelido) + '</p><p class="p3-placa">' + esc(V.marca) + ' · ' + esc(V.placa) + '</p></div>' +
      '<button type="button" class="p3-topo-ficha" data-ir="t12">' + ic('documento') + '<span>Ficha</span></button></header>';
    h += '<div class="pt-rola p3-rola p3-rola-inicio">';
    if (semSinal) {
      h += '<div class="pt-semsinal">' + ic('semSinal') + '<span>' + esc(S.texto) + '</span></div>' +
        '<section class="p3-card p3-fila"><h2 class="p3-sec-tit">' + ic('fila') + 'Fila de envio · ' + S.fila.length + '</h2><ul>' +
        S.fila.map(function (f) { return '<li>' + ic(f.tipo === 'foto' ? 'foto' : 'link') + '<p><b>' + esc(f.item) + '</b><span>' + esc(f.estado) + '</span></p></li>'; }).join('') +
        '</ul><p class="p3-nota">' + esc(S.explica) + '</p></section>';
    }
    h += palco();
    h += '<div class="p3-odo"><div><span class="p3-odo-rot">Odômetro <span class="pt-estimado">' + ic('info', 'pt-estimado-ic') + esc(V.kmRotulo) + '</span></span><b>' + esc(V.km) + '<small> km</small></b></div>' +
      '<button type="button" class="pt-botao leve pequeno p3-odo-bt" data-aviso="Digite o km do hodômetro para acertar a estimativa.">Atualizar</button></div>';
    h += balao(D.voz.inicio);
    h += '<section><h2 class="p3-sec-tit">O que vence</h2><ul class="p3-lista">' +
      '<li><button type="button" class="p3-item" data-ir="t14b">' + est('e-vencido', 'ic p3-item-ic venc') + '<span class="p3-item-txt"><b>' + esc(FILTRO.item) + '</b><em>' + esc(FILTRO.componente) + '</em></span>' + P.selo('vencido') + '</button></li>' +
      '<li><button type="button" class="p3-item" data-alterna="#f-motor">' + est('e-breve', 'ic p3-item-ic breve') + '<span class="p3-item-txt"><b>' + esc(MOTOR.item) + '</b><em>' + esc(MOTOR.componente) + '</em></span>' + P.selo('breve', 'Em ' + MOTOR.faltaKm + ' km') + '</button></li>' +
      '<li class="p3-item lacuna">' + est('e-incompleto', 'ic p3-item-ic inc') + '<span class="p3-item-txt"><b>' + esc(LACUNA.item) + '</b><em>Lacuna · ' + esc(LACUNA.texto) + '</em></span>' +
        '<button type="button" class="pt-botao sec pequeno" data-aviso="Informe a data e o km aproximados da última troca.">' + esc(LACUNA.acao) + '</button></li>' +
      '</ul></section>' +
      '<button type="button" class="p3-linha-bt solta" data-ir="t12">' + ic('documento') + '<span><b>Ficha do carro e upgrades</b><em>Lift, pneus, guincho, snorkel e tomada</em></span>' + ic('avancar') + '</button>';
    h += '</div>';
    h += nav('t04') + folhasPecas();
    return h;
  }

  /* ---------- telas ---------- */
  var telas = {};

  /* 1 · Abertura */
  telas.t01 = { escura: true, html: function () {
    var E = D.entrada;
    return '<div class="p3-abertura">' +
      '<div class="p3-ab-rastro" aria-hidden="true"></div>' +
      '<div class="p3-ab-logo">' + P.marca('logoVEscuro', '', 'Diário da Bruta, manutenção 4x4') + '</div>' +
      '<div class="p3-ab-bts">' +
        '<button type="button" class="p3-ab-bt claro" data-ir="t02">' + esc(E.google) + '</button>' +
        '<button type="button" class="p3-ab-bt laranja" data-ir="t02">' + ic('documento') + esc(E.email) + '</button>' +
        '<button type="button" class="p3-ab-bt texto" data-ir="t02">' + esc(E.criar) + '</button>' +
        '<p class="p3-ab-aceite">' + esc(E.aceite) + '</p>' +
      '</div></div>';
  } };

  /* 2 · Cadastro do veículo */
  telas.t02 = { ao: radios, html: function () {
    return cab('Passo 1 de 2', 'Cadastrar veículo') +
      '<div class="pt-rola p3-rola">' +
      '<div class="p3-cad-carro">' + carro({ rotulo: 'A picape' }) + '<p class="p3-cad-placa">' + esc(V.placa) + '</p></div>' +
      '<label class="pt-campo"><span>Placa</span><input class="pt-entrada p3-placa-in" value="' + esc(V.placa) + '"></label>' +
      '<div class="p3-dois"><label class="pt-campo"><span>Marca</span><input class="pt-entrada" value="' + esc(V.marca) + '"></label>' +
      '<label class="pt-campo"><span>Modelo</span><input class="pt-entrada" value="' + esc(V.modelo) + '"></label></div>' +
      '<div class="p3-dois"><label class="pt-campo"><span>Ano</span><input class="pt-entrada" inputmode="numeric" value="' + esc(V.ano) + '"></label>' +
      '<label class="pt-campo"><span>Km atual</span><input class="pt-entrada" inputmode="numeric" value="' + esc(V.km) + '"></label></div>' +
      '<label class="pt-campo"><span>Combustível (opcional)</span><input class="pt-entrada" value="' + esc(V.combustivel) + '"></label>' +
      '<fieldset class="p3-apelido"><legend class="p3-sec-tit">Como o carro se chama no app</legend>' +
      D.formasApelido.map(function (f) {
        var on = f.rotulo === V.apelido;
        return '<button type="button" class="p3-opcao' + (on ? ' marcado' : '') + '" data-marca data-grupo="apelido" aria-pressed="' + on + '">' +
          '<span class="p3-radio" aria-hidden="true"></span><span class="p3-opcao-txt"><b>' + esc(f.rotulo) + '</b><em>"' + esc(f.exemplo) + '"</em></span></button>';
      }).join('') +
      '</fieldset></div>' +
      pe('<button type="button" class="pt-botao" data-ir="t03">Salvar</button>');
  } };

  /* 3 · Primeiro uso */
  telas.t03 = { html: function () {
    var PU = D.primeiroUso;
    return cab('Passo 2 de 2', 'O que o carro já tem') +
      '<div class="pt-rola p3-rola">' +
      '<section><h2 class="p3-sec-tit">Upgrades que já estão no carro</h2><div class="p3-marcas">' +
      D.upgrades.map(function (u) { return '<button type="button" class="p3-marca marcado" data-marca aria-pressed="true"><span class="pt-caixa">' + ic('check') + '</span><span>' + esc(u.nome) + '</span></button>'; }).join('') +
      D.upgradesNaoMarcados.map(function (u) { return '<button type="button" class="p3-marca" data-marca aria-pressed="false"><span class="pt-caixa">' + ic('check') + '</span><span>' + esc(u) + '</span></button>'; }).join('') +
      '</div></section>' +
      '<section><h2 class="p3-sec-tit">Últimas trocas</h2><ul class="p3-trocas">' +
      PU.trocas.map(function (t) {
        var nl = t.estado === 'nao-lembro';
        return '<li class="p3-troca' + (nl ? ' nl' : '') + '"><p><b>' + esc(t.item) + '</b><span class="p3-resp">' + (nl ? '—' : esc(t.resposta)) + '</span></p>' +
          '<button type="button" class="pt-chip p3-naolembro' + (nl ? ' marcado' : '') + '" data-marca aria-pressed="' + nl + '">' + esc(PU.naoLembro) + '</button></li>';
      }).join('') +
      '</ul><p class="p3-nota">' + esc(PU.explica) + '</p></section></div>' +
      pe('<button type="button" class="pt-botao" data-ir="t04">Concluir</button>');
  } };

  /* 4 · Tela inicial */
  telas.t04 = { html: function (c) { return inicio(c, false); } };

  /* 5 · Lançar: escolha do item */
  telas.t05 = { html: function () {
    var L = D.lancar;
    return cab('A Bruta', 'Lançar', { fechar: true }) +
      '<div class="pt-rola p3-rola">' +
      '<label class="pt-campo"><span>' + esc(L.campo) + '</span><span class="pt-entrada p3-busca">' + ic('busca') + '<input value="' + esc(L.digitado) + '" aria-label="' + esc(L.campo) + '"></span></label>' +
      '<section><h2 class="p3-sec-tit">Do dicionário</h2><ul class="p3-sug">' +
      L.sugestoes.map(function (s, i) {
        var alvo = i === 0 ? 'data-ir="t06" data-caminho="sugestao"' : 'data-aviso="' + esc('Neste protótipo, siga por "' + L.sugestoes[0].item + '".') + '"';
        return '<li><button type="button" class="p3-sug-bt' + (s.principal ? ' principal' : '') + '" ' + alvo + '>' +
          (s.principal ? carro({ acesa: 'diferencial' }) : '<span class="p3-sug-ic">' + ic('gota') + '</span>') +
          '<span class="p3-sug-txt"><b>' + esc(s.item) + '</b><em>' + esc(s.detalhe) + '</em></span>' + ic('avancar') + '</button></li>';
      }).join('') +
      '<li><button type="button" class="p3-sug-bt criar" data-aviso="' + esc('Neste protótipo, siga por "' + L.sugestoes[0].item + '".') + '"><span class="p3-sug-ic">' + ic('mais') + '</span><span class="p3-sug-txt"><b>' + esc(L.criar) + '</b><em>Entra no seu dicionário</em></span></button></li>' +
      '</ul><p class="p3-nota">' + ic('info') + esc(L.semIA) + '</p></section></div>' +
      pe('<div class="p3-dois">' +
        '<button type="button" class="pt-botao p3-atalho" data-ir="t05c" data-caminho="foto">' + ic('camera') + '<span>' + esc(L.foto) + '</span></button>' +
        '<button type="button" class="pt-botao sec p3-atalho" data-ir="t05v">' + ic('microfone') + '<span>' + esc(L.voz) + '</span></button></div>');
  } };

  /* 5 · passagem: câmera */
  telas.t05c = { escura: true, html: function () {
    return '<div class="p3-camera">' +
      '<div class="p3-cam-topo"><button type="button" class="p3-cab-volta" data-voltar aria-label="Fechar a câmera">' + ic('fechar') + '</button><b>Foto da nota ou do rótulo</b></div>' +
      '<div class="p3-visor">' + P.foto('nota', 'A nota fiscal da ' + D.nota.oficina + ' no visor') + '<span class="p3-canto a"></span><span class="p3-canto b"></span><span class="p3-canto c"></span><span class="p3-canto d"></span></div>' +
      '<p class="p3-cam-dica">Enquadre a nota inteira. Você confere tudo antes de salvar.</p>' +
      '<p class="p3-cam-dica peq">' + ic('local') + 'Sem localização: a foto é limpa antes do envio.</p>' +
      '<div class="p3-cam-pe"><button type="button" class="p3-disparo" data-ir="t08" data-caminho="disparar" aria-label="Tirar a foto"><span></span></button>' +
      '<button type="button" class="p3-cam-link" data-ir="e3">Simular foto ilegível</button></div></div>';
  } };

  /* 5 · passagem: voz */
  telas.t05v = { html: function () {
    var barras = '';
    for (var i = 0; i < 21; i++) barras += '<i style="height:' + (14 + Math.round(Math.abs(Math.sin(i * 1.7)) * 34)) + 'px"></i>';
    return cab('Lançar', 'Falar o que foi feito', { fechar: true }) +
      '<div class="pt-rola p3-rola p3-voz">' +
      '<div class="p3-ouvindo"><span class="p3-mic">' + ic('microfone') + '</span><b>Ouvindo…</b><div class="p3-onda" aria-hidden="true">' + barras + '</div></div>' +
      '<label class="pt-campo"><span>O que entendi (dá para corrigir)</span><textarea class="pt-entrada p3-transcricao" rows="3">troquei o óleo do diferencial traseiro</textarea></label>' +
      '<p class="p3-nota">' + ic('info') + 'O áudio é apagado depois da transcrição. Fica só o texto.</p></div>' +
      pe('<button type="button" class="pt-botao" data-ir="t06">Continuar</button>');
  } };

  /* 6 · Ficha de fluido */
  telas.t06 = { ao: radios, html: function () {
    var F = D.fichaFluido, ess = F.essenciais;
    function campo(e) {
      if (e.valor) return '<label class="pt-campo"><span>' + esc(e.campo) + '</span><input class="pt-entrada" value="' + esc(e.valor) + '"></label>';
      return '<div class="p3-falta"><p class="p3-falta-tit">' + est('e-incompleto') + '<span>' + esc(e.campo) + ' · faltando</span></p>' +
        '<p class="p3-falta-perg">' + esc(e.pergunta) + '</p><p class="p3-falta-ajuda">' + esc(e.ajuda) + '</p>' +
        '<span class="pt-entrada falta vazio">Escreva a marca</span>' +
        '<div class="p3-dois"><button type="button" class="pt-botao sec pequeno" data-ir="t11" data-aviso="Salvo com a marca não informada.">' + esc(F.botaoNaoSei) + '</button>' +
        '<button type="button" class="pt-botao sec pequeno" data-aviso="A câmera abre para fotografar o rótulo.">' + ic('camera') + esc(F.botaoFoto) + '</button></div>' +
        '<p class="p3-nota">' + esc(F.explicaNaoSei) + '</p></div>';
    }
    return cab(ess[0].valor + ' · Fluido', F.titulo) +
      '<div class="pt-rola p3-rola">' +
      miniFaixa('diferencial', ess[0].valor, 'Ficha de fluido') +
      '<section class="p3-grupo"><h2 class="p3-sec-tit">Essenciais · falta 1 de ' + ess.length + '</h2>' + ess.map(campo).join('') + '</section>' +
      '<div class="p3-dois"><label class="pt-campo"><span>Data</span><input class="pt-entrada" value="' + esc(F.data) + '"></label>' +
      '<label class="pt-campo"><span>Km</span><input class="pt-entrada" value="' + esc(F.km) + '"></label></div>' +
      '<fieldset class="p3-natureza"><legend class="p3-sec-tit">Natureza</legend><div class="p3-chips">' +
      F.naturezas.map(function (n) { var on = n === F.natureza; return '<button type="button" class="pt-chip' + (on ? ' marcado' : '') + '" data-marca data-grupo="nat" aria-pressed="' + on + '">' + esc(n) + '</button>'; }).join('') +
      '</div></fieldset>' +
      dado('Quem fez', esc(F.quemFez)) +
      '<div class="p3-sanfona" id="opc"><button type="button" class="p3-sanfona-bt" data-alterna="#opc" aria-expanded="false">' + ic('abaixo') + '<span>Mais detalhes (opcional)</span><em>' + F.opcionais.length + '</em></button>' +
      '<ul class="p3-sanfona-corpo">' + F.opcionais.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul></div>' +
      '</div>' +
      pe('<p class="p3-pe-nota">' + esc(F.explicaDepois) + '</p>' +
        '<button type="button" class="pt-botao" data-ir="t11" data-caminho="depois" data-aviso="Salvo como incompleto: falta a marca">' + esc(F.botaoDepois) + '</button>');
  } };

  /* 7 · Ficha de elétrico */
  telas.t07 = { html: function () {
    var Tm = D.tomada;
    return cab('Caçamba · Elétrico', Tm.titulo) +
      '<div class="pt-rola p3-rola">' +
      '<div class="p3-eletro-carro">' + carro({ acesa: 'tomada', rotulo: 'A picape com a tomada da caçamba, o fio e o fusível ao lado da bateria em destaque' }) +
        '<span class="p3-et a">Tomada</span><span class="p3-et b">Fusível</span></div>' +
      '<div class="p3-fusivel">' + ic('fusivel') + '<p><span>Fusível</span><b>' + esc(Tm.fusivel) + '</b><em>' + esc(Tm.fusivelLocal) + '</em></p></div>' +
      '<div class="p3-dados">' + dado('Local', esc(Tm.local)) + dado('Origem da energia', esc(Tm.origem)) + dado('Ligação', esc(Tm.ligacao)) + dado('Natureza', esc(Tm.natureza)) + '</div>' +
      '<section><h2 class="p3-sec-tit">Fotos · ' + Tm.fotos.length + '</h2><div class="p3-fotos">' +
      Tm.fotos.map(function (f) { return '<figure>' + P.foto(f.id, f.legenda) + '<figcaption>' + esc(f.legenda) + '</figcaption></figure>'; }).join('') +
      '</div></section></div>' +
      pe('<button type="button" class="pt-botao" data-ir="t05">' + ic('lancar') + 'Lançar nesta tomada</button>');
  } };

  /* 8 · Revisão do que a leitura achou */
  telas.t08 = { html: function () {
    var N = D.nota;
    function campoIA(f) {
      if (!f.valor) return '<div class="p3-ia-campo falta"><span>' + esc(f.campo) + '</span><b>Não veio na nota</b></div>';
      return '<div class="p3-ia-campo ia"><span>' + esc(f.campo) + ' <i>' + esc(N.destaque) + '</i></span><b>' + esc(f.valor) + '</b></div>';
    }
    return cab('Foto da nota', 'Confira a leitura') +
      '<div class="pt-rola p3-rola">' +
      '<p class="p3-aviso-ia">' + ic('info') + '<span>' + esc(N.aviso) + '</span></p>' +
      '<div class="p3-nota-topo"><div class="p3-nota-mini">' + P.foto('nota', 'A nota fotografada') + '</div><div class="p3-nota-dados">' +
        '<div class="p3-ia-campo ia"><span>Oficina <i>' + esc(N.destaque) + '</i></span><b>' + esc(N.oficina) + '</b></div>' +
        '<div class="p3-ia-campo ia"><span>Data <i>' + esc(N.destaque) + '</i></span><b>' + esc(N.data) + '</b></div></div></div>' +
      N.itens.map(function (it) {
        return '<article class="p3-card p3-ia-item"><header><div><b>' + esc(it.item) + '</b><span>' + esc(it.ficha) + ' · ' + esc(it.componente) + '</span></div>' + carro({ acesa: 'motor' }) + '</header>' +
          it.campos.map(campoIA).join('') +
          '<button type="button" class="pt-botao texto pequeno p3-descartar" data-aviso="' + esc(it.item + ': item descartado.') + '">' + ic('lixeira') + esc(N.descartar) + '</button></article>';
      }).join('') +
      '<section class="p3-pergunta"><p class="p3-perg-tit">' + ic('conversa') + '<b>' + esc(N.pergunta) + '</b></p><div class="p3-chips">' +
      N.respostas.map(function (r) { return '<button type="button" class="pt-chip" data-marca aria-pressed="false">' + esc(r) + '</button>'; }).join('') + '</div></section>' +
      '<div class="p3-km-nota">' + ic('hodometro') + '<p><b>' + esc(N.kmTexto) + '</b><button type="button" class="pt-botao sec pequeno" data-aviso="A câmera abre para fotografar o hodômetro.">' + ic('camera') + esc(N.kmAcao) + '</button></p></div>' +
      '<p class="p3-nota">' + esc(N.visita) + '</p></div>' +
      pe('<button type="button" class="pt-botao" data-ir="t09" data-caminho="confirmar">' + ic('check') + esc(N.confirmar) + '</button>');
  } };

  /* 9 · Registro salvo */
  telas.t09 = { html: function () {
    var R = D.registroSalvo;
    return '<div class="p3-salvo-topo"><button type="button" class="p3-cab-volta" data-ir="t04" aria-label="Voltar ao carro">' + ic('fechar') + '</button>' +
      '<p class="p3-salvo-ok">' + meu('ok') + '<b>' + esc(R.titulo) + '</b></p></div>' +
      '<div class="pt-rola p3-rola">' +
      miniFaixa('motor', 'Motor', R.oficina + ' · ' + R.data) +
      '<article class="p3-card p3-visita"><ul>' + R.itens.map(function (i) { return '<li>' + ic('check') + '<b>' + esc(i) + '</b></li>'; }).join('') + '</ul>' +
      '<div class="p3-selos">' + P.evidencia(R.evidencia) + '<span class="p3-anexo">' + ic('nota') + esc(R.evidenciaPor) + '</span></div>' +
      '<p class="p3-autor">' + ic('usuario') + esc(R.criadoEm) + '</p></article>' +
      '<div class="p3-pendencia">' + P.selo('incompleto') + '<p>' + esc(R.pendente) + '</p><button type="button" class="pt-botao sec pequeno" data-aviso="Responda quando tiver o rótulo em mãos.">Completar</button></div>' +
      '<p class="p3-nota">' + esc(R.sobe) + '</p></div>' +
      pe('<button type="button" class="pt-botao" data-alterna="#f-oficina">' + ic('oficina') + esc(R.enviar) + '</button>' +
        '<button type="button" class="pt-botao sec" data-ir="t04">' + ic('carro') + 'Voltar ao carro</button>') +
      folha('f-oficina', fecharFolha('f-oficina', R.enviar) +
        '<p class="p3-folha-txt">' + esc(R.enviarExplica) + '</p><p class="p3-nota">' + esc(R.sobe) + '</p>' +
        '<div class="p3-folha-bts"><button type="button" class="pt-botao" data-aviso="Link enviado pelo WhatsApp.">' + ic('enviar') + 'Enviar pelo WhatsApp</button>' +
        '<button type="button" class="pt-botao sec" data-aviso="Link copiado.">' + ic('link') + 'Copiar o link</button>' +
        '<button type="button" class="pt-botao texto" data-ir="t20">Ver a página que a oficina recebe</button></div>');
  } };

  /* 10 · Histórico */
  var ACESA_POR_COMPONENTE = { 'Diferencial traseiro': 'diferencial', 'Motor': 'motor', 'Admissão de ar': 'admissao', 'Suspensão': 'suspensao',
    'Rodas e pneus': 'pneus', 'Recuperação e segurança': 'guincho', 'Sistema elétrico': 'tomada' };
  function itemHistorico(h, dif) {
    var alvo = dif ? 'data-ir="t11"' : 'data-aviso="' + esc(h.item + ': ' + h.detalhe) + '"';
    return '<li><button type="button" class="p3-hist" ' + alvo + '>' + carro({ acesa: ACESA_POR_COMPONENTE[h.componente] }) +
      '<span class="p3-hist-txt"><em>' + esc(h.componente) + '</em><b>' + esc(h.item) + '</b><span>' + esc(h.detalhe) + '</span>' + P.evidencia(h.evidencia) + '</span></button></li>';
  }
  telas.t10 = { ao: radios, html: function () {
    var com = D.historico.filter(function (h) { return !h.primeiroUso; }), pu = D.historico.filter(function (h) { return h.primeiroUso; });
    return '<header class="p3-topo simples"><div class="p3-topo-txt"><p class="p3-nome">Histórico</p><p class="p3-placa">' + esc(V.apelido) + ' · ' + D.historico.length + ' registros</p></div></header>' +
      '<div class="p3-busca-faixa"><label class="pt-campo"><span>Buscar</span><span class="pt-entrada p3-busca">' + ic('busca') + '<input placeholder="' + esc(D.buscaRotulo) + '" aria-label="' + esc(D.buscaRotulo) + '"></span></label>' +
      '<div class="p3-filtros" role="group" aria-label="Filtrar por componente">' +
      D.filtrosComponente.map(function (f, i) { return '<button type="button" class="pt-chip' + (i === 0 ? ' marcado' : '') + '" data-marca data-grupo="filtro" aria-pressed="' + (i === 0) + '">' + esc(f) + '</button>'; }).join('') +
      '</div></div>' +
      '<div class="pt-rola p3-rola">' +
      '<section><h2 class="p3-sec-tit">Agosto de 2026</h2><ol class="p3-linha-tempo">' +
      com.map(function (h) { return '<li class="p3-lt"><div class="p3-lt-data"><b>' + esc(h.data) + '</b><span>' + esc(h.km) + ' km</span></div><ul class="p3-hist-lista">' + itemHistorico(h, true) + '</ul></li>'; }).join('') +
      '</ol></section>' +
      '<section><h2 class="p3-sec-tit">Informado no primeiro uso · sem data</h2><ul class="p3-hist-lista">' + pu.map(function (h) { return itemHistorico(h, false); }).join('') + '</ul></section>' +
      '</div>' + nav('t10');
  } };

  /* 11 · Componente: diferencial traseiro */
  telas.t11 = { html: function () {
    var C = D.componente;
    return cab('Componente', C.nome) +
      '<div class="pt-rola p3-rola">' +
      '<div class="p3-comp-carro">' + carro({ acesa: 'diferencial', rotulo: 'A picape com o diferencial traseiro em destaque' }) + '</div>' +
      '<article class="p3-card p3-ultimo"><h2 class="p3-sec-tit">Último registro</h2>' +
        '<p class="p3-ult-item"><b>' + esc(U.item) + '</b><span>' + esc(U.natureza) + '</span></p>' +
        '<div class="p3-dois">' + dado('Data', esc(U.data)) + dado('Km', esc(U.km)) + '</div>' +
        '<div class="p3-dois">' + dado('Viscosidade', esc(U.viscosidade)) + dado('Especificação', esc(U.especificacao)) + '</div>' +
        dado('Marca', 'não informada', 'falta') +
        '<div class="p3-selos">' + P.evidencia(U.evidencia) + '<span class="p3-anexo">' + ic('usuario') + 'Lançado por ' + esc(U.autor) + '</span></div></article>' +
      '<div class="p3-dois p3-prox"><div class="p3-card"><h2 class="p3-sec-tit">Próximo vencimento</h2><p class="p3-grande">' + esc(C.proximo) + '</p><p class="p3-nota">' + esc(C.proximoExplica) + '</p></div>' +
        '<div class="p3-card"><h2 class="p3-sec-tit">Intervalo</h2><p class="p3-medio">' + esc(C.intervaloTexto) + '</p></div></div>' +
      '<div class="p3-intervalo"><p>' + esc(C.intervaloExplica) + '</p><p class="p3-manual">' + ic('documento') + esc(C.manual) + '</p>' +
        '<button type="button" class="pt-botao sec" data-aviso="Escolha o intervalo do manual: por km, por data ou os dois.">' + esc(C.acaoIntervalo) + '</button></div>' +
      '<section><h2 class="p3-sec-tit">Histórico do componente</h2><ol class="p3-comp-hist"><li><b>' + esc(U.data) + ' · ' + esc(U.km) + ' km</b><span>' + esc(U.item) + ' · ' + esc(U.viscosidade) + ' ' + esc(U.especificacao) + '</span></li></ol></section>' +
      '</div>' +
      pe('<button type="button" class="pt-botao" data-ir="t06" data-caminho="lancar-aqui">' + ic('lancar') + 'Lançar neste componente</button>');
  } };

  /* 12 · Ficha do carro e upgrades */
  var PINOS_FICHA = [
    { nome: 'Tomada 12V', ic: ic('tomada'), x: 0, w: 138, lin: 'T', ax: 152, ay: 106, ir: 't07' },
    { nome: 'Snorkel', ic: ic('agua'), x: 146, w: 96, lin: 'T', ax: 262, ay: 26 },
    { nome: 'Guincho', ic: meu('guincho'), x: 250, w: 94, lin: 'T', ax: 394, ay: 133, curto: true },
    { nome: 'Lift de 2"', ic: meu('lift'), x: 0, w: 150, lin: 'B1', ax: 50, ay: 136 },
    { nome: '265/70 R17 AT', ic: pneu('ic'), x: 168, w: 176, lin: 'B1', ax: 300, ay: 194 }
  ];
  telas.t12 = { html: function () {
    var fios = '', pinos = '';
    PINOS_FICHA.forEach(function (p) {
      var x = px(p.ax), y = py(p.ay), y0 = p.lin === 'T' ? 52 : LIN.B1;
      fios += '<path class="p3-fio-halo" d="M' + x + ' ' + y0 + 'V' + y + '"/><path class="p3-fio" d="M' + x + ' ' + y0 + 'V' + y + '"/><circle class="p3-ponto" cx="' + x + '" cy="' + y + '" r="6"/>';
      pinos += '<' + (p.ir ? 'button type="button" data-ir="' + p.ir + '"' : 'span') + ' class="p3-up" style="left:' + p.x + 'px;top:' + (p.lin === 'T' ? 4 : LIN.B1) + 'px;width:' + p.w + 'px">' + p.ic + '<span>' + esc(p.nome) + '</span></' + (p.ir ? 'button' : 'span') + '>';
    });
    var dif = U;
    return cab(V.apelido + ' · ' + V.placa, 'Ficha do carro') +
      '<div class="pt-rola p3-rola">' +
      '<div class="p3-palco ficha">' + carro({ rotulo: 'A picape com os upgrades marcados' }) + '<div class="d01-trilha p3-chao" aria-hidden="true"></div>' +
        '<svg class="p3-fios" viewBox="0 0 344 300" aria-hidden="true" focusable="false">' + fios + '</svg>' + pinos + '</div>' +
      '<div class="p3-card p3-dados">' + dado('Veículo', esc(V.tipo)) + '<div class="p3-dois">' + dado('Ano', esc(V.ano)) + dado('Combustível', esc(V.combustivel)) + '</div>' +
        '<div class="p3-dois">' + dado('Placa', esc(V.placa)) + dado('Km', esc(V.km) + ' <span class="pt-estimado">' + esc(V.kmRotulo) + '</span>') + '</div></div>' +
      '<section><h2 class="p3-sec-tit">Upgrades · ' + D.upgrades.length + '</h2><ul class="p3-ups">' +
      D.upgrades.map(function (u) {
        var tag = u.seguranca ? '<span class="p3-seg">' + D.checklist.seguranca + '</span>' : '';
        var dentro = '<span class="p3-ups-txt"><b>' + esc(u.nome) + '</b><em>' + esc(u.ficha) + ' · ' + esc(u.detalhe) + '</em></span>' + tag;
        return '<li>' + (u.id === 'tomada' ? '<button type="button" class="p3-ups-bt" data-ir="t07">' + dentro + ic('avancar') + '</button>' : '<div class="p3-ups-bt">' + dentro + '</div>') + '</li>';
      }).join('') + '</ul></section>' +
      '<button type="button" class="p3-linha-bt solta" data-ir="t11">' + ic('gota') + '<span><b>Último fluido do diferencial traseiro</b><em>' + esc(dif.viscosidade + ' · ' + dif.especificacao + ' · ' + dif.data) + '</em></span>' + ic('avancar') + '</button>' +
      '<section class="p3-card"><h2 class="p3-sec-tit">Peso adicionado</h2><p class="p3-medio">' + esc(D.pesoAdicionado.texto) + '</p><p class="p3-nota">' + esc(D.pesoAdicionado.explica) + '</p>' +
        '<button type="button" class="pt-botao sec pequeno" data-aviso="Informe o peso de cada acessório.">' + esc(D.pesoAdicionado.acao) + '</button></section>' +
      '</div>' +
      pe('<button type="button" class="pt-botao" data-ir="t13">' + ic('raio') + 'Mapa elétrico</button>');
  } };

  /* 13 · Mapa elétrico */
  telas.t13 = { html: function () {
    var Tm = D.tomada, G = D.mapaEletrico.semLigacaoInformada[0];
    return cab('Ficha do carro', 'Mapa elétrico') +
      '<div class="pt-rola p3-rola">' +
      '<div class="p3-eletro-carro">' + carro({ acesa: 'tomada', rotulo: 'A picape com a tomada, o caminho do fio e o fusível ao lado da bateria' }) +
        '<span class="p3-et a">Tomada</span><span class="p3-et b">Fusível ' + esc(Tm.fusivel) + '</span></div>' +
      '<button type="button" class="p3-fusivel grande" data-ir="t07">' + ic('fusivel') + '<p><span>' + esc(Tm.titulo) + '</span><b>Fusível ' + esc(Tm.fusivel) + '</b><em>' + esc(Tm.fusivelLocal) + '</em></p>' + ic('avancar') + '</button>' +
      '<div class="pt-semsinal">' + ic('semSinal') + '<span>' + esc(D.mapaEletrico.semSinal) + '</span></div>' +
      '<section><h2 class="p3-sec-tit">O que foi adicionado · 2</h2><ul class="p3-mapa">' +
      '<li><button type="button" class="p3-mapa-bt" data-ir="t07"><span class="p3-mapa-ic">' + ic('tomada') + '</span><span class="p3-mapa-txt"><b>' + esc(Tm.titulo) + '</b>' +
        '<span>' + ic('local') + esc(Tm.local) + '</span><span>' + ic('bateria') + esc(Tm.origem) + '</span><span class="forte">' + ic('fusivel') + 'Fusível ' + esc(Tm.fusivel) + ' · ' + esc(Tm.fusivelLocal) + '</span></span>' + ic('avancar') + '</button></li>' +
      '<li class="p3-mapa-bt sem"><span class="p3-mapa-ic">' + meu('guincho') + '</span><span class="p3-mapa-txt"><b>' + esc(G.item) + '</b>' + P.selo('incompleto', G.texto) + '</span>' +
        '<button type="button" class="pt-botao sec pequeno" data-aviso="Informe de onde vem a energia, o fusível e o local.">' + esc(G.acao) + '</button></li>' +
      '</ul></section></div>';
  } };

  /* 14 · Notificação (tela bloqueada desenhada aqui) */
  telas.t14 = { status: false, html: function () {
    var Lm = D.lembrete;
    return '<div class="p3-bloqueio">' +
      '<div class="p3-bl-rastro" aria-hidden="true"></div>' +
      '<div class="p3-bl-hora"><b>07:40</b><span>Terça-feira<br>1 de dezembro</span></div>' +
      '<button type="button" class="p3-notif" data-ir="t14b">' +
        '<span class="p3-notif-topo">' + P.iconeApp(32) + '<span>' + esc(Lm.notificacaoApp) + '</span><em>' + esc(Lm.notificacaoHora) + '</em></span>' +
        '<b class="p3-notif-tit">' + esc(V.apelido) + '</b><span class="p3-notif-txt">' + esc(D.voz.lembreteNotificacao) + '</span></button>' +
      '<p class="p3-bl-dica">Toque na notificação para abrir</p></div>';
  } };

  /* 14 · passagem: o lembrete aberto */
  telas.t14b = { html: function () {
    var Lm = D.lembrete;
    return cab('Lembrete', Lm.item) +
      '<div class="pt-rola p3-rola">' +
      balao(D.voz.lembrete, 'grande') +
      '<p class="d01-assina p3-assina">' + pneu('') + esc(D.voz.assinatura) + '</p>' +
      '<div class="p3-lemb-carro">' + carro({ acesa: 'admissao', rotulo: 'A picape com a admissão de ar em destaque' }) + '</div>' +
      '<div class="p3-lemb-item">' + P.selo('vencido') + '<p><b>' + esc(Lm.item) + '</b><span>' + esc(Lm.componente) + '</span></p></div>' +
      '<div class="p3-silenciar"><button type="button" class="pt-botao texto pequeno" data-ir="t04" data-aviso="Filtro de ar silenciado.">' + ic('silenciar') + esc(Lm.acoes.silenciar) + '</button><p class="p3-nota">' + esc(Lm.silenciarExplica) + '</p></div>' +
      '</div>' +
      pe('<button type="button" class="pt-botao" data-ir="t05">' + ic('lancar') + esc(Lm.acoes.registrar) + '</button>' +
        '<button type="button" class="pt-botao sec" data-alterna="#f-adiar">' + ic('adiar') + esc(Lm.acoes.adiar) + '</button>') +
      folha('f-adiar', fecharFolha('f-adiar', 'Adiar o lembrete') + '<div class="p3-adiar">' +
        Lm.adiarOpcoes.map(function (o) { return '<button type="button" class="pt-botao sec" data-ir="t04" data-aviso="' + esc('Lembrete adiado: ' + o + '.') + '">' + esc(o) + '</button>'; }).join('') + '</div>');
  } };

  /* 15 · Nova viagem */
  var IC_TERRENO = { 'Água': 'agua', 'Lama': 'lama', 'Areia': 'areia', 'Serra': 'serra', 'Pedra': 'pedra', 'Poeira': 'poeira', 'Asfalto longo': 'asfalto' };
  telas.t15 = { html: function () {
    var Vg = D.viagem;
    return cab('Viagem', 'Nova viagem') +
      '<div class="pt-rola p3-rola">' +
      '<div class="p3-dois p3-viagem-num"><label class="pt-campo"><span>Distância</span><span class="pt-entrada p3-num"><input value="' + esc(Vg.distancia) + '" inputmode="numeric" aria-label="Distância em km"><em>km</em></span></label>' +
      '<label class="pt-campo"><span>Duração</span><span class="pt-entrada p3-num"><input value="' + esc(Vg.dias) + '" inputmode="numeric" aria-label="Dias"><em>dias</em></span></label></div>' +
      '<fieldset class="p3-terrenos"><legend class="p3-sec-tit">Terrenos</legend><div class="p3-terr-grade">' +
      Vg.terrenos.map(function (t) { var on = Vg.terrenosMarcados.indexOf(t) >= 0; return '<button type="button" class="p3-terr' + (on ? ' marcado' : '') + '" data-marca aria-pressed="' + on + '">' + ic(IC_TERRENO[t]) + '<span>' + esc(t) + '</span></button>'; }).join('') +
      '</div></fieldset>' +
      '<section class="p3-card p3-usa"><h2 class="p3-sec-tit">O checklist usa o que o carro tem</h2>' + carro({ rotulo: 'A picape' }) +
      '<p>' + D.upgrades.map(function (u) { return esc(u.nome); }).join(' · ') + '</p></section></div>' +
      pe('<button type="button" class="pt-botao" data-ir="t16">' + ic('check') + esc(Vg.gerar) + '</button>');
  } };

  /* 16 · Checklist pré-expedição */
  function itemChk(it) {
    var meta = it.marcado && it.marcadoPor ? '<em>Marcado por ' + esc(it.marcadoPor) + '</em>' : '<em>Ninguém marcou ainda</em>';
    if (it.tipo === 'lacuna') {
      return '<li class="p3-chk lacuna"><button type="button" class="p3-chk-bt" data-marca aria-pressed="false"><span class="pt-caixa">' + ic('check') + '</span><span class="p3-chk-txt"><b>' + esc(it.texto) + '</b>' + meta + '</span></button>' +
        '<button type="button" class="pt-botao sec pequeno" data-aviso="Informe a data e o km aproximados da última troca.">' + esc(it.acao) + '</button></li>';
    }
    return '<li class="p3-chk"><button type="button" class="p3-chk-bt' + (it.marcado ? ' marcado' : '') + '" data-marca aria-pressed="' + !!it.marcado + '"><span class="pt-caixa">' + ic('check') + '</span>' +
      '<span class="p3-chk-txt">' + (it.seguranca ? '<span class="p3-seg">' + esc(D.checklist.seguranca) + '</span>' : '') + '<b>' + esc(it.texto) + '</b>' + meta + '</span></button></li>';
  }
  function contaChk() { var t = 0, f = 0; D.checklist.blocos.forEach(function (b) { b.itens.forEach(function (i) { t++; if (i.marcado) f++; }); }); return { t: t, f: f }; }
  telas.t16 = { html: function () {
    var Ck = D.checklist, n = contaChk(), Vg = D.viagem;
    return cab(Vg.distancia + ' km · ' + Vg.dias + ' dias · ' + Vg.terrenosMarcados.join(' e '), 'Checklist da viagem') +
      '<div class="pt-rola p3-rola">' +
      cartaoTrilha(D.voz.checklist) +
      '<div class="p3-chk-resumo">' + rastroProgresso(n.t, n.f) + '<p><b>' + esc(Ck.resumo) + '</b><span>' + esc(D.voz.checklistFalta) + '</span></p></div>' +
      Ck.blocos.map(function (b, i) {
        return '<section class="p3-bloco"><h2 class="p3-bloco-tit"><span class="p3-bloco-n">' + (i + 1) + '</span>' + esc(b.titulo) + '<em>' + b.itens.length + (b.itens.length === 1 ? ' item' : ' itens') + '</em></h2>' +
          (b.itens.length ? '<ul>' + b.itens.map(itemChk).join('') + '</ul>' : '<p class="p3-bloco-vazio">' + meu('ok') + esc(b.vazio) + '</p>') + '</section>';
      }).join('') +
      '<section class="p3-card p3-calib"><h2 class="p3-sec-tit">' + ic('documento') + esc(Ck.calibragem.titulo) + '</h2><p>' + esc(Ck.calibragem.texto) + '</p>' +
        '<button type="button" class="pt-botao sec pequeno" data-aviso="Cartão de calibragem aberto: anote as suas pressões.">Abrir o cartão</button></section>' +
      '<p class="p3-nota">' + ic('info') + esc(Ck.regraFixa) + '</p>' +
      '<button type="button" class="pt-botao texto" data-ir="t19">Ver como fica no plano gratuito</button>' +
      '</div>' +
      pe('<button type="button" class="pt-botao" data-ir="t17">' + ic('bandeira') + 'Voltei da viagem</button>');
  } };

  /* 17 · Volta da viagem */
  telas.t17 = { html: function () {
    var Vo = D.volta, r = Vo.revisoes[0];
    return cab('Viagem', 'Volta da viagem') +
      '<div class="pt-rola p3-rola">' +
      '<fieldset class="p3-ocorr"><legend class="p3-perg-grande">' + esc(Vo.pergunta) + '</legend><div class="p3-chips">' +
      Vo.ocorrencias.map(function (o) { var on = Vo.marcadas.indexOf(o) >= 0; return '<button type="button" class="pt-chip' + (on ? ' marcado' : '') + '" data-marca aria-pressed="' + on + '">' + (on ? ic('check') : '') + esc(o) + '</button>'; }).join('') +
      '</div></fieldset>' +
      '<label class="pt-campo"><span>' + esc(Vo.kmChegadaRotulo) + '</span><input class="pt-entrada" inputmode="numeric" placeholder="O que o hodômetro mostra"></label>' +
      '<section><h2 class="p3-sec-tit">' + esc(Vo.revisoesTitulo) + ' · ' + Vo.revisoes.length + '</h2>' +
      '<article class="p3-card p3-revisao">' + carro({ acesa: 'diferenciais', rotulo: 'A picape com os dois diferenciais em destaque' }) +
        '<p><b>' + esc(r.texto) + '</b><span>' + esc(r.motivo) + '</span></p>' + P.selo('breve', r.prazo) + '</article>' +
      '<p class="p3-nota">' + esc(Vo.explica) + '</p></section></div>' +
      pe('<button type="button" class="pt-botao" data-ir="t04" data-aviso="Viagem salva. ' + Vo.revisoes.length + ' revisão criada.">Salvar</button>');
  } };

  /* 18 · Transferência (tom neutro) */
  telas.t18 = { html: function () {
    var Tr = D.transferencia;
    return cab('Conta', Tr.titulo) +
      '<div class="pt-rola p3-rola">' +
      '<div class="p3-transf-de">' + carro({ rotulo: 'A picape' }) + '<p>' + esc(V.tipo) + ' · ' + esc(V.placa) + '<b>Para: ' + esc(Tr.para) + '</b></p></div>' +
      '<label class="pt-campo"><span>' + esc(Tr.campos[0]) + '</span><input class="pt-entrada" type="email" value="' + esc(Tr.email) + '"></label>' +
      '<div class="p3-dois"><label class="pt-campo"><span>' + esc(Tr.campos[1]) + '</span><input class="pt-entrada" placeholder="dd/mm/aaaa"></label>' +
      '<label class="pt-campo"><span>' + esc(Tr.campos[2]) + '</span><input class="pt-entrada" inputmode="numeric" placeholder="km"></label></div>' +
      '<section class="p3-previa"><div class="p3-vai"><h2 class="p3-sec-tit">' + ic('check') + 'Vai para a ' + esc(Tr.para) + '</h2><ul>' + Tr.vai.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="p3-fica"><h2 class="p3-sec-tit">' + ic('cadeado') + 'Fica com você</h2><ul>' + Tr.fica.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></section>' +
      '<button type="button" class="p3-chave" data-marca aria-pressed="false"><span class="p3-chave-txt"><b>' + esc(Tr.opcaoNotas) + '</b><em>Desligado: as notas fiscais ficam com você</em></span><span class="p3-chave-trilho" aria-hidden="true"><span></span></span></button>' +
      '<button type="button" class="p3-linha-bt solta" data-aviso="Escolha cada foto que vai junto.">' + ic('foto') + '<span><b>' + esc(Tr.fotos) + '</b><em>Nenhuma foto escolhida</em></span>' + ic('avancar') + '</button>' +
      '<p class="p3-nota">' + esc(Tr.prazos) + '</p></div>' +
      pe('<button type="button" class="pt-botao" data-aviso="' + esc('Convite enviado à ' + Tr.para + '.') + '">' + ic('enviar') + esc(Tr.enviar) + '</button>');
  } };

  /* 19 · Oferta do plano pago, dentro do checklist (tom neutro) */
  telas.t19 = { html: function () {
    var O = D.oferta, Ck = D.checklist, n = contaChk();
    var visiveis = { viagem: true };
    var fundo = Ck.blocos.map(function (b) {
      var vis = b.itens.filter(function (i) { return visiveis[b.id] || i.seguranca; });
      var ocultos = b.itens.length - vis.length;
      return '<section class="p3-bloco mini"><h2 class="p3-bloco-tit">' + esc(b.titulo) + '<em>' + b.itens.length + '</em></h2>' +
        vis.map(function (i) { return '<p class="p3-bl-item">' + esc(i.texto) + '</p>'; }).join('') +
        (ocultos ? '<p class="p3-bl-oculto">' + ic('cadeado') + ocultos + (ocultos === 1 ? ' item' : ' itens') + ' com detalhe no plano pago</p>' : '') + '</section>';
    }).join('');
    return cab(O.contexto, 'Checklist da viagem') +
      '<div class="pt-rola p3-rola p3-oferta-fundo">' + '<p class="p3-nota"><b>' + esc(Ck.resumo) + '</b></p>' + fundo + '</div>' +
      '<div class="p3-fw aberto" id="f-oferta"><div class="pt-veu aberto p3-veu-leve"></div><div class="pt-folha aberto p3-folha p3-oferta" role="dialog" aria-label="Plano pago">' +
        '<div class="p3-oferta-rola"><h2 class="p3-oferta-tit">Checklist completo no plano pago</h2>' +
        '<p class="p3-nota">' + ic('cadeado') + esc(O.ocultos) + '</p>' +
        '<div class="p3-planos"><div class="p3-plano"><span>' + esc(O.anual.rotulo) + '</span><b>' + esc(O.anual.preco) + '</b><em>' + esc(O.anual.faixa) + '</em></div>' +
        '<div class="p3-plano"><span>' + esc(O.passe.rotulo) + '</span><b>' + esc(O.passe.preco) + '</b><em>' + esc(O.passe.explica) + '</em></div></div>' +
        '<h3 class="p3-sec-tit">O que o plano libera</h3>' +
        '<ul class="p3-libera">' + O.libera.map(function (l) { return '<li>' + ic('check') + esc(l) + '</li>'; }).join('') + '</ul>' +
        '<p class="p3-folha-txt">' + esc(O.gratis) + '</p>' +
        '<p class="p3-nota">' + esc(O.teste) + ' ' + esc(O.saidaExplica) + '</p></div>' +
        '<div class="p3-oferta-bts"><button type="button" class="pt-botao" data-aviso="O teste de 30 dias começaria aqui, sem cartão.">Testar 30 dias, sem cartão</button>' +
        '<button type="button" class="pt-botao sec" data-ir="t16">' + esc(O.saida) + '</button></div></div></div>';
  } };

  /* ---------- web: 20, 21, 22 (tom neutro, fundo branco) ---------- */
  function webTopo(acao) {
    return '<header class="p3w-topo"><span class="p3w-logo">' + P.marca('logoHEscuro', '', 'Diário da Bruta') + '</span>' + (acao || '') + '</header>';
  }

  /* 20 · Página da oficina */
  telas.t20 = { web: true, html: function () {
    var O = D.oficina;
    var vals = [O.nomeOficina, '', '', ''];
    return '<div class="p3w">' + webTopo() +
      '<main class="p3w-oficina"><div class="p3w-col">' +
      '<p class="p3w-rot">' + esc(O.titulo) + '</p><h1 class="p3w-h1">' + esc(O.pedido) + '</h1>' +
      '<section class="p3w-servico"><div class="p3w-serv-carro">' + P.marca('picape-cinza', '', 'Picape genérica') + '</div>' +
        '<dl><div><dt>Veículo</dt><dd>' + esc(O.veiculo) + '</dd></div><div><dt>Data</dt><dd>' + esc(O.data) + '</dd></div><div><dt>Km</dt><dd>' + esc(O.km) + '</dd></div></dl>' +
        '<h2>Serviço a confirmar</h2><ul>' + O.itens.map(function (i) { return '<li>' + ic('check') + esc(i) + '</li>'; }).join('') + '</ul></section>' +
      '<p class="p3w-nota">' + ic('olhoFechado') + esc(O.naoVe) + '</p></div>' +
      '<div class="p3w-col p3w-form"><h2>Dados da oficina</h2>' +
      O.campos.map(function (cpo, i) { return '<label class="p3w-campo"><span>' + esc(cpo) + '</span><input value="' + esc(vals[i]) + '"></label>'; }).join('') +
      '<p class="p3w-aviso">' + ic('info') + esc(O.aviso) + '</p>' +
      '<button type="button" class="p3w-bt" data-aviso="Serviço confirmado. Obrigado.">' + ic('check') + esc(O.confirmar) + '</button>' +
      '<button type="button" class="p3w-bt sec" data-aviso="Registrado: a oficina não reconhece este serviço.">' + esc(O.naoReconheco) + '</button>' +
      '<p class="p3w-nota">' + esc(O.validade) + '</p><p class="p3w-nota">' + esc(O.remocao) + '</p></div></main></div>';
  } };

  /* 21 · Relatório de venda */
  telas.t21 = { web: true, html: function () {
    var R = D.relatorio;
    return '<div class="p3w p3w-rel">' +
      '<section class="p3w-capa"><span class="p3w-capa-logo">' + P.marca('logoH', '', 'Diário da Bruta') + '</span>' +
        '<h1>' + esc(R.titulo) + '</h1><p class="p3w-capa-carro">' + esc(R.carro) + '</p>' +
        P.marca('picape-cinza', 'p3w-capa-picape', 'Picape genérica, de perfil') +
        '<div class="p3w-capa-num"><p><b>' + esc(R.placa) + '</b><span>Placa</span></p><p><b>' + esc(V.km) + '<small> km</small></b><span>' + esc(V.kmRotulo) + '</span></p></div>' +
        '<p class="p3w-nota">' + esc(R.geradoPor) + '</p></section>' +
      '<div class="p3w-rel-corpo">' +
      '<section class="p3w-bloco"><h2>Ficha do carro</h2><p class="p3w-sub">' + esc(R.upgradesTexto) + '</p><ul class="p3w-ups">' +
        D.upgrades.map(function (u) { return '<li><b>' + esc(u.nome) + '</b><span>' + esc(u.ficha) + ' · ' + esc(u.detalhe) + '</span></li>'; }).join('') + '</ul></section>' +
      '<section class="p3w-bloco"><h2>Histórico</h2><ol class="p3w-hist">' +
        R.historico.map(function (h) {
          return '<li><div class="p3w-hist-data"><b>' + esc(h.data) + '</b><span>' + (h.km ? esc(h.km) + ' km' : 'km não informado') + '</span></div>' +
            '<div class="p3w-hist-txt"><b>' + esc(h.item) + '</b><span>' + esc(h.detalhe) + '</span>' + (h.incompleto ? '<span class="p3w-inc">' + esc(h.incompleto) + '</span>' : '') +
            (h.criado ? '<span class="p3w-criado">' + esc(h.criado) + '</span>' : '') + P.evidencia(h.evidencia) + '</div></li>';
        }).join('') + '</ol></section>' +
      '<section class="p3w-bloco"><h2>Resumo por nível de evidência</h2><div class="p3w-resumo">' +
        R.resumo.map(function (r) { return '<div><b>' + r.n + '</b>' + P.evidencia(r.nivel) + '<span>' + esc(D.evidencia[r.nivel].explica) + '</span></div>'; }).join('') + '</div>' +
        '<ul class="p3w-extra">' + R.resumoExtra.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section>' +
      '<section class="p3w-bloco p3w-limite"><h2>' + esc(R.limiteTitulo) + '</h2><p>' + esc(R.limite) + '</p></section>' +
      '<p class="p3w-nota">' + ic('cadeado') + esc(R.validade) + '</p></div></div>';
  } };

  /* 22 · Página inicial do site */
  telas.t22 = { web: true, html: function () {
    var S = D.site;
    var icones = ['sino', 'camera', 'fusivel', 'check'];
    return '<div class="p3w p3w-site">' +
      webTopo('<nav class="p3w-menu">' + S.menu.map(function (m) { return '<a href="#t22">' + esc(m) + '</a>'; }).join('') + '<button type="button" class="p3w-baixar" data-aviso="Em breve nas lojas.">' + esc(S.baixar) + '</button></nav>') +
      '<section class="p3w-hero"><div class="p3w-hero-txt"><p class="p3w-rot">' + esc(S.titulo) + '</p><h1 class="p3w-h1 grande">' + esc(S.oQue) + '</h1><p class="p3w-sub">' + esc(S.paraQuem) + '</p>' +
        '<button type="button" class="p3w-bt" data-aviso="Em breve nas lojas.">' + esc(S.baixar) + '</button><p class="p3w-nota">' + esc(S.baixarExplica) + '</p></div>' +
        '<div class="p3w-hero-carro">' + carro({ rotulo: 'Uma picape 4x4 genérica, de perfil' }) +
          '<span class="p3w-et e1">' + est('e-vencido') + 'Filtro de ar</span><span class="p3w-et e2">' + ic('fusivel') + 'Fusível 15 A</span><span class="p3w-et e3">' + est('e-breve') + 'Óleo do motor</span>' +
          '<div class="d01-trilha" aria-hidden="true"></div></div></section>' +
      '<section class="p3w-pontos">' + S.pontos.map(function (p, i) { return '<article>' + ic(icones[i]) + '<h2>' + esc(p.titulo) + '</h2><p>' + esc(p.texto) + '</p></article>'; }).join('') + '</section>' +
      '<section class="p3w-gratis"><p>' + esc(S.gratis) + '</p><button type="button" class="p3w-bt laranja" data-aviso="Em breve nas lojas.">' + esc(S.baixar) + '</button></section>' +
      '<footer class="p3w-pe">' + P.marca('simbolo', 'p3w-pe-simbolo') + '<nav>' + S.rodape.map(function (r) { return '<a href="#t22">' + esc(r) + '</a>'; }).join('') + '</nav><p>' + esc(S.endereco) + '</p></footer></div>';
  } };

  /* ---------- estados ---------- */
  telas.e1 = { html: function () {
    var E = D.estadosTela.vazia;
    return '<header class="p3-topo simples"><div class="p3-topo-txt"><p class="p3-nome">Garagem</p><p class="p3-placa">' + esc(D.dono.nome) + '</p></div></header>' +
      '<div class="pt-rola p3-rola p3-vazia">' + carro({ vazio: true, rotulo: 'Contorno tracejado de uma picape: a vaga vazia' }) +
      '<div class="d01-trilha cinza" aria-hidden="true"></div>' +
      '<h1 class="p3-vazia-tit">' + esc(E.titulo) + '</h1><p class="p3-vazia-txt">' + esc(E.texto) + '</p></div>' +
      pe('<button type="button" class="pt-botao" data-ir="t02">' + ic('mais') + esc(E.acao) + '</button>');
  } };
  telas.e2 = { semSinal: true, html: function (c) { return inicio(c, true); } };
  telas.e3 = { html: function () {
    var E = D.estadosTela.erroFoto;
    return cab('Foto da nota', E.titulo, { fechar: true }) +
      '<div class="pt-rola p3-rola p3-erro">' +
      '<div class="p3-erro-foto">' + P.foto('notaIlegivel', 'A foto da nota, ilegível') + '</div>' +
      '<p class="p3-erro-txt">' + ic('aviso') + '<span>' + esc(E.texto) + '</span></p></div>' +
      pe('<button type="button" class="pt-botao" data-ir="t05">' + ic('teclado') + esc(E.acao) + '</button>' +
        '<button type="button" class="pt-botao sec" data-ir="t05c">' + ic('camera') + esc(E.outra) + '</button>');
  } };

  P.prototipo({
    id: 'p3', numero: 3, nome: 'O carro', arquivo: 'p3-o-carro.html',
    ideia: 'A tela inicial é o próprio veículo, de perfil: toca-se no componente (motor, admissão, caçamba, eixos, rodas) para ver o estado e lançar ali mesmo.',
    nav: 'Barra inferior com Carro, Histórico, Viagem e Conta, e Lançar no centro, no polegar. Cada peça do desenho abre a sua folha; o diferencial vai direto à página dele.',
    caminhos: [
      { id: 'foto', titulo: 'Lançar por foto da nota', fim: 't09', passos: [
        { tela: 't04', alvo: '[data-caminho="lancar"]', explica: 'Toque em Lançar, no centro da barra' },
        { tela: 't05', alvo: '[data-caminho="foto"]', explica: 'Toque em Foto da nota' },
        { tela: 't05c', alvo: '[data-caminho="disparar"]', explica: 'Tire a foto' },
        { tela: 't08', alvo: '[data-caminho="confirmar"]', explica: 'Confira e toque em Confirmar e salvar' } ] },
      { id: 'mao', titulo: 'Lançar à mão', fim: 't11', passos: [
        { tela: 't04', alvo: '[data-caminho="lancar"]', explica: 'Toque em Lançar, no centro da barra' },
        { tela: 't05', alvo: '[data-caminho="sugestao"]', explica: 'Toque na sugestão Óleo do diferencial' },
        { tela: 't06', alvo: '[data-caminho="depois"]', explica: 'Toque em Completar depois' } ] },
      { id: 'peca', titulo: 'Lançar pela peça do carro', fim: 't11', passos: [
        { tela: 't04', alvo: '[data-caminho="diferencial"]', explica: 'Toque no Diferencial, no desenho do carro' },
        { tela: 't11', alvo: '[data-caminho="lancar-aqui"]', explica: 'Toque em Lançar neste componente' },
        { tela: 't06', alvo: '[data-caminho="depois"]', explica: 'Toque em Completar depois' } ] }
    ],
    telas: telas,
    extras: [ { id: 't05c', nome: 'Câmera' }, { id: 't05v', nome: 'Voz' }, { id: 't14b', nome: 'Lembrete aberto' } ]
  });

})();
