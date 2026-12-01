// G2 (DEF-02; spec, seções 4, 11 e 13):
// "A conta A não recebe nada do veículo da conta B, nem pela API do banco, nem pela sincronização."
//
// São duas barreiras, testadas à parte: a segurança por linha (API do banco) e as regras dos
// conjuntos (sincronização, que lê o banco com credencial própria e ignora a primeira).
//
// Cada tabela com dado de conta ou de veículo tem um caso na lista CASES. A tarefa que cria
// a tabela acrescenta o caso dela; o primeiro teste falha enquanto faltar. Na B2 só existe
// `profile`: os casos de veículo entram com a tarefa que cria `vehicle`.
//
// Roda com `pnpm test:g`, com o ambiente local no ar.
import { beforeAll, describe, expect, it } from 'vitest';
import {
  adminJson,
  apiUrl,
  publicHeaders,
  sessionHeaders,
  signIn,
  type Session,
} from '../support/ambiente.ts';
import { isIsolatedByAccount, setsOf } from '../support/conjuntos.ts';
import { syncOnce, type SyncedRow } from '../support/sincronizacao.ts';

type Row = Record<string, unknown>;

type Case = {
  table: string;
  /** Diz se a linha pertence à conta (ou a um veículo dela). Vale para as duas barreiras. */
  belongsTo: (row: Row, account: Session) => boolean;
  /** Filtros da API com que a conta `self` tenta chegar direto ao que é de `other`. */
  probes: (self: Session, other: Session) => string[];
};

const CASES: readonly Case[] = [
  {
    table: 'profile',
    belongsTo: (row, account) => row.id === account.id,
    probes: (_self, other) => [
      `id=eq.${other.id}`,
      `email=eq.${encodeURIComponent(other.persona.email)}`,
      `id=neq.00000000-0000-0000-0000-000000000000`,
    ],
  },
];

async function apiGet(path: string, headers: Record<string, string>): Promise<{ status: number; rows: Row[] }> {
  const response = await fetch(`${apiUrl}/rest/v1/${path}`, { headers });
  const body: unknown = await response.json();
  return { status: response.status, rows: Array.isArray(body) ? (body as Row[]) : [] };
}

// Espera a sincronização alcançar o banco: a linha da própria conta precisa ter chegado,
// senão "não recebeu nada da outra" seria verdade por atraso, e não por regra.
async function syncedRows(account: Session, extra: Parameters<typeof syncOnce>[0] = {}): Promise<SyncedRow[]> {
  const deadline = Date.now() + 20_000;
  for (;;) {
    const result = await syncOnce({ ...extra, token: account.token });
    expect(result.status).toBe(200);
    if (result.rows.some((row) => row.table === 'profile' && row.id === account.id)) return result.rows;
    if (Date.now() > deadline) {
      throw new Error(`A sincronização não entregou a ${account.persona.name} a própria conta em 20 s.`);
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
}

// Troca o dono da sessão e mantém a assinatura antiga: não confere mais.
function tamper(token: string, newOwnerId: string): string {
  const [header, payload, signature] = token.split('.') as [string, string, string];
  const claims = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as Record<string, unknown>;
  const swapped = Buffer.from(JSON.stringify({ ...claims, sub: newOwnerId })).toString('base64url');
  return [header, swapped, signature].join('.');
}

// Caso da tabela que a sincronização entregou. Tabela só do conjunto global não tem dono:
// toda conta a recebe inteira, e não há o que isolar. Qualquer outra precisa de caso.
function caseFor(table: string): Case | null {
  const found = CASES.find((c) => c.table === table);
  if (found) return found;
  if (!isIsolatedByAccount(table) && setsOf(table).includes('global')) return null;
  throw new Error(`A sincronização entregou a tabela ${table}, que não tem caso no G2.`);
}

describe('G2: uma conta não recebe nada de outra', () => {
  let rafael: Session;
  let carla: Session;
  let pairs: [Session, Session][];

  beforeAll(async () => {
    rafael = await signIn('rafael');
    carla = await signIn('carla');
    expect(rafael.id).not.toBe(carla.id);
    // Nos dois sentidos: A contra B e B contra A.
    pairs = [
      [rafael, carla],
      [carla, rafael],
    ];
  });

  it('toda tabela com dado de conta ou de veículo tem caso neste teste', () => {
    const tables = adminJson<string[]>(`
      select coalesce(json_agg(c.relname order by c.relname), '[]'::json)
      from pg_class c
      join pg_namespace n on n.oid = c.relnamespace
      where c.relkind in ('r', 'p') and n.nspname = 'public';
    `);
    const covered = CASES.map((c) => c.table);
    expect(tables.filter((table) => isIsolatedByAccount(table) && !covered.includes(table))).toEqual([]);
  });

  describe('pela API do banco', () => {
    it('cada conta lê as próprias linhas e nenhuma da outra', async () => {
      for (const [self, other] of pairs) {
        for (const c of CASES) {
          const { status, rows } = await apiGet(`${c.table}?select=*`, sessionHeaders(self.token));
          expect(status).toBe(200);
          expect(rows.filter((row) => c.belongsTo(row, other))).toEqual([]);
          expect(rows.filter((row) => !c.belongsTo(row, self))).toEqual([]);
        }
        // Controle: a leitura funciona. Sem isso, uma API fora do ar passaria no teste.
        const own = await apiGet('profile?select=id', sessionHeaders(self.token));
        expect(own.rows).toEqual([{ id: self.id }]);
      }
    });

    it('pedir direto o que é da outra conta volta vazio', async () => {
      for (const [self, other] of pairs) {
        for (const c of CASES) {
          for (const filter of c.probes(self, other)) {
            const { rows } = await apiGet(`${c.table}?select=*&${filter}`, sessionHeaders(self.token));
            expect(rows.filter((row) => !c.belongsTo(row, self))).toEqual([]);
          }
        }
      }
    });

    it('sem sessão, ou com sessão adulterada, não se lê nada', async () => {
      for (const c of CASES) {
        for (const headers of [publicHeaders(), sessionHeaders(tamper(rafael.token, carla.id))]) {
          const { status, rows } = await apiGet(`${c.table}?select=*`, headers);
          expect(rows).toEqual([]);
          expect(status).toBe(401);
        }
      }
    });
  });

  describe('pela sincronização', () => {
    it('cada conta recebe as próprias linhas e nenhuma da outra', async () => {
      for (const [self, other] of pairs) {
        const rows = await syncedRows(self);
        for (const row of rows) {
          const c = caseFor(row.table);
          if (c === null) continue;
          const data = { ...row.data, id: row.id };
          expect(c.belongsTo(data, other)).toBe(false);
          expect(c.belongsTo(data, self)).toBe(true);
        }
      }
    });

    it('o que o aparelho pede não muda de quem são as linhas', async () => {
      // Um aparelho adulterado manda o id da outra conta em todo lugar que o protocolo aceita.
      for (const [self, other] of pairs) {
        const forged = { user_id: other.id, id: other.id, sub: other.id };
        const rows = await syncedRows(self, {
          parameters: forged,
          subscriptions: [{ stream: 'por_pessoa', parameters: forged }],
        });
        expect(rows.filter((row) => row.id === other.id)).toEqual([]);
        for (const row of rows) {
          const c = caseFor(row.table);
          if (c !== null) expect(c.belongsTo({ ...row.data, id: row.id }, self)).toBe(true);
        }
      }
    });

    it('sem sessão, ou com sessão adulterada, a sincronização recusa', async () => {
      const noToken = await syncOnce({});
      expect(noToken.status).toBe(401);
      expect(noToken.rows).toEqual([]);

      const tampered = await syncOnce({ token: tamper(rafael.token, carla.id) });
      expect(tampered.status).toBe(401);
      expect(tampered.rows).toEqual([]);
    });
  });
});
