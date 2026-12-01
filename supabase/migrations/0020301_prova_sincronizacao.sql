-- CÓDIGO DE PROVA da B3a (PLT-10). Não integrar no ramo principal.
--
-- Tabelas mínimas para provar que um registro criado sem sinal sobe por `sync_apply` e
-- chega ao outro aparelho (spec, seção 4, cenários S1 e S2). Os nomes são os da spec, mas
-- cada tabela tem só as colunas que a prova usa. As tabelas definitivas nascem nas tarefas
-- que a spec indica (B7 e etapa 1), em migração própria.
--
-- As regras de toda migração valem aqui também (D-018):
--   1. A segurança por linha é ligada no mesmo arquivo que cria a tabela.
--   2. Nenhuma política de escrita para o app: toda escrita sobe por `sync_apply`.
--   3. As permissões são escritas uma a uma.

-- ---------------------------------------------------------------------------
-- vehicle: só o dono. Conjunto "por veículo".
-- ---------------------------------------------------------------------------

create table public.vehicle (
  id uuid primary key,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  row_version integer not null default 1,
  owner_id uuid not null references public.profile (id) on delete restrict
);

create index vehicle_owner_id_idx on public.vehicle (owner_id);

alter table public.vehicle enable row level security;

revoke all on table public.vehicle from public, anon, authenticated, service_role;

grant select on table public.vehicle to authenticated;

create policy vehicle_select_own
  on public.vehicle
  for select
  to authenticated
  using (owner_id = (select auth.uid()));

-- Na prova, `sync_apply` só lê o veículo, para conferir quem é o dono.
grant select on table public.vehicle to service_role;

-- ---------------------------------------------------------------------------
-- record: o registro. Id vindo do aparelho. Conjunto "por veículo".
-- ---------------------------------------------------------------------------

create table public.record (
  id uuid primary key,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  row_version integer not null default 1,
  vehicle_id uuid not null references public.vehicle (id) on delete cascade,
  -- Gravado pelo servidor na criação, com a conta da sessão.
  author_id uuid references public.profile (id) on delete set null,
  -- Obrigatórias na spec. Aqui sem a referência a `dict_sheet`, que ainda não existe.
  nature text not null,
  sheet_type text not null,
  item_text text,
  constraint record_nature_check check (nature in ('install', 'replace', 'inspect', 'repair', 'remove')),
  constraint record_sheet_type_check check (
    sheet_type in ('fluid', 'wear_part', 'tire', 'suspension', 'electrical', 'accessory', 'service')
  )
);

create index record_vehicle_id_idx on public.record (vehicle_id);

alter table public.record enable row level security;

revoke all on table public.record from public, anon, authenticated, service_role;

grant select on table public.record to authenticated;

create policy record_select_own_vehicle
  on public.record
  for select
  to authenticated
  using (
    exists (
      select 1 from public.vehicle v
      where v.id = record.vehicle_id and v.owner_id = (select auth.uid())
    )
  );

-- `sync_apply` cria e edita. Na prova não há exclusão.
grant select, insert, update on table public.record to service_role;

-- ---------------------------------------------------------------------------
-- record_edit: histórico de edições. Id do servidor. Conjunto "por veículo".
-- ---------------------------------------------------------------------------

create table public.record_edit (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  -- Sem chave estrangeira, como na spec: a linha sobrevive à limpeza do registro.
  record_id uuid not null,
  vehicle_id uuid not null references public.vehicle (id) on delete cascade,
  edited_by uuid references public.profile (id) on delete set null,
  edited_at timestamptz not null default now(),
  kind text not null,
  changes jsonb not null default '{}'::jsonb,
  result_version integer,
  constraint record_edit_kind_check check (kind in ('edit', 'delete', 'restore', 'conflict', 'merge'))
);

create index record_edit_record_id_idx on public.record_edit (record_id);
create index record_edit_vehicle_kind_idx on public.record_edit (vehicle_id, kind, edited_at);

alter table public.record_edit enable row level security;

revoke all on table public.record_edit from public, anon, authenticated, service_role;

grant select on table public.record_edit to authenticated;

create policy record_edit_select_own_vehicle
  on public.record_edit
  for select
  to authenticated
  using (
    exists (
      select 1 from public.vehicle v
      where v.id = record_edit.vehicle_id and v.owner_id = (select auth.uid())
    )
  );

-- Só `sync_apply` escreve, e só acrescenta.
grant insert on table public.record_edit to service_role;

-- ---------------------------------------------------------------------------
-- sync_op: idempotência de `sync_apply`. "Não sincroniza": sem política e fora da publicação.
-- ---------------------------------------------------------------------------

create table public.sync_op (
  op_id uuid primary key,
  profile_id uuid not null references public.profile (id) on delete cascade,
  result jsonb not null,
  applied_at timestamptz not null default now()
);

alter table public.sync_op enable row level security;

revoke all on table public.sync_op from public, anon, authenticated, service_role;

grant select, insert on table public.sync_op to service_role;

-- ---------------------------------------------------------------------------
-- Serviço de sincronização: lê e replica só as tabelas que descem para o aparelho.
-- ---------------------------------------------------------------------------

grant select on table public.vehicle to powersync_role;
grant select on table public.record to powersync_role;
grant select on table public.record_edit to powersync_role;

alter publication powersync add table public.vehicle;
alter publication powersync add table public.record;
alter publication powersync add table public.record_edit;
