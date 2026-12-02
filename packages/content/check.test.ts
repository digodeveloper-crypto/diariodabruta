import { describe, expect, it } from 'vitest';
import texts from '../texts/baseline.json' with { type: 'json' };
import blocklist from './blocklist.json' with { type: 'json' };
import brands from './brands.json' with { type: 'json' };
import { check_passed, format_report, run_content_check, type ApprovalOrigin, type ContentCheckInput, type Migration } from './check.ts';
import coherence from './coherence.json' with { type: 'json' };
import components from './components.json' with { type: 'json' };
import coverage_tests from './coverage_tests.json' with { type: 'json' };
import documents from './documents.json' with { type: 'json' };
import inspections from './inspections.json' with { type: 'json' };
import intervals from './intervals.json' with { type: 'json' };
import items from './items.json' with { type: 'json' };
import locations from './locations.json' with { type: 'json' };
import normalize_cases from './normalize_cases.json' with { type: 'json' };
import occurrences from './occurrences.json' with { type: 'json' };
import products from './products.json' with { type: 'json' };
import sheets from './sheets.json' with { type: 'json' };
import synonyms from './synonyms.json' with { type: 'json' };
import terrains from './terrains.json' with { type: 'json' };
import type { ContentFile } from './validate.ts';

// Os arquivos de verdade; cada teste mexe numa cópia.
const FILES: Record<ContentFile, unknown> = {
  'sheets.json': sheets,
  'components.json': components,
  'locations.json': locations,
  'items.json': items,
  'synonyms.json': synonyms,
  'brands.json': brands,
  'products.json': products,
  'intervals.json': intervals,
  'inspections.json': inspections,
  'terrains.json': terrains,
  'occurrences.json': occurrences,
  'coherence.json': coherence,
  'documents.json': documents,
  'blocklist.json': blocklist,
  'coverage_tests.json': coverage_tests,
  'normalize_cases.json': normalize_cases,
};

type Files = {
  -readonly [K in ContentFile]: K extends 'intervals.json' ? { severe_factor: unknown; intervals: Record<string, unknown>[] } : Record<string, unknown>[];
};

interface Options {
  change?: (files: Files, texts: Record<string, unknown>) => void;
  approvals?: Partial<ContentCheckInput['approvals']>;
  migrations?: Migration[];
}

function run({ change, approvals = {}, migrations = [] }: Options = {}) {
  const files = JSON.parse(JSON.stringify(FILES)) as Files;
  const copy = JSON.parse(JSON.stringify(texts)) as Record<string, unknown>;
  change?.(files, copy);
  return run_content_check({
    files,
    texts: copy,
    approvals: { 'intervals.json': [], 'inspections.json': [], ...approvals },
    migrations,
    baseline_version: 'abc123def456',
  });
}

function status_of(result: ReturnType<typeof run>, step: number) {
  return result.steps.find((item) => item.step === step);
}

// Um teste de cobertura pequeno, com uma frase reservada que falha de propósito.
function small_coverage(files: Files) {
  files['coverage_tests.json'] = [
    { phrase: 'troquei o óleo do motor', term: 'óleo do motor', expected_item: 'itm_oleo_motor', reserved: false },
    { phrase: 'troquei o filtro de ar', term: 'filtro de ar', expected_item: 'itm_oleo_motor', reserved: false },
    { phrase: 'frase reservada de teste', term: 'termo reservado xyz', expected_item: 'itm_oleo_motor', reserved: true },
    { phrase: 'troquei a bateria', term: 'bateria', expected_item: 'itm_bateria', reserved: true },
  ];
}

describe('content:check na baseline de verdade', () => {
  const result = run();

  // Pronto da C4: os passos 1 a 9 passam; o 10 espera a C5 e o 11 espera a carga da F1-02.
  it('os passos 1 a 9 passam e o 10 e o 11 ficam pendentes', () => {
    expect(result.steps.map((item) => [item.step, item.status])).toEqual([
      [1, 'ok'], [2, 'ok'], [3, 'ok'], [4, 'ok'], [5, 'ok'], [6, 'ok'], [7, 'ok'], [8, 'ok'], [9, 'ok'], [10, 'pending'], [11, 'pending'],
    ]);
    expect(check_passed(result, false)).toBe(true);
    expect(check_passed(result, true)).toBe(false);
  }, 60_000);
});

describe('passos 1 a 5', () => {
  it('1: recusa código fora do formato e código repetido', () => {
    const bad = run({ change: (files) => { (files['items.json'][0] as { code: string }).code = 'oleo'; } });
    expect(status_of(bad, 1)?.status).toBe('fail');
    expect(status_of(bad, 2)?.problems).toEqual(['o passo 1 falhou']);
    const twice = run({ change: (files) => { files['documents.json'].push({ ...files['documents.json'][0] }); } });
    expect(status_of(twice, 1)?.problems).toContain('documents.json: código repetido doc_licenciamento');
  });

  it('1: erro de esquema numa frase reservada não diz qual é', () => {
    const result = run({
      change: (files) => {
        const index = files['coverage_tests.json'].findIndex((test) => test.reserved === true);
        (files['coverage_tests.json'][index] as { expected_item: string }).expected_item = 'sem_formato';
      },
    });
    expect(status_of(result, 1)?.problems).toEqual(['coverage_tests.json (frase reservada): must match pattern "^itm_[a-z0-9_]{3,40}$"']);
  });

  it('2: recusa sinônimo com o texto normalizado de outro item, e repetido no mesmo item', () => {
    const result = run({
      change: (files) => {
        files['synonyms.json'].push({ text: 'Óleo do Motor', item_code: 'itm_filtro_oleo', kind: 'popular' });
        files['synonyms.json'].push({ text: 'oleos do motor', item_code: 'itm_oleo_motor', kind: 'popular' });
      },
    });
    expect(status_of(result, 2)?.problems).toEqual([
      '"oleo motor" aparece em itm_oleo_motor e em itm_filtro_oleo',
      '"oleo motor" aparece em itm_oleo_motor e em itm_oleo_motor',
    ]);
  });

  it('3: recusa referência que não existe e conta as reservadas sem dizer quais', () => {
    const result = run({
      change: (files, copy) => {
        files['synonyms.json'].push({ text: 'algo novo', item_code: 'itm_nao_existe', kind: 'popular' });
        for (const test of files['coverage_tests.json']) if (test.reserved === true) test.expected_item = 'itm_nao_existe_reservado';
        delete copy['coherence.avance_sem_toldo'];
      },
    });
    const problems = status_of(result, 3)?.problems ?? [];
    expect(problems).toContain('sinônimo "algo novo": item itm_nao_existe não existe');
    expect(problems).toContain('50 frase(s) reservada(s) apontam para item que não existe');
    expect(problems).toContain('o texto coherence.avance_sem_toldo não existe em packages/texts');
    expect(format_report(result)).not.toContain('itm_nao_existe_reservado');
  });

  it('3: exige o código reservado e as chaves de campo reservadas', () => {
    const result = run({
      change: (files) => {
        files['items.json'] = files['items.json'].filter((item) => item.code !== 'itm_conferencia_mensal');
        files['synonyms.json'] = files['synonyms.json'].filter((synonym) => synonym.item_code !== 'itm_conferencia_mensal');
        const tire = files['sheets.json'].find((sheet) => sheet.type === 'tire') as { fields: { key: string }[] };
        tire.fields = tire.fields.filter((field) => field.key !== 'tire_size');
      },
    });
    const problems = status_of(result, 3)?.problems ?? [];
    expect(problems).toContain('o código reservado itm_conferencia_mensal não existe');
    expect(problems).toContain('a ficha tire não tem a chave reservada tire_size');
  });

  // O esquema já exige a fonte; o passo 4 confere de novo, para a regra não depender só dele.
  it('4: intervalo e inspeção de item sem fonte não passam', () => {
    const result = run({
      change: (files) => {
        (files['intervals.json'].intervals[0] as { source_title: string }).source_title = ' ';
        const inspection = files['inspections.json'].find((row) => typeof row.item_code === 'string') as { source_url: string | null };
        inspection.source_url = null;
      },
    });
    expect(check_passed(result, false)).toBe(false);
  });

  it('4: aceita o fator de uso severo com fonte', () => {
    const result = run({
      change: (files) => {
        files['intervals.json'].severe_factor = { value: 0.5, source_title: 'Fonte', source_url: 'https://exemplo.org/x', checked_at: '2026-12-01' };
      },
    });
    expect(status_of(result, 4)?.status).toBe('ok');
  });

  it('5: recusa bloco abaixo do mínimo', () => {
    const result = run({
      change: (files) => {
        files['terrains.json'] = files['terrains.json'].filter((terrain) => terrain.code !== 'ter_serra');
        files['coherence.json'] = files['coherence.json'].slice(0, 19);
      },
    });
    const problems = status_of(result, 5)?.problems ?? [];
    expect(problems).toContain('terrenos: falta ter_serra');
    expect(problems).toContain('regras de coerência: 19, o mínimo é 20');
  });
});

describe('passos 6 e 9: teste de cobertura', () => {
  const result = run({ change: small_coverage });

  it('conta as frases de ajuste e as reservadas em separado', () => {
    expect(result.coverage?.tuning).toMatchObject({ total: 2, passed: 1 });
    expect(result.coverage?.reserved).toEqual({ total: 2, passed: 1 });
    expect(status_of(result, 6)?.problems).toEqual([
      'frases de ajuste: 50.0%, o mínimo é 90%',
      'frases reservadas: 50.0%, o mínimo é 85%',
    ]);
  });

  it('o relatório lista a frase de ajuste que falhou e, das reservadas, só o percentual', () => {
    const report = format_report(result);
    expect(report).toContain('"filtro de ar": esperado itm_oleo_motor; veio itm_filtro_ar');
    expect(report).toContain('frases reservadas: 50.0%');
    expect(report).not.toContain('termo reservado xyz');
    expect(report).not.toContain('frase reservada de teste');
    expect(report).not.toContain('bateria');
    expect(status_of(result, 9)?.status).toBe('ok');
  });
});

describe('passos 7 e 8', () => {
  it('7: recusa litro, torque e dado de fábrica', () => {
    const result = run({
      change: (files) => {
        files['synonyms.json'].push({ text: 'óleo do motor 4,5 litros', item_code: 'itm_oleo_motor', kind: 'popular' });
        files['synonyms.json'].push({ text: 'aperto de 120 Nm', item_code: 'itm_porca_roda', kind: 'popular' });
        files['synonyms.json'].push({ text: 'roda de fábrica', item_code: 'itm_roda', kind: 'popular' });
      },
    });
    const problems = status_of(result, 7)?.problems ?? [];
    expect(problems).toContain('sinônimo de itm_oleo_motor: litro em "óleo do motor 4,5 litros"');
    expect(problems).toContain('sinônimo de itm_porca_roda: torque em "aperto de 120 Nm"');
    expect(problems).toContain('sinônimo de itm_roda: dado de fábrica em "roda de fábrica"');
  });

  it('7: recusa marca no texto de uma inspeção, mas não na fonte', () => {
    const brand = (brands as { code: string; name: string }[]).find((row) => row.code === 'brd_4wd_brasil');
    const result = run({
      change: (files, copy) => {
        const key = (files['inspections.json'][0] as { text_key: string }).text_key;
        copy[key] = `Conferir com a ${brand?.name ?? ''}.`;
        (files['intervals.json'].intervals[0] as { source_title: string }).source_title = `Página da ${brand?.name ?? ''}`;
      },
    });
    expect(status_of(result, 7)?.problems).toEqual(['texto inspection.default.accessory: cita a marca brd_4wd_brasil']);
  });

  it('8: recusa caso de normalize que não bate', () => {
    const result = run({ change: (files) => { files['normalize_cases.json'].push({ input: 'Óleo', output: 'Óleo' }); } });
    expect(status_of(result, 8)?.problems).toEqual(['normalize("Óleo") deu "oleo", esperado "Óleo"']);
  });
});

describe('passo 10: approved_by', () => {
  // Preenche approved_by em todas as linhas dos dois arquivos.
  function approve_all(files: Files): void {
    for (const line of files['intervals.json'].intervals) line.approved_by = 'Responsável';
    for (const line of files['inspections.json']) line.approved_by = 'Responsável';
  }
  const counts = { intervals: (intervals as { intervals: unknown[] }).intervals.length, inspections: (inspections as unknown[]).length };
  const origins = (count: number, origin: ApprovalOrigin) => Array.from({ length: count }, () => origin);

  it('passa quando todas as linhas estão aprovadas em commit sem agente', () => {
    const human = { commit: 'a'.repeat(40), agent: false };
    const result = run({
      change: approve_all,
      approvals: { 'intervals.json': origins(counts.intervals, human), 'inspections.json': origins(counts.inspections, human) },
    });
    expect(status_of(result, 10)?.status).toBe('ok');
  });

  it('falha quando um agente preencheu, ou quando ainda não está em commit', () => {
    const human = { commit: 'a'.repeat(40), agent: false };
    const result = run({
      change: approve_all,
      approvals: {
        'intervals.json': [{ commit: 'b'.repeat(40), agent: true }, ...origins(counts.intervals - 1, human)],
        'inspections.json': [{ commit: null, agent: false }, ...origins(counts.inspections - 1, human)],
      },
    });
    const problems = status_of(result, 10)?.problems ?? [];
    expect(problems).toHaveLength(2);
    expect(problems[0]).toMatch(/approved_by preenchido em commit de agente \(bbbbbbb\)$/);
    expect(problems[1]).toMatch(/approved_by ainda não está em commit$/);
  });
});

describe('passo 11: versão da baseline', () => {
  it('passa quando uma migração grava a versão atual', () => {
    const result = run({ migrations: [{ name: '1.sql', sql: "update dict_meta set baseline_version = 'abc123def456';" }] });
    expect(status_of(result, 11)?.status).toBe('ok');
  });

  it('falha quando a última carga gravou outra versão', () => {
    const result = run({ migrations: [{ name: '1.sql', sql: "update dict_meta set baseline_version = '000000000000';" }] });
    expect(status_of(result, 11)?.problems).toEqual(['nenhuma migração grava a versão abc123def456: a baseline mudou depois da última carga']);
  });
});
