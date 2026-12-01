/* Direção 04 · Bruta de Frente. Monta as telas que se repetem (tela inicial em claro e escuro, e as três formas do IDT-09).
   Preenche os elementos com data-d04="inicio"; data-modo = claro | escuro; data-forma = a | o | apelido. */
(function () {
  function u(id, cls, vb) { return '<svg class="' + cls + '" viewBox="' + (vb || '0 0 24 24') + '" aria-hidden="true" focusable="false"><use href="#d04-' + id + '"/></svg>'; }

  function inicio(modo, chave) {
    var f = Identidade.TEXTOS.formas.filter(function (x) { return x.chave === chave; })[0];
    return '<div class="d04-app t-' + modo + '">' +
      '<div class="d04-topo">' +
        '<div class="d04-status"><span>9:41</span><span>4G ▮▮▮</span></div>' +
        '<p class="d04-nome">' + f.nome + '</p>' +
        '<p class="d04-pronta">' + f.pronta + '</p>' +
        '<p class="d04-odo"><b>126.450</b> km</p>' +
      '</div>' +
      '<article class="d04-alerta">' +
        u('alerta', 'd04-alerta-cara', '0 0 240 240') +
        '<div class="d04-alerta-corpo">' +
          '<p class="d04-selo">' + u('e-vencido', 'd04-ic') + 'Vencido</p>' +
          '<p class="d04-alerta-voz">' + Identidade.TEXTOS.lembrete + '</p>' +
          '<span class="d04-botao">Registrar serviço</span>' +
        '</div>' +
      '</article>' +
      '<ul class="d04-lista">' +
        '<li class="breve">' + u('e-breve', 'd04-ic') + '<span><b>Óleo do motor</b><em>Vence em breve · faltam 1.200 km</em></span></li>' +
        '<li class="dia">' + u('e-dia', 'd04-ic') + '<span><b>Pneus</b><em>Em dia</em></span></li>' +
        '<li class="inc">' + u('e-incompleto', 'd04-ic') + '<span><b>Lift</b><em>Incompleto · falta anotar a altura</em></span></li>' +
      '</ul>' +
      '<p class="d04-check"><span>' + Identidade.TEXTOS.checklist + '</span><i aria-hidden="true">›</i></p>' +
      '</div>';
  }

  window.D04 = {
    montar: function () {
      document.querySelectorAll('[data-d04="inicio"]').forEach(function (n) {
        n.innerHTML = inicio(n.getAttribute('data-modo') || 'claro', n.getAttribute('data-forma') || 'a');
      });
    }
  };
})();
