// Entrada do serviço web no contêiner (apps/public/Dockerfile).
//
// O Cloud Run informa a porta pela variável PORT e espera o serviço em todos os endereços da
// instância. Ao desligar a instância, manda SIGTERM: o servidor termina o que está atendendo e sai.
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

import { createSiteServer } from './server.ts';

const port = Number(process.env['PORT'] ?? '8080');
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error('PORT não é uma porta válida.');
  process.exit(1);
}

const siteDir = resolve(process.env['SITE_DIR'] ?? 'site');
if (!existsSync(siteDir)) {
  console.error(`Não achei a pasta do site em ${siteDir}.`);
  process.exit(1);
}

const server = createSiteServer(siteDir);
server.listen(port, '0.0.0.0', () => {
  console.log(`Serviço web no ar na porta ${port}.`);
});

function shutdown(): void {
  console.log('Desligando o serviço web.');
  server.close(() => process.exit(0));
  server.closeIdleConnections();
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
