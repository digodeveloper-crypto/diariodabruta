import { describe, expect, it } from 'vitest';
import { normalize } from '../core/normalize.ts';
import brands from '../content/brands.json' with { type: 'json' };
import coherence from '../content/coherence.json' with { type: 'json' };
import inspections from '../content/inspections.json' with { type: 'json' };
import occurrences from '../content/occurrences.json' with { type: 'json' };
import products from '../content/products.json' with { type: 'json' };
import sheets from '../content/sheets.json' with { type: 'json' };
import terrains from '../content/terrains.json' with { type: 'json' };
import baseline from './baseline.json' with { type: 'json' };

// Os textos das chaves citadas em packages/content (doc/decisoes.md, D-044).
// Valor: uma frase só, ou as três formas de apelido quando o texto concorda com o carro (DSG-08).
const texts: Record<string, unknown> = baseline;
const FORMS = ['bruta', 'bruto', 'custom'];

function is_text(value: unknown): value is string {
  return typeof value === 'string' && value !== '' && value.trim() === value && !/[\r\n]/.test(value);
}

// Toda chave que packages/content cita: text_key, inspection_key, label_key e question_key,
// mais o rótulo de cada opção, que é <label_key>.option.<valor>.
function cited(): string[] {
  const keys: string[] = [];
  for (const sheet of sheets) {
    keys.push(sheet.default_inspection_key);
    for (const f of sheet.fields) {
      keys.push(f.label_key);
      for (const option of (f as { options?: string[] }).options ?? []) keys.push(`${f.label_key}.option.${option}`);
    }
  }
  for (const line of inspections) keys.push(line.text_key);
  for (const terrain of terrains) for (const effect of terrain.effects) keys.push(effect.inspection_key);
  for (const occurrence of occurrences) for (const post of occurrence.post_inspections) keys.push(post.inspection_key);
  for (const rule of coherence) keys.push(rule.question_key);
  return keys;
}

describe('textos da baseline', () => {
  it('toda chave citada em packages/content tem texto', () => {
    for (const key of cited()) expect(key in texts, key).toBe(true);
  });

  it('nenhuma chave sobra sem uso', () => {
    const used = new Set(cited());
    for (const key of Object.keys(texts)) expect(used.has(key), key).toBe(true);
  });

  it('todo valor é uma frase ou as três formas de apelido', () => {
    for (const [key, value] of Object.entries(texts)) {
      if (typeof value === 'string') {
        expect(is_text(value), key).toBe(true);
        continue;
      }
      const forms = value as Record<string, unknown>;
      expect(Object.keys(forms).sort(), key).toEqual(FORMS);
      for (const form of FORMS) expect(is_text(forms[form]), `${key} ${form}`).toBe(true);
    }
  });

  // Nenhuma inspeção ou pergunta cita marca ou produto: a baseline não recomenda (BAS-04).
  it('nenhum texto de inspeção ou de coerência traz nome de marca ou de produto do dicionário', () => {
    const names = new Set([...brands, ...products].map((row) => normalize(row.name)));
    for (const [key, value] of Object.entries(texts)) {
      if (!key.startsWith('inspection.') && !key.startsWith('coherence.')) continue;
      const forms = typeof value === 'string' ? [value] : Object.values(value as Record<string, string>);
      for (const form of forms) {
        const words = ` ${normalize(form)} `;
        for (const name of names) expect(words.includes(` ${name} `), `${key}: ${name}`).toBe(false);
      }
    }
  });

  // Item de segurança e pergunta de coerência não usam a voz do carro (doc/DESIGN.md, 11.1 e 11.2).
  it('nenhum texto de inspeção de segurança ou de coerência está em primeira pessoa', () => {
    const neutral = new Set<string>();
    for (const line of inspections) if (line.safety) neutral.add(line.text_key);
    for (const terrain of terrains) for (const effect of terrain.effects) if (effect.safety) neutral.add(effect.inspection_key);
    for (const occurrence of occurrences) {
      for (const post of occurrence.post_inspections) if (post.safety) neutral.add(post.inspection_key);
    }
    for (const rule of coherence) neutral.add(rule.question_key);
    const first_person = /(^|[^\p{L}])(eu|me|mim|meu|meus|minha|minhas|tenho|estou|tô|passei|andei|bati)([^\p{L}]|$)/iu;
    for (const key of neutral) {
      const value = texts[key];
      const forms = typeof value === 'string' ? [value] : Object.values(value as Record<string, string>);
      for (const form of forms) expect(first_person.test(form), key).toBe(false);
    }
  });

  it('as chaves estão em ordem alfabética', () => {
    const keys = Object.keys(texts);
    expect(keys).toEqual([...keys].sort());
  });
});
