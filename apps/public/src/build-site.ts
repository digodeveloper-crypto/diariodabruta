// Junta a pasta do site que vai dentro da imagem: a exportação do app web e, por cima, as
// páginas públicas de apps/public/pages, cada uma no mesmo caminho em que está na pasta.
// Depois deixa pronta a forma comprimida de cada arquivo de texto, para o servidor não
// comprimir a cada pedido.
//
//   node src/build-site.ts <exportação do app> <páginas públicas> <pasta de saída>
//
// Uma página pública nunca toma o lugar de um arquivo do app: se os caminhos batem, para.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, constants, gzipSync } from 'node:zlib';

import { COMPRESSIBLE } from './server.ts';

/** Abaixo disto, comprimir não compensa. */
const MIN_BYTES_TO_COMPRESS = 1024;

/** Todos os arquivos da pasta, com o caminho a partir dela, sempre com `/`. */
function listFiles(dir: string): string[] {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(dir, join(entry.parentPath, entry.name)).replaceAll('\\', '/'))
    .sort();
}

/** Arquivo ou pasta que começa com ponto não vai para o site (o servidor também não serviria). */
const hidden = (path: string) => path.split('/').some((segment) => segment.startsWith('.') && segment !== '.well-known');

export function buildSite(appDir: string, pagesDir: string, outDir: string): { files: number; compressed: number } {
  if (!existsSync(join(appDir, 'index.html'))) throw new Error(`Não achei a exportação do app em ${appDir} (falta index.html).`);
  if (!existsSync(pagesDir)) throw new Error(`Não achei a pasta das páginas públicas em ${pagesDir}.`);

  const appFiles = listFiles(appDir).filter((path) => !hidden(path));
  const pageFiles = listFiles(pagesDir).filter((path) => !hidden(path));
  const taken = new Set(appFiles.map((path) => path.toLowerCase()));
  const clashes = pageFiles.filter((path) => taken.has(path.toLowerCase()));
  if (clashes.length > 0) throw new Error(`Página pública no mesmo caminho de um arquivo do app: ${clashes.join(', ')}`);

  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  for (const [from, paths] of [[appDir, appFiles], [pagesDir, pageFiles]] as const) {
    for (const path of paths) cpSync(join(from, path), join(outDir, path));
  }

  let compressed = 0;
  for (const path of [...appFiles, ...pageFiles]) {
    if (!COMPRESSIBLE.has(extname(path).toLowerCase())) continue;
    const file = join(outDir, path);
    if (statSync(file).size < MIN_BYTES_TO_COMPRESS) continue;
    const content = readFileSync(file);
    writeFileSync(`${file}.br`, brotliCompressSync(content, { params: { [constants.BROTLI_PARAM_QUALITY]: constants.BROTLI_MAX_QUALITY, [constants.BROTLI_PARAM_SIZE_HINT]: content.length } }));
    writeFileSync(`${file}.gz`, gzipSync(content, { level: constants.Z_BEST_COMPRESSION }));
    compressed += 1;
  }
  return { files: appFiles.length + pageFiles.length, compressed };
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [appDir, pagesDir, outDir] = process.argv.slice(2);
  if (appDir === undefined || pagesDir === undefined || outDir === undefined) {
    console.error('Uso: node src/build-site.ts <exportação do app> <páginas públicas> <pasta de saída>');
    process.exit(1);
  }
  try {
    const { files, compressed } = buildSite(resolve(appDir), resolve(pagesDir), resolve(outDir));
    console.log(`Site montado em ${resolve(outDir)}: ${files} arquivos, ${compressed} com forma comprimida.`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}
