// CÓDIGO DE PROVA da B3f (DEF-03, PLT-07). Não integrar no ramo principal.
//
// A página lê o código do fragmento do endereço (depois do #), que o navegador nunca envia
// ao servidor da página, e o manda às funções no corpo da chamada (spec, seção 11).
// Sem conta, sem cookie, sem nada de terceiros.
'use strict';

// Endereço das funções, posto pelo servidor da página.
const API = '__API__';

// Lê e tira o código da barra de endereço e do histórico do navegador.
const code = location.hash.slice(1);
history.replaceState(null, '', location.pathname);

const TEXTOS = {
  carregando: 'Carregando...',
  pendente: 'Confira o serviço abaixo e responda.',
  respondido: 'Este pedido já foi respondido. Obrigado.',
  gravado: 'Resposta registrada. Obrigado.',
  not_found: 'Este link não é válido ou foi encerrado.',
  expired: 'Este link venceu.',
  conflict_state: 'Este pedido já foi respondido.',
  invalid: 'Preencha o nome e o telefone da oficina para confirmar.',
  rate_limited: 'Muitas tentativas. Tente de novo mais tarde.',
  falha: 'Não foi possível falar com o servidor. Tente de novo.',
};

const $ = (id) => document.getElementById(id);
const estado = (texto) => {
  $('estado').textContent = texto;
};

async function chamar(funcao, corpo) {
  try {
    const resposta = await fetch(`${API}/functions/v1/${funcao}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(corpo),
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      cache: 'no-store',
    });
    const dados = await resposta.json();
    return resposta.ok ? { dados } : { erro: dados.error ?? 'falha' };
  } catch {
    return { erro: 'falha' };
  }
}

async function responder(answer) {
  const corpo = {
    code,
    answer,
    shop_name: $('nome').value,
    shop_phone: $('telefone').value,
    shop_cnpj: $('cnpj').value,
    note: $('observacao').value,
  };
  $('confirmar').disabled = true;
  $('nao-reconheco').disabled = true;
  const { erro } = await chamar('shop_link_answer', corpo);
  if (erro) {
    estado(TEXTOS[erro] ?? TEXTOS.falha);
    if (erro === 'invalid' || erro === 'falha') {
      $('confirmar').disabled = false;
      $('nao-reconheco').disabled = false;
    } else {
      $('pedido').hidden = true;
    }
    return;
  }
  $('pedido').hidden = true;
  estado(TEXTOS.gravado);
}

async function abrir() {
  if (!code) {
    estado(TEXTOS.not_found);
    return;
  }
  const { dados, erro } = await chamar('shop_link_view', { code });
  if (erro) {
    estado(TEXTOS[erro] ?? TEXTOS.falha);
    return;
  }
  if (dados.answered) {
    estado(TEXTOS.respondido);
    return;
  }
  const lista = $('itens');
  for (const item of dados.items) {
    const li = document.createElement('li');
    li.textContent = item.item_text;
    lista.append(li);
  }
  $('pedido').hidden = false;
  estado(TEXTOS.pendente);
  $('confirmar').addEventListener('click', () => responder('confirm'));
  $('nao-reconheco').addEventListener('click', () => responder('not_recognized'));
}

abrir();
