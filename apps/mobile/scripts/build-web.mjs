// Exporta o app para a web (PLT-02): arquivos estáticos em apps/mobile/dist/web.
//
//   pnpm build:web
//
// É o mesmo comando que a imagem do Cloud Run roda por dentro (apps/public/Dockerfile).
import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const appDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// Texto fixo, numa linha só: no Windows o pnpm é um arquivo de comandos e só roda pelo shell.
const result = spawnSync('pnpm exec expo export --platform web --output-dir dist/web --clear', {
  cwd: appDir,
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, CI: '1', EXPO_NO_TELEMETRY: '1' },
});
if (result.status !== 0) {
  console.error('A exportação da web falhou.');
  process.exit(1);
}
console.log(`Web exportada em ${resolve(appDir, 'dist', 'web')}`);
