// CÓDIGO DE PROVA da B3f (PLT-07). Não integrar no ramo principal.
//
// Envia um e-mail de teste pela interface única, para provar o fornecedor configurado.
// Exige sessão. O destino é o e-mail da própria conta, ou `EMAIL_TEST_TO`, posto no servidor
// pelo responsável: a função nunca envia para um endereço vindo da chamada.
import { accountOf, error, ok, readJson, serve, transaction } from '../_prova/comum.ts';
import { sendEmail } from '../_prova/email.ts';

serve(async (request) => {
  const body = await readJson(request);
  if (body instanceof Response) return body;
  const account = await accountOf(request);
  if (!account) return error('unauthenticated');

  const to = Deno.env.get('EMAIL_TEST_TO') ||
    (await transaction(async (tx) => (await tx`select email from public.profile where id = ${account}`)[0]?.email));
  if (!to) return error('not_found');

  const sent = await sendEmail({
    to,
    subject: 'Diário da Bruta: e-mail de teste',
    text: 'Este é um e-mail de teste do Diário da Bruta. Nenhuma ação é necessária.\n',
    tag: 'prova_email',
  });
  return ok({ provider: sent.provider, id: sent.id });
});
