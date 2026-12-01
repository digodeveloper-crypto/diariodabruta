// Prova B3e (descartável): funções de adb usadas pelo roteiro de medição.
// Só roda em emulador `ddb-`. Nada daqui lê chave, senha nem dado pessoal.
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

export const PACOTE = 'test.diariodabruta.provab3e';
const sdk = process.env.ANDROID_HOME ?? process.env.ANDROID_SDK_ROOT;
if (!sdk) throw new Error('Falta ANDROID_HOME.');
export const ADB = join(sdk, 'platform-tools', process.platform === 'win32' ? 'adb.exe' : 'adb');

export const pausa = (ms) => new Promise((r) => setTimeout(r, ms));

export function criaAparelho(serial) {
  /** Roda `adb -s <serial> ...`. */
  function adb(args, { tolera = false } = {}) {
    const feito = spawnSync(ADB, ['-s', serial, ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    if (feito.status !== 0 && !tolera) throw new Error(`adb ${args.join(' ')}: ${feito.stderr.slice(0, 300)}`);
    return feito.stdout ?? '';
  }
  /** Roda um comando no shell do aparelho (uma só linha de texto). */
  const sh = (linha, opcoes) => adb(['shell', linha], opcoes);
  return {
    serial,
    adb,
    sh,
    /** Hora do aparelho, em ms desde 1970. É o único relógio da medição. */
    agora: () => Number(sh('date +%s%3N').trim()),
    nome: () => adb(['emu', 'avd', 'name']).split(/\r?\n/)[0].trim(),
    /** O processo do app está vivo? */
    vivo: () => sh(`pidof ${PACOTE}`, { tolera: true }).trim() !== '',
    /** Marca "parado" do pacote: depois de "forçar parada" fica true. */
    parado: () => /stopped=true/.test(sh(`dumpsys package ${PACOTE} | grep -m1 stopped=`, { tolera: true })),
    esperaBoot: async () => {
      for (let i = 0; i < 120; i++) {
        if (sh('getprop sys.boot_completed', { tolera: true }).trim() === '1') return;
        await pausa(2000);
      }
      throw new Error('O aparelho não terminou de ligar.');
    },
  };
}
