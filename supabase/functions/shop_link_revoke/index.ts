// CÓDIGO DE PROVA da B3f (DEF-03). Não integrar no ramo principal.
//
// `shop_link_revoke` (spec, seção 8.3): o dono encerra o link. Na prova, "dono" é quem criou.
import { accountOf, error, ok, readJson, serve, transaction, UUID } from '../_prova/comum.ts';

serve(async (request) => {
  const body = await readJson(request);
  if (body instanceof Response) return body;
  const account = await accountOf(request);
  if (!account) return error('unauthenticated');
  const { confirmation_id } = body;
  if (typeof confirmation_id !== 'string' || !UUID.test(confirmation_id)) return error('invalid');

  const outcome = await transaction(async (tx) => {
    const rows = await tx`
      select created_by, status from public.shop_confirmation
      where id = ${confirmation_id}
      for update`;
    if (rows.length === 0) return 'not_found';
    if (rows[0].created_by !== account) return 'not_allowed';
    if (rows[0].status !== 'pending') return 'conflict_state';
    await tx`
      update public.shop_confirmation
      set status = 'revoked', updated_at = now()
      where id = ${confirmation_id}`;
    return 'revoked';
  });

  return outcome === 'revoked' ? ok({ status: 'revoked' }) : error(outcome);
});
