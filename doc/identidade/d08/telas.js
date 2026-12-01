/* Direção 08 · Rabisco na Margem. Monta as telas que se repetem (tela inicial em claro e escuro, e as três formas do IDT-09).
   Preenche os elementos com data-d08="inicio"; data-modo = claro | escuro; data-forma = a | o | apelido. */
(function () {
  function u(id, cls, vb) { return '<svg class="' + cls + '" viewBox="' + (vb || '0 0 24 24') + '" aria-hidden="true" focusable="false"><use href="#d08-' + id + '"/></svg>'; }

  function inicio(modo, chave) {
    var f = Identidade.TEXTOS.formas.filter(function (x) { return x.chave === chave; })[0];
    return '<div class="d08-app d08-pagina t-' + modo + '">' +
      '<div class="d08-status"><span>9:41</span><span>4G ▮▮▮</span></div>' +
      '<header class="d08-topo">' + u(modo === 'escuro' ? 'alerta-mini-claro' : 'alerta-mini', 'd08-topo-cara', '0 0 240 240') +
        '<div><p class="d08-nome">' + f.nome + '</p><p class="d08-pronta">' + f.pronta + '</p></div></header>' +
      '<p class="d08-odo"><span>Odômetro</span><b><mark>126.450</mark> km</b></p>' +
      '<article class="d08-alerta">' +
        '<p class="d08-selo">' + u('e-vencido', 'd08-ic') + 'Vencido</p>' +
        '<p class="d08-alerta-voz">' + Identidade.TEXTOS.lembrete + '</p>' +
        '<p class="d08-alerta-pe"><span class="d08-alerta-item">Diferencial traseiro</span><span class="d08-botao">Registrar serviço</span></p>' +
      '</article>' +
      '<ul class="d08-lista">' +
        '<li class="breve">' + u('e-breve', 'd08-ic') + '<span><b>Óleo do motor</b><em>Vence em breve · faltam 1.200 km</em></span></li>' +
        '<li class="dia">' + u('e-dia', 'd08-ic') + '<span><b>Pneus</b><em>Em dia</em></span></li>' +
        '<li class="inc">' + u('e-incompleto', 'd08-ic') + '<span><b>Lift</b><em>Incompleto · falta anotar a altura</em></span></li>' +
      '</ul>' +
      '<p class="d08-nota">' + u('seta', 'd08-nota-seta', '0 0 30 24') + '<span>' + Identidade.TEXTOS.checklist + '</span></p>' +
      '</div>';
  }

  window.D08 = {
    montar: function () {
      document.querySelectorAll('[data-d08="inicio"]').forEach(function (n) {
        n.innerHTML = inicio(n.getAttribute('data-modo') || 'claro', n.getAttribute('data-forma') || 'a');
      });
    }
  };
})();
