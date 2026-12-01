// CÓDIGO DE PROVA da B3a (PLT-10), não integrar.
//
// A rede do app da web na prova: um repasse local entre o navegador e o servidor, que a
// prova corta e religa por comando. Cortar derruba as conexões abertas (inclusive a de
// sincronização, que é longa) e recusa as novas, como um aparelho sem sinal.
import net from 'node:net';

export class Relay {
  #server;
  #sockets = new Set();
  #cut = false;

  /** Escuta em `listenPort` e repassa para `targetPort`, os dois na própria máquina. */
  constructor(listenPort, targetPort) {
    this.listenPort = listenPort;
    this.#server = net.createServer((client) => {
      if (this.#cut) {
        client.destroy();
        return;
      }
      const upstream = net.connect(targetPort, '127.0.0.1');
      for (const socket of [client, upstream]) {
        this.#sockets.add(socket);
        socket.on('error', () => undefined);
        socket.on('close', () => {
          this.#sockets.delete(socket);
          client.destroy();
          upstream.destroy();
        });
      }
      client.pipe(upstream);
      upstream.pipe(client);
    });
  }

  async start() {
    await new Promise((resolve, reject) => {
      this.#server.once('error', reject);
      this.#server.listen(this.listenPort, '127.0.0.1', resolve);
    });
  }

  cut() {
    this.#cut = true;
    for (const socket of this.#sockets) socket.destroy();
  }

  restore() {
    this.#cut = false;
  }

  async stop() {
    this.cut();
    await new Promise((resolve) => this.#server.close(resolve));
  }
}
