// CÓDIGO DE PROVA da B3f (DEF-03, OFI-01). Não integrar no ramo principal.
//
// `shop_link_create` (spec, seção 8.3): o dono gera o link da oficina para um registro ou
// uma visita. O código (256 bits) só existe na resposta: o banco guarda o SHA-256.
// Fica fora da prova: conferir no banco que a conta é dona do veículo (as tabelas `vehicle`
// e `vehicle_member` não existem no ramo principal), `locked` e o limite por veículo por dia.
import {
  accountOf,
  configNumber,
  error,
  networkBrowserHash,
  newLinkCode,
  ok,
  readJson,
  serve,
  sha256Hex,
  transaction,
  UUID,
} from '../_prova/comum.ts';

serve(async (request) => {
  const body = await readJson(request);
  if (body instanceof Response) return body;
  const account = await accountOf(request);
  if (!account) return error('unauthenticated');

  const { vehicle_id, visit_id, record_id, item_text } = body;
  if (typeof vehicle_id !== 'string' || !UUID.test(vehicle_id)) return error('invalid');
  const visit = typeof visit_id === 'string' && UUID.test(visit_id) ? visit_id : null;
  const record = typeof record_id === 'string' && UUID.test(record_id) ? record_id : null;
  if ((visit === null) === (record === null)) return error('invalid');
  if (typeof item_text !== 'string' || item_text.trim() === '' || item_text.length > 200) return error('invalid');

  const code = newLinkCode();
  const tokenHash = await sha256Hex(code);
  const creatorHash = await networkBrowserHash(request);

  const created = await transaction(async (tx) => {
    const days = await configNumber(tx, 'config_public', 'shop_link_days');
    // Encerra o link pendente anterior do mesmo alvo.
    await tx`
      update public.shop_confirmation
      set status = 'revoked', updated_at = now()
      where status = 'pending'
        and created_by = ${account}
        and (visit_id = ${visit} or record_id = ${record})`;
    const rows = await tx`
      insert into public.shop_confirmation
        (vehicle_id, visit_id, record_id, created_by, token_hash, expires_at, creator_hash, prova_item_text)
      values
        (${vehicle_id}, ${visit}, ${record}, ${account}, ${tokenHash},
         now() + make_interval(days => ${days}), ${creatorHash}, ${item_text.trim()})
      returning id, expires_at`;
    return rows[0];
  });

  return ok({ confirmation_id: created.id, code, expires_at: created.expires_at });
});
