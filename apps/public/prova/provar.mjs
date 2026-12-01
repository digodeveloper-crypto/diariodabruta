// CÓDIGO DE PROVA da B3f (DEF-03, PLT-07). Não integrar no ramo principal.
//
// Roda a prova inteira contra o ambiente local no ar (pnpm local:up --vaga N):
//   1. o dono gera o link; o banco guarda só o resumo do código;
//   2. a página abre num navegador sem sessão, com o código no fragmento, e grava a confirmação;
//   3. uso único, revogação, validade, `self`, entrada inválida e limite por endereço;
//   4. o e-mail ao dono e o e-mail de teste chegam pela interface única de envio;
//   5. nenhum código de link aparece nos registros de acesso da página nem das funções.
// Uso: node apps/public/prova/provar.mjs   (sai com código 1 se algum item falhar)
import { spawnSync } from 'node:child_process';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { readFileSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openBrowser, waitFor } from './navegador.mjs';
import { servirPagina } from './servidor.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, '..', '..', '..');
const env = Object.fromEntries(
  readFileSync(join(repoRoot, 'supabase', '.env'), 'utf8')
    .split(/\r?\n/)
    .map((line) => /^([A-Z][A-Z0-9_]*)=(.*)$/.exec(line.trim()))
    .filter(Boolean)
    .map((m) => [m[1], m[2]]),
);
const slot = Number(env.DDB_SLOT);
const API = `http://127.0.0.1:${env.DDB_API_PORT}`;
const MAIL = `http://127.0.0.1:${env.DDB_MAIL_PORT}`;
const PAGE_PORT = 56385 + slot * 100;
const DEBUG_PORT = 56386 + slot * 100;
const PAGE = `http://127.0.0.1:${PAGE_PORT}`;
const project = env.DDB_PROJECT_ID;
const accessLog = join(here, '.tmp', 'acesso.log');

// ---------------------------------------------------------------------------
// Relatório: cada item passa ou falha, e a prova continua para mostrar tudo.
// ---------------------------------------------------------------------------

const results = [];
function check(name, passed, detail = '') {
  results.push({ name, passed: Boolean(passed) });
  console.log(`${passed ? 'PASSOU' : 'FALHOU'}  ${name}${detail ? `  (${detail})` : ''}`);
}

const sha256 = (text) => createHash('sha256').update(text).digest('hex');
const codes = []; // todo código de link desta rodada, para procurar nos registros

function psql(sql) {
  const r = spawnSync('docker', ['exec', '-i', `supabase_db_${project}`, 'psql', '-U', 'postgres', '-tAX', '-v', 'ON_ERROR_STOP=1'], {
    input: sql,
    encoding: 'utf8',
  });
  if (r.status !== 0) throw new Error(`psql falhou: ${r.stderr}`);
  return r.stdout.trim();
}

async function login(email) {
  const r = await fetch(`${API}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: { apikey: env.DDB_PUBLISHABLE_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: env.DDB_TEST_PASSWORD }),
  });
  if (!r.ok) throw new Error(`login de ${email}: ${r.status}`);
  return (await r.json()).access_token;
}

// O limite por endereço (10 por hora) é testado à parte, no item 5. Antes disso, cada chamada
// pública começa com o contador zerado, para o limite não mascarar as outras regras.
let zerarLimite = true;

async function call(fn, body, { token, userAgent = 'prova-b3f-node', query = '' } = {}) {
  if (zerarLimite && (fn === 'shop_link_view' || fn === 'shop_link_answer')) psql('truncate public.rate_counter;');
  const headers = { 'Content-Type': 'application/json', 'User-Agent': userAgent };
  if (token) headers.Authorization = `Bearer ${token}`;
  const r = await fetch(`${API}/functions/v1/${fn}${query}`, { method: 'POST', headers, body: JSON.stringify(body) });
  return { status: r.status, body: await r.json() };
}

async function createLink(token, extra = {}) {
  const r = await call('shop_link_create', {
    vehicle_id: randomUUID(),
    record_id: randomUUID(),
    item_text: 'Troca de óleo do motor, 5W-30, 6 litros',
    ...extra,
  }, { token, userAgent: extra.userAgent });
  if (r.status !== 200) throw new Error(`shop_link_create: ${r.status} ${JSON.stringify(r.body)}`);
  codes.push(r.body.code);
  return r.body;
}

const row = (id) =>
  JSON.parse(psql(`select row_to_json(s) from public.shop_confirmation s where id = '${id}'`));

async function mailbox() {
  const r = await fetch(`${MAIL}/api/v1/messages`);
  return (await r.json()).messages ?? [];
}
async function mailText(id) {
  return (await (await fetch(`${MAIL}/api/v1/message/${id}`)).json()).Text ?? '';
}

// ---------------------------------------------------------------------------

const startedAt = new Date();
psql('truncate public.shop_confirmation, public.rate_counter;');
await fetch(`${MAIL}/api/v1/messages`, { method: 'DELETE' });
rmSync(accessLog, { force: true });

const rafael = await login('rafael@diariodabruta.test');
const carla = await login('carla@diariodabruta.test');

// 1. Criar o link -------------------------------------------------------------
console.log('\n1. Criar o link');
const semSessao = await call('shop_link_create', { vehicle_id: randomUUID(), record_id: randomUUID(), item_text: 'x' });
check('criar link sem sessão é recusado', semSessao.status === 401 && semSessao.body.error === 'unauthenticated');

const link = await createLink(rafael);
const bits = Buffer.from(link.code, 'base64url').length * 8;
check('código tem 128 bits ou mais', bits >= 128, `${bits} bits`);
const gravado = row(link.confirmation_id);
check('banco guarda só o SHA-256 do código', gravado.token_hash === sha256(link.code));
check('o código não aparece em nenhuma coluna da linha', !JSON.stringify(gravado).includes(link.code));
const dias = (new Date(gravado.expires_at) - new Date(gravado.created_at)) / 86_400_000;
check('validade vem de config_public.shop_link_days (30 dias)', Math.round(dias) === 30, `${dias.toFixed(3)} dias`);
check('creator_hash é um resumo', /^[0-9a-f]{64}$/.test(gravado.creator_hash ?? ''));
const politicas = psql(`select count(*) from pg_policies where tablename in ('shop_confirmation','rate_counter','config_public','config_private')`);
const semRls = psql(`select count(*) from pg_class where relname in ('shop_confirmation','rate_counter','config_public','config_private') and not relrowsecurity`);
check('tabelas novas com segurança por linha e sem política (não sincroniza)', semRls === '0' && politicas === '0');
const anonLe = await fetch(`${API}/rest/v1/shop_confirmation?select=*`, { headers: { apikey: env.DDB_PUBLISHABLE_KEY } });
const donoLe = await fetch(`${API}/rest/v1/shop_confirmation?select=*`, {
  headers: { apikey: env.DDB_PUBLISHABLE_KEY, Authorization: `Bearer ${rafael}` },
});
check('API do banco não entrega shop_confirmation, nem sem sessão nem ao dono', !anonLe.ok && !donoLe.ok, `${anonLe.status}, ${donoLe.status}`);

// 2. Página num navegador sem sessão -------------------------------------------
console.log('\n2. Página pública num navegador sem sessão');
const pagina = await servirPagina({ port: PAGE_PORT, api: API, log: accessLog });
const browser = await openBrowser(DEBUG_PORT);
try {
  check('navegador começa sem nenhum cookie', (await browser.cookies()).length === 0);
  await browser.goto(`${PAGE}/oficina#${link.code}`);
  await waitFor('a página mostrar o serviço', async () => (await browser.text('itens'))?.includes('Troca de óleo'));
  check('página abre pelo link e mostra o serviço', true);
  check('a página tira o código da barra de endereço', !(await browser.evaluate('location.href')).includes(link.code));
  check('título genérico para a prévia', (await browser.evaluate('document.title')) === 'Confirmação de serviço');
  await browser.type('nome', 'Oficina Teste Ltda');
  await browser.type('telefone', '(11) 4000-0000');
  await browser.type('observacao', 'Serviço feito na oficina.');
  await browser.click('confirmar');
  await waitFor('a resposta gravar', async () => (await browser.text('estado')) === 'Resposta registrada. Obrigado.');
  check('a página grava a resposta', true);

  const depois = row(link.confirmation_id);
  check(
    'confirmação gravada pelo servidor',
    depois.status === 'confirmed' && depois.shop_name === 'Oficina Teste Ltda' && depois.shop_phone === '(11) 4000-0000' && depois.answered_at,
    `status ${depois.status}`,
  );
  check('opener_hash é resumo, diferente do de quem criou', /^[0-9a-f]{64}$/.test(depois.opener_hash) && depois.opener_hash !== depois.creator_hash);

  // Onde o código foi: só no corpo das chamadas às funções; nunca num endereço.
  const urls = browser.requests.map((r) => r.url);
  check('nenhum pedido do navegador leva o código no endereço', urls.every((u) => !u.includes(link.code)), `${urls.length} pedidos`);
  const paraFuncoes = browser.requests.filter((r) => r.url.includes('/functions/v1/') && r.method === 'POST');
  check('o código vai no corpo das chamadas às funções', paraFuncoes.length === 2 && paraFuncoes.every((r) => r.postData?.includes(link.code)));
  check('nenhum pedido leva cabeçalho Referer', browser.requests.every((r) => !r.headers.Referer && !r.headers.referer));
  check('nenhum pedido sai para terceiros', urls.every((u) => u.startsWith(PAGE) || u.startsWith(API)));
  check('o navegador termina sem cookie', (await browser.cookies()).length === 0);

  // Reabrir o mesmo link depois de respondido, num carregamento novo da página.
  await browser.goto('about:blank');
  await browser.goto(`${PAGE}/oficina#${link.code}`);
  await waitFor('a página dizer que já foi respondido', async () => (await browser.text('estado')) === 'Este pedido já foi respondido. Obrigado.');
  check('reabrir o link respondido não mostra o formulário', !(await browser.visible('confirmar')));
  if (browser.consoleLines.length) console.log(browser.consoleLines.join('\n'));
} finally {
  await browser.close();
}

// 3. Regras do link ---------------------------------------------------------------
console.log('\n3. Uso único, revogação, validade, self, entrada inválida');
const segunda = await call('shop_link_answer', { code: link.code, answer: 'confirm', shop_name: 'Outra', shop_phone: '1' });
check('segunda resposta ao mesmo link: conflict_state', segunda.status === 409 && segunda.body.error === 'conflict_state');
check('a primeira resposta continua valendo', row(link.confirmation_id).shop_name === 'Oficina Teste Ltda');

const naoRec = await createLink(rafael);
const r1 = await call('shop_link_answer', { code: naoRec.code, answer: 'not_recognized', note: 'Não fizemos este serviço.' });
const naoRecRow = row(naoRec.confirmation_id);
check('"não reconheço" grava not_recognized, sem nome nem telefone', r1.status === 200 && naoRecRow.status === 'not_recognized' && naoRecRow.shop_name === null);

const invalido = await createLink(rafael);
const r2 = await call('shop_link_answer', { code: invalido.code, answer: 'confirm', shop_name: 'Sem telefone' });
check('confirmar sem telefone: invalid, e o link continua pendente', r2.status === 400 && row(invalido.confirmation_id).status === 'pending');
const leitura = await call('shop_link_view', { code: invalido.code });
check('ler o link não consome o uso', leitura.status === 200 && row(invalido.confirmation_id).status === 'pending');

const porSessao = await createLink(rafael);
await call('shop_link_answer', { code: porSessao.code, answer: 'confirm', shop_name: 'Eu mesmo', shop_phone: '1' }, { token: rafael, userAgent: 'outro-navegador' });
check('resposta com a sessão do dono vira self', row(porSessao.confirmation_id).status === 'self');

const porResumo = await createLink(rafael, { userAgent: 'navegador-do-dono' });
await call('shop_link_answer', { code: porResumo.code, answer: 'confirm', shop_name: 'Eu mesmo', shop_phone: '1' }, { userAgent: 'navegador-do-dono' });
check('resposta da mesma rede e navegador, sem sessão, vira self', row(porResumo.confirmation_id).status === 'self');

const substituido = await createLink(rafael, { record_id: '00000000-0000-4000-8000-000000000001' });
const substituto = await createLink(rafael, { record_id: '00000000-0000-4000-8000-000000000001' });
check('novo link do mesmo registro encerra o pendente anterior', row(substituido.confirmation_id).status === 'revoked' && row(substituto.confirmation_id).status === 'pending');

const revogar = await createLink(rafael);
const porOutra = await call('shop_link_revoke', { confirmation_id: revogar.confirmation_id }, { token: carla });
check('outra conta não revoga: not_allowed', porOutra.status === 403);
const semSessaoRevoga = await call('shop_link_revoke', { confirmation_id: revogar.confirmation_id });
check('revogar sem sessão: unauthenticated', semSessaoRevoga.status === 401);
const revogado = await call('shop_link_revoke', { confirmation_id: revogar.confirmation_id }, { token: rafael });
check('o dono revoga', revogado.status === 200 && row(revogar.confirmation_id).status === 'revoked');
const verRevogado = await call('shop_link_view', { code: revogar.code });
const responderRevogado = await call('shop_link_answer', { code: revogar.code, answer: 'confirm', shop_name: 'x', shop_phone: '1' });
check('link revogado: not_found na leitura e na resposta', verRevogado.status === 404 && responderRevogado.status === 404);
const revogarRespondido = await call('shop_link_revoke', { confirmation_id: link.confirmation_id }, { token: rafael });
check('revogar link já respondido: conflict_state', revogarRespondido.status === 409);

const vencido = await createLink(rafael);
psql(`update public.shop_confirmation set expires_at = now() - interval '1 second' where id = '${vencido.confirmation_id}'`);
const verVencido = await call('shop_link_view', { code: vencido.code });
const responderVencido = await call('shop_link_answer', { code: vencido.code, answer: 'confirm', shop_name: 'x', shop_phone: '1' });
check('link vencido: expired na leitura e na resposta', verVencido.status === 410 && responderVencido.status === 410 && row(vencido.confirmation_id).status === 'pending');

const inventado = await call('shop_link_view', { code: randomBytes(32).toString('base64url') });
check('código inventado: not_found', inventado.status === 404);

// 4. E-mails ---------------------------------------------------------------------
console.log('\n4. E-mails pela interface única (caixa local)');
const caixa = await waitFor('os e-mails ao dono chegarem', async () => {
  const list = (await mailbox()).filter((m) => m.Subject === 'A oficina respondeu ao seu pedido de confirmação');
  return list.length >= 4 ? list : null;
});
check('e-mail ao dono chega a cada resposta', caixa.every((m) => m.To[0].Address === 'rafael@diariodabruta.test'), `${caixa.length} e-mails`);
const textos = await Promise.all(caixa.map((m) => mailText(m.ID)));
check('e-mail sem link nem botão que execute ação', textos.every((t) => !/https?:\/\//i.test(t)));
check('e-mail não leva o código do link', textos.every((t) => codes.every((c) => !t.includes(c))));

const testeSemSessao = await call('prova_email_send', {});
check('e-mail de teste sem sessão: unauthenticated', testeSemSessao.status === 401);
const teste = await call('prova_email_send', {}, { token: rafael });
check('e-mail de teste sai pela interface única', teste.status === 200 && teste.body.provider === 'local', JSON.stringify(teste.body));
const chegou = await waitFor('o e-mail de teste chegar', async () =>
  (await mailbox()).find((m) => m.Subject === 'Diário da Bruta: e-mail de teste') ?? null);
check('o e-mail de teste chega na caixa local', chegou.To[0].Address === 'rafael@diariodabruta.test');

// 5. Limite por endereço -----------------------------------------------------------
console.log('\n5. Limite de tentativas por endereço');
zerarLimite = false;
psql('truncate public.rate_counter;');
const statuses = [];
for (let i = 0; i < 11; i += 1) statuses.push((await call('shop_link_view', { code: randomBytes(32).toString('base64url') })).status);
check('10 tentativas por hora; a 11ª devolve rate_limited', statuses.slice(0, 10).every((s) => s === 404) && statuses[10] === 429, statuses.join(','));
check('rate_counter guarda só o resumo do endereço', /^link_attempt:[0-9a-f]{64}$/.test(psql('select key from public.rate_counter limit 1')));
psql('truncate public.rate_counter;');

// 6. Registros de acesso ------------------------------------------------------------
console.log('\n6. O código não aparece nos registros de acesso');
// Controle: um marcador posto de propósito no endereço TEM de aparecer, senão a busca não prova nada.
const marcador = `controle${randomBytes(12).toString('hex')}`;
await fetch(`${PAGE}/oficina?c=${marcador}`);
await call('shop_link_view', { code: 'x' }, { query: `?c=${marcador}` });
await new Promise((r) => setTimeout(r, 1500));
await pagina.stop();

const registroPagina = readFileSync(accessLog, 'utf8');
const containers = spawnSync('docker', ['ps', '--format', '{{.Names}}'], { encoding: 'utf8' })
  .stdout.split(/\r?\n/)
  .filter((n) => n.includes(project));
const registros = { 'servidor da página': registroPagina };
for (const name of containers) {
  const r = spawnSync('docker', ['logs', '--since', startedAt.toISOString(), name], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
  registros[name] = `${r.stdout}\n${r.stderr}`;
}
const comMarcador = Object.entries(registros).filter(([, t]) => t.includes(marcador)).map(([n]) => n);
check('controle: o marcador no endereço aparece no registro da página', comMarcador.includes('servidor da página'));
check(`controle: o marcador no endereço aparece no registro do gateway das funções`, comMarcador.includes(`supabase_kong_${project}`), comMarcador.join(', '));
check('o registro da página tem os pedidos da página', (registroPagina.match(/"GET \/oficina /g) ?? []).length >= 2);
const vazamentos = [];
for (const [name, text] of Object.entries(registros)) {
  for (const c of codes) if (text.includes(c)) vazamentos.push(name);
}
check(
  `nenhum dos ${codes.length} códigos aparece em ${Object.keys(registros).length} registros (página e ${containers.length} contêineres)`,
  vazamentos.length === 0,
  vazamentos.join(', '),
);
check('nenhum resumo de código aparece nos registros', Object.values(registros).every((t) => codes.every((c) => !t.includes(sha256(c)))));

// ---------------------------------------------------------------------------------
psql('truncate public.shop_confirmation, public.rate_counter;');
rmSync(join(here, '.tmp'), { recursive: true, force: true });
const failed = results.filter((r) => !r.passed);
console.log(`\n${results.length - failed.length} de ${results.length} itens passaram.`);
process.exit(failed.length ? 1 : 0);
