// Prova B3b (descartável): abre o banco local no Android.
// SQLite pelo op-sqlite, cifrado com SQLCipher; a chave nasce no aparelho e mora no
// armazenamento seguro do sistema (spec, seção 11). Nunca vai para arquivo nem registro.
import { PowerSyncDatabase } from '@powersync/react-native';
import * as Crypto from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

import { agoraMs, type AbrirBanco } from './banco.tipos';
import { esquemaDaProva } from './esquema';

const NOME_DA_CHAVE = 'ddb_prova_chave_banco';

function emHexa(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

async function chaveDoBanco(): Promise<string> {
  const guardada = await SecureStore.getItemAsync(NOME_DA_CHAVE);
  if (guardada !== null) return guardada;
  const nova = emHexa(await Crypto.getRandomBytesAsync(32));
  await SecureStore.setItemAsync(NOME_DA_CHAVE, nova);
  return nova;
}

export const abrirBanco: AbrirBanco = async () => {
  const t0 = agoraMs();
  const chave = await chaveDoBanco();
  const t1 = agoraMs();
  const db = new PowerSyncDatabase({
    schema: esquemaDaProva,
    database: {
      dbFilename: 'prova-b3b.db',
      sqliteOptions: { encryptionKey: chave },
    },
  });
  await db.init();
  const t2 = agoraMs();
  return {
    db,
    motor: 'op-sqlite com SQLCipher, arquivo na pasta de bancos do app',
    cifrado: true,
    ondeMoraAChave: 'armazenamento seguro do sistema (expo-secure-store)',
    origem: Platform.OS,
    tempoChaveMs: t1 - t0,
    tempoAbrirMs: t2 - t1,
  };
};
