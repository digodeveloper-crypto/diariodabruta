// Dados de teste do ambiente local (spec, seção 13). Chamado por `pnpm local:up`.
//
// Cada tarefa que traz dados de teste acrescenta o seu passo à lista, no fim, sem reescrever
// os anteriores. Todo passo precisa poder rodar de novo sem duplicar nada.
import { seedAccounts } from './contas.ts';

const steps: readonly (() => Promise<void>)[] = [
  seedAccounts, // B2: contas das personas.
];

try {
  for (const step of steps) await step();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
