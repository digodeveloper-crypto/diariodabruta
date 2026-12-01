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

## D-014. CLI do Supabase como dependência do repositório, em versão fixa (B2; DEF-01, DEF-09)

- **Data:** 01/12/2026. **Decidido por:** agente da B2.
- **Decisão:** a CLI do Supabase entra como dependência de desenvolvimento da raiz (`supabase`, versão exata `3.4.0` no catálogo do `pnpm-workspace.yaml`). Ninguém a chama direto: os comandos `pnpm local:up`, `local:down`, `local:reset` e `local:status` (scripts em `supabase/scripts/`) a chamam e filtram a saída. A configuração fica em `supabase/config.jsonc`, sem segredo nenhum: o que é secreto e o que muda por máquina entra por `env(...)`, lido de `supabase/.env`. Painel (Studio), tempo real, analytics e agrupador de conexões ficam desligados; ligados ficam banco, login, API, arquivos, funções e a caixa que captura e-mails.
- **Motivo:** a mesma versão em toda máquina e em toda cópia de trabalho, instalada pelo `pnpm install` que já existe, sem instalação global. `supabase start` e `supabase status` imprimem as chaves do ambiente na tela; passando pelos scripts, nenhuma chave aparece em conversa, registro ou captura. O painel fica desligado porque o banco só muda por migração versionada (DEF-09).
- **Alternativas:** instalação global (cada máquina com uma versão; a máquina do responsável não tem); `npx supabase` sem versão fixa (muda sozinha); montar o Supabase à mão em `docker compose` (dezenas de peças para manter e um ambiente diferente do da plataforma em produção).

## D-015. Nome das migrações: prefixo de 7 dígitos, sublinhado, nome (B2; DEF-09)

- **Data:** 01/12/2026. **Decidido por:** agente da B2.
- **Decisão:** o formato aceito pela ferramenta é `supabase/migrations/<prefixo>_<nome>.sql`, com o prefixo de 7 dígitos do split (onda, posição, sequência) e o nome em minúsculas com sublinhado. Exemplo: `0010201_profile.sql`. A CLI usa como versão tudo o que vem antes do primeiro sublinhado. As migrações são aplicadas com `supabase migration up --include-all`, dentro de `pnpm local:up`. Ninguém cria migração com `supabase migration new`: ele gera prefixo de data e hora, fora do padrão.
- **Motivo:** conferido na CLI 3.4.0: o arquivo acima foi aceito e registrado com a versão `0010201`. O `--include-all` é necessário porque tarefas paralelas integram migrações fora da ordem dos números, e sem ele a CLI recusa uma migração mais antiga que a última aplicada.
- **Alternativas:** prefixo de data e hora da CLI (duas tarefas paralelas disputariam a ordem, e o split já fixou o prefixo).

## D-016. Segredos do ambiente local: gerados em cada máquina, fora do git (B2; DEF-01)

- **Data:** 01/12/2026. **Decidido por:** agente da B2.
- **Decisão:** na primeira subida, `pnpm local:up` gera valores aleatórios e grava dois arquivos ignorados pelo git: `supabase/.env` (segredo das chaves da API, chave pública, chave de serviço, senha do papel de sincronização, senha do banco interno da sincronização e senha das contas de teste) e `supabase/signing_keys.json` (chave ES256 que assina as sessões do login). O modelo versionado é `supabase/.env.example`, sem valores, e ninguém precisa preenchê-lo. As chaves de demonstração da CLI não são usadas. Os testes e os dados de teste leem os segredos desses arquivos; nenhum script os imprime, e a saída das ferramentas passa por um filtro antes de ir para a tela.
- **Motivo:** o repositório é público. As chaves de demonstração do Supabase são iguais em toda instalação e conhecidas: com elas, qualquer pessoa na mesma rede forjaria a sessão de uma conta ou usaria a chave de serviço. Segredo gerado por máquina não tem como vazar pelo repositório.
- **Alternativas:** usar as chaves de demonstração (proibido pela tarefa); pedir ao responsável que preencha um `.env` à mão (trabalho manual e risco de colar segredo em lugar errado).

## D-017. Ambiente local: portas próprias e vagas (B2)

- **Data:** 01/12/2026. **Decidido por:** agente da B2.
- **Decisão:** o ambiente usa uma faixa de portas própria, fora da padrão do Supabase: API em 56321, banco em 56322, caixa de e-mails em 56324, sincronização em 56380. Uma cópia de trabalho que precise do próprio ambiente ao mesmo tempo que outra sobe com `pnpm local:up --vaga N` (N de 1 a 9): cada vaga soma 100 às portas e muda o nome do projeto no Docker para `diariodabruta-sN`. A vaga fica gravada em `supabase/.env` da cópia. `pnpm local:down` para o ambiente e guarda os dados; `pnpm local:down --apagar-dados` apaga os dados locais; `pnpm local:reset` recria o banco do zero pelas migrações e recria os dados de teste.
- **Motivo:** as tarefas correm em cópias de trabalho separadas (D-012), e mais de uma vai precisar do banco no ar ao mesmo tempo; com o nome e as portas fixos, a segunda derrubaria a primeira. A faixa própria evita conflito com outro projeto Supabase na mesma máquina.
- **Alternativas:** um ambiente só, compartilhado por todas as cópias (a migração de uma tarefa quebraria os testes da outra); portas padrão do Supabase (conflito com qualquer outro projeto).

## D-018. `profile`: permissões escritas uma a uma, gatilhos e nome inicial (B2; DEF-01)

- **Data:** 01/12/2026. **Decidido por:** agente da B2.
- **Decisão:** a migração `0010201_profile.sql` cria a tabela, liga a segurança por linha, retira todas as permissões que o banco dá por padrão aos papéis da API (`revoke all ... from public, anon, authenticated, service_role`) e devolve só o necessário: `authenticated` lê, e só a própria linha (política `profile_select_own`); `service_role` lê, altera e apaga, sem inserir. Não há política de escrita para o app. A linha nasce por gatilho na criação do usuário da autenticação, e outro gatilho mantém `email` igual ao da conta, em minúsculas. A configuração da API não expõe tabela nova sozinha (`auto_expose_new_tables` desligado). Toda migração que cria tabela repete esse desenho.
- **Motivo:** conferido no banco: sem o `revoke`, tabela nova em `public` nasce com permissão de `truncate`, de referência, de gatilho e de manutenção para `anon`, `authenticated` e `service_role`, e a segurança por linha não segura `truncate`. Com as permissões escritas uma a uma, cada papel tem só o que a migração diz, e o teste G1 confere isso junto com a segurança por linha.
- **Provisório, aguardando o orquestrador:** a spec diz que `display_name` é obrigatório e vem do nome do login, mas não diz o que fazer quando o login não traz nome (cadastro por e-mail e senha) nem quando o nome passa de 60 caracteres. O gatilho hoje lê `full_name` e depois `name` dos dados do login, apara, corta em 60 e, sem nome, grava texto vazio. Se a regra for outra, a correção é migração nova.
- **Para a F1-11 (`account_export` e `account_delete`):** tabela `profile`, dado da pessoa, uma linha por conta. A ligação com o usuário da autenticação não apaga em cascata: `account_delete` apaga a linha de `profile` antes do usuário.
- **Alternativas:** confiar só na segurança por linha e deixar as permissões padrão (uma barreira só); apagar em cascata a partir da autenticação (uma exclusão de usuário fora de `account_delete` levaria o perfil junto, sem passar pelas regras da exclusão de conta).

## D-019. Sincronização local: PowerSync em Docker, com credencial própria só de leitura (B2; DEF-02)

- **Data:** 01/12/2026. **Decidido por:** agente da B2.
- **Decisão:** o serviço sobe por `sync/docker-compose.yml`, dentro de `pnpm local:up`: imagem `journeyapps/powersync-service:1.29.1` e, para o estado interno do serviço, um Postgres próprio (`postgres:17.12-alpine`), as duas fixadas também pelo resumo da imagem. O serviço lê o banco com o papel `powersync_role`, criado na migração sem senha; a senha é posta por `pnpm local:up`, já na forma em que o Postgres a guarda (SCRAM-SHA-256), para o texto dela nunca chegar ao banco nem a registro. O papel só lê as tabelas que a migração libera e só replica as da publicação `powersync`. Cada migração que cria tabela sincronizada acrescenta `grant select` ao papel e `alter publication powersync add table`; tabela de "não sincroniza" nunca entra. O serviço valida a sessão do aparelho pelas chaves públicas do login (JWKS), dentro da rede do Docker. As regras dos conjuntos ficam em `sync/sync-config.yaml` (formato da edição 3 do serviço): um bloco por conjunto da seção 3.1 da spec, com o nome do conjunto, e uma consulta por tabela, acrescentada pela tarefa que cria a tabela. A porta do serviço só atende na própria máquina (`127.0.0.1`). O envio de dados de uso ao fabricante fica desligado.
- **Motivo:** a spec escolhe o PowerSync e manda a sincronização ler o banco com credencial própria, com as regras dos conjuntos como segunda barreira (seção 11). Banco de estado separado mantém o banco do app livre de tabelas do serviço, que o G1 teria de ignorar. Versão e resumo fixos garantem a mesma imagem em toda máquina.
- **Alternativas:** guardar o estado do serviço no banco do app (suja o banco e mistura permissões); MongoDB para o estado (mais uma peça, sem ganho aqui); segredo compartilhado para validar sessão (o login local assina com chave própria, e a chave pública basta).

## D-020. Testes G: como rodam e o que G1 e G2 cobrem (B2; DEF-01, DEF-02)

- **Data:** 01/12/2026. **Decidido por:** agente da B2.
- **Decisão:** os testes G ficam em `e2e/g/`, um arquivo por teste, e rodam com `pnpm test:g` contra o ambiente local no ar. Não entram em `pnpm check`, que não depende de Docker; a checagem de tipos de `e2e/` entra. O pacote `e2e` não ganhou biblioteca nova: fala com a API por `fetch`, lê o catálogo do banco por `psql` dentro do contêiner e fala o protocolo da sincronização direto, sem a biblioteca do app. A lista de conjuntos da seção 3.1 da spec está copiada em `e2e/support/conjuntos.ts`. O G1, além do que a spec pede (toda tabela com segurança por linha; tabela de "não sincroniza" sem política), confere: toda tabela está na lista da spec; tabela de "não sincroniza" fora da publicação da sincronização; nenhuma política de escrita e nenhuma permissão além de leitura para os papéis do app; nenhuma permissão para o app sem sessão; e as tabelas da plataforma sem segurança por linha não são servidas pela API. O G2 usa duas contas nos dois sentidos, pela API e pela sincronização, com sessão válida, sem sessão, com sessão adulterada e com pedidos forjados do aparelho. Nesta tarefa só existe `profile`; o G2 tem uma guarda que falha quando surgir tabela com dado de conta ou de veículo sem caso no teste, para que a tarefa que criar `vehicle` acrescente o caso de veículo.
- **Motivo:** G1 e G2 precisam do banco e da sincronização de verdade; pô-los em `pnpm check` obrigaria todo commit a ter o Docker no ar. Falar o protocolo direto mostra o que o servidor entrega a uma sessão, e não o que um aparelho bem-comportado guardaria. As conferências a mais do G1 cobrem regras da seção 11 da spec que são da mesma natureza e baratas de testar.
- **Alternativas:** biblioteca de cliente do Supabase e do PowerSync nos testes (dependências a mais e um cliente que filtra o que mostra); banco simulado (não testa política nem replicação de verdade).

## D-021. Contas de teste das personas (B2)

- **Data:** 01/12/2026. **Decidido por:** agente da B2.
- **Decisão:** `pnpm local:up` cria as contas de Rafael, Carla, Marcos, Juliana e Bia, pela API de administração do login, já confirmadas, com e-mail `<nome>@diariodabruta.test` e uma senha só, gerada por máquina (`DDB_TEST_PASSWORD` em `supabase/.env`). Rodar de novo não duplica: a conta que existe só tem a senha reposta. Seu Antônio não tem conta: é uma página pública, que nasce com a tarefa do relatório. Os dados de teste ficam em `e2e/seed/`, um arquivo por assunto, e `e2e/seed/semear.ts` roda a lista em ordem; cada tarefa acrescenta o seu passo, sem reescrever os anteriores.
- **Motivo:** a seção 13 da spec pede as contas prontas e jornadas com e-mail e senha de teste. O domínio `.test` é reservado e nunca entrega e-mail de verdade. Criar pela API do login faz o gatilho de `profile` rodar como num cadastro real.
- **Alternativas:** inserir direto nas tabelas da autenticação por SQL (depende do formato interno do login e pula as regras dele); senha fixa no repositório (proibido).
- **Ponto de atenção:** a jornada J1 começa com "Rafael cria conta". Como a conta de Rafael já nasce pronta, a J1 vai precisar de um e-mail novo ou de apagar a conta antes; fica para a tarefa que escrever a J1.

## D-022. Limites conhecidos do ambiente local (B2)

- **Data:** 01/12/2026. **Decidido por:** agente da B2.
- **Decisão:** ficam registrados, sem contorno nesta tarefa: (1) a senha de administração do banco local é a padrão da CLI, que não deixa trocá-la; (2) a CLI publica as portas da API, do banco e da caixa de e-mails em todas as interfaces da máquina, sem opção para restringir, de modo que só a porta da sincronização fica restrita a `127.0.0.1`; (3) `supabase db reset` recria o banco inteiro, inclusive papéis e usuários, por isso o comando certo é `pnpm local:reset`, que refaz a senha do papel de sincronização, o estado do serviço e os dados de teste; (4) a política de senha do login (tamanho mínimo e afins) é a padrão da ferramenta, porque a spec não define uma; (5) os e-mails capturados saem com o texto padrão da ferramenta, em inglês, até a tarefa dos e-mails; (6) os testes G leem o catálogo por dentro do contêiner local, e rodá-los na produção (L-07) vai pedir outro caminho de conexão.
- **Motivo:** os itens 1 e 2 juntos significam que, numa rede não confiável, outra máquina alcançaria o banco local com a senha padrão. O banco local só tem dados de teste e as chaves da API são próprias da máquina (D-016), mas o responsável precisa saber: o firewall do Windows deve continuar bloqueando conexões de entrada para o Docker, e o ambiente não deve ficar no ar em rede pública.
- **Alternativas:** montar o Supabase à mão para controlar portas e senha (descartado na D-014); um proxy na frente das portas (não fecha as portas que a CLI já abriu).

## D-023. Entrega da identidade em `doc/identidade/`, e a Cinema é um time montado pelo orquestrador (D1)

- **Data:** 01/12/2026. **Decidido por:** Rodrigo, responsável pelo produto.
- **O que aconteceu:** o pedido `doc/brief-cinema-1-identidade.md` não indica a pasta da entrega, e o split manda o orquestrador perguntar ao responsável. Também não havia squad de design pronta para o pedido: a única squad instalada com o nome Cinema segue uma receita fixa de site e landing e produz imagens geradas, e o pedido exige só SVG e CSS.
- **Decisão:** (1) as 10 direções de identidade ficam em `doc/identidade/`, versionadas com os pedidos da Cinema (GIT-09); como o repositório é público (D-006), ficam visíveis para qualquer pessoa. (2) A Cinema, neste projeto, é um time montado pelo orquestrador: um diretor de design e até 2 designers, que seguem o pedido ao pé da letra. Os painéis da Cinema contam no limite de 6.
- **Alternativas apresentadas:** pasta `design/identidade/` na raiz; pasta fora do repositório; rodar a squad de site instalada; outra squad indicada pelo responsável.

## D-024. Pasta `scripts/` confirmada pelo responsável (confirma a D-011)

- **Data:** 01/12/2026. **Decidido por:** Rodrigo, responsável pelo produto.
- **Decisão:** a pasta `scripts/` na raiz fica como a D-011 descreve: só ferramenta da esteira local e de versão. A D-011 deixa de estar "a confirmar".

## D-025. Validador dos esquemas da baseline: JSON Schema (2020-12) com Ajv 8.20.0 (C1; BAS-05)

- **Data:** 01/12/2026. **Decidido por:** agente da C1; registrado pelo orquestrador, porque a C1 não mexe em `doc/`.
- **Decisão:** os esquemas dos arquivos de `packages/content` são arquivos JSON Schema (rascunho 2020-12), um por arquivo da seção 5.1 da spec, em `packages/content/schemas`, validados com a biblioteca Ajv, versão 8.20.0, fixada no catálogo de `pnpm-workspace.yaml` e usada só como dependência de desenvolvimento de `@diariodabruta/content`. Licença MIT. Não entra no app: roda em teste e, depois, no `content:check` (C4). O Ajv roda com `multipleOfPrecision` 6, para um valor como 0,57 passar em "múltiplo de 0,01" sem erro de ponto flutuante. Cada pacote (`core` e `content`) tem `tsconfig.json` próprio, `"type": "module"`, `exports` e o comando `typecheck`.
- **Motivo:** o esquema fica como dado, legível por qualquer ferramenta e pelos agentes de C2a, C2b e C4 sem rodar código; "recusa campo fora do formato" vem de `additionalProperties` falso; o Ajv é o validador de JSON Schema mais usado em Node e não precisa de rede.
- **Alternativas:** Zod (esquema preso a código TypeScript, não é arquivo de dados); validador escrito à mão; `ajv-formats` (não foi preciso: o único formato, data `AAAA-MM-DD`, é registrado no próprio código).
- **Fora do esquema, por não caber em JSON Schema, e que fica para o `content:check` (C4):** código repetido entre linhas, referência entre arquivos, `text_norm` duplicado (BAS-06), mínimos por bloco e `approved_by`.

## D-026. Onze pontos em que a spec não fecha, com o padrão provisório usado na C1 (BAS-05, BAS-06)

- **Data:** 01/12/2026. **Decidido por:** agente da C1, conferido pelo QA; registrado pelo orquestrador. **Estado:** provisório, à espera da confirmação do responsável. Nenhum destes pontos muda o resultado dos casos N1 a N64 da spec.
- **O que aconteceu:** ao escrever os esquemas, a normalização e a busca, o agente encontrou onze pontos em que a spec (seções 5.1 a 5.3) admite mais de uma leitura. Para não inventar regra em silêncio, usou o padrão abaixo em cada um e listou todos.
  1. `coverage_tests.json`: `expected_item` é o código do item da baseline (`itm_` seguido de 3 a 40 caracteres entre a-z, 0-9 e sublinhado); `reserved` é verdadeiro ou falso.
  2. Busca, regra 7: quando o termo é uma marca, a marca vem na frente de até 5 sugestões de item (lista de até 6). Alternativa: a marca mais 4.
  3. Os 400 pontos de "5 letras ou mais": contam só as letras de a a z da palavra digitada. Alternativa: contar caracteres.
  4. Bônus de 30 pontos por uso recente: de 0 a 180 dias atrás, contando o próprio dia.
  5. Datas em `today` e `last_used_on`: texto no formato `AAAA-MM-DD`.
  6. `matched_text`: o nome normalizado que pontuou; no empate, o nome do item e, depois, o sinônimo em ordem alfabética.
  7. `normalize_plate`, "devolve o erro `invalid`": lança um erro próprio (`PlateError`) com o código `invalid`.
  8. `normalize`, passo 1.3, lista de caracteres trocados: U+201C a U+201F e U+2033 viram aspas duplas; U+2018 a U+201B e U+2032 viram aspas simples; U+00D7 vira `x`; U+2014 e U+2013 viram hífen. Ficam de fora U+2012, U+2015, U+2212 e as aspas angulares.
  9. `intervals.json`, `severe_factor.value`: de 0,10 a 1,00, com duas casas.
  10. `occurrences.json`, `post_inspections[].component_code`: obrigatório.
  11. Campo opcional pode faltar ou vir nulo.
- **Outras escolhas de desenho da C1:** linhas do dicionário aceitam `status` e `merged_into` opcionais, e só linhas ativas pontuam na busca; os números da seção 5.3 (1000, 800, 600 e 400 pontos; bônus de 50 e de 30; 180 dias; 5 letras) ficam como regra fixa em `packages/core`, não como premissa em configuração.
- **Se o responsável decidir diferente em algum ponto:** a mudança entra por uma tarefa nova, com teste, e este registro ganha a decisão final.

## D-027. Lista de frases de teste: o agente escreve as 200 e o item esperado é um código provisório (C3; BAS-11)

- **Data:** 01/12/2026. **Decidido por:** Rodrigo, responsável pelo produto.
- **O que aconteceu:** o BAS-11 diz que parte das frases vem do responsável e dos comentários do perfil dele, e o agente da C3 não tem esse material. Além disso, cada frase aponta um item esperado, e os itens da baseline só nascem nas ondas 2 e 3.
- **Decisão:** (1) o agente da C3 escreve as 200 frases; o responsável troca ou acrescenta as dele, e as dos comentários, na revisão da lista (ponto de parada da onda 1). (2) O item esperado é escrito como código provisório no formato da spec, tirado do nome do item, sem consultar a baseline. Quando a baseline existir, os códigos são conciliados com os reais por alguém que não montou a baseline, e o responsável revê.
- **Alternativas apresentadas:** esperar um arquivo de frases do responsável; esperar ele reunir os comentários; deixar o item esperado para depois da baseline, com a C3 aberta até a onda 3.

## D-028. Nome da pessoa no cadastro por e-mail: a tela de cadastro pede o nome (B2, B6; DEF-01)

- **Data:** 01/12/2026. **Decidido por:** Rodrigo, responsável pelo produto.
- **O que aconteceu:** a spec diz que `profile.display_name` vem do login, mas não diz o que gravar quando o cadastro é por e-mail e senha, sem nome. A B2 gravou vazio, como provisório (D-018).
- **Decisão:** a tela de cadastro por e-mail pede o nome. O banco continua aceitando o nome vazio só até essa tela existir (B6, onda 5). Nenhuma parte do e-mail vira nome.
- **Alternativas apresentadas:** usar a parte do e-mail antes do arroba; deixar vazio até a pessoa preencher no perfil.
- **Efeito:** nada muda no que a B2 integrou. A regra entra no texto da tarefa B6 quando ela for delegada.

## D-029. Os onze padrões da D-026 passam a valer (C1)

- **Data:** 01/12/2026. **Decidido por:** Rodrigo, responsável pelo produto.
- **Decisão:** os onze padrões listados na D-026 deixam de ser provisórios e passam a valer como estão. Se algum incomodar no uso real, muda por tarefa nova, com teste.
- **Alternativas apresentadas:** rever um por um agora; manter como provisórios até o fim da prova técnica.

## D-030. Provas técnicas (B3a a B3f): o que sobe, como o ramo fica guardado, numeração, emuladores e vagas (orquestrador)

- **Data:** 01/12/2026. **Decidido por:** orquestrador.
- **O que aconteceu:** o split diz que o código das provas é descartável e fica no ramo da tarefa, guardado sem integrar, e que só sobem `doc/decisoes.md` e os conjuntos de teste reaproveitáveis de `e2e/`. Não diz como separar as duas partes num ramo só. Além disso, várias provas escrevem em `doc/decisoes.md` ao mesmo tempo, e a máquina tem emuladores Android de outro projeto.
- **Decisão:**
  1. Depois da aprovação do QA, o agente deixa o ramo com dois commits: o primeiro só com o que sobe (`doc/decisoes.md` e, se houver, os testes reaproveitáveis de `e2e/`), o segundo com o código de prova. O orquestrador integra só o primeiro, por pull request. Depois, o ramo da tarefa fica no GitHub com o código de prova por cima do `main`, sem pull request: é assim que ele fica guardado.
  2. Cada prova recebe do orquestrador, ao ser delegada, uma faixa de números de decisão, para duas provas não usarem o mesmo número: B3a, de D-031 a D-035; B3b, de D-036 a D-040. Número da faixa que não for usado fica sem uso. Quem precisar de mais pede ao orquestrador.
  3. Cada prova que usa emulador cria o seu, com nome começando por `ddb-`, a partir de imagem de sistema já instalada na máquina, e o apaga ao terminar. Nenhuma prova toca em emulador de outro projeto. Baixar componente que peça aceite de licença é ponto de parada: o agente para e o orquestrador chama o responsável.
  4. Cada prova sobe o próprio ambiente local numa vaga diferente (D-017): B3a na vaga 1, B3b na vaga 2.
- **Motivo:** um ramo por tarefa, como manda o `CLAUDE.md`; nenhum código descartável no ramo principal; nenhuma renumeração de decisão depois da aprovação do QA.
- **Alternativas:** dois ramos por prova (foge de "um ramo por tarefa"); guardar o ramo de prova só na máquina (perde-se com a pasta); numerar as decisões na hora da integração (muda o commit que o QA aprovou).

## D-041. Identidade escolhida: direção 01, "Rastro" (D1; DSG-03, DSG-13)

- **Data:** 01/12/2026. **Decidido por:** Rodrigo, responsável pelo produto.
- **O que aconteceu:** a Cinema entregou as 10 direções de identidade em `doc/identidade/` e o QA aprovou a entrega contra o pedido. A escolha é do responsável (DSG-13).
- **Decisão:** a identidade do Diário da Bruta é a direção 01, "Rastro": a página `doc/identidade/d01-rastro.html` e a pasta `doc/identidade/d01/`. Os 5 protótipos da D2a são feitos sobre ela.
- **Alternativas apresentadas:** as outras nove direções; pedir ajustes à Cinema antes de escolher. A Cinema recomendava, em página separada, a direção 04, com a 01 e a 09 como alternativas.
- **Efeito:** o ponto de parada da escolha da identidade está liberado. As outras nove direções continuam em `doc/identidade/`, sem uso. Ponto fraco da 01 declarado pela Cinema, a tratar nos protótipos: o ícone escuro perde a borda no fundo escuro.
- **Números D-031 a D-040:** reservados às provas B3a e B3b (D-030), que ainda não foram integradas. Por isso esta decisão é a D-041.

## D-042. Entrega dos protótipos em `doc/prototipos/` (D2a)

- **Data:** 01/12/2026. **Decidido por:** Rodrigo, responsável pelo produto.
- **O que aconteceu:** o pedido `doc/brief-cinema-2-prototipos.md` não indica a pasta da entrega, e o split manda usar a pasta que o pedido indicar.
- **Decisão:** os 5 protótipos ficam em `doc/prototipos/`, versionados com os pedidos da Cinema (GIT-09), na mesma lógica da D-023. Como o repositório é público (D-006), ficam visíveis para qualquer pessoa.
- **Alternativas apresentadas:** pasta `design/prototipos/` na raiz; pasta fora do repositório.
