// Estrutura do app contra o DESIGN: os ícones (seção 5 e anexo A.1), as cinco posições da barra (7.3 e 8.1) e o formato dos números.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { alvosColados, alvosPequenos, foraDoTercoDeBaixo } from '../../../e2e/catalogo/regras-de-alvos.mjs';
import { formatarNumero } from './formato';
import { desenhos } from './icones/desenhos';
import { ROTAS_DAS_ABAS } from './telas/abas';
import { get_text } from '@diariodabruta/texts';
import { lerDesign, linhasDaTabela, RAIZ } from './teste/design';

const design = lerDesign();

describe('ícones (DESIGN, seção 5 e anexo A.1)', () => {
  const grupos = linhasDaTabela(design, 'Ícones do app, por grupo:', 'O pneu da marca').filter((l) => l[0] !== 'Grupo');
  const nomesDoDesign = grupos.flatMap((l) => (l[1] ?? '').split(',').map((n) => n.trim().replace(/\s*\(.*\)$/, '')).filter(Boolean));
  // Voz e texto livre saíram do lançamento (D-086): os ícones `microfone` e `teclado` não são construídos.
  const CORTADOS = ['microfone', 'teclado'];

  it('o app tem todos os ícones do DESIGN, menos os dois da voz', () => {
    const esperados = nomesDoDesign.filter((n) => !CORTADOS.includes(n)).sort();
    expect(Object.keys(desenhos).sort()).toEqual(esperados);
    expect(esperados).toHaveLength(65);
  });

  it('não existem os ícones de microfone e de teclado (D-086)', () => {
    for (const nome of CORTADOS) expect(nome in desenhos, nome).toBe(false);
  });

  it('o desenho de cada ícone é o do anexo A.1', () => {
    const anexo = design.slice(design.indexOf('### A.1'), design.indexOf('### A.2'));
    for (const [nome, primitivos] of Object.entries(desenhos)) {
      const linha = anexo.split('\n').find((l) => l.startsWith(`${nome}: `));
      expect(linha, nome).toBeDefined();
      for (const p of primitivos as ReadonlyArray<{ d?: string }>) if (p.d) expect(linha, nome).toContain(p.d);
    }
  });
});

describe('barra de navegação (D-052, DESIGN 7.3 e 8.1)', () => {
  it('cinco posições, nesta ordem, com o Lançar no meio', () => {
    expect(ROTAS_DAS_ABAS.map((r) => r.id)).toEqual(['carro', 'historico', 'lancar', 'viagens', 'conta']);
    expect(ROTAS_DAS_ABAS.map((r) => get_text(`nav.aba.${r.id}`))).toEqual(['Carro', 'Histórico', 'Lançar', 'Viagens', 'Conta']);
    expect(ROTAS_DAS_ABAS.find((r) => r.lancar)?.id).toBe('lancar');
    expect(ROTAS_DAS_ABAS.map((r) => r.icone)).toEqual(['carro', 'linhaTempo', 'lancar', 'bandeira', 'usuario']);
  });

  it('o Carro é a tela inicial e cada posição tem a sua rota em src/app/(abas)', () => {
    expect(ROTAS_DAS_ABAS[0]!.href).toBe('/');
    for (const rota of ROTAS_DAS_ABAS) {
      const arquivo = readFileSync(join(RAIZ, 'apps/mobile/src/app/(abas)', `${rota.rota}.tsx`), 'utf8');
      expect(arquivo, rota.rota).toContain(`<AbaProvisoria id="${rota.id}" />`);
    }
  });
});

describe('formato de números', () => {
  it('põe ponto nos milhares', () => {
    expect(formatarNumero(84200)).toBe('84.200');
    expect(formatarNumero(999)).toBe('999');
    expect(formatarNumero(1234567)).toBe('1.234.567');
    expect(formatarNumero(-1500)).toBe('-1.500');
    expect(formatarNumero(0)).toBe('0');
  });
});

describe('regras da inspeção dos alvos de toque (PLT-13)', () => {
  const alvo = (nome: string, x: number, y: number, largura: number, altura: number) => ({ nome, x, y, largura, altura });

  it('acha alvo menor que 48 × 48 dp', () => {
    expect(alvosPequenos([alvo('ok', 0, 0, 48, 48), alvo('baixo', 0, 0, 100, 44), alvo('estreito', 0, 0, 40, 60)])).toHaveLength(2);
    expect(alvosPequenos([alvo('quase', 0, 0, 47.8, 47.8)])).toEqual([]);
  });

  it('exige 8 dp entre alvos ou uma borda comum', () => {
    expect(alvosColados([alvo('a', 0, 0, 100, 48), alvo('b', 108, 0, 100, 48)])).toEqual([]);
    expect(alvosColados([alvo('a', 0, 0, 100, 48), alvo('b', 100, 0, 100, 48)])).toEqual([]);
    expect(alvosColados([alvo('a', 0, 0, 100, 48), alvo('b', 104, 0, 100, 48)])).toHaveLength(1);
    expect(alvosColados([alvo('a', 0, 0, 100, 48), alvo('b', 90, 0, 100, 48)])).toHaveLength(1);
  });

  it('alvo dentro de outro é o mesmo toque, e alvos em diagonal não contam', () => {
    expect(alvosColados([alvo('botão', 0, 0, 200, 56), alvo('ícone', 10, 10, 24, 24)])).toEqual([]);
    expect(alvosColados([alvo('a', 0, 0, 50, 50), alvo('b', 54, 54, 50, 50)])).toEqual([]);
  });

  it('a ação principal fica no terço de baixo', () => {
    expect(foraDoTercoDeBaixo(alvo('Lançar', 0, 700, 60, 76), 800)).toBeNull();
    expect(foraDoTercoDeBaixo(alvo('topo', 0, 10, 60, 48), 800)).toContain('acima do terço de baixo');
  });
});
