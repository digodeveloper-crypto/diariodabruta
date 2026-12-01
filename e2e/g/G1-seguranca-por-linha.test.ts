// G1 (DEF-01; spec, seções 3.1, 11 e 13):
// "Lista todas as tabelas e falha se alguma estiver sem segurança por linha, ou se uma tabela
// de 'não sincroniza' tiver política."
//
// O teste lê o catálogo do banco, então vale para toda tabela, de qualquer tarefa, sem que
// ninguém precise acrescentar caso aqui. Roda com `pnpm test:g`, com o ambiente local no ar.
import { beforeAll, describe, expect, it } from 'vitest';
import { adminJson, apiUrl, sessionHeaders, signIn, type Session } from '../support/ambiente.ts';
import { isNeverSynced, setsOf } from '../support/conjuntos.ts';

// Esquemas que pertencem ao Postgres e ao Supabase. As tabelas deles não são criadas por
// migração nossa e não são servidas pela API (o último caso deste arquivo confere isso).
// Todo o resto é nosso e entra na lista do G1.
const PLATFORM_SCHEMAS = [
  'pg_catalog',
  'information_schema',
  'auth',
  'storage',
  'vault',
  'extensions',
  'graphql',
  'graphql_public',
  'realtime',
  '_realtime',
  '_analytics',
  'net',
  'cron',
  'pgbouncer',
  'pgsodium',
  'pgsodium_masks',
  'supabase_functions',
  'supabase_migrations',
];

const APP_ROLES = ['anon', 'authenticated'];

const sqlList = (items: readonly string[]): string => items.map((item) => `'${item}'`).join(', ');

// Tabelas comuns e particionadas dos esquemas que não são da plataforma.
const OUR_TABLES = `
  select c.oid, n.nspname as schema, c.relname as name, c.relrowsecurity as rls
  from pg_class c
  join pg_namespace n on n.oid = c.relnamespace
  where c.relkind in ('r', 'p')
    and n.nspname not in (${sqlList(PLATFORM_SCHEMAS)})
    and n.nspname not like 'pg\\_toast%'
    and n.nspname not like 'pg\\_temp%'
`;

type Table = { schema: string; name: string; rls: boolean };
type Policy = { schema: string; table: string; policy: string; command: string; roles: string[] };
type Grant = { schema: string; table: string; role: string; privilege: string };

const tablesSql = `select coalesce(json_agg(t order by t.schema, t.name), '[]'::json) from (
  select schema, name, rls from (${OUR_TABLES}) o
) t;`;

function listTables(): Table[] {
  return adminJson<Table[]>(tablesSql);
}

function listPolicies(): Policy[] {
  return adminJson<Policy[]>(`select coalesce(json_agg(p), '[]'::json) from (
    select o.schema, o.name as "table", pol.polname as policy,
      case pol.polcmd when 'r' then 'select' when 'a' then 'insert' when 'w' then 'update'
        when 'd' then 'delete' else 'all' end as command,
      array(
        select case when r = 0 then 'public' else pg_get_userbyid(r) end
        from unnest(pol.polroles) as r
      ) as roles
    from pg_policy pol
    join (${OUR_TABLES}) o on o.oid = pol.polrelid
  ) p;`);
}

function listAppGrants(): Grant[] {
  return adminJson<Grant[]>(`select coalesce(json_agg(g), '[]'::json) from (
    select o.schema, o.name as "table", r.role, p.privilege
    from (${OUR_TABLES}) o
    cross join unnest(array[${sqlList(APP_ROLES)}]) as r(role)
    cross join unnest(array['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'TRUNCATE', 'REFERENCES', 'TRIGGER']) as p(privilege)
    where has_table_privilege(r.role, o.oid, p.privilege)
  ) g;`);
}

const fullName = (t: { schema: string; name: string }): string => `${t.schema}.${t.name}`;

describe('G1: toda tabela tem segurança por linha', () => {
  it('lista todas as tabelas e nenhuma está sem segurança por linha', () => {
    const tables = listTables();
    // Sem tabela nenhuma o teste passaria sem conferir nada.
    expect(tables.map(fullName)).toContain('public.profile');
    expect(tables.filter((t) => !t.rls).map(fullName)).toEqual([]);
  });

  it('acusa de fato uma tabela criada sem segurança por linha', () => {
    // Prova de que a consulta acima enxerga o problema: cria uma tabela sem proteção dentro
    // de uma transação, lista, e desfaz. Nada fica no banco.
    const tables = adminJson<Table[]>(`
      begin;
      create table public.g1_sonda_sem_protecao (id uuid primary key);
      ${tablesSql}
      rollback;
    `);
    expect(tables.filter((t) => !t.rls).map(fullName)).toContain('public.g1_sonda_sem_protecao');
    expect(listTables().map(fullName)).not.toContain('public.g1_sonda_sem_protecao');
  });

  it('toda tabela está na lista de conjuntos da spec (seção 3.1)', () => {
    // Tabela fora da lista não tem regra de quem recebe: não pode existir sem a spec dizer.
    const unknown = listTables().filter((t) => setsOf(t.name).length === 0);
    expect(unknown.map(fullName)).toEqual([]);
  });

  it('tabela de "não sincroniza" não tem política nenhuma', () => {
    const offending = listPolicies().filter((p) => isNeverSynced(p.table));
    expect(offending.map((p) => `${p.schema}.${p.table}: ${p.policy}`)).toEqual([]);
  });

  it('tabela de "não sincroniza" não vai para o serviço de sincronização', () => {
    const published = adminJson<{ schema: string; name: string }[]>(`
      select coalesce(json_agg(json_build_object('schema', schemaname, 'name', tablename)), '[]'::json)
      from pg_publication_tables;
    `);
    expect(published.filter((t) => isNeverSynced(t.name)).map(fullName)).toEqual([]);
  });
});

// A spec, seção 11, diz também: "Nenhuma tabela tem política de escrita para o app: toda
// escrita é feita por funções". O G4 prova isso tentando escrever; aqui fica a conferência
// de estrutura, que pega o erro na migração, antes de existir dado.
describe('G1: nenhuma tabela aceita escrita direta do app', () => {
  it('não existe política de escrita para o app', () => {
    const writes = listPolicies().filter(
      (p) => p.command !== 'select' && p.roles.some((role) => role === 'public' || APP_ROLES.includes(role)),
    );
    expect(writes.map((p) => `${p.schema}.${p.table}: ${p.policy} (${p.command})`)).toEqual([]);
  });

  it('os papéis do app não têm permissão além de leitura em tabela nenhuma', () => {
    // Inclui `truncate`, que a segurança por linha não barra, e o que o banco dá por padrão.
    const extra = listAppGrants().filter((g) => g.privilege !== 'SELECT');
    expect(extra.map((g) => `${g.schema}.${g.table}: ${g.role} ${g.privilege}`)).toEqual([]);
  });

  it('o app sem sessão não lê tabela nenhuma', () => {
    // Spec, seção 11: quem não tem conta só recebe o que as funções de link público devolvem.
    const anon = listAppGrants().filter((g) => g.role === 'anon');
    expect(anon.map((g) => `${g.schema}.${g.table}: ${g.privilege}`)).toEqual([]);
  });
});

// As tabelas da plataforma ficam fora da lista do G1. Algumas não têm segurança por linha
// (por exemplo, o controle interno das migrações). Isso só é aceitável porque a API não as
// serve: este caso prova, tabela por tabela, com uma sessão de verdade.
describe('G1: tabela da plataforma sem segurança por linha não é servida pela API', () => {
  let session: Session;

  beforeAll(async () => {
    session = await signIn('rafael');
  });

  it('a API recusa cada uma delas', async () => {
    const exposed = adminJson<{ schema: string; name: string }[]>(`
      select coalesce(json_agg(json_build_object('schema', n.nspname, 'name', c.relname)), '[]'::json)
      from pg_class c
      join pg_namespace n on n.oid = c.relnamespace
      where c.relkind in ('r', 'p')
        and not c.relrowsecurity
        and n.nspname in (${sqlList(PLATFORM_SCHEMAS)})
        and n.nspname not in ('pg_catalog', 'information_schema');
    `);
    const served: string[] = [];
    for (const table of exposed) {
      const response = await fetch(`${apiUrl}/rest/v1/${table.name}?select=*&limit=1`, {
        headers: { ...sessionHeaders(session.token), 'Accept-Profile': table.schema },
      });
      await response.arrayBuffer();
      if (response.ok) served.push(fullName(table));
    }
    expect(served).toEqual([]);
  });
});
