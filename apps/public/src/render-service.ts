// Preenche a definição do serviço (apps/public/service.yaml) com o que muda a cada publicação
// e grava o resultado FORA do git, em apps/public/dist/service.yaml: o arquivo preenchido
// leva o ID do projeto (no nome da imagem e na conta do serviço), que não entra no repositório.
//
//   pnpm --filter @diariodabruta/public run service --image <imagem@sha256:...> \
//     --service-account <e-mail da conta do serviço> --max-instances <teto>
//
// Não fala com a nuvem: só escreve o arquivo que `gcloud run services replace` recebe.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export type ServiceValues = { image: string; serviceAccount: string; maxInstances: string };

/** A definição preenchida. Recusa valor que não é o que o campo pede. */
export function renderService(template: string, values: ServiceValues): string {
  // A imagem vai pelo resumo, não pela marca: a marca pode passar a apontar para outra imagem.
  if (!/^[a-z0-9][a-z0-9._/-]*@sha256:[0-9a-f]{64}$/.test(values.image)) {
    throw new Error('A imagem tem de vir fixada pelo resumo: nome@sha256: seguido de 64 dígitos hexadecimais.');
  }
  if (!/^[a-z0-9][a-z0-9._-]*@[a-z0-9][a-z0-9.-]*$/.test(values.serviceAccount)) {
    throw new Error('A conta do serviço tem de ser o e-mail dela.');
  }
  if (!/^[1-9]\d{0,2}$/.test(values.maxInstances)) {
    throw new Error('O teto de instâncias tem de ser um número inteiro de 1 a 999.');
  }
  const filled = template
    .split('\n')
    // As linhas de comentário explicam os parâmetros pelo nome: ficam como estão.
    .map((line) =>
      line.trimStart().startsWith('#')
        ? line
        : line
            .replaceAll('${IMAGE}', values.image)
            .replaceAll('${SERVICE_ACCOUNT}', values.serviceAccount)
            .replaceAll('${MAX_INSTANCES}', values.maxInstances),
    );
  const left = filled.find((line) => !line.trimStart().startsWith('#') && line.includes('${'));
  if (left !== undefined) throw new Error(`Sobrou parâmetro sem valor na definição do serviço: ${left.trim()}`);
  return filled.join('\n');
}

function option(name: string): string | undefined {
  const index = process.argv.indexOf(name);
  return index < 0 ? undefined : process.argv[index + 1];
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const publicDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const image = option('--image');
  const serviceAccount = option('--service-account');
  const maxInstances = option('--max-instances');
  if (image === undefined || serviceAccount === undefined || maxInstances === undefined) {
    console.error('Uso: run service --image <imagem@sha256:...> --service-account <e-mail> --max-instances <teto>');
    process.exit(1);
  }
  try {
    const template = readFileSync(resolve(publicDir, 'service.yaml'), 'utf8');
    const out = resolve(publicDir, 'dist', 'service.yaml');
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, renderService(template, { image, serviceAccount, maxInstances }));
    console.log(`Definição do serviço preenchida em ${out}`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}
