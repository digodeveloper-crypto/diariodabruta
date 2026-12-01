// S2 (spec, seção 4): A e B, sem rede, editam o mesmo campo do mesmo registro. A religa
// primeiro, depois B. Vale o valor de B, que chegou por último. O valor de A está em
// `record_edit` com `kind = conflict`.
//
// Quem decide é a ordem de chegada ao servidor e a `base_version`, nunca o relógio do aparelho.
import { randomUUID } from 'node:crypto';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { signIn } from '../support/ambiente.ts';
import { openDevice, until, type Device } from '../support/aparelho.ts';
import { createTestVehicle, removeTestVehicle, serverRecordEdits, serverRecords } from '../support/cenario.ts';

type LocalRecord = { id: string; item_text: string | null; row_version: number | null };
type LocalEdit = { kind: string; changes: string; result_version: number | null };

describe('S2: dois aparelhos editam o mesmo campo sem rede', () => {
  let a: Device;
  let b: Device;
  let vehicleId: string;

  beforeAll(async () => {
    // Dois aparelhos da mesma conta, cada um com a sua sessão, o seu banco e a sua rede.
    // A conta é a do Marcos, e não as do teste G2 (Rafael e Carla): o cenário cria e apaga um
    // veículo, o aviso de remoção fica no conjunto da conta, e o G2 confere tudo o que a
    // sincronização já entregou às contas dele.
    const owner = await signIn('marcos');
    vehicleId = createTestVehicle(owner);
    a = await openDevice({ name: 'A', session: owner });
    b = await openDevice({ name: 'B', session: await signIn('marcos') });
    await until('o veículo chegar ao aparelho A', () => a.row('vehicle', vehicleId));
    await until('o veículo chegar ao aparelho B', () => b.row('vehicle', vehicleId));
  });

  afterAll(async () => {
    await a?.destroy();
    await b?.destroy();
    if (vehicleId) removeTestVehicle(vehicleId);
  });

  it('vale o valor que chegou por último e o outro fica no histórico como conflito', async () => {
    const recordId = randomUUID();
    const text = async (device: Device) => (await device.row<LocalRecord>('record', recordId))?.item_text;
    const version = async (device: Device) => (await device.row<LocalRecord>('record', recordId))?.row_version;

    // 1. Com rede, A cria o registro e os dois aparelhos ficam com a versão 1.
    await a.createRow('record', recordId, {
      vehicle_id: vehicleId,
      nature: 'replace',
      sheet_type: 'fluid',
      item_text: 'valor original',
    });
    await until('o aparelho A receber a versão 1', async () => (await version(a)) === 1);
    await until('o aparelho B receber a versão 1', async () => (await version(b)) === 1);

    // 2. Sem rede, cada um edita o mesmo campo.
    await a.network.cut();
    await b.network.cut();
    const opA = await a.updateRow('record', recordId, { item_text: 'valor de A' });
    const opB = await b.updateRow('record', recordId, { item_text: 'valor de B' });

    // As duas operações partem da mesma versão e levam o valor que cada aparelho via.
    const edit = { table: 'record', id: recordId, kind: 'update', base_version: 1, old: { item_text: 'valor original' } };
    expect(await a.queue()).toEqual([{ ...edit, op_id: opA, values: { item_text: 'valor de A' } }]);
    expect(await b.queue()).toEqual([{ ...edit, op_id: opB, values: { item_text: 'valor de B' } }]);

    // 3. A religa primeiro: o valor de A chega ao servidor.
    a.network.restore();
    await until('a fila do aparelho A esvaziar', async () => (await a.pending()) === 0);
    expect(serverRecords(recordId)).toEqual([{ id: recordId, row_version: 2, item_text: 'valor de A' }]);
    // B continua sem rede, com o que ele mesmo escreveu.
    expect(await text(b)).toBe('valor de B');
    expect(await b.pending()).toBe(1);

    // 4. B religa depois: vale o valor de B, que chegou por último.
    b.network.restore();
    await until('a fila do aparelho B esvaziar', async () => (await b.pending()) === 0);
    expect(b.deliveries.at(-1)?.results).toEqual([
      { op_id: opB, status: 'applied', error_code: null, temporary: false, row_version: 3 },
    ]);
    expect(serverRecords(recordId)).toEqual([{ id: recordId, row_version: 3, item_text: 'valor de B' }]);

    // Os dois aparelhos terminam com o valor de B.
    await until('o aparelho A receber o valor de B', async () => (await version(a)) === 3);
    await until('o aparelho B receber a versão final', async () => (await version(b)) === 3);
    expect(await text(a)).toBe('valor de B');
    expect(await text(b)).toBe('valor de B');

    // 5. O valor de A, que perdeu, está no histórico de edições como conflito.
    const conflicts = serverRecordEdits(recordId).filter((row) => row.kind === 'conflict');
    expect(conflicts).toHaveLength(1);
    expect(conflicts[0]?.changes).toEqual({ item_text: { lost: 'valor de A', kept: 'valor de B' } });

    // E o histórico chega aos dois aparelhos pela sincronização.
    for (const device of [a, b]) {
      const local = await until(`o conflito chegar ao aparelho ${device.name}`, () =>
        device.db.getOptional<LocalEdit>(`SELECT kind, changes, result_version FROM record_edit WHERE record_id = ? AND kind = 'conflict'`, [
          recordId,
        ]),
      );
      expect(JSON.parse(local.changes)).toEqual({ item_text: { lost: 'valor de A', kept: 'valor de B' } });
    }
  });
});
