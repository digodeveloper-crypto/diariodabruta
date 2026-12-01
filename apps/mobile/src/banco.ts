// CÓDIGO DE PROVA da B3a (PLT-10), não integrar.
//
// O banco local no Android: SQLite nativo, em arquivo do app. A web usa banco.web.ts.
import type { CommonPowerSyncDatabase } from '@powersync/common';
import { PowerSyncDatabase } from '@powersync/react-native';
import { LOCAL_SCHEMA } from './esquema';

export function openDatabase(): CommonPowerSyncDatabase {
  return new PowerSyncDatabase({ schema: LOCAL_SCHEMA, database: { dbFilename: 'prova-b3a.db' } });
}
