// CÓDIGO DE PROVA da B3f (DEF-03, PLT-07). Não integrar no ramo principal.
//
// Interface única de envio de e-mail transacional. As funções só chamam `sendEmail`; quem
// entrega é escolhido pela configuração do servidor (`EMAIL_DRIVER`), sem mexer em função:
//   - `local`: a caixa de e-mails do ambiente local (D-022), pela API de envio dela;
//   - os fornecedores de verdade, cada um num `driver` abaixo.
// A chave do fornecedor só existe como variável do servidor (vinda de um arquivo fora de
// qualquer repositório). Nunca é escrita em registro, resposta nem mensagem de erro.
//
// Regra de conteúdo (spec, seção 10; TRF-03): nenhum e-mail tem botão ou link que execute
// ação sem login. A prova manda só texto.

export type EmailMessage = {
  to: string;
  subject: string;
  text: string;
  /** Rótulo do tipo de aviso, para o fornecedor agrupar e para a pessoa poder sair dele depois. */
  tag: string;
};

export type EmailResult = { provider: string; id: string | null };

type Driver = (message: EmailMessage, from: { email: string; name: string }) => Promise<EmailResult>;

export class EmailFailed extends Error {
  constructor(readonly provider: string, readonly status: number) {
    super(`envio de e-mail falhou: ${provider} ${status}`);
  }
}

function setting(name: string): string {
  const value = Deno.env.get(name);
  if (!value) throw new EmailFailed(`config ${name}`, 0);
  return value;
}

const drivers: Record<string, Driver> = {
  // Caixa de e-mails local (Mailpit, dentro da rede do Docker): API de envio, sem chave.
  async local(message, from) {
    const response = await fetch(`${setting('EMAIL_LOCAL_URL')}/api/v1/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        From: { Email: from.email, Name: from.name },
        To: [{ Email: message.to }],
        Subject: message.subject,
        Text: message.text,
        Tags: [message.tag],
      }),
    });
    if (!response.ok) throw new EmailFailed('local', response.status);
    const body = (await response.json()) as { ID?: string };
    return { provider: 'local', id: body.ID ?? null };
  },

  // Resend (proposta da D-076). API conforme https://resend.com/docs/api-reference/emails/send-email,
  // lida em 01/12/2026. Chave só de envio (`sending_access`). Não exercitado até a conta existir.
  async resend(message, from) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${setting('EMAIL_API_KEY')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `${from.name} <${from.email}>`,
        to: [message.to],
        subject: message.subject,
        text: message.text,
        tags: [{ name: 'tipo', value: message.tag }],
      }),
    });
    // Só o código HTTP vai para o erro: o corpo da resposta pode repetir dados do pedido.
    if (!response.ok) throw new EmailFailed('resend', response.status);
    const body = (await response.json()) as { id?: string };
    return { provider: 'resend', id: body.id ?? null };
  },
};

/** Envia um e-mail transacional pelo fornecedor configurado no servidor. */
export async function sendEmail(message: EmailMessage): Promise<EmailResult> {
  const name = Deno.env.get('EMAIL_DRIVER') || 'local';
  const driver = drivers[name];
  if (!driver) throw new EmailFailed(`driver ${name}`, 0);
  return await driver(message, { email: setting('EMAIL_FROM'), name: setting('EMAIL_FROM_NAME') });
}
