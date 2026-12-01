// CÓDIGO DE PROVA da B3f (DEF-03, PLT-07). Não integrar no ramo principal.
//
// Navegador sem janela, com perfil novo e descartável: sem conta, sem cookie, sem sessão.
// Dirigido pelo protocolo de depuração, sem biblioteca nova (mesmo desenho da prova B3a).
// Guarda os pedidos de rede que a página fez, para a prova conferir onde o código foi.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BROWSERS = [
  process.env.DDB_BROWSER,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

export async function waitFor(what, check, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;
  for (;;) {
    const value = await check();
    if (value !== null && value !== undefined && value !== false) return value;
    if (Date.now() > deadline) throw new Error(`Não aconteceu em ${timeoutMs} ms: ${what}.`);
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
}

export async function openBrowser(debugPort) {
  const executable = BROWSERS.find((path) => existsSync(path));
  if (!executable) throw new Error('Não achei navegador. Aponte DDB_BROWSER para o Chrome ou o Edge.');
  const profile = mkdtempSync(join(tmpdir(), 'ddb-b3f-web-'));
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
  /** Pedidos de rede da página: endereço, método, cabeçalhos e corpo. */
  const requests = [];
  socket.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    if (message.id !== undefined) {
      const entry = waiting.get(message.id);
      waiting.delete(message.id);
      if (message.error) entry?.reject(new Error(message.error.message));
      else entry?.resolve(message.result);
    } else if (message.method === 'Network.requestWillBeSent') {
      const { url, method, headers, postData } = message.params.request;
      requests.push({ url, method, headers, postData: postData ?? null });
    } else if (message.method === 'Runtime.exceptionThrown') {
      consoleLines.push(`exceção: ${message.params.exceptionDetails?.exception?.description ?? ''}`);
    } else if (message.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(message.params.type)) {
      consoleLines.push(`${message.params.type}: ${message.params.args.map((a) => a.value ?? a.description ?? '').join(' ')}`);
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
  await send('Network.enable');

  const evaluate = async (expression) => {
    const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(`A página falhou: ${result.exceptionDetails.text}`);
    return result.result.value;
  };
  const selector = (testId) => `document.querySelector('[data-testid="${testId}"]')`;

  return {
    consoleLines,
    requests,
    evaluate,
    goto: (url) => send('Page.navigate', { url }),
    /** Todos os cookies que o navegador guarda, de qualquer endereço. */
    cookies: async () => (await send('Network.getAllCookies')).cookies,
    text: (testId) => evaluate(`${selector(testId)}?.textContent ?? null`),
    visible: (testId) => evaluate(`!!${selector(testId)} && !${selector(testId)}.closest('[hidden]')`),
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
