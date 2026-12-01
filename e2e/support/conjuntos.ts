// Conjuntos de sincronização, copiados da spec, seção 3.1 ("Esta é a única lista de conjuntos").
//
// Os testes G usam esta lista para saber o que cada tabela pode ter. Ela só muda quando a
// spec mudar: tabela nova que não está aqui faz o G1 falhar, de propósito.

export type SyncSet = 'por_veiculo' | 'so_do_dono' | 'por_pessoa' | 'global' | 'nao_sincroniza';

// Algumas tabelas se dividem por linha entre dois conjuntos (por exemplo, `attachment`
// conforme `kind`); por isso cada tabela aponta para uma lista.
export const SYNC_SETS: Readonly<Record<SyncSet, readonly string[]>> = {
  por_veiculo: [
    'vehicle',
    'vehicle_person',
    'vehicle_component',
    'visit',
    'record',
    'record_edit',
    'attachment',
    'shop',
    'shop_confirmation_status',
    'evidence',
    'reminder',
    'odometer_reading',
    'pressure_card',
    'trip',
    'trip_check',
    'ownership_period',
  ],
  so_do_dono: [
    'record_private',
    'visit_private',
    'attachment',
    'shop_confirmation_private',
    'vehicle_member',
    'record_note',
  ],
  por_pessoa: [
    'profile',
    'preference',
    'reminder_notice',
    'record_note',
    'dict_item',
    'dict_synonym',
    'dict_brand',
    'dict_product',
  ],
  global: [
    'dict_meta',
    'dict_sheet',
    'dict_sheet_field',
    'dict_component',
    'dict_location',
    'dict_interval',
    'dict_inspection',
    'dict_terrain',
    'dict_terrain_effect',
    'dict_occurrence',
    'dict_coherence_rule',
    'dict_document_template',
    'config_public',
    'dict_item',
    'dict_synonym',
    'dict_brand',
    'dict_product',
  ],
  nao_sincroniza: [
    'invite',
    'consent',
    'trial_device',
    'shop_confirmation',
    'transfer',
    'history_ask',
    'request_block',
    'sale_report',
    'dict_blocklist',
    'dict_candidate',
    'dict_decision',
    'dict_correction',
    'dict_embedding',
    'config_private',
    'ai_usage',
    'ai_call_log',
    'ai_request',
    'sync_op',
    'subscription',
    'event',
    'rate_counter',
  ],
};

/** Conjuntos a que a tabela pertence. Lista vazia: a tabela não está na spec. */
export function setsOf(table: string): SyncSet[] {
  return (Object.keys(SYNC_SETS) as SyncSet[]).filter((set) => SYNC_SETS[set].includes(table));
}

/** Tabela de "não sincroniza": nenhuma política para o app e fora do serviço de sincronização. */
export function isNeverSynced(table: string): boolean {
  return SYNC_SETS.nao_sincroniza.includes(table);
}

/** Tabela com linhas que pertencem a uma conta ou a um veículo: entra no G2. */
export function isIsolatedByAccount(table: string): boolean {
  const sets = setsOf(table);
  return sets.includes('por_veiculo') || sets.includes('so_do_dono') || sets.includes('por_pessoa');
}
