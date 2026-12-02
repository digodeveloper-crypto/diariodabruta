// Confere que o build de produção do app web NÃO leva o conteúdo do catálogo (trava EXPO_PUBLIC_CATALOGO).
//
//   pnpm build:web                         (sem a variável)
//   pnpm --filter @diariodabruta/e2e test:trava
//
// Procura nos arquivos de dist/web um trecho que só existe no código do catálogo e confere que o pacote da rota
// /catalogo virou só o redirecionamento. Com `--com-catalogo` confere o contrário, para provar que a busca enxerga.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const pasta = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', 'apps', 'mobile', 'dist', 'web', '_expo', 'static', 'js', 'web');
const esperaCatalogo = process.argv.includes('--com-catalogo');

if (!existsSync(pasta)) {
  console.error('Falta apps/mobile/dist/web. Rode antes: pnpm build:web (sem a variável) ou EXPO_PUBLIC_CATALOGO=1 pnpm build:web (com --com-catalogo).');
  process.exit(1);
}

// Pedaço do código do catálogo que não aparece em nenhum texto: o identificador de teste de cada seção.
const MARCA_DO_CODIGO = 'secao-';

const arquivos = readdirSync(pasta).filter((nome) => nome.endsWith('.js'));
const comMarca = arquivos.filter((nome) => readFileSync(join(pasta, nome), 'utf8').includes(MARCA_DO_CODIGO));
const rota = arquivos.find((nome) => nome.startsWith('catalogo-'));
const tamanhoDaRota = rota ? statSync(join(pasta, rota)).size : 0;

if (esperaCatalogo) {
  if (comMarca.length === 0) {
    console.error('A busca não achou o código do catálogo num build que o leva: a conferência está cega.');
    process.exit(1);
  }
  console.log(`Build com catálogo: código achado em ${comMarca.join(', ')}.`);
} else {
  const problemas = [];
  if (comMarca.length > 0) problemas.push(`o código do catálogo está em ${comMarca.join(', ')}`);
  if (!rota) problemas.push('a rota /catalogo não existe no pacote');
  if (tamanhoDaRota > 2048) problemas.push(`o pacote da rota /catalogo tem ${tamanhoDaRota} bytes; sem o catálogo deveria ser só o redirecionamento`);
  if (problemas.length > 0) {
    console.error(`Trava do catálogo falhou no build de produção: ${problemas.join('; ')}.`);
    process.exit(1);
  }
  console.log(`Build de produção sem o catálogo: pacote da rota com ${tamanhoDaRota} bytes e nenhum código do catálogo.`);
}
