// Prova B3b (descartável): o esquema do banco local, igual no Android e na web.
import { column, Schema, Table } from '@powersync/common';

// Tabela só do aparelho: a prova lê e grava nela. Não entra na fila de envio ao servidor,
// então nada daqui sobe (a subida por `sync_apply` é assunto da prova B3a).
const prova_nota = new Table(
  {
    texto: column.text,
    origem: column.text,
    criado_em: column.text,
  },
  { localOnly: true },
);

// Tabela sincronizada que já existe no servidor (B2). A prova só lê: serve para ver a
// descida da sincronização chegar ao banco cifrado, com várias abas.
const profile = new Table({
  created_at: column.text,
  updated_at: column.text,
  row_version: column.integer,
  display_name: column.text,
  email: column.text,
  plan: column.text,
  trial_started_at: column.text,
  trial_ends_at: column.text,
  paid_until: column.text,
  usage_events_enabled: column.integer,
});

export const esquemaDaProva = new Schema({ prova_nota, profile });

export type Nota = {
  id: string;
  texto: string | null;
  origem: string | null;
  criado_em: string | null;
};
