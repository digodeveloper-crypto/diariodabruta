import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { request, type IncomingHttpHeaders, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { buildSite } from './build-site.ts';
import { createSiteServer, readPath } from './server.ts';

type Answer = { status: number; headers: IncomingHttpHeaders; body: Buffer };

const work = mkdtempSync(join(tmpdir(), 'ddb-site-'));
const appDir = join(work, 'app');
const pagesDir = join(work, 'pages');
const siteDir = join(work, 'site');
let server: Server;
let port = 0;

function write(dir: string, path: string, content: string | Buffer): void {
  mkdirSync(dirname(join(dir, path)), { recursive: true });
  writeFileSync(join(dir, path), content);
}

/** Pedido cru: o caminho vai como está, sem o cliente arrumar `..` nem escolher compressão. */
function ask(path: string, { method = 'GET', headers = {} }: { method?: string; headers?: Record<string, string> } = {}): Promise<Answer> {
  return new Promise((resolve, reject) => {
    const req = request({ host: '127.0.0.1', port, path, method, headers }, (res) => {
      const chunks: Buffer[] = [];
      res.on('data', (chunk: Buffer) => chunks.push(chunk));
      res.on('end', () => resolve({ status: res.statusCode ?? 0, headers: res.headers, body: Buffer.concat(chunks) }));
    });
    req.on('error', reject);
    req.end();
  });
}

const bigScript = `// app\n${'console.log("diário");\n'.repeat(200)}`;

beforeAll(async () => {
  write(appDir, 'index.html', '<!doctype html><title>app</title>');
  write(appDir, '_expo/static/js/web/index-abc123.js', bigScript);
  write(appDir, 'banco/motor.wasm', Buffer.from([0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00]));
  write(appDir, '.escondido', 'não sai');
  write(pagesDir, 'pagina/index.html', '<!doctype html><title>página</title>');
  write(pagesDir, 'pagina/estilo.css', 'body { margin: 0 }');
  write(pagesDir, '.gitkeep', '');
  // Fora da pasta do site: nunca pode ser lido.
  write(work, 'segredo.txt', 'fora da pasta');
  buildSite(appDir, pagesDir, siteDir);
  server = createSiteServer(siteDir);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  port = (server.address() as AddressInfo).port;
});

afterAll(async () => {
  await new Promise((resolve) => server.close(resolve));
  rmSync(work, { recursive: true, force: true });
});

describe('servidor do site', () => {
  it('entrega a página do app na raiz, sem deixar o navegador guardar sem conferir', async () => {
    const answer = await ask('/');
    expect(answer.status).toBe(200);
    expect(answer.headers['content-type']).toBe('text/html; charset=utf-8');
    expect(answer.headers['cache-control']).toBe('no-cache');
    expect(answer.body.toString()).toContain('<title>app</title>');
  });

  it('manda os cabeçalhos de segurança em toda resposta', async () => {
    for (const path of ['/', '/nao-existe.png', '/pagina']) {
      const { headers } = await ask(path);
      expect(headers['x-content-type-options']).toBe('nosniff');
      expect(headers['x-frame-options']).toBe('DENY');
      expect(headers['referrer-policy']).toBe('no-referrer');
      expect(headers['strict-transport-security']).toMatch(/^max-age=\d+$/);
    }
  });

  it('entrega .wasm com o tipo que o navegador exige', async () => {
    const answer = await ask('/banco/motor.wasm');
    expect(answer.status).toBe(200);
    expect(answer.headers['content-type']).toBe('application/wasm');
    expect(answer.body.subarray(0, 4)).toEqual(Buffer.from([0x00, 0x61, 0x73, 0x6d]));
  });

  it('deixa guardar por um ano o arquivo do app que tem o conteúdo no nome', async () => {
    const answer = await ask('/_expo/static/js/web/index-abc123.js');
    expect(answer.headers['content-type']).toBe('text/javascript; charset=utf-8');
    expect(answer.headers['cache-control']).toBe('public, max-age=31536000, immutable');
  });

  it('devolve a página do app em rota do app', async () => {
    const answer = await ask('/carro/historico?x=1');
    expect(answer.status).toBe(200);
    expect(answer.body.toString()).toContain('<title>app</title>');
  });

  it('responde 404 a arquivo que não existe', async () => {
    const answer = await ask('/_expo/static/js/web/outro.js');
    expect(answer.status).toBe(404);
    expect(answer.headers['cache-control']).toBe('no-store');
  });

  it('entrega a página pública no caminho da pasta dela', async () => {
    const page = await ask('/pagina/');
    expect(page.status).toBe(200);
    expect(page.body.toString()).toContain('<title>página</title>');
    const style = await ask('/pagina/estilo.css');
    expect(style.headers['content-type']).toBe('text/css; charset=utf-8');
  });

  it('manda para o endereço com barra a página pedida sem ela', async () => {
    const answer = await ask('/pagina');
    expect(answer.status).toBe(308);
    expect(answer.headers.location).toBe('/pagina/');
  });

  it('não sai da pasta do site nem serve arquivo escondido', async () => {
    for (const path of ['/../segredo.txt', '/%2e%2e/segredo.txt', '/pagina/..%2f..%2fsegredo.txt', '/..%5csegredo.txt', '/.escondido', '/.gitkeep', '/%00']) {
      const answer = await ask(path);
      expect(answer.status, path).toBe(404);
      expect(answer.body.toString()).not.toContain('fora da pasta');
    }
  });

  it('não redireciona para outro endereço com barra dupla', async () => {
    for (const path of ['//pagina', '/%2Fpagina', '//outro.site/pagina']) {
      const answer = await ask(path);
      expect(answer.status, path).toBe(404);
      expect(answer.headers.location).toBeUndefined();
    }
  });

  it('só aceita leitura', async () => {
    for (const method of ['POST', 'PUT', 'DELETE', 'PATCH']) {
      const answer = await ask('/', { method });
      expect(answer.status, method).toBe(405);
      expect(answer.headers.allow).toBe('GET, HEAD');
    }
  });

  it('responde HEAD sem corpo, com o mesmo tamanho', async () => {
    const answer = await ask('/', { method: 'HEAD' });
    expect(answer.status).toBe(200);
    expect(answer.body.length).toBe(0);
    expect(Number(answer.headers['content-length'])).toBeGreaterThan(0);
  });

  it('entrega a forma comprimida a quem aceita e a inteira a quem não aceita', async () => {
    const path = '/_expo/static/js/web/index-abc123.js';
    const plain = await ask(path);
    expect(plain.headers['content-encoding']).toBeUndefined();
    expect(plain.headers.vary).toBe('Accept-Encoding');
    expect(plain.body.toString()).toBe(bigScript);

    const gzip = await ask(path, { headers: { 'Accept-Encoding': 'gzip, deflate' } });
    expect(gzip.headers['content-encoding']).toBe('gzip');
    expect(gzip.headers['content-type']).toBe('text/javascript; charset=utf-8');
    expect(gunzipSync(gzip.body).toString()).toBe(bigScript);
    expect(gzip.body.length).toBeLessThan(plain.body.length);

    const brotli = await ask(path, { headers: { 'Accept-Encoding': 'gzip, br' } });
    expect(brotli.headers['content-encoding']).toBe('br');

    const refused = await ask(path, { headers: { 'Accept-Encoding': 'br;q=0, gzip;q=0' } });
    expect(refused.headers['content-encoding']).toBeUndefined();
  });

  it('responde 304 quando o navegador já tem o arquivo', async () => {
    const first = await ask('/');
    const etag = first.headers.etag;
    expect(etag).toBeDefined();
    const again = await ask('/', { headers: { 'If-None-Match': etag ?? '' } });
    expect(again.status).toBe(304);
    expect(again.body.length).toBe(0);
  });
});

describe('leitura do caminho pedido', () => {
  it('aceita caminho comum e a pasta .well-known', () => {
    expect(readPath('/a/b.html?x=1')).toBe('/a/b.html');
    expect(readPath('/.well-known/assetlinks.json')).toBe('/.well-known/assetlinks.json');
    expect(readPath('/com%20espa%C3%A7o')).toBe('/com espaço');
  });

  it('recusa o que tenta sair da pasta ou não é endereço', () => {
    for (const url of ['/a/%2e%2e/b', '/a/../b', '/.env', '/a/.git/config', '/%E0%A4%A', '/a%5cb', '/a//b', '//outro.site/a', 'http://outro.site/a', 'a']) {
      expect(readPath(url), url).toBeNull();
    }
  });
});

describe('montagem da pasta do site', () => {
  it('para quando uma página pública tomaria o lugar de um arquivo do app', () => {
    const clash = join(work, 'pages-clash');
    write(clash, 'index.html', 'outra');
    expect(() => buildSite(appDir, clash, join(work, 'site-clash'))).toThrow(/mesmo caminho/);
  });

  it('para quando falta a exportação do app', () => {
    expect(() => buildSite(join(work, 'nada'), pagesDir, join(work, 'site-nada'))).toThrow(/exportação do app/);
  });
});
