// Preparação e conferência dos cenários S, pelo lado do servidor.
//
// O veículo de teste nasce por SQL de administração, e não pelo app: os cenários S1 e S2
// provam o caminho do registro, e o cadastro do veículo tem tarefa própria. Quando a tabela
// `vehicle` ganhar as colunas definitivas, só `createTestVehicle` muda.
import { randomUUID } from 'node:crypto';
import { adminJson, adminSql, type Session } from './ambiente.ts';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function uuid(value: string): string {
  if (!UUID.test(value)) throw new Error(`Identificador inesperado no teste: ${value}`);
  return `'${value}'`;
}

/** Cria no servidor um veículo de teste do dono dado e devolve o `id`. */
export function createTestVehicle(owner: Session): string {
  const id = randomUUID();
  adminSql(`insert into public.vehicle (id, owner_id) values (${uuid(id)}, ${uuid(owner.id)});`);
  return id;
}

/** Apaga o veículo de teste e o que pende dele. */
export function removeTestVehicle(id: string): void {
  adminSql(`delete from public.vehicle where id = ${uuid(id)};`);
}

export type ServerRecord = { id: string; row_version: number; item_text: string | null };

/** As linhas de `record` do servidor com aquele `id`: nenhuma ou uma. */
export function serverRecords(id: string): ServerRecord[] {
  return adminJson<ServerRecord[]>(
    `select coalesce(json_agg(t), '[]'::json) from (
       select id, row_version, item_text from public.record where id = ${uuid(id)}
     ) t;`,
  );
}

/** Quantos registros o veículo tem no servidor. */
export function serverRecordCount(vehicleId: string): number {
  return adminJson<number>(`select to_json(count(*)::int) from public.record where vehicle_id = ${uuid(vehicleId)};`);
}

export type ServerRecordEdit = {
  kind: string;
  changes: Record<string, Record<string, unknown>>;
  result_version: number | null;
};

/** O histórico de edições de um registro no servidor, na ordem em que foi gravado. */
export function serverRecordEdits(recordId: string): ServerRecordEdit[] {
  return adminJson<ServerRecordEdit[]>(
    `select coalesce(json_agg(t order by t.result_version, t.created_at), '[]'::json) from (
       select kind, changes, result_version, created_at from public.record_edit where record_id = ${uuid(recordId)}
     ) t;`,
  );
}
