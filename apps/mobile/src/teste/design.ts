// Leitura do doc/DESIGN.md pelos testes: o tema do app é conferido contra as tabelas do documento,
// para os dois nunca divergirem sem alguém perceber.
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..');

export function lerDesign(): string {
  return readFileSync(resolve(RAIZ, 'doc', 'DESIGN.md'), 'utf8');
}

/** As linhas de tabela entre dois títulos, cada uma como lista de células sem os acentos graves. */
export function linhasDaTabela(texto: string, de: string, ate: string): string[][] {
  const inicio = texto.indexOf(de);
  const fim = texto.indexOf(ate, inicio + de.length);
  if (inicio < 0 || fim < 0) throw new Error(`Não achei a seção ${de} no DESIGN.`);
  return texto
    .slice(inicio, fim)
    .split('\n')
    .filter((linha) => linha.startsWith('|') && !/^\|\s*-/.test(linha))
    .map((linha) =>
      linha
        .slice(1, linha.lastIndexOf('|'))
        .split('|')
        .map((celula) => celula.trim().replace(/`/g, '')),
    );
}
