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
  adminSql,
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
  // CÓDIGO DE PROVA da B3a (PLT-10), não integrar: casos das tabelas mínimas da migração
  // 0020301. Os casos definitivos entram com as tarefas que criam as tabelas de verdade.
  {
    table: 'vehicle',
    belongsTo: (row, account) => row.owner_id === account.id,
    probes: (_self, other) => [`owner_id=eq.${other.id}`, `id=eq.${PROOF_ROWS[other.persona.key]?.vehicle}`],
  },
  {
    table: 'record',
    belongsTo: (row, account) => vehicleOwners.get(String(row.vehicle_id)) === account.id,
    probes: (_self, other) => [
      `vehicle_id=eq.${PROOF_ROWS[other.persona.key]?.vehicle}`,
      `id=eq.${PROOF_ROWS[other.persona.key]?.record}`,
      `author_id=eq.${other.id}`,
    ],
  },
  {
    table: 'record_edit',
    belongsTo: (row, account) => vehicleOwners.get(String(row.vehicle_id)) === account.id,
    probes: (_self, other) => [
      `vehicle_id=eq.${PROOF_ROWS[other.persona.key]?.vehicle}`,
      `record_id=eq.${PROOF_ROWS[other.persona.key]?.record}`,
      `edited_by=eq.${other.id}`,
    ],
  },
];

// CÓDIGO DE PROVA da B3a (PLT-10), não integrar: um veículo, um registro e uma linha de
// histórico para cada conta do teste, com ids fixos. As linhas ficam no banco (somem com
// `pnpm local:reset`): apagar deixaria avisos de remoção no conjunto de cada conta, e este
// teste confere também os avisos. Pelo mesmo motivo, os cenários S usam outra conta.
const PROOF_ROWS: Partial<Record<Session['persona']['key'], { vehicle: string; record: string; edit: string }>> = {
  rafael: {
    vehicle: 'b3a00000-0000-4000-8000-0000000000a1',
    record: 'b3a00000-0000-4000-8000-0000000000a2',
    edit: 'b3a00000-0000-4000-8000-0000000000a3',
  },
  carla: {
    vehicle: 'b3a00000-0000-4000-8000-0000000000c1',
    record: 'b3a00000-0000-4000-8000-0000000000c2',
    edit: 'b3a00000-0000-4000-8000-0000000000c3',
  },
};

/** Dono de cada veículo, lido do banco. */
const vehicleOwners = new Map<string, string>();

function prepareProofRows(accounts: readonly Session[]): void {
  for (const account of accounts) {
    const rows = PROOF_ROWS[account.persona.key];
    if (!rows) throw new Error(`Falta a linha de prova de ${account.persona.name}.`);
    adminSql(`
      insert into public.vehicle (id, owner_id) values ('${rows.vehicle}', '${account.id}')
        on conflict (id) do nothing;
      insert into public.record (id, vehicle_id, author_id, nature, sheet_type, item_text)
        values ('${rows.record}', '${rows.vehicle}', '${account.id}', 'replace', 'fluid', 'registro de prova')
        on conflict (id) do nothing;
      insert into public.record_edit (id, record_id, vehicle_id, edited_by, kind, changes, result_version)
        values ('${rows.edit}', '${rows.record}', '${rows.vehicle}', '${account.id}', 'edit', '{}'::jsonb, 1)
        on conflict (id) do nothing;
    `);
  }
  vehicleOwners.clear();
  const owners = adminJson<{ id: string; owner_id: string }[]>(
    `select coalesce(json_agg(json_build_object('id', id, 'owner_id', owner_id)), '[]'::json) from public.vehicle;`,
  );
  for (const owner of owners) vehicleOwners.set(owner.id, owner.owner_id);
}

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
    // CÓDIGO DE PROVA da B3a: espera também as linhas de prova da conta.
    const proof = PROOF_ROWS[account.persona.key];
    const arrived = (table: string, id: string | undefined) =>
      id === undefined || result.rows.some((row) => row.table === table && row.id === id);
    if (
      arrived('profile', account.id) &&
      arrived('vehicle', proof?.vehicle) &&
      arrived('record', proof?.record) &&
      arrived('record_edit', proof?.edit)
    ) {
      return result.rows;
    }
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
    prepareProofRows([rafael, carla]);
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
        // CÓDIGO DE PROVA da B3a: e cada conta lê as próprias linhas de prova.
        const proof = PROOF_ROWS[self.persona.key];
        for (const [table, id] of [
          ['vehicle', proof?.vehicle],
          ['record', proof?.record],
          ['record_edit', proof?.edit],
        ]) {
          const mine = await apiGet(`${table}?select=id&id=eq.${id}`, sessionHeaders(self.token));
          expect(mine.rows).toEqual([{ id }]);
        }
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
