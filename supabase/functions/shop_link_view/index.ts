// CÓDIGO DE PROVA da B3f (DEF-03, OFI-02, PLT-07). Não integrar no ramo principal.
//
// `shop_link_view` (pública, spec, seção 8.3): a página da oficina lê o que vai confirmar.
// O código chega no corpo da chamada, nunca no endereço. A leitura não consome o uso (8.4).
// Link revogado responde `not_found`: quem tem o código não fica sabendo que houve link.
// Já respondido: devolve só que está respondido, sem o conteúdo da resposta.
import { error, LINK_CODE, linkAttemptAllowed, ok, readJson, serve, sha256Hex, transaction } from '../_prova/comum.ts';

serve(async (request) => {
  const body = await readJson(request);
  if (body instanceof Response) return body;
  if (!(await linkAttemptAllowed(request))) return error('rate_limited');
  const { code } = body;
  if (typeof code !== 'string' || !LINK_CODE.test(code)) return error('not_found');
  const tokenHash = await sha256Hex(code);

  const row = await transaction(async (tx) => {
    const rows = await tx`
      select status, expires_at <= now() as vencido, prova_item_text
      from public.shop_confirmation
      where token_hash = ${tokenHash}`;
    return rows[0] ?? null;
  });

  if (row === null || row.status === 'revoked') return error('not_found');
  if (row.status === 'expired' || (row.status === 'pending' && row.vencido)) return error('expired');
  if (row.status !== 'pending') return ok({ answered: true });
  return ok({ answered: false, items: [{ item_text: row.prova_item_text }] });
});
