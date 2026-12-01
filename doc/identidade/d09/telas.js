/* Direção 09 · Painel. Monta as telas que se repetem (tela inicial em claro e escuro, e as três formas do IDT-09).
   Preenche os elementos com data-d09="inicio"; data-modo = claro | escuro; data-forma = a | o | apelido.
   Também monta o odômetro em casinhas onde houver data-d09="odometro" (data-valor = algarismos). */
(function () {
  function u(id, cls) { return '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#d09-' + id + '"/></svg>'; }

  function odometro(valor) {
    var h = '<span class="d09-casas" role="img" aria-label="' + valor.slice(0, -3) + '.' + valor.slice(-3) + ' km">';
    valor.split('').forEach(function (d, i) {
      h += '<i aria-hidden="true"' + (i === valor.length - 1 ? ' class="gira"' : '') + '>' + d + '</i>';
      if (i === valor.length - 4) h += '<b aria-hidden="true">.</b>';
    });
    return h + '<em aria-hidden="true">km</em></span>';
  }

  function inicio(modo, chave) {
    var f = Identidade.TEXTOS.formas.filter(function (x) { return x.chave === chave; })[0];
    return '<div class="d09-app t-' + modo + '">' +
      '<div class="d09-status"><span>9:41</span><span>4G ▮▮▮</span></div>' +
      '<header class="d09-topo"><p class="d09-nome">' + f.nome + '</p><p class="d09-pronta">' + f.pronta + '</p></header>' +
      '<div class="d09-odo"><span class="d09-odo-rot">Odômetro</span>' + odometro('126450') + '</div>' +
      '<div class="d09-visor vencido">' + u('espia', 'd09-espia') +
        '<div><p class="d09-visor-rot">' + u('e-vencido', 'd09-ic') + 'Vencido · diferencial traseiro</p>' +
        '<p class="d09-visor-msg">' + Identidade.TEXTOS.lembrete + '</p></div></div>' +
      '<span class="d09-botao">Registrar serviço</span>' +
      '<ul class="d09-lista">' +
        '<li class="breve">' + u('e-breve', 'd09-ic') + '<b>Óleo do motor</b><em>Vence em breve<small>faltam 1.200 km</small></em></li>' +
        '<li class="dia">' + u('e-dia', 'd09-ic') + '<b>Pneus</b><em>Em dia</em></li>' +
        '<li class="inc">' + u('e-incompleto', 'd09-ic') + '<b>Lift</b><em>Incompleto<small>falta anotar a altura</small></em></li>' +
      '</ul>' +
      '<div class="d09-visor check"><p class="d09-visor-msg">' + Identidade.TEXTOS.checklist + '</p><p class="d09-assina">— ' + f.curto + '</p></div>' +
      '</div>';
  }

  window.D09 = {
    odometro: odometro,
    montar: function () {
      document.querySelectorAll('[data-d09="inicio"]').forEach(function (n) {
        n.innerHTML = inicio(n.getAttribute('data-modo') || 'claro', n.getAttribute('data-forma') || 'a');
      });
      document.querySelectorAll('[data-d09="odometro"]').forEach(function (n) {
        n.innerHTML = odometro(n.getAttribute('data-valor'));
      });
    }
  };
})();
