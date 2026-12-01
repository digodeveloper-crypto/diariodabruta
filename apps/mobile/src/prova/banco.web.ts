// Prova B3b (descartável): abre o banco local no navegador.
// SQLite em WebAssembly (wa-sqlite) dentro de um worker; a cifra é a do SQLite3 Multiple
// Ciphers (ChaCha20), ligada pela opção `encryptionKey` do SDK.
//
// Para a prova medir as combinações, o endereço da página aceita parâmetros:
//   ?vfs=IDBBatchAtomicVFS | OPFSCoopSyncVFS | OPFSWriteAheadVFS | SimpleOpfsVFS | auto
//   &cifra=1 (padrão) | 0 (sem cifra) | errada (chave trocada, para ver a recusa)
//   &multiabas=1 | 0 (sem o parâmetro, vale o padrão do SDK para o navegador)
//   &banco=<nome> (padrão: prova-b3b)
//   &trava=1 (uma aba de cada vez na abertura, por trava do navegador) | 0 (padrão: o SDK puro)
import { PowerSyncDatabase, WASQLiteVFS } from '@powersync/web';

import { agoraMs, type AbrirBanco } from './banco.tipos';
import { obterChave } from './chave';
import { esquemaDaProva } from './esquema';

// Os workers do SDK são copiados para public/@powersync por `pnpm prova:workers`:
// o Metro não empacota worker, então eles são servidos como arquivo estático.
const WORKER = '/@powersync/worker.js';

const ARMAZENAMENTOS: Record<string, WASQLiteVFS | 'auto'> = {
  IDBBatchAtomicVFS: WASQLiteVFS.IDBBatchAtomicVFS,
  OPFSCoopSyncVFS: WASQLiteVFS.OPFSCoopSyncVFS,
  OPFSWriteAheadVFS: WASQLiteVFS.OPFSWriteAheadVFS,
  AccessHandlePoolVFS: WASQLiteVFS.AccessHandlePoolVFS,
  SimpleOpfsVFS: WASQLiteVFS.SimpleOpfsVFS,
  auto: 'auto',
};

// Um número por aba, para a tela mostrar quem gravou cada linha.
const ABA = Math.random().toString(36).slice(2, 6);

export const abrirBanco: AbrirBanco = async () => {
  const parametros = new URLSearchParams(globalThis.location.search);
  const nomeVfs = parametros.get('vfs') ?? 'IDBBatchAtomicVFS';
  const vfs = ARMAZENAMENTOS[nomeVfs];
  if (vfs === undefined) throw new Error(`Armazenamento desconhecido: ${nomeVfs}`);
  const cifra = parametros.get('cifra') ?? '1';
  const multiabas = parametros.get('multiabas');
  const nome = parametros.get('banco') ?? 'prova-b3b';
  const trava = parametros.get('trava') === '1';

  const t0 = agoraMs();
  let chave: string | undefined;
  if (cifra === '1') chave = (await obterChave(nome)).chave;
  if (cifra === 'errada') chave = 'chave-errada-de-proposito';
  const t1 = agoraMs();

  // O construtor do SDK já começa a abrir o arquivo, então ele também fica dentro da trava.
  const iniciar = async () => {
    const banco = new PowerSyncDatabase({
      schema: esquemaDaProva,
      database: {
        dbFilename: `${nome}.db`,
        vfs,
        worker: WORKER,
        ...(chave === undefined ? {} : { encryptionKey: chave }),
        ...(multiabas === null ? {} : { enableMultiTabs: multiabas === '1' }),
      },
      sync: { worker: WORKER },
    });
    await banco.init();
    // Abrir não lê o arquivo: é a primeira consulta que mostra se a chave serve.
    await banco.get('SELECT count(*) AS n FROM sqlite_master');
    return banco;
  };
  // Com a trava, só uma aba por vez cria ou abre o arquivo; as outras esperam a vez.
  const db = trava
    ? await navigator.locks.request(`ddb-prova-abrir:${nome}`, iniciar)
    : await iniciar();
  const t2 = agoraMs();

  const aberto = {
    db,
    motor: `wa-sqlite em worker, armazenamento ${nomeVfs}`,
    cifrado: chave !== undefined,
    ondeMoraAChave:
      cifra === '1'
        ? 'IndexedDB, cifrada por chave não extraível do WebCrypto'
        : cifra === 'errada'
          ? 'chave trocada de propósito'
          : 'sem chave',
    origem: `web aba ${ABA}`,
    tempoChaveMs: t1 - t0,
    tempoAbrirMs: t2 - t1,
  };
  // Gancho para o roteiro de medição (prova/medir-web.mjs). Só existe na prova.
  (globalThis as { __prova?: unknown }).__prova = aberto;
  return aberto;
};
