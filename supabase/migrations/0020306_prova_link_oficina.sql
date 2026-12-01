-- CÓDIGO DE PROVA da B3f (DEF-03, PLT-07). Não integrar no ramo principal.
--
-- O mínimo para provar a página pública da oficina por link: a tabela `shop_confirmation`
-- com os nomes da spec (seção 3.3), as duas tabelas de configuração só com as chaves que a
-- prova lê (seção 16) e o contador do limite de tentativas por endereço (seção 8.6).
-- Tudo de "não sincroniza": segurança por linha ligada aqui, nenhuma política, nenhuma
-- permissão para o app; só a credencial de serviço alcança, pelas funções.
--
-- Fica fora da prova: as chaves estrangeiras para `vehicle`, `visit` e `record` (essas
-- tabelas não existem no ramo principal), a projeção `shop_confirmation_status` e
-- `shop_confirmation_private`, que são da F3-02.

-- ---------------------------------------------------------------------------
-- config_public e config_private: só as chaves que a prova usa. A carga de verdade é da B7.
-- ---------------------------------------------------------------------------

create table public.config_public (
  key text primary key,
  value jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.config_public enable row level security;
revoke all on table public.config_public from public, anon, authenticated, service_role;
grant select on table public.config_public to service_role;

create table public.config_private (
  key text primary key,
  value jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.config_private enable row level security;
revoke all on table public.config_private from public, anon, authenticated, service_role;
grant select on table public.config_private to service_role;

-- Valores iniciais da spec, seção 16.
insert into public.config_public (key, value) values ('shop_link_days', '30');
insert into public.config_private (key, value) values ('rl_link_attempts_per_hour', '10');

-- ---------------------------------------------------------------------------
-- shop_confirmation: o link da oficina. O código nunca é gravado, só o SHA-256 dele.
-- ---------------------------------------------------------------------------

create table public.shop_confirmation (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  vehicle_id uuid not null,
  visit_id uuid,
  record_id uuid,
  created_by uuid references public.profile (id) on delete set null,
  token_hash text not null,
  expires_at timestamptz not null,
  status text not null default 'pending',
  shop_name text,
  shop_phone text,
  shop_cnpj text,
  note text,
  answered_at timestamptz,
  creator_hash text,
  opener_hash text,
  -- Só da prova: o texto do item que a página mostra, no lugar da leitura de `visit` e `record`.
  prova_item_text text not null,
  constraint shop_confirmation_token_hash_key unique (token_hash),
  constraint shop_confirmation_token_hash_format check (token_hash ~ '^[0-9a-f]{64}$'),
  constraint shop_confirmation_target check ((visit_id is null) <> (record_id is null)),
  constraint shop_confirmation_status_check
    check (status in ('pending', 'confirmed', 'not_recognized', 'self', 'expired', 'revoked')),
  constraint shop_confirmation_note_max check (char_length(note) <= 280)
);

create index shop_confirmation_visit_id_idx on public.shop_confirmation (visit_id);
create index shop_confirmation_record_id_idx on public.shop_confirmation (record_id);

alter table public.shop_confirmation enable row level security;
revoke all on table public.shop_confirmation from public, anon, authenticated, service_role;
grant select, insert, update on table public.shop_confirmation to service_role;

-- ---------------------------------------------------------------------------
-- rate_counter: tentativas por endereço. A chave leva só o resumo do endereço de rede.
-- ---------------------------------------------------------------------------

create table public.rate_counter (
  key text not null,
  window_start timestamptz not null,
  count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (key, window_start)
);

alter table public.rate_counter enable row level security;
revoke all on table public.rate_counter from public, anon, authenticated, service_role;
grant select, insert, update on table public.rate_counter to service_role;
