/* Direção 01 · Rastro. Monta as telas que se repetem (tela inicial em claro e escuro, e as três formas do IDT-09).
   Preenche os elementos com data-d01="inicio"; data-modo = claro | escuro; data-forma = a | o | apelido. */
(function () {
  function u(id, cls) { return '<svg class="' + cls + '" aria-hidden="true" focusable="false"><use href="#d01-' + id + '"/></svg>'; }

  function inicio(modo, chave) {
    var f = Identidade.TEXTOS.formas.filter(function (x) { return x.chave === chave; })[0];
    return '<div class="d01-app t-' + modo + '">' +
      '<div class="d01-status"><span>9:41</span><span>4G ▮▮▮</span></div>' +
      '<header class="d01-topo">' + u('pneu', 'd01-topo-pneu') +
        '<div><p class="d01-nome">' + f.nome + '</p><p class="d01-pronta">' + f.pronta + '</p></div></header>' +
      '<div class="d01-odo"><span>Odômetro</span><b>126.450<small> km</small></b></div>' +
      '<div class="d01-trilha" aria-hidden="true"></div>' +
      '<article class="d01-alerta">' +
        '<p class="d01-selo-cheio">' + u('e-vencido', 'd01-ic') + 'Vencido</p>' +
        '<p class="d01-alerta-voz">' + Identidade.TEXTOS.lembrete + '</p>' +
        '<p class="d01-alerta-item">Diferencial traseiro</p>' +
        '<span class="d01-botao">Registrar serviço</span>' +
      '</article>' +
      '<ul class="d01-lista">' +
        '<li class="breve">' + u('e-breve', 'd01-ic') + '<span><b>Óleo do motor</b><em>Vence em breve · faltam 1.200 km</em></span></li>' +
        '<li class="dia">' + u('e-dia', 'd01-ic') + '<span><b>Pneus</b><em>Em dia</em></span></li>' +
        '<li class="inc">' + u('e-incompleto', 'd01-ic') + '<span><b>Lift</b><em>Incompleto · falta anotar a altura</em></span></li>' +
      '</ul>' +
      '<p class="d01-check">' + Identidade.TEXTOS.checklist + '<span aria-hidden="true">→</span></p>' +
      '</div>';
  }

  window.D01 = {
    montar: function () {
      document.querySelectorAll('[data-d01="inicio"]').forEach(function (n) {
        n.innerHTML = inicio(n.getAttribute('data-modo') || 'claro', n.getAttribute('data-forma') || 'a');
      });
    }
  };
})();
