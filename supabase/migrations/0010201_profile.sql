-- B2 (DEF-01, DEF-02, DEF-09): primeira tabela do banco, `profile` (spec, seção 3.2),
-- e a credencial de leitura do serviço de sincronização (spec, seções 4 e 11).
--
-- Regras que este arquivo segue e que toda migração de tabela repete:
--   1. A segurança por linha é ligada aqui, no mesmo arquivo que cria a tabela.
--   2. Nenhuma política de escrita para o app: toda escrita sobe por função do servidor.
--   3. As permissões são escritas uma a uma. Nada fica por conta do padrão do banco.

-- ---------------------------------------------------------------------------
-- profile: uma linha por conta. Conjunto "por pessoa".
-- ---------------------------------------------------------------------------

create table public.profile (
  -- Igual ao id do usuário na autenticação. A linha nasce pelo gatilho abaixo.
  id uuid primary key references auth.users (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  row_version integer not null default 1,
  display_name text not null,
  -- Cópia em minúsculas do e-mail da autenticação, mantida por gatilho (GAR-17).
  email text not null,
  plan text not null default 'free',
  trial_started_at timestamptz,
  trial_ends_at timestamptz,
  paid_until timestamptz,
  usage_events_enabled boolean not null default true,
  constraint profile_display_name_max check (char_length(display_name) <= 60),
  constraint profile_plan_check check (plan in ('free', 'trial', 'paid')),
  -- A unicidade já cria o índice de `email` que a spec pede.
  constraint profile_email_key unique (email)
);

alter table public.profile enable row level security;

-- Tira tudo o que o padrão do banco dá aos papéis da API e devolve só o necessário.
revoke all on table public.profile from public, anon, authenticated, service_role;

-- O app só lê, e só a própria linha.
grant select on table public.profile to authenticated;

create policy profile_select_own
  on public.profile
  for select
  to authenticated
  using (id = (select auth.uid()));

-- As funções do servidor usam a credencial de serviço. Não há `insert`: a linha só nasce por gatilho.
grant select, update, delete on table public.profile to service_role;

-- ---------------------------------------------------------------------------
-- Gatilhos na autenticação: a linha nasce no cadastro e o e-mail acompanha a conta.
-- ---------------------------------------------------------------------------

create function public.profile_on_auth_user_created()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profile (id, display_name, email)
  values (
    new.id,
    -- Nome vindo do login. O texto é dado do usuário: só é aparado e cortado em 60.
    left(
      coalesce(
        nullif(btrim(new.raw_user_meta_data ->> 'full_name'), ''),
        nullif(btrim(new.raw_user_meta_data ->> 'name'), ''),
        ''
      ),
      60
    ),
    lower(new.email)
  );
  return new;
end;
$$;

create function public.profile_on_auth_user_email_changed()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.profile
  set email = lower(new.email),
      updated_at = now(),
      row_version = row_version + 1
  where id = new.id;
  return new;
end;
$$;

revoke all on function public.profile_on_auth_user_created() from public, anon, authenticated, service_role;
revoke all on function public.profile_on_auth_user_email_changed() from public, anon, authenticated, service_role;

create trigger profile_on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.profile_on_auth_user_created();

create trigger profile_on_auth_user_email_changed
  after update of email on auth.users
  for each row
  when (new.email is distinct from old.email)
  execute function public.profile_on_auth_user_email_changed();

-- ---------------------------------------------------------------------------
-- Serviço de sincronização: credencial própria, só de leitura, e a lista do que ele replica.
-- ---------------------------------------------------------------------------

-- Nasce sem senha, portanto sem como entrar. A senha é posta fora da migração:
-- no ambiente local, por `pnpm local:up`; em produção, pelo responsável.
-- Ignora a segurança por linha de propósito: quem filtra o que cada aparelho recebe
-- são as regras dos conjuntos, em sync/ (spec, seção 11).
create role powersync_role with login replication bypassrls;

grant usage on schema public to powersync_role;
grant select on table public.profile to powersync_role;

-- Só entram na publicação as tabelas dos conjuntos que descem para o aparelho (spec, seção 3.1).
-- Tabela de "não sincroniza" nunca entra. Cada migração que cria tabela sincronizada acrescenta:
--   grant select on table public.<tabela> to powersync_role;
--   alter publication powersync add table public.<tabela>;
create publication powersync for table public.profile;
