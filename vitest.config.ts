import { defineConfig } from 'vitest/config';

// Executor de testes único do monorepo (doc/decisoes.md).
// Cada pasta abaixo é um projeto do Vitest. Sem testes ainda, o comando passa.
export default defineConfig({
  test: {
    projects: ['packages/*', 'apps/*'],
  },
});
