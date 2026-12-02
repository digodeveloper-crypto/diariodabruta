// Nenhum texto de interface solto no código (PLT-12, DSG-08): tudo vem de packages/texts.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { AREAS } from '@diariodabruta/texts';
import { achar_texto_solto } from '../teste/texto-solto';

const SRC = join(__dirname, '..');

function arquivos(pasta: string): string[] {
  return readdirSync(pasta).flatMap((nome) => {
    const caminho = join(pasta, nome);
    if (statSync(caminho).isDirectory()) return arquivos(caminho);
    return /\.(ts|tsx)$/.test(nome) && !/\.test\.tsx?$/.test(nome) && !caminho.includes(join('src', 'teste')) && nome !== 'desenhos.ts' ? [caminho] : [];
  });
}

describe('texto solto no código', () => {
  it('o código do app não tem texto de interface escrito direto', () => {
    const achados = arquivos(SRC).flatMap((arquivo) =>
      achar_texto_solto(arquivo, readFileSync(arquivo, 'utf8')).map((a) => `${relative(SRC, arquivo)}:${a.linha} (${a.onde}) "${a.texto}"`),
    );
    expect(achados).toEqual([]);
  });

  it('a varredura de verdade acha texto solto (prova de que ela não é cega)', () => {
    const exemplo = `
      export const A = () => <Texto estilo="item">Registrar a troca</Texto>;
      export const B = () => <Botao texto="Salvar" />;
      export const C = () => <Icone nome="voltar" accessibilityLabel="Voltar" />;
      export const D = () => <Texto estilo="item">{'Olá'}</Texto>;
      export const E = () => <Botao texto={\`Enviar \${nome}\`} />;
      export const F = { titulo: 'Garagem vazia' };
    `;
    const achados = achar_texto_solto('exemplo.tsx', exemplo);
    expect(achados.map((a) => a.onde)).toEqual([
      'texto dentro do JSX',
      'propriedade texto',
      'propriedade accessibilityLabel',
      'literal entre chaves no JSX',
      'propriedade texto',
      'campo titulo',
    ]);
  });

  it('a varredura deixa passar o que não é texto: chave, variável, número e pontuação', () => {
    const exemplo = `
      export const A = () => <Texto estilo="item">{t('nav.aba.carro')}</Texto>;
      export const B = () => <Botao texto={t('comum.informar')} rotulo={\`\${a}: \${b}\`} valor="1800" />;
      export const C = () => <Texto estilo="apoio">{nome}</Texto>;
    `;
    expect(achar_texto_solto('exemplo.tsx', exemplo)).toEqual([]);
  });

  it('toda chave das áreas novas é usada no código (nenhuma sobra)', () => {
    const codigo = arquivos(SRC).map((a) => readFileSync(a, 'utf8')).join('\n');
    const literais = new Set([...codigo.matchAll(/['"`]([a-z0-9_]+(?:\.[A-Za-z0-9_]+)+)['"`]/g)].map((m) => m[1]!));
    const prefixos = [...codigo.matchAll(/`([a-z0-9_]+(?:\.[A-Za-z0-9_]+)*\.)\$\{/g)].map((m) => m[1]!);
    const sobras: string[] = [];
    for (const [area, textos] of Object.entries(AREAS)) {
      if (area === 'baseline') continue;
      for (const chave of Object.keys(textos)) {
        if (!literais.has(chave) && !prefixos.some((p) => chave.startsWith(p))) sobras.push(chave);
      }
    }
    expect(sobras).toEqual([]);
  });
});
