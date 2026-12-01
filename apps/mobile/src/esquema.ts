// CÓDIGO DE PROVA da B3a (PLT-10), não integrar.
//
// O banco local da prova: as três tabelas que a sincronização entrega, com parte das
// colunas, e a tabela só local das operações recusadas em definitivo (spec, seção 3.7).
import { Schema, Table, column } from '@powersync/common';

// Tabela em que o app grava: a fila guarda o valor anterior das colunas que mudaram e os
// dados da operação (`op_id` e `base_version`), que sobem por `sync_apply`.
const SYNCED = { trackPrevious: { onlyWhenChanged: true }, trackMetadata: true } as const;

export const LOCAL_SCHEMA = new Schema({
  vehicle: new Table({ owner_id: column.text, row_version: column.integer }),
  record: new Table(
    {
      vehicle_id: column.text,
      author_id: column.text,
      nature: column.text,
      sheet_type: column.text,
      item_text: column.text,
      row_version: column.integer,
      created_at: column.text,
      updated_at: column.text,
    },
    SYNCED,
  ),
  record_edit: new Table({
    record_id: column.text,
    vehicle_id: column.text,
    edited_by: column.text,
    edited_at: column.text,
    kind: column.text,
    changes: column.text,
    result_version: column.integer,
  }),
  local_refused_op: new Table(
    {
      op_id: column.text,
      vehicle_id: column.text,
      table: column.text,
      kind: column.text,
      payload: column.text,
      error_code: column.text,
      refused_at: column.text,
    },
    { localOnly: true },
  ),
});
