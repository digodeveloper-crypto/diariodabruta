// Cria as contas de teste das personas pelo login do ambiente local, já com e-mail confirmado.
// A linha de `profile` nasce pelo gatilho do banco, como no cadastro de verdade.
//
// Pode rodar de novo: conta que já existe fica como está e só volta a ter a senha de teste
// desta máquina.
import { apiUrl, serviceHeaders, testPassword } from '../support/ambiente.ts';
import { PERSONAS, type Persona } from './personas.ts';

const jsonHeaders = (): Record<string, string> => ({ ...serviceHeaders(), 'Content-Type': 'application/json' });

async function findProfileId(email: string): Promise<string | undefined> {
  const url = `${apiUrl}/rest/v1/profile?select=id&email=eq.${encodeURIComponent(email)}`;
  const response = await fetch(url, { headers: serviceHeaders() });
  if (!response.ok) throw new Error(`Não consegui procurar a conta de teste (HTTP ${response.status}).`);
  const rows = (await response.json()) as { id: string }[];
  return rows[0]?.id;
}

async function ensureAccount(who: Persona): Promise<'criada' | 'já existia'> {
  const existing = await findProfileId(who.email);
  if (existing !== undefined) {
    const response = await fetch(`${apiUrl}/auth/v1/admin/users/${existing}`, {
      method: 'PUT',
      headers: jsonHeaders(),
      body: JSON.stringify({ password: testPassword(), email_confirm: true }),
    });
    if (!response.ok) throw new Error(`Não consegui ajustar a conta de ${who.name} (HTTP ${response.status}).`);
    return 'já existia';
  }

  const response = await fetch(`${apiUrl}/auth/v1/admin/users`, {
    method: 'POST',
    headers: jsonHeaders(),
    body: JSON.stringify({
      email: who.email,
      password: testPassword(),
      email_confirm: true,
      user_metadata: { full_name: who.name },
    }),
  });
  if (!response.ok) throw new Error(`Não consegui criar a conta de ${who.name} (HTTP ${response.status}).`);
  return 'criada';
}

export async function seedAccounts(): Promise<void> {
  for (const who of PERSONAS) {
    const outcome = await ensureAccount(who);
    console.log(`${who.name} <${who.email}>: ${outcome}`);
  }
}
