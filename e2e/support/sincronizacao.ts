// Cliente mínimo do serviço de sincronização, para os testes de segurança.
//
// Fala o protocolo do serviço direto (HTTP, uma linha de JSON por mensagem), sem a biblioteca
// do app: o teste precisa ver exatamente o que o servidor entrega a uma sessão, e não o que
// um aparelho bem-comportado guardaria.
import { syncUrl } from './ambiente.ts';

/** Uma linha de tabela que o serviço entregou. */
export type SyncedRow = {
  table: string;
  id: string;
  /** Conteúdo da linha, como o aparelho receberia. */
  data: Record<string, unknown>;
};

export type SyncResult = {
  status: number;
  /** Linhas entregues até o primeiro ponto de controle completo. */
  rows: SyncedRow[];
  /** Nomes dos conjuntos que o serviço abriu para a sessão. */
  streams: string[];
};

type Line = {
  checkpoint?: { streams?: { name: string }[] };
  data?: { data?: { op: string; object_type?: string; object_id?: string; data?: string | null }[] };
  checkpoint_complete?: unknown;
};

export type SyncRequest = {
  /** Sessão de acesso. Sem ela, o pedido vai sem credencial. */
  token?: string;
  /** Parâmetros que o aparelho manda. Um aparelho malicioso pode mandar o que quiser. */
  parameters?: Record<string, unknown>;
  /** Pedidos explícitos de conjunto, além dos automáticos. */
  subscriptions?: { stream: string; parameters?: Record<string, unknown> }[];
};

/**
 * Abre a sincronização e lê até o primeiro ponto de controle completo: é tudo o que o
 * servidor tem para aquela sessão naquele momento.
 */
export async function syncOnce(request: SyncRequest, timeoutMs = 15_000): Promise<SyncResult> {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), timeoutMs);
  const rows: SyncedRow[] = [];
  const streams: string[] = [];
  try {
    const response = await fetch(`${syncUrl}/sync/stream`, {
      method: 'POST',
      signal: abort.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(request.token === undefined ? {} : { Authorization: `Token ${request.token}` }),
      },
      body: JSON.stringify({
        buckets: [],
        include_checksum: true,
        raw_data: true,
        client_id: 'teste-g',
        parameters: request.parameters ?? {},
        streams: {
          include_defaults: true,
          subscriptions: (request.subscriptions ?? []).map((subscription) => ({
            stream: subscription.stream,
            parameters: subscription.parameters ?? null,
            override_priority: null,
          })),
        },
      }),
    });
    if (!response.ok || response.body === null) {
      return { status: response.status, rows, streams };
    }

    const decoder = new TextDecoder();
    let buffer = '';
    for await (const chunk of response.body) {
      buffer += decoder.decode(chunk, { stream: true });
      let end = buffer.indexOf('\n');
      while (end >= 0) {
        const text = buffer.slice(0, end).trim();
        buffer = buffer.slice(end + 1);
        end = buffer.indexOf('\n');
        if (text.length === 0) continue;
        const line = JSON.parse(text) as Line;
        for (const stream of line.checkpoint?.streams ?? []) streams.push(stream.name);
        for (const op of line.data?.data ?? []) {
          // Conta toda operação que cita uma linha, não só as de gravação: até um aviso
          // de remoção revelaria o id de uma linha alheia.
          if (!op.object_type || !op.object_id) continue;
          const data = op.data ? (JSON.parse(op.data) as Record<string, unknown>) : {};
          rows.push({ table: op.object_type, id: op.object_id, data });
        }
        if (line.checkpoint_complete !== undefined) {
          return { status: response.status, rows, streams };
        }
      }
    }
    throw new Error('A sincronização fechou antes de completar o ponto de controle.');
  } catch (error) {
    if (abort.signal.aborted) {
      throw new Error(`A sincronização não completou o ponto de controle em ${timeoutMs} ms.`);
    }
    throw error;
  } finally {
    clearTimeout(timer);
    abort.abort();
  }
}
