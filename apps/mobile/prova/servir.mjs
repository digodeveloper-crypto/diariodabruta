// Prova B3b (descartável): serve a pasta dist/ (saída de `pnpm prova:exportar`) em
// http://127.0.0.1:<porta>, como uma hospedagem de arquivos estáticos faria.
// Uso: node prova/servir.mjs [--porta 8097]
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = resolve(fileURLToPath(new URL('../dist', import.meta.url)));

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.css': 'text/css; charset=utf-8',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
};

export function servir(porta = 8097) {
  if (!existsSync(join(RAIZ, 'index.html'))) {
    throw new Error('Falta dist/index.html. Rode `pnpm prova:exportar` em apps/mobile.');
  }
  const servidor = createServer((pedido, resposta) => {
    const caminho = decodeURIComponent(new URL(pedido.url ?? '/', 'http://x').pathname);
    let arquivo = normalize(join(RAIZ, caminho));
    if (!arquivo.startsWith(RAIZ)) {
      resposta.writeHead(403).end();
      return;
    }
    if (!existsSync(arquivo) || statSync(arquivo).isDirectory()) arquivo = join(RAIZ, 'index.html');
    resposta.writeHead(200, {
      'Content-Type': TIPOS[extname(arquivo)] ?? 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    createReadStream(arquivo).pipe(resposta);
  });
  return new Promise((pronto, falha) => {
    servidor.once('error', falha);
    servidor.listen(porta, '127.0.0.1', () => pronto(servidor));
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const i = process.argv.indexOf('--porta');
  const porta = i > 0 ? Number(process.argv[i + 1]) : 8097;
  await servir(porta);
  console.log(`Prova B3b na web: http://127.0.0.1:${porta}/  (Ctrl+C para parar)`);
}
