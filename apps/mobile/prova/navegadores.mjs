// Prova B3b (descartável): baixa as versões de teste do Firefox e do WebKit (as do Playwright)
// para apps/mobile/.navegadores, que não entra no git. Chrome e Edge são os instalados na máquina.
// Uso: pnpm prova:navegadores
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = fileURLToPath(new URL('.', import.meta.url));
const require = createRequire(import.meta.url);
const cli = join(dirname(require.resolve('playwright-core/package.json')), 'cli.js');

const feito = spawnSync(process.execPath, [cli, 'install', 'firefox', 'webkit'], {
  stdio: 'inherit',
  env: { ...process.env, PLAYWRIGHT_BROWSERS_PATH: resolve(AQUI, '..', '.navegadores') },
});
process.exit(feito.status ?? 1);
