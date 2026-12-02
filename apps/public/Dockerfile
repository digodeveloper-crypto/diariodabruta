# Imagem do serviço web (PLT-02): o app web e as páginas públicas, já prontos, mais o
# servidor de apps/public/src. É a imagem que o Cloud Run roda.
#
#   pnpm build:image          (o contexto do build é a raiz do repositório)
#
# A imagem base é fixada por versão e por resumo, como as de sync/docker-compose.yml: a mesma
# em toda máquina. A versão do Node é a de .nvmrc. Nenhum segredo entra na imagem: o que entra
# no contexto está em Dockerfile.dockerignore, que começa fechado.

# ---------------------------------------------------------------------------
# Etapa 1: instala as dependências, exporta o app para a web e monta a pasta do site
# ---------------------------------------------------------------------------
FROM node:24.19.0-bookworm-slim@sha256:a9f5f7c91a432850b2a8a7797adf5eadb6c733ceed61167806cee7ea7fbc29df AS build

ENV CI=1 \
    EXPO_NO_TELEMETRY=1 \
    COREPACK_ENABLE_DOWNLOAD_PROMPT=0

WORKDIR /repo
# O pnpm vem na versão que o package.json da raiz fixa (packageManager).
RUN corepack enable

COPY . .
# Só as dependências do app e do serviço web, exatamente as do pnpm-lock.yaml. Sem scripts de
# instalação: o único do repositório liga os ganchos do git, que não existem aqui dentro.
RUN pnpm install --frozen-lockfile --ignore-scripts --filter "@diariodabruta/mobile..." --filter "@diariodabruta/public..."
RUN pnpm --filter @diariodabruta/mobile run build:web
RUN node apps/public/src/build-site.ts apps/mobile/dist/web apps/public/pages /site

# ---------------------------------------------------------------------------
# Etapa 2: só o servidor e os arquivos prontos
# ---------------------------------------------------------------------------
FROM node:24.19.0-bookworm-slim@sha256:a9f5f7c91a432850b2a8a7797adf5eadb6c733ceed61167806cee7ea7fbc29df

# O Cloud Run informa a porta em PORT; 8080 é o valor dele e o daqui, para rodar fora dele.
ENV NODE_ENV=production \
    PORT=8080 \
    SITE_DIR=/srv/site

WORKDIR /srv
COPY --from=build /repo/apps/public/package.json ./
COPY --from=build /repo/apps/public/src/main.ts /repo/apps/public/src/server.ts ./src/
COPY --from=build /site ./site

# Sem privilégio: o usuário `node` da imagem base, que só lê os arquivos.
USER node
EXPOSE 8080
CMD ["node", "src/main.ts"]
