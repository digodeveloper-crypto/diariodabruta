// Contas de teste das personas do PRD (seção 3), para os dados de teste da spec (seção 13).
//
// Os dados de teste são compartilhados: cada tarefa acrescenta o seu, não reescreve o que há.
// Seu Antônio não tem conta: ele confirma serviços por uma página pública (OFI).
//
// O domínio `.test` é reservado e nunca entrega e-mail de verdade. A senha é uma só,
// gerada em cada máquina por `pnpm local:up`, e fica em supabase/.env (DDB_TEST_PASSWORD).

export type Persona = {
  /** Como os testes chamam a conta. */
  key: 'rafael' | 'carla' | 'marcos' | 'juliana' | 'bia';
  /** Nome que o login entrega; vira `profile.display_name`. */
  name: string;
  email: string;
};

export const PERSONAS: readonly Persona[] = [
  { key: 'rafael', name: 'Rafael', email: 'rafael@diariodabruta.test' },
  { key: 'carla', name: 'Carla', email: 'carla@diariodabruta.test' },
  { key: 'marcos', name: 'Marcos', email: 'marcos@diariodabruta.test' },
  { key: 'juliana', name: 'Juliana', email: 'juliana@diariodabruta.test' },
  { key: 'bia', name: 'Bia', email: 'bia@diariodabruta.test' },
];

export function persona(key: Persona['key']): Persona {
  const found = PERSONAS.find((p) => p.key === key);
  if (!found) throw new Error(`Persona desconhecida: ${key}`);
  return found;
}
