# Decisões técnicas: Diário da Bruta

Registro das decisões tomadas durante a construção, cada uma com data e motivo. O arquivo só cresce: decisão antiga não é apagada; se mudar, entra uma decisão nova que cita a antiga.

Formato: `D-NNN`, título, data, quem decidiu, decisão, motivo e alternativas. Tarefa de origem entre parênteses.

---

## D-001. Gerenciador de pacotes: pnpm 12.25.1, pelo corepack (B1)

- **Data:** 01/12/2026. **Decidido por:** agente da B1 (spec, seção 2: "fixados em B1").
- **Decisão:** pnpm 12.25.1, fixado no campo `packageManager` do `package.json` raiz e em `engines`. A instalação na máquina é pelo corepack, que já vem com o Node: `corepack enable --install-directory "$APPDATA/npm"` (pasta do npm do usuário, que já está no PATH; não precisa de administrador). O linker é o plano (`nodeLinker: hoisted`, em `pnpm-workspace.yaml`). Versões compartilhadas ficam no `catalog` do mesmo arquivo; os pacotes usam `catalog:`.
- **Motivo:** espaços de trabalho nativos, instalação reprodutível por `pnpm-lock.yaml`, `catalog` para manter uma versão só de Expo, React e do que mais for compartilhado, e comandos `pnpm -r`. O linker plano evita problemas do Metro e do React Native com `node_modules` em links, e o Expo documenta esse caminho para monorepo.
- **Alternativas:** npm workspaces (menos estrito, sem catálogo de versões); Yarn (mais uma ferramenta a instalar); Bun (menos maduro com Expo).
- **Para quem for criar pacote novo:** a lista de espaços de trabalho é `apps/*`, `packages/*` e `e2e`. `supabase/`, `sync/` e `doc/` não são pacotes; se `sync/` virar código com dependências, a tarefa dele acrescenta `sync` à lista.

## D-002. Node 24.19.0 (B1)

- **Data:** 01/12/2026. **Decidido por:** agente da B1.
- **Decisão:** Node 24.19.0 (`.nvmrc`), com `engines` em `>=24.3.0 <25`. A esteira de versão lê o `.nvmrc`.
- **Motivo:** o Expo SDK 58 exige Node `^22.13.0 || ^24.3.0 || ^26.0.0`; o Vitest 5 aceita `^22.12.0 || ^24.0.0 || >=26`. A 24 é a versão já instalada na máquina de desenvolvimento e é linha de suporte longo.
- **Alternativas:** Node 22 (também aceito pelas duas ferramentas, mas é o que a máquina não tem); Node 26 (linha atual, sem suporte longo ainda).

## D-003. Versões do Expo e do que vem junto: SDK 58 (B1)

- **Data:** 01/12/2026. **Decidido por:** agente da B1.
- **Decisão:** Expo SDK 58, `expo` 58.1.0, `react` e `react-dom` 19.3.0, `react-native` 0.88.1, TypeScript 6.0.3. Essas versões estão no `catalog` de `pnpm-workspace.yaml` e são as do modelo oficial `expo-template-default@sdk-58` na data. Os pacotes do Expo (`expo-router`, `expo-constants` etc.) não entram na B1: B3b e B5 os instalam com `npx expo install`, que escolhe a versão certa para o SDK 58, e acrescentam ao catálogo o que for compartilhado.
- **Motivo:** o SDK 58 é a versão `latest` no npm na data e a mais nova que roda no Node 24. O TypeScript segue o que o modelo do SDK pede (`~6.0.3`), não o 7.x, para o `expo install --check` não discordar do repositório. A B1 só fixa as versões; não cria app.
- **Alternativas:** SDK 57, 56 (ainda publicados, mas mais antigos, sem ganho para um projeto que começa agora).
- **Atenção:** subir de SDK é decisão própria, registrada aqui com data e motivo.

## D-004. Executor de testes: Vitest 5.1.2 (B1)

- **Data:** 01/12/2026. **Decidido por:** agente da B1.
- **Decisão:** Vitest 5.1.2, na raiz, com um projeto por pasta de `packages/*` e `apps/*` (`vitest.config.ts`). Comandos: `pnpm test` (todos), `pnpm test:core`, `pnpm test:content`, `pnpm test:texts`, `pnpm test:watch`. Todos passam com zero testes (`--passWithNoTests`). Arquivos de teste: `*.test.ts` ao lado do código. Roteiros de tela (Maestro) e testes de navegador ficam em `e2e/` e têm executores próprios, definidos nas tarefas que os criam (spec, seção 13).
- **Motivo:** a spec pede testes unitários em TypeScript para `packages/core` (casos K, RG, L, CK, V, E, P, H, N, CO); o Vitest roda TypeScript sem configuração, é rápido e funciona do mesmo jeito em `packages/content`, `packages/texts` e no código do servidor.
- **Alternativas:** Jest (exige transformação própria para TypeScript e para módulos ES); `node:test` (sem projetos nem filtro por pacote).

## D-005. Verificador de segredos: secretlint 14.1.0, como biblioteca (B1)

- **Data:** 01/12/2026. **Decidido por:** agente da B1.
- **Decisão:** `@secretlint/node` 14.1.0, chamado por `scripts/check-secrets.mjs`, com a configuração `.secretlintrc.json`: o conjunto recomendado do secretlint (chaves de nuvem, tokens do GitHub, do npm, do Slack, chaves privadas, senhas em endereço e outras) mais quatro padrões próprios (JWT, como a chave de serviço do Supabase; endereço de Postgres com senha; chave de API do Google, `AIza` seguida de 35 caracteres; atribuição de senha, segredo ou chave com valor literal, com ou sem espaços em volta de `=` e `:`, em código, YAML ou JSON). O `.secretlintrc.json` precisa ser JSON válido, com as barras invertidas dos padrões escritas em dobro (`\s`, `\.`, `\/`): o secretlint lê de forma tolerante e, com barra simples, descarta a barra em silêncio e deforma o padrão. O autoteste lê o arquivo com `JSON.parse` e testa cada padrão próprio sozinho. O verificador lê o conteúdo que vai de fato para o commit (o índice do git), nunca o que está solto na pasta, e também barra por nome: `.env` (só `.env.example` entra), chaves e certificados, `google-services.json`, contas de serviço, `.overclock-app/`, `.claude/`, `node_modules/`, pacotes gerados (`.apk`, `.aab`, `.ipa`), registros e bancos locais.
- **Onde roda:** `.githooks/pre-commit` (arquivos) e `.githooks/commit-msg` (mensagem), ligados por `core.hooksPath = .githooks`, que o `pnpm install` configura sozinho (script `prepare`). Também roda como `pnpm secrets` (todos os arquivos) dentro de `pnpm check` e na esteira de versão. O valor encontrado nunca é impresso.
- **Prova:** `pnpm secrets:selftest` cria um repositório temporário fora do projeto, com credenciais claramente falsas montadas em tempo de execução (token do GitHub, par de chaves da AWS, JWT, chave do Google, senha com espaços em volta do `=`, `api_key:` em YAML, `"password":` em JSON, endereço de banco com senha, e uma credencial só na mensagem do commit, além de um `.env`), confirma que cada commit é barrado e que um arquivo limpo passa; depois roda cada padrão próprio sozinho, com casos positivos e negativos (por exemplo, texto parecido com JWT mas sem pontos, senha curta demais, `AIza` curto). O repositório temporário é apagado no fim. Nada vai para o histórico do projeto nem fica no disco.
- **Motivo:** funciona do mesmo jeito no Windows, no Mac e na esteira, só com Node (sem baixar binário), a versão fica fixa no `pnpm-lock.yaml`, e dá para ler o conteúdo do índice, o que evita liberar um arquivo limpo na pasta e sujo no commit. Os pacotes `secretlint-rule-preset-recommend` e `secretlint-rule-pattern` estão descontinuados desde a 14: as regras já vêm dentro do secretlint, e os mesmos identificadores continuam valendo.
- **Limite conhecido:** o secretlint só acha formatos que conhece e os padrões acima (corrigido em 01/12/2026, depois da primeira reprovação do QA, que achou a configuração com barras simples e a chave do Google sem cobertura; por isso o autoteste agora cobre cada padrão). Chave de AWS só é barrada em par (chave de acesso mais chave secreta), como a regra define. A verificação reduz o risco; não dispensa o cuidado de quem escreve.
- **Alternativas:** gitleaks (mais regras, mas é um binário a instalar em cada máquina e na esteira); trufflehog (idem); `detect-secrets` (exige Python).

## D-006. Repositório público, porque a conta gratuita não protege ramo em repositório privado (B1)

- **Data:** 01/12/2026. **Decidido por:** Rodrigo, responsável pelo produto.
- **O que aconteceu:** o repositório `digodeveloper-crypto/diariodabruta` foi criado privado. Os dois jeitos de proteger o `main` pela API do GitHub, a proteção de ramo (`PUT .../branches/main/protection`) e o conjunto de regras (`POST .../rulesets`), responderam HTTP 403: `Upgrade to GitHub Pro or make this repository public to enable this feature.` A B1 parou, sem tornar o repositório público por conta própria e sem trocar a proteção por algo local, e perguntou ao responsável.
- **Alternativas apresentadas:** (A) assinar o GitHub Pro; (B) tornar o repositório público; (C) outra alternativa, a critério do responsável.
- **Decisão:** (B), repositório público, escolhida em 01/12/2026 sabendo que PRD, spec, split e todo o código passam a ficar visíveis para qualquer pessoa.
- **Consequências e cuidados:** (1) segredos e dados pessoais não entram em arquivo, commit nem mensagem, e a verificação da D-005 vale com mais peso; (2) antes de versionar, os arquivos de `doc/` e o `CLAUDE.md` foram verificados à procura de chave, token, senha, endereço com credencial, e-mail, telefone e CPF: nada encontrado, e nenhum documento foi alterado; (3) o e-mail dos commits é o `noreply` do GitHub (`241984478+digodeveloper-crypto@users.noreply.github.com`), configurado só neste repositório; (4) a pasta `.overclock-app/` do ambiente dos agentes fica fora do git (`.gitignore` e verificação por nome); (5) qualquer pessoa pode abrir um fork ou um pull request, mas só a conta dona grava no repositório; a única esteira do GitHub roda só em marca de versão (D-008), então um pull request de fora não executa nada.
- **Quando revisar:** ao assinar um plano pago, a visibilidade pode voltar a privada sem mudar nenhuma outra decisão daqui; a proteção da D-007 continua valendo em repositório privado nos planos pagos.

## D-007. Proteção do ramo principal e como o orquestrador integra um ramo aprovado (B1; GIT-02, GIT-03, GIT-04)

- **Data:** 01/12/2026. **Decidido por:** agente da B1, seguindo a ordem do responsável.
- **Regra aplicada ao `main`** (proteção de ramo clássica do GitHub, aplicada e conferida pela API depois de o repositório ficar público):
  - envio direto ao `main` recusado, **inclusive para o dono da conta** (`enforce_admins = true`): `git push origin ...:main` responde `GH006: Protected branch update failed`;
  - só entra por pull request, com 0 aprovações exigidas (a conta é uma só, e o GitHub não deixa o autor aprovar o próprio pull request; a aprovação do QA é registrada à mão, veja abaixo);
  - histórico linear (`required_linear_history`), sem force push, sem exclusão do ramo.
- **Opções do repositório:** merge comum desligado; só rebase e squash; apagar o ramo remoto depois da entrada.
- **Como o orquestrador integra um ramo aprovado sem quebrar a proteção:**
  1. O agente deixa um único commit no ramo da tarefa, com a mensagem `ID-do-PRD ID-da-feature: ...` e a linha `Co-Authored-By: Claude <noreply@anthropic.com>` (GIT-03).
  2. O orquestrador envia o ramo, que não é protegido: `git push -u origin feature/ID-nome`.
  3. Abre o pull request: `gh pr create --base main --head feature/ID-nome --title "<assunto do commit>" --body "<ID do PRD, ID da feature, aprovação do QA com data e painel>"`. A aprovação do QA fica no corpo do pull request e em `doc/PROGRESSO.md`.
  4. Entra com `gh pr merge <número> --rebase` (um commit, mensagem preservada; o GitHub refaz o hash por ser rebase). Nunca `git push` direto ao `main`.
  5. Atualiza a cópia local: `git checkout main && git pull --ff-only`. O hash que vale em `doc/PROGRESSO.md` é o que está no `main` depois da entrada.
- **O que a proteção não faz sozinha:** não confere que o QA aprovou. Como há uma só conta, "só com aprovação do QA registrada" (GIT-04) é regra de processo, registrada no pull request e em `doc/PROGRESSO.md`, não trava técnica. Se um dia houver mais de uma conta, subir `required_approving_review_count` para 1 torna isso uma trava.
- **GIT-05:** a entrada de uma feature no `main` não dispara nada no GitHub (veja D-008).
- **Commit inicial do `main` (como o ramo passou a existir):** o `main` nasceu com um único commit vazio, sem arquivo nenhum (`8acd855`, "commit inicial vazio para existir o ramo principal"), enviado direto, antes de existir proteção, só para o ramo poder ser protegido. O trabalho da B1 entra pelo ramo `feature/GIT-08-repositorio`, no mesmo caminho das demais features.
- **Como conferir sem deixar sujeira:** `gh api repos/digodeveloper-crypto/diariodabruta/branches/main/protection` mostra a regra; uma tentativa de envio direto de um commit descartável a `main` é recusada e não deixa nada no remoto (os comandos estão na entrega ao QA).

## D-008. Esteira do GitHub só em marca de versão (B1; GIT-05, GIT-06, GIT-07)

- **Data:** 01/12/2026. **Decidido por:** agente da B1.
- **Decisão:** o único fluxo de trabalho é `.github/workflows/versao.yml`, que roda **só** em `push` de marca no formato `vX.Y.Z`. Sem gatilho de `push` em ramo, `pull_request` ou agendamento. A esteira instala com o lockfile congelado, roda `pnpm check` (estrutura, segredos, tipos, testes) e, se passar, cria a versão no GitHub com as notas tiradas de `CHANGELOG.md` (`scripts/release-notes.mjs`). As ações do GitHub usam o hash do commit da versão (travado), com a versão em comentário; permissões mínimas (`contents: read`, e `write` só no passo que publica).
- **Arquivo de mudanças:** `CHANGELOG.md`, na raiz, com uma seção `## [x.y.z] - AAAA-MM-DD` por versão e uma linha por feature com o ID do PRD e o da feature. Sem a seção da versão, a esteira de versão não publica. O orquestrador move as linhas de "Não lançado" para a seção da versão antes de criar a marca.
- **GIT-09:** a marca aponta para um commit que já contém `doc/` na versão que originou o app; não é preciso outro mecanismo.
- **Motivo:** a esteira só roda quando há versão (GIT-05), e a versão só sai com registro do que mudou (GIT-07). Os testes do desenvolvimento rodam na máquina local (spec, seção 13).

## D-009. Estrutura do repositório e fim de linha (B1; GIT-08, GIT-09)

- **Data:** 01/12/2026. **Decidido por:** agente da B1.
- **Decisão:** as pastas da spec, seção 2, existem: `apps/mobile`, `apps/public`, `packages/core`, `packages/content`, `packages/texts`, `e2e` (cada uma só com um `package.json` mínimo, para ser espaço de trabalho), `supabase/` e `sync/` (só com `.gitkeep`) e `doc/`. Nenhum código de feature, tela ou tabela. `pnpm layout` confere as pastas e falha se aparecer qualquer outra pasta de documentos (`docs`, `documentos`, `documentation` etc.): a documentação só mora em `doc/`.
- **Fim de linha:** código e configuração em LF (`.gitattributes`, `.editorconfig`). Os documentos que já existiam (`CLAUDE.md` e os de `doc/`) estão com fim de linha CRLF; entram **byte a byte como estão** (`-text` no `.gitattributes`), sem normalização, como GIT-09 e a ordem de não alterar documentos pedem. `doc/decisoes.md` é LF.
- **Fora do git (GIT-08):** dependências, builds, pastas nativas geradas, `.env`, chaves, `.overclock-app/`, `.claude/` e temporários (`.gitignore`).
- **Motivo:** a spec fixa as pastas; o fim de linha explícito evita o git reescrever os documentos ou misturar CRLF e LF no código quando agentes diferentes (Windows e Linux) mexem nos mesmos arquivos.

## D-010. Identidade dos commits (B1; GIT-08)

- **Data:** 01/12/2026. **Decidido por:** agente da B1, por causa de D-006.
- **Decisão:** `user.name` e `user.email` locais ao repositório, com o e-mail `noreply` do GitHub, nunca o e-mail pessoal. Agentes que abrirem outra cópia do repositório configuram o mesmo.
- **Motivo:** o histórico é público; e-mail pessoal em commit fica exposto para sempre.

## D-011. Pasta `scripts/` na raiz: só ferramenta da esteira (B1)

- **Data:** 01/12/2026. **Decidido por:** orquestrador, a confirmar com o responsável na integração.
- **Decisão:** existe a pasta `scripts/` na raiz do repositório, fora da lista da spec, seção 2. Só pode morar nela ferramenta da esteira local e de versão: verificação de segredos (`check-secrets.mjs`, `selftest-secrets.mjs`), conferência de estrutura (`check-layout.mjs`), notas de versão (`release-notes.mjs`) e preparação dos ganchos do git (`setup-hooks.mjs`). Nenhum código de feature, regra de negócio, migração ou conteúdo entra ali; isso continua nas pastas da spec.
- **Motivo:** a tarefa B1 pede a esteira local, a verificação de segredos e o arquivo de mudanças, e essas ferramentas precisam de um lugar que não seja `packages/` nem `apps/` (não são parte do produto). A pasta fica na raiz porque os ganchos do git e a esteira de versão chamam os scripts por caminho fixo.
- **Alternativas:** colocar os scripts em `packages/` (misturaria ferramenta com produto e criaria um espaço de trabalho à toa); pôr tudo no `package.json` (inviável para a lógica de segredos e de estrutura).

## D-012. Um ramo por tarefa, cada um na sua cópia de trabalho (orquestrador)

- **Data:** 01/12/2026. **Decidido por:** orquestrador.
- **Decisão:** a pasta `C:\diariodabruta` fica sempre no `main` e é a do orquestrador. Cada tarefa trabalha numa cópia de trabalho própria do git (`git worktree`), em `C:\diariodabruta-wt\<ID da tarefa>`, criada pelo orquestrador a partir do `main` já no ramo da tarefa. O agente roda `pnpm install --frozen-lockfile` na cópia dele (os ganchos de segredos valem em todas, por `core.hooksPath`). O QA confere a entrega dentro da cópia da tarefa. Integrada a tarefa, o orquestrador remove a cópia e o ramo local. Enquanto a tarefa está aberta, o agente traz o `main` novo por `git rebase origin/main` e roda os testes locais de novo (o histórico do `main` é linear, D-007).
- **Motivo:** uma onda tem até 6 tarefas ao mesmo tempo, cada uma num ramo (GIT-01). Uma pasta só tem um ramo ativo por vez; sem cópias separadas, um agente trocaria o ramo debaixo do outro.
- **Alternativas:** um clone inteiro por tarefa (mais disco e remotos a manter); uma tarefa por vez (desperdiça o paralelismo das ondas).

## D-013. `doc/PROGRESSO.md` entra no `main` por pull request do orquestrador (orquestrador)

- **Data:** 01/12/2026. **Decidido por:** orquestrador.
- **Decisão:** os agentes não incluem `doc/PROGRESSO.md` no commit da tarefa (a B1 foi a exceção, por ser o commit que criou o repositório). O orquestrador atualiza o arquivo na pasta principal e o envia por um pull request próprio, num ramo `chore/progresso-...`, com entrada por rebase, como manda a D-007. Esse pull request só leva `doc/PROGRESSO.md` e decisões do orquestrador em `doc/decisoes.md`; nunca código. A mensagem começa com `chore:` e não leva ID do PRD, porque não é feature.
- **Motivo:** o `main` recusa envio direto também para o dono (D-007), o hash de uma tarefa integrada só existe depois da entrada, e o arquivo é só do orquestrador. Deixá-lo dentro do commit de cada tarefa faria todas as tarefas de uma onda disputarem o mesmo arquivo.
