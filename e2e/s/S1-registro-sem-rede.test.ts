// S1 (spec, seção 4): o cliente A cria um registro com a rede cortada, encerra e reabre o
// banco local, e religa a rede. A operação sobe uma vez por `sync_apply`; o registro aparece
// no cliente B com o mesmo `id` e `row_version = 1`; reenviar o mesmo `op_id` não cria outra
// linha.
import { randomUUID } from 'node:crypto';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { signIn } from '../support/ambiente.ts';
import { openDevice, syncApply, until, type Device, type Op } from '../support/aparelho.ts';
import { createTestVehicle, removeTestVehicle, serverRecordCount, serverRecords } from '../support/cenario.ts';

type LocalRecord = { id: string; vehicle_id: string; item_text: string | null; row_version: number | null };

describe('S1: registro criado sem rede', () => {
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

  it('sobe uma vez, chega ao outro aparelho com o mesmo id e não duplica no reenvio', async () => {
    const recordId = randomUUID();
    const values = { vehicle_id: vehicleId, nature: 'replace', sheet_type: 'fluid', item_text: 'óleo do motor' };

    // 1. Sem rede, A cria o registro. Ele fica no banco local e na fila.
    await a.network.cut();
    const opId = await a.createRow('record', recordId, values);
    expect(await a.row<LocalRecord>('record', recordId)).toMatchObject({ id: recordId, item_text: 'óleo do motor' });
    expect(await a.pending()).toBe(1);

    // 2. A encerra e reabre o banco local, ainda sem rede. O registro e a fila continuam,
    //    e a operação guardada é a mesma, com o mesmo `op_id`.
    await a.close();
    await a.open();
    expect(await a.row<LocalRecord>('record', recordId)).toMatchObject({ id: recordId, item_text: 'óleo do motor' });
    const queued = await a.queue();
    expect(queued).toEqual([
      { op_id: opId, table: 'record', id: recordId, kind: 'create', base_version: 0, values, old: {} },
    ] satisfies Op[]);

    // Enquanto a rede está cortada, nada chegou ao servidor nem ao aparelho B.
    await new Promise((resolve) => setTimeout(resolve, 2_000));
    expect(a.deliveries).toHaveLength(0);
    expect(serverRecords(recordId)).toEqual([]);
    expect(await b.row('record', recordId)).toBeNull();

    // 3. A rede volta. A fila sobe sozinha e esvazia.
    a.network.restore();
    await until('a fila do aparelho A esvaziar', async () => (await a.pending()) === 0);

    // A operação subiu uma vez por `sync_apply` e foi aplicada com `row_version = 1`.
    const sent = a.deliveries.filter((delivery) => delivery.ops.some((op) => op.op_id === opId));
    expect(sent).toHaveLength(1);
    expect(sent[0]?.ops).toEqual(queued);
    expect(sent[0]?.results).toEqual([
      { op_id: opId, status: 'applied', error_code: null, temporary: false, row_version: 1 },
    ]);
    expect(serverRecords(recordId)).toEqual([{ id: recordId, row_version: 1, item_text: 'óleo do motor' }]);

    // O registro aparece no aparelho B com o mesmo `id` e `row_version = 1`.
    const atB = await until('o registro chegar ao aparelho B', () => b.row<LocalRecord>('record', recordId));
    expect(atB).toMatchObject({ id: recordId, vehicle_id: vehicleId, item_text: 'óleo do motor', row_version: 1 });
    // E o aparelho A recebe de volta a versão que o servidor gravou.
    await until(
      'o aparelho A receber a versão do servidor',
      async () => (await a.row<LocalRecord>('record', recordId))?.row_version === 1,
    );

    // 4. Reenviar o mesmo `op_id` devolve o resultado guardado e não cria outra linha.
    const before = serverRecordCount(vehicleId);
    const again = await syncApply(a.session.token, queued);
    expect(again.status).toBe(200);
    expect(again.results).toEqual(sent[0]?.results);
    // Também quando o reenvio parte da outra instalação da mesma conta.
    const fromB = await syncApply(b.session.token, queued);
    expect(fromB.results).toEqual(sent[0]?.results);
    expect(serverRecordCount(vehicleId)).toBe(before);
    expect(serverRecords(recordId)).toEqual([{ id: recordId, row_version: 1, item_text: 'óleo do motor' }]);
  });
});
