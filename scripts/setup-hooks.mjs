// Liga os ganchos versionados em .githooks. Roda sozinho no `pnpm install` (script "prepare").
// Fora de um repositório git (por exemplo, em pacote baixado), não faz nada.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

if (!existsSync('.git')) process.exit(0);

execFileSync('git', ['config', 'core.hooksPath', '.githooks'], { stdio: 'inherit' });
