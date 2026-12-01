// Normalização de placa (spec, seção 5.2, "Placa"). Separada de `normalize`.
// A placa antiga e a Mercosul do mesmo veículo dão o mesmo resultado (GAR-02).

/** Placa fora dos dois formatos aceitos. `code` é o erro `invalid` da spec. */
export class PlateError extends Error {
  readonly code = 'invalid' as const;

  constructor() {
    super('invalid');
    this.name = 'PlateError';
  }
}

const OLD_FORMAT = /^[A-Z]{3}[0-9]{4}$/;
const MERCOSUL_FORMAT = /^[A-Z]{3}[0-9][A-Z][0-9]{2}$/;

/**
 * Devolve a placa normalizada, ou nulo para veículo sem placa.
 * Lança `PlateError` (`code = "invalid"`) em qualquer outro formato.
 */
export function normalize_plate(text: string): string | null {
  const plate = text.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (plate === '') return null;
  if (MERCOSUL_FORMAT.test(plate)) return plate;
  if (OLD_FORMAT.test(plate)) {
    // O segundo dígito (quinto caractere) vira a letra de mesma ordem: 0 = A, 1 = B, até 9 = J.
    const letter = String.fromCharCode('A'.charCodeAt(0) + Number(plate[4]));
    return plate.slice(0, 4) + letter + plate.slice(5);
  }
  throw new PlateError();
}
