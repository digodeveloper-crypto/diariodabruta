// CÓDIGO DE PROVA da B3a (PLT-10), não integrar.
//
// Endereços e conta de teste do ambiente local, lidos na hora de montar o app
// (prova/ambiente.mjs passa os valores de supabase/.env, que fica fora do git).
// Nada daqui vai para a tela nem para o registro.
import { Platform } from 'react-native';

function need(name: string, value: string | undefined): string {
  if (!value) throw new Error(`Falta ${name}. Monte o app pelos comandos de apps/mobile/prova.`);
  return value;
}

// No emulador Android, 10.0.2.2 é a máquina que hospeda o emulador, e o caminho passa pela
// rede do aparelho: o modo avião corta. Na web, o app fala com um repasse local que a prova
// corta por comando (prova/repasse.mjs).
const android = Platform.OS === 'android';
const host = android ? '10.0.2.2' : '127.0.0.1';
const apiPort = android
  ? need('EXPO_PUBLIC_PROVA_API_PORT', process.env.EXPO_PUBLIC_PROVA_API_PORT)
  : need('EXPO_PUBLIC_PROVA_WEB_API_PORT', process.env.EXPO_PUBLIC_PROVA_WEB_API_PORT);
const syncPort = android
  ? need('EXPO_PUBLIC_PROVA_SYNC_PORT', process.env.EXPO_PUBLIC_PROVA_SYNC_PORT)
  : need('EXPO_PUBLIC_PROVA_WEB_SYNC_PORT', process.env.EXPO_PUBLIC_PROVA_WEB_SYNC_PORT);

export const apiUrl = `http://${host}:${apiPort}`;
export const syncUrl = `http://${host}:${syncPort}`;
export const publishableKey = need(
  'EXPO_PUBLIC_PROVA_PUBLISHABLE_KEY',
  process.env.EXPO_PUBLIC_PROVA_PUBLISHABLE_KEY,
);
export const testEmail = need('EXPO_PUBLIC_PROVA_EMAIL', process.env.EXPO_PUBLIC_PROVA_EMAIL);
export const testPassword = need('EXPO_PUBLIC_PROVA_PASSWORD', process.env.EXPO_PUBLIC_PROVA_PASSWORD);
