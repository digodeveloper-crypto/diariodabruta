// CÓDIGO DE PROVA da B3a (PLT-10), não integrar.
//
// Monta o app de prova para a web e para o Android, com os endereços do ambiente local no ar.
//   node prova/montar.mjs            monta os dois
//   node prova/montar.mjs --web      só a web
//   node prova/montar.mjs --android  só o Android
// O que sai fica em prova/saida/ (fora do git). A saída das ferramentas não leva chave nem
// senha: elas entram por variável de ambiente e vão só para dentro do app montado.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { appDir, appEnv, loadLocal, outDir } from './ambiente.mjs';

const args = new Set(process.argv.slice(2));
const both = !args.has('--web') && !args.has('--android');
const env = { ...process.env, ...appEnv(loadLocal()), CI: '1', EXPO_NO_TELEMETRY: '1' };

function run(command, commandArgs, options = {}) {
  const result = spawnSync(command, commandArgs, { cwd: appDir, env, stdio: 'inherit', shell: true, ...options });
  if (result.status !== 0) {
    console.error(`\nFalhou: ${command} ${commandArgs.join(' ')}`);
    process.exit(result.status ?? 1);
  }
}

mkdirSync(outDir, { recursive: true });

if (both || args.has('--web')) {
  // O trabalhador do banco local da web é servido como arquivo estático.
  const require = createRequire(join(appDir, 'package.json'));
  const workerDir = dirname(require.resolve('@powersync/web/bundled_worker'));
  const publicDir = join(appDir, 'public', '@powersync');
  rmSync(publicDir, { recursive: true, force: true });
  cpSync(workerDir, publicDir, { recursive: true });

  const webOut = join(outDir, 'web');
  rmSync(webOut, { recursive: true, force: true });
  run('pnpm', ['exec', 'expo', 'export', '--platform', 'web', '--output-dir', 'prova/saida/web', '--clear']);
  console.log(`\nWeb montada em ${webOut}`);
}

if (both || args.has('--android')) {
  if (!process.env.ANDROID_HOME) {
    console.error('Falta ANDROID_HOME (pasta do SDK do Android).');
    process.exit(1);
  }
  const javaHome = process.env.DDB_JAVA_HOME ?? 'C:\\Ferramentas\\jdk-17';
  if (!existsSync(javaHome)) {
    console.error(`Não achei o JDK 17 em ${javaHome}. Aponte DDB_JAVA_HOME para ele.`);
    process.exit(1);
  }
  env.JAVA_HOME = javaHome;
  // A pasta android/ é gerada a cada montagem e fica fora do git.
  run('pnpm', ['exec', 'expo', 'prebuild', '--platform', 'android', '--no-install', '--clean']);
  const gradlew = process.platform === 'win32' ? '.\\gradlew.bat' : './gradlew';
  // Só a arquitetura do emulador (x86_64): a montagem fica mais curta.
  run(gradlew, ['assembleRelease', '-PreactNativeArchitectures=x86_64', '--console=plain'], {
    cwd: join(appDir, 'android'),
  });
  const apk = join(appDir, 'android', 'app', 'build', 'outputs', 'apk', 'release', 'app-release.apk');
  cpSync(apk, join(outDir, 'prova-b3a.apk'));
  console.log(`\nAndroid montado em ${join(outDir, 'prova-b3a.apk')}`);
}
