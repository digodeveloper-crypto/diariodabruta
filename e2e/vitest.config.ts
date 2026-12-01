import { defineConfig } from 'vitest/config';

// Testes de segurança G (spec, seção 13). Rodam contra o ambiente local no ar
// (`pnpm local:up`), por isso ficam fora de `pnpm test` e de `pnpm check`.
// Um arquivo por teste G, em e2e/g/.
export default defineConfig({
  test: {
    include: ['g/**/*.test.ts'],
    // Todos falam com o mesmo banco: um arquivo por vez.
    fileParallelism: false,
    testTimeout: 30_000,
    hookTimeout: 60_000,
  },
});
