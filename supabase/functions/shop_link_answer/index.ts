// CÓDIGO DE PROVA da B3f (DEF-03, OFI-03, OFI-11, PLT-07). Não integrar no ramo principal.
//
// `shop_link_answer` (pública, spec, seções 8.3 e 8.4): a oficina confirma ou diz que não
// reconhece. Uso único, decidido no servidor, com a linha travada. Quem respondeu é guardado
// só como resumo de rede e navegador. Depois da transação, e-mail ao dono (seção 8.4,
// "Aviso ao dono"): se o envio falhar, a resposta continua gravada.
// Fica fora da prova: `evidence_recalc`, a `shop` do veículo, a projeção e a tabela privada.
import {
  accountOf,
  error,
  LINK_CODE,
  linkAttemptAllowed,
  networkBrowserHash,
  ok,
  readJson,
  serve,
  sha256Hex,
  transaction,
} from '../_prova/comum.ts';
import { sendEmail } from '../_prova/email.ts';

// Textos do e-mail. Na prova ficam aqui; no app, em packages/texts (DSG-07: tom neutro).
const EMAIL = {
  subject: 'A oficina respondeu ao seu pedido de confirmação',
  confirmed: 'A oficina confirmou o serviço que você enviou para confirmação.',
  not_recognized: 'A oficina informou que não reconhece o serviço que você enviou para confirmação.',
  self: 'O pedido de confirmação foi respondido do mesmo aparelho ou da mesma conta que o criou.',
  footer: 'Para ver os detalhes, abra o Diário da Bruta e entre na sua conta.',
};

const clean = (value: unknown, max: number): string | null =>
  typeof value === 'string' && value.trim() !== '' && value.trim().length <= max ? value.trim() : null;

serve(async (request) => {
  const body = await readJson(request);
  if (body instanceof Response) return body;
  if (!(await linkAttemptAllowed(request))) return error('rate_limited');

  const { code, answer } = body;
  if (typeof code !== 'string' || !LINK_CODE.test(code)) return error('not_found');
  if (answer !== 'confirm' && answer !== 'not_recognized') return error('invalid');
  const shopName = clean(body.shop_name, 120);
  const shopPhone = clean(body.shop_phone, 30);
  const shopCnpj = clean(body.shop_cnpj, 20);
  const hasNote = typeof body.note === 'string' && body.note.trim() !== '';
  const note = hasNote ? clean(body.note, 280) : null;
  if (hasNote && note === null) return error('invalid');
  if (answer === 'confirm' && (shopName === null || shopPhone === null)) return error('invalid');

  const tokenHash = await sha256Hex(code);
  const openerHash = await networkBrowserHash(request);
  const account = await accountOf(request);

  const outcome = await transaction(async (tx) => {
    const rows = await tx`
      select id, status, expires_at <= now() as vencido, created_by, creator_hash
      from public.shop_confirmation
      where token_hash = ${tokenHash}
      for update`;
    const row = rows[0];
    if (!row || row.status === 'revoked') return { error: 'not_found' };
    if (row.status === 'expired' || (row.status === 'pending' && row.vencido)) return { error: 'expired' };
    if (row.status !== 'pending') return { error: 'conflict_state' };

    // OFI-11: sessão do dono (na prova, de quem criou) ou mesmo resumo de rede e navegador.
    const isSelf = (account !== null && account === row.created_by) || openerHash === row.creator_hash;
    const status = answer === 'not_recognized' ? 'not_recognized' : isSelf ? 'self' : 'confirmed';
    const confirming = answer === 'confirm';
    await tx`
      update public.shop_confirmation
      set status = ${status},
          shop_name = ${confirming ? shopName : null},
          shop_phone = ${confirming ? shopPhone : null},
          shop_cnpj = ${confirming ? shopCnpj : null},
          note = ${note},
          answered_at = now(),
          opener_hash = ${openerHash},
          updated_at = now()
      where id = ${row.id}`;
    const owner = row.created_by === null
      ? []
      : await tx`select email from public.profile where id = ${row.created_by}`;
    return { status: status as 'confirmed' | 'not_recognized' | 'self', ownerEmail: (owner[0]?.email as string) ?? null };
  });

  if ('error' in outcome) return error(outcome.error);

  let emailed = false;
  if (outcome.ownerEmail) {
    try {
      await sendEmail({
        to: outcome.ownerEmail,
        subject: EMAIL.subject,
        text: `${EMAIL[outcome.status]}\n\n${EMAIL.footer}\n`,
        tag: 'shop_link_answered',
      });
      emailed = true;
    } catch (e) {
      console.error(`aviso ao dono não enviado: ${e instanceof Error ? e.message : 'desconhecido'}`);
    }
  }

  // A página só precisa saber que foi gravado; `self` não é revelado a quem respondeu.
  return ok({ recorded: true });
});
