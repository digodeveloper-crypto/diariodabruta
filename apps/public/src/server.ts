// O servidor do serviço web (PLT-02): entrega o app web e as páginas públicas, que são
// arquivos prontos numa pasta só (ver build-site.ts). Sem dependência nenhuma.
//
// Regras:
// - só leitura (GET e HEAD) e só de dentro da pasta do site;
// - cada arquivo sai com o tipo de conteúdo certo, inclusive `.wasm` (doc/decisoes.md, D-036);
// - endereço que não é arquivo e não tem cara de arquivo é rota do app: devolve a página do app;
// - nenhum endereço pedido é escrito em registro.
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';

const CONTENT_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.wasm': 'application/wasm',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.pdf': 'application/pdf',
};
const FALLBACK_TYPE = 'application/octet-stream';

/** Tipos que o build-site.ts comprime de antemão. */
export const COMPRESSIBLE = new Set(['.html', '.js', '.mjs', '.css', '.json', '.map', '.webmanifest', '.txt', '.xml', '.svg', '.wasm']);

/** As formas comprimidas que o servidor oferece, na ordem de preferência. */
export const ENCODINGS = [
  { name: 'br', suffix: '.br' },
  { name: 'gzip', suffix: '.gz' },
] as const;

// Pastas da exportação do app em que o nome do arquivo muda quando o conteúdo muda: o
// navegador pode guardar por um ano. Todo o resto é conferido a cada visita.
const IMMUTABLE_PREFIXES = ['/_expo/static/', '/assets/'];
const ONE_YEAR_SECONDS = 365 * 24 * 60 * 60;

const SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  // O navegador ignora este cabeçalho fora de https; no Cloud Run, todo acesso é https.
  'Strict-Transport-Security': `max-age=${ONE_YEAR_SECONDS}`,
};

const APP_PAGE = '/index.html';

type Found = { path: string; size: number; etag: string };

/** O arquivo da pasta do site que responde ao caminho pedido, ou nada. */
async function findFile(root: string, urlPath: string): Promise<Found | null> {
  const path = join(root, urlPath);
  // Segunda barreira: mesmo que um caminho estranho passe da leitura do endereço, nada sai de fora da pasta.
  if (path !== root && !path.startsWith(root + sep)) return null;
  try {
    const info = await stat(path);
    if (!info.isFile()) return null;
    return { path, size: info.size, etag: `W/"${info.size.toString(16)}-${Math.trunc(info.mtimeMs).toString(16)}"` };
  } catch {
    return null;
  }
}

/** O caminho pedido, já decodificado e conferido. `null` é endereço que o servidor recusa. */
export function readPath(url: string | undefined): string | null {
  // O caminho é lido à mão, sem passar por um leitor de endereços: esse leitor tomaria
  // `//outro.site/x` por endereço de outro servidor e resolveria `..` por conta própria.
  const raw = (url ?? '/').split('?', 1)[0] ?? '';
  if (!raw.startsWith('/')) return null;
  let path: string;
  try {
    path = decodeURIComponent(raw);
  } catch {
    return null;
  }
  // Barra dupla também não: `//outro.site` num redirecionamento levaria para fora daqui.
  if (path.includes('\0') || path.includes('\\') || path.includes('//') || path.includes('#')) return null;
  for (const segment of path.split('/')) {
    // Nada que comece com ponto é servido (e isso barra `..`), fora a pasta padrão `.well-known`.
    if (segment.startsWith('.') && segment !== '.well-known') return null;
  }
  return path;
}

/** As formas comprimidas que o navegador disse aceitar. */
function acceptedEncodings(header: string | undefined): Set<string> {
  const accepted = new Set<string>();
  for (const part of (header ?? '').split(',')) {
    const [name = '', ...params] = part.trim().toLowerCase().split(';');
    const refused = params.some((param) => /^\s*q=0(\.0*)?\s*$/.test(param));
    if (name !== '' && !refused) accepted.add(name);
  }
  return accepted;
}

function send(res: ServerResponse, status: number, headers: Record<string, string>, body?: string): void {
  const text = body ?? '';
  res.writeHead(status, {
    ...SECURITY_HEADERS,
    ...headers,
    ...(body === undefined ? {} : { 'Content-Type': 'text/plain; charset=utf-8', 'Content-Length': String(Buffer.byteLength(text)) }),
  });
  res.end(res.req.method === 'HEAD' ? undefined : text);
}

async function handle(root: string, req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    send(res, 405, { Allow: 'GET, HEAD' }, 'Método não aceito.\n');
    return;
  }
  const urlPath = readPath(req.url);
  if (urlPath === null) {
    send(res, 404, { 'Cache-Control': 'no-store' }, 'Não encontrado.\n');
    return;
  }

  let servedPath = urlPath.endsWith('/') ? `${urlPath}index.html` : urlPath;
  let file = await findFile(root, servedPath);
  if (file === null && !urlPath.endsWith('/') && (await findFile(root, `${urlPath}/index.html`)) !== null) {
    // Pasta de página pedida sem a barra final: com a barra, os endereços relativos da página funcionam.
    send(res, 308, { Location: `${encodeURI(urlPath)}/`, 'Cache-Control': 'no-cache' });
    return;
  }
  if (file === null && extname(urlPath) === '') {
    // Não é arquivo nem tem cara de arquivo: é rota do app, que o próprio app resolve.
    servedPath = APP_PAGE;
    file = await findFile(root, servedPath);
  }
  if (file === null) {
    send(res, 404, { 'Cache-Control': 'no-store' }, 'Não encontrado.\n');
    return;
  }

  const extension = extname(servedPath).toLowerCase();
  const headers: Record<string, string> = {
    'Content-Type': CONTENT_TYPES[extension] ?? FALLBACK_TYPE,
    'Cache-Control': IMMUTABLE_PREFIXES.some((prefix) => servedPath.startsWith(prefix))
      ? `public, max-age=${ONE_YEAR_SECONDS}, immutable`
      : 'no-cache',
    ETag: file.etag,
  };

  let body = file;
  if (COMPRESSIBLE.has(extension)) {
    headers['Vary'] = 'Accept-Encoding';
    const accepted = acceptedEncodings(req.headers['accept-encoding']);
    for (const encoding of ENCODINGS) {
      if (!accepted.has(encoding.name)) continue;
      const compressed = await findFile(root, `${servedPath}${encoding.suffix}`);
      if (compressed === null) continue;
      body = compressed;
      headers['Content-Encoding'] = encoding.name;
      headers['ETag'] = `${file.etag.slice(0, -1)}-${encoding.name}"`;
      break;
    }
  }

  if (req.headers['if-none-match'] === headers['ETag']) {
    send(res, 304, { 'Cache-Control': headers['Cache-Control'] ?? 'no-cache', ETag: headers['ETag'] ?? '', ...(headers['Vary'] ? { Vary: headers['Vary'] } : {}) });
    return;
  }

  res.writeHead(200, { ...SECURITY_HEADERS, ...headers, 'Content-Length': String(body.size) });
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  const stream = createReadStream(body.path);
  stream.on('error', () => res.destroy());
  stream.pipe(res);
}

/** O servidor do site, sobre a pasta `siteDir`. Quem chama decide a porta. */
export function createSiteServer(siteDir: string): Server {
  const root = resolve(siteDir);
  return createServer((req, res) => {
    handle(root, req, res).catch(() => {
      // O motivo fica no registro sem o endereço pedido: endereço de link público não vai para registro.
      console.error('Falha ao atender um pedido.');
      if (res.headersSent) res.destroy();
      else send(res, 500, { 'Cache-Control': 'no-store' }, 'Erro no servidor.\n');
    });
  });
}
