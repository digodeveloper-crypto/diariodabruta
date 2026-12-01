// A rede de um cliente de teste, com corte por comando (spec, seções 4 e 13).
//
// Toda conversa do cliente passa por aqui: a sincronização que desce e as chamadas de
// `sync_apply` que sobem. Cortar a rede derruba as conexões abertas e faz toda tentativa
// nova falhar, como num aparelho sem sinal. O cliente não é avisado: ele continua "ligado"
// e tenta de novo sozinho, que é o comportamento que os cenários S querem ver.
import { Agent, Dispatcher, fetch as networkFetch } from 'undici';

export class Network extends Dispatcher {
  #agent = new Agent();
  #cut = false;

  /** `true` enquanto a rede está cortada. */
  get isCut(): boolean {
    return this.#cut;
  }

  override dispatch(options: Dispatcher.DispatchOptions, handler: Dispatcher.DispatchHandler): boolean {
    // Com a rede cortada, o agente está destruído e recusa o pedido por conta própria.
    return this.#agent.dispatch(options, handler);
  }

  /** Corta a rede: derruba o que está aberto e recusa o que vier. */
  async cut(): Promise<void> {
    if (this.#cut) return;
    this.#cut = true;
    await this.#agent.destroy(new Error('rede cortada pelo teste'));
  }

  /** Religa a rede. Quem estava tentando volta a conseguir. */
  restore(): void {
    if (!this.#cut) return;
    this.#agent = new Agent();
    this.#cut = false;
  }

  /** `fetch` que passa por esta rede. */
  fetch(url: string, init: { method: string; headers: Record<string, string>; body: string }): Promise<Response> {
    return networkFetch(url, { ...init, dispatcher: this }) as unknown as Promise<Response>;
  }

  override async close(): Promise<void> {
    await this.#agent.close();
  }

  override async destroy(): Promise<void> {
    await this.#agent.destroy();
  }
}
