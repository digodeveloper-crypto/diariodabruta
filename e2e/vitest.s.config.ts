import { defineConfig } from 'vitest/config';

// Cenários de sincronização S (spec, seções 4 e 13): dois clientes de sincronização no mesmo
// processo, ligados ao ambiente local no ar (`pnpm local:up`), com a rede de cada um cortada
// por comando. Um arquivo por cenário, em e2e/s/.
//
// Ficam fora de `pnpm test`, de `pnpm check` e de `pnpm test:g`, e só passam com a
// `sync_apply` e as tabelas `vehicle`, `record` e `record_edit` no ar. No ramo principal elas
// ainda não existem: os testes S ficam sem rodar até a tarefa B7, que entrega a `sync_apply`.
export default defineConfig({
  test: {
    include: ['s/**/*.test.ts'],
    // Todos falam com o mesmo banco: um arquivo por vez.
    fileParallelism: false,
    testTimeout: 90_000,
    hookTimeout: 90_000,
  },
});
