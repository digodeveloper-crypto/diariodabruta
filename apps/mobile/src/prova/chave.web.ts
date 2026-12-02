// Prova B3b (descartável): a chave do banco na web, na forma que a prova testa.
//
// O navegador não tem armazenamento seguro do sistema. O que a prova testa:
//  - a chave do banco (32 bytes aleatórios) nasce no navegador;
//  - ela é guardada no IndexedDB já cifrada (AES-GCM) por uma segunda chave do WebCrypto,
//    criada como "não extraível": o JavaScript da página consegue usar, mas não ler;
//  - todas as abas pegam a mesma chave, e uma trava do navegador impede que duas abas
//    abertas ao mesmo tempo criem chaves diferentes.
// Os limites dessa forma estão em doc/decisoes.md.

const BANCO_DAS_CHAVES = 'ddb-prova-chaves';
const GAVETA = 'chaves';

type Registro = {
  envoltoria: CryptoKey;
  iv: Uint8Array<ArrayBuffer>;
  cifrada: ArrayBuffer;
};

function pedido<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function abrirBancoDasChaves(): Promise<IDBDatabase> {
  const req = indexedDB.open(BANCO_DAS_CHAVES, 1);
  req.onupgradeneeded = () => {
    req.result.createObjectStore(GAVETA);
  };
  return pedido(req);
}

function emHexa(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export type ChaveObtida = { chave: string; criadaAgora: boolean };

/** Devolve a chave do banco `nome`, criando na primeira vez. */
export function obterChave(nome: string): Promise<ChaveObtida> {
  return navigator.locks.request(`ddb-prova-chave:${nome}`, async () => {
    const idb = await abrirBancoDasChaves();
    try {
      const guardado = (await pedido(
        idb.transaction(GAVETA, 'readonly').objectStore(GAVETA).get(nome),
      )) as Registro | undefined;
      if (guardado !== undefined) {
        const bruta = await crypto.subtle.decrypt(
          { name: 'AES-GCM', iv: guardado.iv },
          guardado.envoltoria,
          guardado.cifrada,
        );
        return { chave: emHexa(new Uint8Array(bruta)), criadaAgora: false };
      }
      const envoltoria = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, [
        'encrypt',
        'decrypt',
      ]);
      const bruta = crypto.getRandomValues(new Uint8Array(32));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const cifrada = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, envoltoria, bruta);
      const registro: Registro = { envoltoria, iv, cifrada };
      await pedido(idb.transaction(GAVETA, 'readwrite').objectStore(GAVETA).put(registro, nome));
      return { chave: emHexa(bruta), criadaAgora: true };
    } finally {
      idb.close();
    }
  });
}

/** Apaga a chave do banco `nome`. Sem ela, o arquivo cifrado não abre mais. */
export async function apagarChave(nome: string): Promise<void> {
  const idb = await abrirBancoDasChaves();
  try {
    await pedido(idb.transaction(GAVETA, 'readwrite').objectStore(GAVETA).delete(nome));
  } finally {
    idb.close();
  }
}
