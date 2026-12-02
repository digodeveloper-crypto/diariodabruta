// CÓDIGO DE PROVA da B4 (PLT-02), não integrar.
//
// Confere a imagem do serviço web rodando nesta máquina, do jeito que o Cloud Run a roda:
// porta informada em PORT, sem privilégio, disco só de leitura. Em apps/public:
//   node prova/check-container.mjs [--image ddb-b4-web:prova] [--navegador msedge|chrome]
// Antes: `pnpm build:image --tag ddb-b4-web:prova`, na raiz. Os contêineres desta prova levam
// `ddb-b4` no nome e são apagados no fim, com erro ou sem. O navegador é o já instalado na
// máquina: nada é baixado.
//
// Com --url, confere o serviço já publicado no Cloud Run em vez de subir contêiner (fase 2):
//   node prova/check-container.mjs --url https://<endereço run.app> [--image <a mesma imagem, local>]
// O endereço vem pela linha de comando e não é escrito em lugar nenhum. São as mesmas
// conferências de resposta e de navegador, mais o que só existe com a plataforma na frente.
import { spawnSync } from 'node:child_process';
import { request as httpRequest } from 'node:http';
import { request as httpsRequest } from 'node:https';

const option = (name, fallback) => {
  const index = process.argv.indexOf(`--${name}`);
  return index < 0 ? fallback : process.argv[index + 1];
};
const IMAGE = option('image', 'ddb-b4-web:prova');
const BROWSER = option('navegador', 'msedge');
const PUBLISHED = option('url', null)?.replace(/[/]+$/, '') ?? null;
const CONTAINER = 'ddb-b4-web-prova';
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

function docker(args, { allowFailure = false } = {}) {
  const result = spawnSync('docker', args, { encoding: 'utf8' });
  if (result.status !== 0 && !allowFailure) throw new Error(`docker ${args.join(' ')} falhou: ${result.stderr.trim()}`);
  return (result.stdout ?? '').trim();
}

/** De onde vem a resposta: a porta local do contêiner ou o endereço publicado. */
const origin = (target) => (typeof target === 'number' ? `http://127.0.0.1:${target}` : target);

/** Um pedido HTTP cru: o caminho vai como está, sem o cliente arrumar `..` nem barras. */
function get(target, path, { method = 'GET', headers = {} } = {}) {
  const base = new URL(origin(target));
  const request = base.protocol === 'https:' ? httpsRequest : httpRequest;
  return new Promise((done, failed) => {
    const req = request({ host: base.hostname, port: base.port || undefined, path, method, headers }, (res) => {
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => done({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }));
    });
    req.on('error', failed);
    req.end();
  });
}

const results = [];
function expect(name, actual, expected) {
  const ok = expected instanceof RegExp ? expected.test(String(actual)) : actual === expected;
  results.push({ name, ok, actual: String(actual).slice(0, 120) });
  if (!ok) console.error(`FALHOU: ${name}: veio "${actual}", esperava ${expected}`);
}

/** Sobe o contêiner e espera a primeira resposta. Devolve em quanto tempo ela veio. */
async function start(hostPort, containerPort, extra = []) {
  docker(['rm', '-f', CONTAINER], { allowFailure: true });
  const started = Date.now();
  docker([
    'run', '-d', '--name', CONTAINER,
    '--read-only', '--cap-drop', 'ALL', '--security-opt', 'no-new-privileges',
    '--memory', '512m', '--cpus', '1',
    '-p', `127.0.0.1:${hostPort}:${containerPort}`,
    ...extra,
    IMAGE,
  ]);
  for (;;) {
    try {
      const response = await get(hostPort, '/');
      if (response.status === 200) return Date.now() - started;
    } catch {
      // Ainda subindo.
    }
    if (Date.now() - started > 30_000) throw new Error(`O contêiner não respondeu em 30 s:\n${docker(['logs', CONTAINER], { allowFailure: true })}`);
    await sleep(100);
  }
}

async function checkHttp(port) {
  const home = await get(port, '/');
  expect('/ responde 200', home.status, 200);
  expect('/ é HTML', home.headers['content-type'], /^text\/html/);
  expect('/ não fica guardada sem conferir', home.headers['cache-control'], 'no-cache');
  expect('nosniff', home.headers['x-content-type-options'], 'nosniff');
  expect('sem moldura', home.headers['x-frame-options'], 'DENY');
  expect('sem referência', home.headers['referrer-policy'], 'no-referrer');
  expect('só HTTPS daqui para a frente', home.headers['strict-transport-security'], /max-age=\d+/);

  const html = home.body.toString('utf8');
  const bundle = /src="(\/_expo\/static\/js\/web\/index-[0-9a-f]+\.js)"/.exec(html)?.[1];
  expect('a página aponta para o código do app', bundle, /^\/_expo\//);
  if (bundle) {
    const plain = await get(port, bundle);
    expect('código do app responde 200', plain.status, 200);
    expect('código do app é JavaScript', plain.headers['content-type'], /^text\/javascript/);
    expect('código do app fica guardado (nome com resumo)', plain.headers['cache-control'], /immutable/);
    const br = await get(port, bundle, { headers: { 'Accept-Encoding': 'gzip, br' } });
    expect('com br quando o navegador aceita', br.headers['content-encoding'], 'br');
    expect('Vary: Accept-Encoding', br.headers.vary, /Accept-Encoding/i);
    const gz = await get(port, bundle, { headers: { 'Accept-Encoding': 'gzip' } });
    expect('com gzip quando só ele é aceito', gz.headers['content-encoding'], 'gzip');
    results.push({ name: 'tamanho do código do app (sem compressão / br / gzip, em bytes)', ok: true, actual: `${plain.body.length} / ${br.body.length} / ${gz.body.length}` });
    const again = await get(port, bundle, { headers: { 'If-None-Match': plain.headers.etag } });
    expect('304 quando o navegador já tem o arquivo', again.status, 304);
    const head = await get(port, bundle, { method: 'HEAD' });
    expect('HEAD responde 200 sem corpo', `${head.status}/${head.body.length}`, '200/0');
  }

  expect('arquivo do banco local responde 200', (await get(port, '/@powersync/worker.js')).status, 200);
  const listWasm = 'ls /srv/site/@powersync/assets/*.wasm | head -1';
  // No serviço publicado não há como olhar dentro da instância: o nome vem da mesma imagem, local.
  const wasmFile = PUBLISHED
    ? docker(['run', '--rm', '--entrypoint', 'sh', IMAGE, '-c', listWasm])
    : docker(['exec', CONTAINER, 'sh', '-c', listWasm]);
  const wasm = await get(port, wasmFile.replace('/srv/site', ''));
  expect('WebAssembly com o tipo certo', `${wasm.status} ${wasm.headers['content-type']}`, '200 application/wasm');

  const page = await get(port, '/prova/');
  expect('página pública responde 200', page.status, 200);
  expect('página pública é a de prova', page.body.toString('utf8'), /Página pública de prova/);
  const noSlash = await get(port, '/prova');
  expect('pasta sem barra redireciona', `${noSlash.status} ${noSlash.headers.location}`, '308 /prova/');
  const route = await get(port, '/carro/historico');
  expect('rota do app cai na página do app', `${route.status} ${route.headers['content-type']}`, /^200 text\/html/);
  const withQuery = await get(port, '/?vfs=IDBBatchAtomicVFS');
  expect('consulta na URL não muda a resposta', withQuery.status, 200);

  expect('arquivo que não existe: 404', (await get(port, '/nao-existe.js')).status, 404);
  if (PUBLISHED === null) {
    expect('subir de pasta: 404', (await get(port, '/../../etc/passwd')).status, 404);
    expect('subir de pasta codificado: 404', (await get(port, '/%2e%2e/%2e%2e/etc/passwd')).status, 404);
  } else {
    // No Cloud Run o pedido que sobe de pasta nem chega ao serviço: a plataforma arruma o
    // caminho e manda o navegador para ele. O caminho arrumado cai na página do app.
    const tidy = `302 ${PUBLISHED}/etc/passwd`;
    const climb = await get(port, '/../../etc/passwd');
    expect('subir de pasta: a plataforma arruma o caminho', `${climb.status} ${climb.headers.location}`, tidy);
    const encoded = await get(port, '/%2e%2e/%2e%2e/etc/passwd');
    expect('subir de pasta codificado: a plataforma arruma o caminho', `${encoded.status} ${encoded.headers.location}`, tidy);
    const landed = await get(port, '/etc/passwd');
    expect('o caminho arrumado devolve a página do app, não arquivo do sistema', landed.body.equals(home.body), true);
  }
  expect('arquivo oculto: 404', (await get(port, '/.env')).status, 404);
  const post = await get(port, '/', { method: 'POST' });
  expect('POST recusado', `${post.status} ${post.headers.allow}`, '405 GET, HEAD');
}

async function checkBrowser(port) {
  const { chromium } = await import('playwright-core');
  const browser = await chromium.launch({ channel: BROWSER, headless: true });
  try {
    const page = await browser.newPage();
    const errors = [];
    let faviconMisses = 0;
    page.on('pageerror', (error) => errors.push(String(error.message).slice(0, 200)));
    page.on('console', (message) => {
      if (message.type() !== 'error') return;
      const from = message.location().url ?? '';
      // O app de prova não tem ícone de aba; o navegador pede /favicon.ico por conta própria e
      // recebe 404. É o único erro que a prova deixa passar, e ela o conta à parte.
      if (new URL(from, 'http://x').pathname === '/favicon.ico') faviconMisses += 1;
      else errors.push(`${message.text().slice(0, 200)} (${from})`);
    });
    const failed = [];
    page.on('response', (response) => {
      if (response.status() >= 400) failed.push(`${response.status()} ${new URL(response.url()).pathname}`);
    });
    await page.goto(`${origin(port)}/`);
    await page.getByTestId('total').waitFor({ timeout: 60_000 });
    expect('o app abriu no navegador (plataforma)', await page.getByTestId('plataforma').textContent(), 'web');
    results.push({ name: 'banco local na web', ok: true, actual: `${await page.getByTestId('motor').textContent()}, cifrado: ${await page.getByTestId('cifrado').textContent()}` });
    const before = Number(await page.getByTestId('total').textContent());
    await page.getByTestId('gravar').click();
    await page.waitForFunction((n) => document.querySelector('[data-testid="total"]')?.textContent === String(n), before + 1, { timeout: 30_000 });
    expect('gravou uma nota no banco local', await page.getByTestId('total').textContent(), String(before + 1));
    await page.reload();
    await page.getByTestId('total').waitFor({ timeout: 60_000 });
    await page.waitForFunction((n) => document.querySelector('[data-testid="total"]')?.textContent === String(n), before + 1, { timeout: 30_000 });
    expect('a nota continua lá depois de recarregar', await page.getByTestId('total').textContent(), String(before + 1));
    expect('nenhum pedido do app voltou com erro', failed.join(', '), '');
    expect('nenhum erro no console do navegador', errors.join(' | '), '');
    results.push({ name: 'pedidos do ícone de aba sem resposta (o app de prova não tem ícone)', ok: true, actual: faviconMisses });

    await page.goto(`${origin(port)}/prova/`);
    expect('a página pública abriu no navegador', await page.getByTestId('pagina-prova').textContent(), 'Página pública de prova');
  } finally {
    await browser.close();
  }
}

/** O que só existe com o Cloud Run na frente. Anota o que veio; só o HTTPS é exigido. */
async function checkPlatform() {
  const host = new URL(PUBLISHED).host;
  const plain = await get(`http://${host}`, '/prova/');
  expect('pedido sem criptografia é mandado para o HTTPS', `${plain.status} ${plain.headers.location}`, `302 https://${host}/prova/`);
  const home = await get(PUBLISHED, '/');
  const seen = (name) => home.headers[name] ?? '(não veio)';
  results.push({ name: 'cabeçalhos que a plataforma acrescenta em / (server | alt-svc | via)', ok: true, actual: `${seen('server')} | ${seen('alt-svc')} | ${seen('via')}` });
  results.push({ name: 'a plataforma devolve identificador de rastreio (x-cloud-trace-context)', ok: true, actual: home.headers['x-cloud-trace-context'] === undefined ? 'não' : 'sim' });
  // Caminhos que a documentação do Cloud Run diz reservar: quem responde e com quê.
  for (const path of ['/_ah/health', '/healthz', '/statusz', '/prova/z']) {
    const response = await get(PUBLISHED, path);
    results.push({ name: `caminho ${path}`, ok: true, actual: `${response.status} ${response.headers['content-type'] ?? ''} (${response.body.length} bytes)` });
  }
}

let failedRun = false;
if (PUBLISHED !== null) {
  try {
    const started = Date.now();
    const first = await get(PUBLISHED, '/');
    results.push({ name: 'primeira resposta desta rodada (ms, com a ida e a volta pela internet)', ok: first.status === 200, actual: Date.now() - started });
    await checkHttp(PUBLISHED);
    await checkBrowser(PUBLISHED);
    await checkPlatform();
  } catch (error) {
    failedRun = true;
    console.error(error instanceof Error ? error.message : String(error));
  }
} else try {
  const image = JSON.parse(docker(['image', 'inspect', IMAGE]))[0];
  expect('imagem para linux/amd64', `${image.Os}/${image.Architecture}`, 'linux/amd64');
  expect('roda sem privilégio', image.Config.User, 'node');
  results.push({ name: 'tamanho da imagem (MB)', ok: true, actual: (image.Size / (1024 * 1024)).toFixed(0) });

  // 1) Como o Cloud Run roda: PORT=8080 (o valor dele), disco só de leitura, sem privilégio.
  const firstMs = await start(18080, 8080, ['-e', 'PORT=8080']);
  results.push({ name: 'primeira resposta depois de subir (ms)', ok: true, actual: firstMs });
  expect('usuário dentro do contêiner não é root', docker(['exec', CONTAINER, 'id', '-u']), /^[1-9]\d*$/);
  await checkHttp(18080);
  await checkBrowser(18080);
  const logs = docker(['logs', CONTAINER]);
  expect('o registro do serviço não guarda caminho pedido', /carro\/historico|nao-existe|prova/.test(logs), false);
  results.push({ name: 'uso de memória com o serviço parado (docker stats)', ok: true, actual: docker(['stats', '--no-stream', '--format', '{{.MemUsage}}', CONTAINER]) });

  // 2) Encerramento: o Cloud Run manda SIGTERM e espera 10 s.
  const stopping = Date.now();
  docker(['stop', '--time', '10', CONTAINER]);
  const stopMs = Date.now() - stopping;
  expect('encerra sozinho ao receber SIGTERM (código de saída)', docker(['inspect', '--format', '{{.State.ExitCode}}', CONTAINER]), '0');
  results.push({ name: 'tempo para encerrar (ms)', ok: stopMs < 10_000, actual: stopMs });

  // 3) Outra porta em PORT: o serviço escuta onde a plataforma mandar.
  await start(18081, 9090, ['-e', 'PORT=9090']);
  expect('responde na porta que PORT informar', (await get(18081, '/')).status, 200);

  // 4) Sem PORT nenhum: vale o padrão da imagem.
  await start(18082, 8080);
  expect('sem PORT informado, escuta na 8080', (await get(18082, '/')).status, 200);
} catch (error) {
  failedRun = true;
  console.error(error instanceof Error ? error.message : String(error));
} finally {
  docker(['rm', '-f', CONTAINER], { allowFailure: true });
}

for (const { name, ok, actual } of results) console.log(`${ok ? 'ok   ' : 'FALHA'}  ${name}${actual === '' ? '' : `: ${actual}`}`);
const bad = results.filter((result) => !result.ok).length;
if (failedRun || bad > 0) {
  console.error(`Prova ${PUBLISHED === null ? 'do contêiner' : 'do serviço publicado'}: ${bad} falha(s).`);
  process.exit(1);
}
console.log(PUBLISHED === null ? `Prova do contêiner: ${results.length} conferências, todas certas. Contêiner ${CONTAINER} apagado.` : `Prova do serviço publicado: ${results.length} conferências, todas certas.`);
