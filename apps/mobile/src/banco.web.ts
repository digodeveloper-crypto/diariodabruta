// CÓDIGO DE PROVA da B3a (PLT-10), não integrar.
//
// O banco local na web: SQLite em WebAssembly, guardado no armazenamento do navegador, num
// trabalhador servido como arquivo estático (prova/montar.mjs copia para public/@powersync).
import type { CommonPowerSyncDatabase } from '@powersync/common';
import { PowerSyncDatabase } from '@powersync/web';
import { LOCAL_SCHEMA } from './esquema';

const WORKER = '/@powersync/worker.js';

export function openDatabase(): CommonPowerSyncDatabase {
  return new PowerSyncDatabase({
    schema: LOCAL_SCHEMA,
    // Uma aba só: a sincronização roda na própria página, e não num trabalhador partilhado.
    database: { dbFilename: 'prova-b3a.db', worker: WORKER, enableMultiTabs: false },
    sync: { worker: WORKER },
  });
}
