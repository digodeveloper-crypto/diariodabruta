-- CÓDIGO DE PROVA da B3a (PLT-10), não integrar.
--
-- Banco de medição das conexões longas. Não é o banco do app nem uma migração dele: é um
-- Postgres descartável que sobe ao lado do serviço de sincronização e some com ele.
-- Guarda só um contador, sem dado de pessoa nem de veículo.

-- Estado do próprio serviço de sincronização, num banco à parte.
create database powersync_storage;

create table tick (
  id text primary key,
  n bigint not null,
  at timestamptz not null default now()
);

-- Mesma regra do banco do app: a tabela nasce com segurança por linha, e ninguém ganha
-- permissão. Só o serviço de sincronização lê, por replicação.
alter table tick enable row level security;

insert into tick (id, n) values ('relogio', 0);

create publication powersync for table tick;
