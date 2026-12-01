/* Direção 05 · Curva de Nível. Monta as telas que se repetem (tela inicial em claro e escuro, e as três formas do IDT-09).
   Preenche os elementos com data-d05="inicio"; data-modo = claro | escuro; data-forma = a | o | apelido. */
(function () {
  function u(id, cls, vb) { return '<svg class="' + cls + '" viewBox="' + (vb || '0 0 24 24') + '" aria-hidden="true" focusable="false"><use href="#d05-' + id + '"/></svg>'; }

  function inicio(modo, chave) {
    var f = Identidade.TEXTOS.formas.filter(function (x) { return x.chave === chave; })[0];
    return '<div class="d05-app t-' + modo + '">' +
      '<div class="d05-topo">' +
        '<svg class="d05-topo-curvas" viewBox="160 560 700 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><use href="#d05-curvas" width="1024" height="1024"/></svg>' +
        '<div class="d05-status"><span>9:41</span><span>4G ▮▮▮</span></div>' +
        '<p class="d05-nome">' + f.nome + '</p>' +
        '<p class="d05-pronta">' + f.pronta + '</p>' +
        '<p class="d05-odo"><span>Odômetro</span><b>126.450<small> km</small></b></p>' +
      '</div>' +
      '<article class="d05-alerta">' +
        '<p class="d05-selo">' + u('e-vencido', 'd05-ic') + 'Vencido</p>' +
        '<p class="d05-alerta-item">Diferencial traseiro</p>' +
        '<p class="d05-alerta-voz">' + Identidade.TEXTOS.lembrete + '</p>' +
        '<span class="d05-botao">Registrar serviço</span>' +
      '</article>' +
      '<ul class="d05-lista">' +
        '<li class="breve">' + u('e-breve', 'd05-ic') + '<span><b>Óleo do motor</b><em>Vence em breve · faltam 1.200 km</em></span></li>' +
        '<li class="dia">' + u('e-dia', 'd05-ic') + '<span><b>Pneus</b><em>Em dia</em></span></li>' +
        '<li class="inc">' + u('e-incompleto', 'd05-ic') + '<span><b>Lift</b><em>Incompleto · falta anotar a altura</em></span></li>' +
      '</ul>' +
      '<div class="d05-rota">' + u('bussola', 'd05-rota-ic') + '<p><span>Anotação de rota</span>' + Identidade.TEXTOS.checklist + '</p></div>' +
      '</div>';
  }

  window.D05 = {
    montar: function () {
      document.querySelectorAll('[data-d05="inicio"]').forEach(function (n) {
        n.innerHTML = inicio(n.getAttribute('data-modo') || 'claro', n.getAttribute('data-forma') || 'a');
      });
    }
  };
})();
