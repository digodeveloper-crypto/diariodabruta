import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

import { renderService } from './render-service.ts';

const template = readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), '..', 'service.yaml'), 'utf8');
const values = {
  image: `regiao-docker.pkg.dev/projeto-de-teste/repositorio/web@sha256:${'a1'.repeat(32)}`,
  serviceAccount: 'servico-web@projeto-de-teste.iam.gserviceaccount.com',
  maxInstances: '2',
};
/** As linhas que valem, sem os comentários. */
const lines = (text: string) => text.split('\n').filter((line) => !line.trimStart().startsWith('#'));

describe('definição do serviço', () => {
  it('não leva projeto, conta nem imagem no arquivo versionado', () => {
    expect(template).not.toMatch(/pkg\.dev|gserviceaccount|sha256:[0-9a-f]/);
    expect(lines(template).filter((line) => line.includes('${'))).toHaveLength(3);
  });

  it('preenche os três parâmetros e não deixa nenhum para trás', () => {
    const filled = lines(renderService(template, values)).join('\n');
    expect(filled).toContain(`- image: ${values.image}`);
    expect(filled).toContain(`serviceAccountName: ${values.serviceAccount}`);
    expect(filled).toContain("run.googleapis.com/maxScale: '2'");
    expect(filled).not.toContain('${');
  });

  it('mantém o serviço aberto, sem instância parada e na porta do contêiner', () => {
    const filled = renderService(template, values);
    expect(filled).toContain("run.googleapis.com/invoker-iam-disabled: 'true'");
    expect(filled).toContain("run.googleapis.com/minScale: '0'");
    expect(filled).toContain('containerPort: 8080');
  });

  it('recusa imagem que não vem fixada pelo resumo', () => {
    for (const image of ['regiao-docker.pkg.dev/p/r/web:latest', 'regiao-docker.pkg.dev/p/r/web', 'web@sha256:abc', '']) {
      expect(() => renderService(template, { ...values, image }), image).toThrow(/resumo/);
    }
  });

  it('recusa conta e teto que não são o que o campo pede', () => {
    expect(() => renderService(template, { ...values, serviceAccount: 'servico-web' })).toThrow(/conta/);
    expect(() => renderService(template, { ...values, serviceAccount: "a@b.com'\n  x: y" })).toThrow(/conta/);
    for (const maxInstances of ['0', '-1', '2.5', 'dois', '']) {
      expect(() => renderService(template, { ...values, maxInstances }), maxInstances).toThrow(/teto/);
    }
  });
});
