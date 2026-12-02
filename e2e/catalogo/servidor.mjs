// Servidor estático do app web exportado (apps/mobile/dist/web), com volta para index.html nas rotas do app.
// Serve só para os roteiros do catálogo: abre na porta pedida, sobre 127.0.0.1.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ_DO_APP = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', 'apps', 'mobile', 'dist', 'web');

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.ttf': 'font/ttf',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.css': 'text/css; charset=utf-8',
};

/** Sobe o servidor e devolve `{ url, fechar }`. Falha com mensagem clara se o app web não foi exportado. */
export async function subirServidor(porta = 0) {
  if (!existsSync(join(RAIZ_DO_APP, 'index.html'))) {
    throw new Error('Falta apps/mobile/dist/web. Rode antes: EXPO_PUBLIC_CATALOGO=1 pnpm build:web');
  }
  const servidor = createServer((req, res) => {
    const caminho = decodeURIComponent((req.url ?? '/').split('?')[0] ?? '/');
    let arquivo = normalize(join(RAIZ_DO_APP, caminho));
    // Nada fora da pasta exportada.
    if (!arquivo.startsWith(RAIZ_DO_APP)) {
      res.writeHead(403).end();
      return;
    }
    if (!existsSync(arquivo) || statSync(arquivo).isDirectory()) arquivo = join(RAIZ_DO_APP, 'index.html');
    res.writeHead(200, { 'content-type': TIPOS[extname(arquivo)] ?? 'application/octet-stream' });
    createReadStream(arquivo).pipe(res);
  });
  await new Promise((pronto) => servidor.listen(porta, '127.0.0.1', pronto));
  const { port } = servidor.address();
  return { url: `http://127.0.0.1:${port}`, fechar: () => new Promise((pronto) => servidor.close(pronto)) };
}

// Rodado direto: `node e2e/catalogo/servidor.mjs 8099` deixa o servidor no ar para abrir o catálogo no navegador.
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { url } = await subirServidor(Number(process.argv[2] ?? 8099));
  console.log(`Catálogo em ${url}/catalogo`);
}
