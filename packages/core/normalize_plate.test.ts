import { describe, expect, it } from 'vitest';
import { normalize_plate, PlateError } from './normalize_plate.ts';

describe('normalize_plate (spec, seção 5.2)', () => {
  it('formato antigo: o segundo dígito vira letra', () => {
    expect(normalize_plate('ABC1234')).toBe('ABC1C34');
    expect(normalize_plate('ABC1034')).toBe('ABC1A34');
    expect(normalize_plate('ABC1934')).toBe('ABC1J34');
  });

  it('formato Mercosul fica como está', () => {
    expect(normalize_plate('ABC1C34')).toBe('ABC1C34');
  });

  it('a placa antiga e a Mercosul do mesmo veículo dão o mesmo resultado', () => {
    expect(normalize_plate('ABC1234')).toBe(normalize_plate('ABC1C34'));
  });

  it('passa para maiúsculas e remove o que não é letra nem dígito', () => {
    expect(normalize_plate('abc-1234')).toBe('ABC1C34');
    expect(normalize_plate(' abc 1c34 ')).toBe('ABC1C34');
    expect(normalize_plate('ABC.1234')).toBe('ABC1C34');
  });

  it('vazio devolve nulo (veículo sem placa)', () => {
    expect(normalize_plate('')).toBeNull();
    expect(normalize_plate('  ')).toBeNull();
    expect(normalize_plate('-')).toBeNull();
  });

  it.each(['ABC123', 'ABC12345', 'AB12345', 'ABCD123', '1234ABC', 'ABC12C4', 'ABC1CD4', 'ABCDEFG', '1234567'])(
    'qualquer outro formato lança o erro invalid: %s',
    (text) => {
      expect(() => normalize_plate(text)).toThrow(PlateError);
      try {
        normalize_plate(text);
      } catch (error) {
        expect((error as PlateError).code).toBe('invalid');
      }
    },
  );
});
