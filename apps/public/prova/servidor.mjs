// CÓDIGO DE PROVA da B3f (DEF-03, PLT-07). Não integrar no ramo principal.
//
// Servidor da página pública da oficina, no lugar do Cloud Run: serve a página e grava um
// registro de acesso por pedido, no formato comum dos servidores web (endereço, data,
// método, caminho com a consulta, código de resposta, origem e navegador). É nesse registro
// que a prova procura o código do link.
import { appendFileSync, mkdirSync, readFileSync } from 'node:fs';
import http from 'node:http';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const pagina = join(here, 'pagina');

const ARQUIVOS = {
  '/oficina': ['oficina.html', 'text/html; charset=utf-8'],
  '/oficina.js': ['oficina.js', 'text/javascript; charset=utf-8'],
  '/oficina.css': ['oficina.css', 'text/css; charset=utf-8'],
};

/** Sobe o servidor da página. `api` é o endereço das funções; `log` é o arquivo do registro de acesso. */
export async function servirPagina({ port, api, log }) {
  mkdirSync(dirname(log), { recursive: true });
  const politica = [
    "default-src 'none'",
    "script-src 'self'",
    "style-src 'self'",
    `connect-src ${new URL(api).origin}`,
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join('; ');

  const server = http.createServer((request, response) => {
    const caminho = new URL(request.url ?? '/', 'http://x').pathname;
    const arquivo = ARQUIVOS[caminho];
    let status = 404;
    let corpo = 'Não encontrado.';
    let tipo = 'text/plain; charset=utf-8';
    if (arquivo && request.method === 'GET') {
      status = 200;
      corpo = readFileSync(join(pagina, arquivo[0]), 'utf8').replace('__API__', api);
      tipo = arquivo[1];
    }
    response.writeHead(status, {
      'Content-Type': tipo,
      'Content-Security-Policy': politica,
      'Referrer-Policy': 'no-referrer',
      'X-Robots-Tag': 'noindex, nofollow',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-store',
    });
    response.end(corpo);
    const linha = `${request.socket.remoteAddress} - - [${new Date().toISOString()}] "${request.method} ${request.url} HTTP/${request.httpVersion}" ${status} ${Buffer.byteLength(corpo)} "${request.headers.referer ?? '-'}" "${request.headers['user-agent'] ?? '-'}"\n`;
    appendFileSync(log, linha);
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', resolve);
  });
  return { stop: () => new Promise((resolve) => server.close(resolve)) };
}
