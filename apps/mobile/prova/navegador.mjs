// CÓDIGO DE PROVA da B3a (PLT-10), não integrar.
//
// O cliente da web na prova: o app montado, servido por um servidor estático local e aberto
// num navegador sem janela, que a prova dirige pelo protocolo de depuração. Sem biblioteca
// nova: o Node já traz HTTP e WebSocket.
import { spawn } from 'node:child_process';
import { createReadStream, existsSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import http from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.map': 'application/json',
  '.wasm': 'application/wasm',
};

/** Serve a pasta do app da web montado. */
export async function serveStatic(root, port) {
  const server = http.createServer((request, response) => {
    const path = decodeURIComponent(new URL(request.url ?? '/', 'http://x').pathname);
    let file = normalize(join(root, path));
    if (!file.startsWith(root)) {
      response.writeHead(403).end();
      return;
    }
    if (!existsSync(file) || statSync(file).isDirectory()) file = join(root, 'index.html');
    response.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
    createReadStream(file).pipe(response);
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', resolve);
  });
  return { stop: () => new Promise((resolve) => server.close(resolve)) };
}

const BROWSERS = [
  process.env.DDB_BROWSER,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

async function waitFor(what, check, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;
  for (;;) {
    const value = await check();
    if (value !== null && value !== undefined && value !== false) return value;
    if (Date.now() > deadline) throw new Error(`Não aconteceu em ${timeoutMs} ms: ${what}.`);
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
}

/** Abre um navegador sem janela, com perfil próprio e descartável, e devolve a página. */
export async function openBrowser(debugPort) {
  const executable = BROWSERS.find((path) => existsSync(path));
  if (!executable) throw new Error('Não achei navegador. Aponte DDB_BROWSER para o Chrome ou o Edge.');
  const profile = mkdtempSync(join(tmpdir(), 'ddb-b3a-web-'));
  const child = spawn(
    executable,
    [
      '--headless=new',
      `--remote-debugging-port=${debugPort}`,
      `--user-data-dir=${profile}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-extensions',
      'about:blank',
    ],
    { stdio: 'ignore' },
  );

  const target = await waitFor('o navegador abrir', async () => {
    try {
      const list = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
      return list.find((entry) => entry.type === 'page') ?? null;
    } catch {
      return null;
    }
  });

  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });
  let nextId = 0;
  const waiting = new Map();
  const consoleLines = [];
  socket.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    if (message.id !== undefined) {
      const entry = waiting.get(message.id);
      waiting.delete(message.id);
      if (message.error) entry?.reject(new Error(message.error.message));
      else entry?.resolve(message.result);
    } else if (message.method === 'Runtime.exceptionThrown') {
      consoleLines.push(`exceção: ${message.params.exceptionDetails?.exception?.description ?? ''}`);
    } else if (message.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(message.params.type)) {
      consoleLines.push(
        `${message.params.type}: ${message.params.args.map((arg) => arg.value ?? arg.description ?? '').join(' ')}`,
      );
    }
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++nextId;
      waiting.set(id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });
  await send('Page.enable');
  await send('Runtime.enable');

  const evaluate = async (expression) => {
    const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(`A página falhou: ${result.exceptionDetails.text}`);
    return result.result.value;
  };
  const selector = (testId) => `document.querySelector('[data-testid="${testId}"]')`;

  return {
    /** Avisos e erros que a página escreveu, para diagnóstico. */
    consoleLines,
    goto: (url) => send('Page.navigate', { url }),
    /** O texto de um elemento, ou null se ele não está na tela. */
    text: (testId) => evaluate(`${selector(testId)}?.textContent ?? null`),
    /** Digita no campo, como o teclado faria. */
    async type(testId, text) {
      await evaluate(`${selector(testId)}.focus()`);
      await send('Input.insertText', { text });
    },
    click: (testId) => evaluate(`${selector(testId)}.click()`),
    async close() {
      socket.close();
      child.kill();
      await new Promise((resolve) => child.once('exit', resolve));
      rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 });
    },
  };
}
