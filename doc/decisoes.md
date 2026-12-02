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

## D-031. Cenários S1 e S2 em `e2e/s/`, com o cliente de sincronização de verdade (B3a; PLT-10)

- **Data:** 01/12/2026. **Decidido por:** agente da B3a, com as condições do orquestrador.
- **Decisão:** os cenários de sincronização da seção 4 da spec ficam em `e2e/s/`, um arquivo por cenário, e rodam com `pnpm test:s` contra o ambiente local no ar. Nesta tarefa entram o S1 e o S2. Cada teste abre dois aparelhos de teste no mesmo processo (`e2e/support/aparelho.ts`): o cliente de sincronização de verdade, com banco local em arquivo, fila de envio e uma rede própria, que o teste corta e religa por comando (`e2e/support/rede.ts`). Para isso o pacote `e2e` ganhou duas bibliotecas, com versão exata no catálogo: `@powersync/node` 1.3.1 (o cliente de sincronização para Node) e `undici` 8.14.0 (a rede com corte). Nenhuma das duas tem script de instalação, e nenhuma permissão de script foi liberada: a extensão do banco local vem dentro do pacote, e o banco local usa o SQLite do próprio Node. Os testes G continuam falando o protocolo direto, como registrado na D-020. `pnpm test:s` fica fora de `pnpm check` e de `pnpm test:g`; a checagem de tipos de `e2e/`, que entra em `pnpm check`, cobre os testes S.
- **Só passam com a `sync_apply` no ar:** os testes S precisam da `sync_apply` e das tabelas `vehicle`, `record` e `record_edit`. No ramo principal elas ainda não existem: os testes S ficam sem rodar até a B7, e isso está escrito em `e2e/vitest.s.config.ts`. Eles seguem o contrato da spec, e não a função de prova: a operação com os campos da seção 4, a entrada e a saída da seção 8.2, e a conferência pelo que o outro aparelho recebe e pelo que o servidor guarda. A B7 reaproveita sem reescrever. O que ela ajusta está em dois lugares marcados no código: as colunas do banco local de teste (`LOCAL_SCHEMA`) e a criação do veículo de teste (`createTestVehicle`), hoje feita por SQL de administração, porque o cadastro do veículo ainda não existe.
- **O que cada um confere:** S1: o registro criado com a rede cortada fica no banco local e na fila; fechar e reabrir o banco mantém os dois, com o mesmo `op_id`; nada chega ao servidor nem ao outro aparelho enquanto a rede está cortada; religada a rede, a operação sobe uma vez por `sync_apply` e é aplicada com `row_version = 1`; o registro aparece no aparelho B com o mesmo `id` e `row_version = 1`; reenviar o mesmo `op_id` devolve o resultado guardado e não cria outra linha. S2: as duas edições partem da mesma `base_version` e levam em `old` o valor que cada aparelho via; A religa primeiro e o servidor fica com o valor de A; B religa depois e vale o valor de B, na versão 3; o valor de A está em `record_edit` com `kind = conflict`, em `changes.item_text.lost`; os dois aparelhos terminam com o valor de B e recebem a linha do conflito.
- **Três cuidados que os testes precisaram ter:** o cliente de sincronização para Node trava a sincronização pelo nome do arquivo do banco, dentro do processo, mesmo em pastas diferentes: cada aparelho de teste tem um nome de arquivo próprio. Os testes S usam a conta de teste do Marcos, e não as do G2 (Rafael e Carla): o cenário cria e apaga um veículo, o aviso de remoção fica no conjunto da conta, e o G2 confere tudo o que a sincronização já entregou às contas dele. A nova tentativa do aparelho de teste é de meio segundo, para o teste não demorar; a espera crescente da seção 4 é do app e não foi exercitada.
- **Motivo:** a seção 13 da spec pede os cenários S como testes de integração do cliente de sincronização, com dois clientes no mesmo processo e a rede de cada um cortada por comando. Falando o protocolo direto não se prova a fila, a reabertura do banco nem a nova tentativa, que são o cliente. Fora de `pnpm check` pela mesma razão da D-020: dependem do Docker no ar.
- **Alternativas:** seguir só no protocolo direto (não exercita o cliente); simular a rede cortada fechando o cliente (não prova que o cliente aberto e sem rede guarda e reenvia); pôr `pnpm test:s` dentro de `pnpm test:g` (o `pnpm test:g` do ramo principal passaria a falhar até a B7).

## D-032. Prova de S1 e S2 entre o app Android e o app da web: o que foi medido (B3a; PLT-08, PLT-10)

- **Data:** 01/12/2026. **Decidido por:** agente da B3a.
- **O que foi montado, só no ramo da tarefa:** uma migração de prova (`0020301_prova_sincronizacao.sql`) com as tabelas `vehicle`, `record`, `record_edit` e `sync_op`, com os nomes da spec e só as colunas que a prova usa, cada uma com segurança por linha na mesma migração, permissões escritas uma a uma e nenhuma política de escrita para o app; uma `sync_apply` mínima (entrada e saída da seção 8.2, uma transação por operação com a linha travada, idempotência por `op_id`, `create` e `update` de `record` com R1 a R4, R9 e R13, conflito guardado em `record_edit`); o conjunto "por veículo" só com o dono em `sync/sync-config.yaml`; e um app de prova de uma tela em `apps/mobile`, o mesmo código para Android e web. Versões do app de prova: Expo 58.1.0, `@powersync/react-native` 2.4.1 com `@op-engineering/op-sqlite` 18.2.5 no Android, `@powersync/web` 2.7.0 na web, `@powersync/common` 2.5.0, `expo-build-properties` 58.0.12, `@expo/metro-runtime` 58.0.17 e `react-native-web` 0.21.4. Nenhuma permissão de script de instalação foi liberada. Nada disso entra no ramo principal.
- **Como a prova roda:** `apps/mobile/prova/provar.mjs` dirige os dois apps de verdade. O Android é o APK de versão final instalado no emulador `ddb-b3a` (imagem `android-36`, `google_apis`, `x86_64`), dirigido pelo `adb`; a rede dele é cortada pelo modo avião, e a prova confere no sistema que o aparelho ficou sem rede. A web é o app exportado, aberto num navegador sem janela; a rede dela é cortada em dois repasses por onde o app fala com a API e com a sincronização. Cada passo confere o que os dois apps mostram e o que o servidor guarda.
- **O que passou:** S1 do Android para a web, S1 da web para o Android (o registro criado sem sinal fica no banco local e na fila, sobrevive a encerrar e reabrir o app, sobe uma vez por `sync_apply` e aparece no outro app com o mesmo `id` e versão 1; o servidor fica com uma linha só) e S2 entre os dois (os dois trocam o mesmo campo sem rede, o Android religa primeiro, a web depois; vale o valor da web, na versão 3, e o do Android fica em `record_edit` como conflito; os dois apps mostram o valor final e o conflito). Os mesmos cenários passam em `pnpm test:s` (2 de 2, em 9 s), e `pnpm test:g` continua passando com as tabelas de prova no ar.
- **Rodadas, na ordem em que aconteceram (20 do agente e 2 do QA):** 11 seguidas sem falha depois do ajuste do emulador descrito na D-033, as 5 últimas com o tempo de cada passo anotado. A 12ª falhou, com o emulador ligado havia 2h34 e a máquina carregada: depois de religar, a operação do Android não subiu em 90 s. A causa foi um pedido do app sem prazo, descrito e corrigido na D-033. Com a correção, as 2 rodadas seguintes no mesmo emulador pararam por falha do roteiro da prova, e não da sincronização: o emulador carregado perdeu letras do texto que o roteiro digita e depois devolveu a tela vazia (na segunda delas o S1 já tinha passado nas duas direções, com o prazo novo estourando uma vez e a operação subindo na tentativa seguinte). Com o emulador recriado e o roteiro conferindo o que digita, foram 6 rodadas seguidas sem falha, as duas primeiras com a máquina a 97% e a 87% de processador. Na conferência do QA, depois dessas 20, foram mais 2 rodadas, com o emulador ligado havia 15 minutos: a primeira passou no S1 nas duas direções e parou no S2 por outra falha do roteiro, que não achou na tela do Android o botão de trocar o texto do registro, logo depois de os dois ficarem sem sinal e antes de qualquer edição; a segunda passou inteira. A causa dessa parada não foi isolada, e o roteiro ficou como o QA aprovou.
- **Tempos medidos nas 5 rodadas com tempo, antes da correção (emulador e navegador na mesma máquina do servidor local; cada tempo inclui o comando de cortar ou religar):** a rodada inteira levou de 96 a 173 s. Android: notar que ficou sem sinal, de 6,6 a 9,0 s; depois de religar, subir a operação pendente, de 9,4 a 17,5 s no S1 e de 7,6 a 37,1 s no S2 (em 3 das 5 rodadas ficou perto de 35 s; o tempo mistura a volta do Wi-Fi do emulador com a nova tentativa do cliente, e a parte de cada um não foi separada); receber o registro criado na web, de 4,9 a 6,6 s. Web: notar que ficou sem sinal, 0,6 a 0,7 s; reabrir com o registro e a fila, de 3,0 a 4,0 s; depois de religar, subir a operação, 1,0 s no S1 e de 1,6 a 2,2 s no S2; receber o registro criado no Android, de 0,2 a 0,8 s.
- **Tempos nas 6 rodadas depois da correção (emulador recém-criado):** a rodada inteira levou de 85 a 122 s. Android: notar que ficou sem sinal, de 5,1 a 9,0 s; depois de religar, subir a operação pendente, de 9,9 a 14,8 s no S1 e de 5,8 a 8,5 s no S2; receber o registro criado na web, de 4,5 a 6,2 s. Web: perto dos de antes (subir a operação depois de religar, de 0,5 a 1,0 s no S1 e de 1,6 a 2,2 s no S2). O prazo do pedido não estourou em nenhuma das 6, e os 35 s do S2 não se repetiram; a causa daqueles 35 s não foi isolada.
- **Conclusão para a tabela de decisões da seção 2:** nesta parte a prova passou. A sincronização escolhida na spec (PowerSync, ligando o SQLite ao Postgres) entregou S1 e S2 no Android e na web com tudo subindo por `sync_apply`, sem o relógio do aparelho em nenhuma decisão. Por este motivo, a alternativa da tabela (fila própria de alterações com leitura incremental) não é necessária. A hospedagem do serviço está na D-034.
- **Motivo:** é o que a tarefa pede: dois clientes de verdade, a rede cortada por comando e uma `sync_apply` mínima.
- **Alternativas:** provar só com os dois clientes de teste no mesmo processo (não exercita o banco local do Android nem o da web); cortar a rede do Android desligando o servidor (cortaria a dos dois ao mesmo tempo, e o S2 precisa que um religue antes do outro).

## D-033. O que a prova de sincronização achou e as tarefas seguintes precisam saber (B3a; PLT-10)

- **Data:** 01/12/2026. **Decidido por:** agente da B3a. Nada aqui muda a spec: são achados da prova e pontos em que a spec não fecha, para o orquestrador levar ao responsável e para a B4, a B5 e a B7.
- **Como o cliente monta a operação da seção 4:** a fila do cliente de sincronização guarda a linha, as colunas que mudaram e o valor anterior de cada uma, mas não tem `op_id` nem `base_version`. Na prova, toda gravação local passa por uma função única, que gera o `op_id` e lê a `base_version` na mesma transação da alteração e os guarda junto com ela (coluna de dados da operação que o cliente oferece, com as opções `trackMetadata` e `trackPrevious` da tabela local). Assim o reenvio usa o mesmo `op_id` mesmo depois de fechar e reabrir o app, como a seção 4 manda. No app definitivo, uma gravação local fora dessa função sobe sem `op_id`.
- **Com envio pendente, o aparelho não aplica o que desce:** enquanto há operação na fila, o cliente de sincronização segura o que chega do servidor e só aplica depois que a fila esvazia. Foi o que se viu no S2: o aparelho que religou por último só mostrou o valor final e o conflito depois de enviar a própria edição. A tela não pode contar com dado novo do servidor enquanto mostra "aguardando envio".
- **Pontos em que a spec não fecha, com o que a função de prova fez (não é regra):** `update` com `base_version` maior que o `row_version` do servidor: a tabela de R1 a R17 não cobre; a prova recusa com `invalid`. `op_id` já guardado em `sync_op` que chega de outra conta: o passo 1 da seção 8.2 manda devolver o resultado guardado antes de conferir o acesso; a prova faz assim e não compara a conta. `update` de várias colunas em que só uma está em conflito: a spec não diz se o histórico ganha uma linha `conflict` com todas as colunas ou uma `conflict` e uma `edit`; a prova só edita `item_text` e não chegou a esse caso. Quem decide os três é o responsável, antes da B7.
- **O que a prova deixou de fora, de propósito:** as outras tabelas, `delete` e `restore`, convidados, limites de plano, trava do veículo, limite de chamadas e o limite de operações por lote (`sync_batch_max_ops`); as chaves de configuração da seção 16 (a prova não lê nenhuma); a espera crescente da nova tentativa; a sessão guardada no aparelho (o app de prova entra de novo a cada abertura, com a conta de teste). O veículo de teste nasce por SQL de administração.
- **Função do servidor, ambiente local:** o driver de Postgres usado na função (`postgres` 3.4.10) não resolve o nome do banco dentro do Docker local, porque o nome tem sublinhado (`getaddrinfo ENOTFOUND`). A prova resolve o endereço antes, com a rede do próprio ambiente da função, e entrega o endereço ao driver. Em produção o nome do banco não tem sublinhado; a B7 confere. Depois de `pnpm local:reset`, a função só volta a responder depois de reiniciar o contêiner das funções (`docker restart supabase_edge_runtime_diariodabruta-sN`), porque ela guarda a conexão com o banco anterior.
- **Web:** o banco local da web roda num trabalhador que o app serve como arquivo estático (copiado do pacote na montagem), numa aba só (`enableMultiTabs: false`). Várias abas ao mesmo tempo e o banco cifrado na web não foram provados aqui (o segundo é da B3b). O ambiente local já responde ao navegador de outra origem sem ajuste.
- **Android:** o APK de prova libera tráfego sem criptografia (`usesCleartextTraffic`), só porque fala com o servidor local por `http`; o app de verdade não libera. No emulador, o modo avião não derruba a rede móvel simulada: a interface guarda o endereço, a conexão aberta por ela não cai e o app segue achando que tem sinal. A prova desliga os dados móveis do emulador (`svc data disable`), usa só o Wi-Fi e confere no sistema que o corte aconteceu; antes desse ajuste a prova falhava de vez em quando. Em emulador recém-ligado pode aparecer o aviso de que a interface do sistema não responde; a prova toca em "esperar" e segue.
- **Pedido do app sem prazo, no Android:** no Android, os pedidos HTTP do React Native não têm prazo por padrão (conferido no código da versão 0.88.1 instalada: conexão, leitura e escrita sem tempo limite). Na 12ª rodada, o app tinha sido reaberto sem sinal e, por isso, precisava entrar de novo; no registro do aparelho, os erros de conexão, que vinham a cada segundo, param na hora de religar, e seguem-se 90 s sem erro e sem nova tentativa, com a rede já de volta: um pedido ficou sem resposta e a sincronização ficou esperando por ele. O app de prova passou a dar prazo de 8 s a cada pedido dele (o login e a `sync_apply`) e a tentar de novo. Na rodada seguinte, no mesmo emulador, o prazo estourou uma vez, no login logo depois de religar, e a operação subiu na tentativa seguinte (o passo levou 41,6 s com o emulador carregado). O número é da prova e não é regra: no app definitivo todo pedido precisa de prazo, e o valor é premissa, que o responsável define. A prova não mostrou se a conexão da sincronização em si precisa do mesmo cuidado: nela, quem ficou sem resposta foi o login.
- **Emulador ligado por horas e máquina dividida:** depois de 2h34 ligado, o emulador estava com carga de 12,7, e de 19,6 um quarto de hora depois, o processo do sistema entre 60% e 77% de processador e menos de 280 MB livres de 2,5 GB; a máquina estava a 80%, com emulador e processos de outros projetos rodando ao mesmo tempo. Nesse estado, o `adb` perdeu letras do texto digitado e a leitura da tela voltou vazia. O roteiro passou a conferir o que ficou no campo, a digitar de novo se não bater e a repetir a leitura da tela. Recriado o emulador, os tempos voltaram ao normal mesmo com a máquina ainda carregada. Por que o emulador fica pesado com o tempo não foi isolado. Apagar o emulador logo depois de desligar deixava a pasta de dados dele para trás e a criação seguinte falhava; o comando de apagar agora confere e apaga a pasta.
- **Teste G2:** ele confere tudo o que a sincronização já entregou a cada conta, inclusive avisos de remoção. Teste que cria e apaga linha numa conta do G2 quebra o G2; a prova pôs linhas fixas para as contas dele e deixou os cenários S em outra conta.
- **Motivo:** a prova é descartável, mas o que ela mostrou não é: sem este registro, a B5 e a B7 tropeçam nos mesmos pontos.
- **Alternativas:** não se aplica; é registro do que foi visto.

## D-034. Hospedagem do serviço de sincronização: proposta, com a medição no Cloud Run pendente (B3a; PLT-10)

- **Data:** 01/12/2026. **Decidido por:** agente da B3a propõe; quem escolhe a hospedagem é o responsável, no ponto de parada do fim da onda 3.
- **Estado:** MEDIÇÃO NO CLOUD RUN PENDENTE. A pergunta da seção 15 da spec ("o serviço de sincronização auto-hospedado aguenta conexões longas no Cloud Run?") continua sem resposta medida. Em 01/12/2026 o responsável adiou a medição para a B4: a conta do Google Cloud não tinha conta de cobrança aberta, e abrir cobrança é ponto de parada dele. Nada foi criado na nuvem e nenhum número desta decisão vem do Cloud Run.
- **Proposta:** manter o que a seção 2 da spec já diz, a edição auto-hospedada em contêiner no Cloud Run, como hipótese, e só confirmar depois de a B4 medir com a montagem que esta prova deixou pronta. O que foi medido na cópia local não aponta contra: o único corte de conexão longa que apareceu é o do próprio serviço, quando a sessão vence, e o cliente reconecta sem perder nada. O que falta saber só a nuvem responde: se a plataforma corta antes disso, quanto demora a volta e se o serviço sobe lá do jeito montado.
- **O que foi medido, na cópia local (o mesmo serviço da montagem para a nuvem, imagem `journeyapps/powersync-service` 1.29.1 fixada pelo resumo, num contêiner ao lado de um Postgres só da medição, com uma linha que muda a cada 10 s; cliente na mesma máquina):**
  1. Conexão longa, 66 minutos, sessão de 3600 s: as 2 conexões diretas duraram 3599,4 s e foram fechadas pelo servidor porque a sessão venceu; receberam 359 mudanças, com espera máxima de 11,7 s entre duas; reabertas com sessão nova, receberam a mudança seguinte em 10 s. Os 2 aparelhos de teste com o cliente de sincronização de verdade, um por HTTP e outro por WebSocket, viram 396 mudanças e não pularam nenhuma; cada um teve 1 queda, na troca de sessão, com 0 s fora.
  2. Sessão curta, de 70 s, por 3 minutos: as conexões diretas duraram 69,1 e 70 s e fecharam pelo mesmo motivo. O aparelho por HTTP teve 4 quedas e o por WebSocket 3, todas com no máximo 0,1 s fora, e nenhum pulou mudança.
  3. Conexões ao mesmo tempo, numa instância: 50 de 50 e 200 de 200 receberam as três mudanças seguintes (primeiro ponto de controle com mediana de 383 e 747 ms). Com 220 pedidas, 200 receberam e 20 foram recusadas com resposta 429. O limite de 200 por instância é o padrão do serviço e é configurável (`api.parameters.max_concurrent_connections`).
- **O que isso já diz para a B4, antes da nuvem:** todo aparelho reconecta quando a sessão vence, ou seja, de hora em hora com a sessão de 3600 s do ambiente local; o app precisa tratar essa queda como normal. Uma instância com a configuração padrão atende 200 aparelhos ligados ao mesmo tempo; a montagem roda replicação e API na mesma instância (modo `unified`), o que pede uma instância só. Passar de 200 pede subir o parâmetro ou separar a API da replicação em mais instâncias. Qual dos dois, e com qual número, a B4 propõe depois de medir.
- **Da documentação do Cloud Run, lido em 01/12/2026 e NÃO medido:** o tempo limite do pedido é de 300 s por padrão e de 3600 s no máximo, e vale também para WebSocket; ao estourar, a plataforma fecha a conexão sem encerrar a instância; a concorrência vai até 1000 pedidos por instância; uma instância com conexão aberta conta como ativa; um serviço aceita mais de um contêiner na mesma instância. O custo de uma instância sempre ligada não foi conferido na página oficial de preços e fica para a B4.
- **O que ficou pronto para a B4 medir, no ramo da prova (não integrado):** `sync/prova/montagem.mjs` gera o manifesto de um serviço só (`ddb-b3a-medicao`, o serviço de sincronização e o Postgres da medição como dois contêineres, tempo limite de 3600 s, instância mínima e máxima 1, sem dado do app) e tem os comandos de publicar e apagar; `sync/prova/medir.mjs` mede conexões longas e conexões ao mesmo tempo, igual na cópia local e na nuvem, e grava o resultado sem chave nem sessão. Os comandos de publicar e apagar nunca foram rodados. Duas dúvidas da montagem que só a nuvem tira: se o Postgres sobe como contêiner ao lado no Cloud Run (se não, a saída é um banco gerenciado, com outro custo, e isso volta ao responsável) e se a conta permite chamada sem login do Google no serviço (o cliente de medição fala direto com ele, que confere a própria sessão assinada).
- **O que comparar na nuvem com esta linha de base:** quanto dura a conexão mais longa com sessão de 6 horas (se a plataforma corta antes de 3600 s ou em 3600 s), quanto tempo o aparelho fica fora em cada corte, se alguma mudança é pulada, e os mesmos degraus de 50, 200 e 220 conexões.
- **Instalado nesta máquina para a medição, com autorização do responsável:** a Google Cloud CLI 594.0.1, do pacote oficial do Google, só para o usuário, sem pedir elevação, com o envio de estatísticas de uso desligado, sem componente extra e sem mexer no `PATH`. O login foi feito pelo responsável. Nenhum projeto, serviço ou recurso foi criado.
- **Motivo:** a tarefa pede a proposta com o que foi medido. O que se mediu foi a cópia local; escrever conclusão sobre o Cloud Run sem medir lá seria inventar resultado.
- **Alternativas, descritas sem adotar:** se a medição mostrar limite de conexões longas que o cliente não contorna reconectando, a seção 2 da spec indica o serviço gerenciado do fornecedor no lugar do contêiner próprio. A alternativa da tabela de decisões para a sincronização inteira, fila própria de alterações com leitura incremental, vale se a prova da sincronização falhar; ela passou (D-032), e esta pendência de hospedagem não a aciona. Outra plataforma de contêiner com conexão sem tempo limite não foi avaliada.

## D-036. Prova B3b: a mesma tela lê e grava no banco local no Android e no navegador (B3b; PLT-01, PLT-06)

- **Data:** 01/12/2026. **Registrado por:** agente da B3b. É resultado de prova, com proposta. Quem decide é o responsável, no ponto de parada do fim da onda 3.
- **O que foi montado:** em `apps/mobile`, Expo SDK 58 (React Native 0.88.1, React 19.3.0, react-native-web 0.21.4). Um só arquivo de tela, sem trecho separado por plataforma, e um arquivo por plataforma só para abrir o banco, os dois com a mesma interface. O banco local é o do SDK do PowerSync: no Android, `@powersync/react-native` 2.4.1 sobre op-sqlite 18.2.5 com SQLCipher; na web, `@powersync/web` 2.7.0, que roda o SQLite em WebAssembly (wa-sqlite) dentro de um worker. A tela faz as mesmas consultas e as mesmas chamadas nas duas plataformas. O código de prova é descartável e fica só no ramo `feature/PLT-01-prova-tela-unica`.
- **Resultado:** a prova passou. A mesma tela gravou e leu no banco local cifrado no emulador Android e em quatro navegadores, e os dados continuaram lá depois de fechar e abrir. A alternativa da seção 2 da spec (web separada em React) não foi necessária.
- **Android, o que foi medido** (emulador `ddb-b3b`, x86_64, Android 16, com o desenho da tela feito por software; arquivo de instalação de produção; 3 rodadas, mediana):
  1. A tela mostrou plataforma "android", SQLite 3.53.4 e banco cifrado. Uma nota gravada pela tela apareceu na lista. Cem notas gravadas pela tela numa transação levaram 51 ms. Depois de forçar o fechamento do app e abrir de novo, as 101 notas continuavam lá.
  2. O arquivo do banco (`databases/prova-b3b.db`) não começa com o cabeçalho do SQLite. Nem o texto gravado nem o cabeçalho aparecem em nenhum arquivo da pasta do app (763.392 bytes lidos com o acesso de administrador do emulador). A chave são 32 bytes aleatórios guardados pelo `expo-secure-store`; o valor não foi lido nem impresso.
  3. A atividade abriu em 1.314 ms no primeiro uso e em 929 ms com 1.100 linhas no banco. Os tempos do banco estão na tabela.
- **Web, o que foi medido** (Windows 11, navegadores sem janela conduzidos por roteiro, página gerada por `expo export` e servida como arquivos estáticos em `127.0.0.1`; Chrome 158.0.8127.37 e Edge 158.0.4370.45 instalados na máquina; Firefox 159.0 e WebKit 27.2 nas versões de teste do Playwright 1.65.1):
  1. Nos quatro navegadores a tela gravou, leu e os dados ficaram depois de recarregar a página, sem erro no console.
  2. Dos armazenamentos que o SDK oferece, `IDBBatchAtomicVFS` (o padrão) abriu nos quatro navegadores. `OPFSCoopSyncVFS` abriu no Chrome, no Edge e no Firefox e não abriu no WebKit de teste, com ou sem cifra. `SimpleOpfsVFS` abriu no Chrome, único em que foi medido. `OPFSWriteAheadVFS`, no Chrome, só abriu sem cifra (D-037).
  3. O empacotador do Expo não empacota os workers do SDK: eles foram copiados como arquivos estáticos pelo comando do próprio SDK (`powersync-web copy-assets`). O servidor da prova manda só o tipo de cada arquivo; nenhum armazenamento que abriu precisou de cabeçalho de isolamento. As duas coisas interessam à B4.
- **Tempos pelo botão "Medir" da tela, o mesmo código nas duas plataformas, banco cifrado, em ms** (web com `IDBBatchAtomicVFS`; mediana de 3 rodadas, 2 no WebKit):

| Onde | Chave + abrir, primeiro uso | Chave + abrir, com 1.100 linhas | 1.000 gravações numa transação | 100 gravações soltas | Ler 1.100 linhas | Busca por trecho de texto |
| --- | --- | --- | --- | --- | --- | --- |
| Android (emulador) | 233 + 921 | 41 + 1.471 | 538 | 177 | 7 | 6 |
| Chrome | 58 + 238 | 16 + 228 | 270 | 711 | 13 | 7 |
| Edge | 76 + 253 | 9 + 191 | 255 | 638 | 11 | 8 |
| Firefox (teste) | 38 + 235 | 31 + 156 | 491 | 1.479 | 36 | 20 |
| WebKit (teste) | 64 + 774 | 30 + 634 | 17.114 | 15.154 | 139 | 108 |

- **Sobre os tempos:** no WebKit de teste a gravação ficou de 20 a 90 vezes mais lenta que no Chrome, com cifra ou sem (D-037), e a prova não achou a causa. O PLT-14 pede a tela inicial em até 2 segundos num aparelho intermediário; a medida que vale é a da F1-14, em aparelho de verdade. No emulador, só a abertura do banco com 1.100 linhas levou 1,5 s.
- **Proposta:** seguir com um código de tela só (Expo com react-native-web) e o banco local pelo SDK do PowerSync nas duas plataformas. As propostas para a web estão em D-037 (cifra), D-038 (várias abas) e D-039 (sair da conta). O que a prova não mediu está em D-040.
- **Alternativa:** web separada em React, reaproveitando `packages/core`. É a alternativa da spec para o caso de a prova falhar, e não foi preciso.

## D-037. Banco local cifrado na web: o que foi medido e a proposta (B3b; PLT-06)

- **Data:** 01/12/2026. **Registrado por:** agente da B3b. É proposta. Quem decide é o responsável, no ponto de parada do fim da onda 3.
- **O que aconteceu:** a spec (seção 11) manda cifrar o banco local, com a chave no armazenamento seguro do sistema, e deixa para a B3b a forma de cifrar na web, onde esse armazenamento não existe.
- **O que foi testado:** a cifra que o SDK da web já traz (SQLite3 Multiple Ciphers, ChaCha20), ligada pela opção `encryptionKey`. A chave do banco são 32 bytes aleatórios criados no navegador. Ela é guardada no IndexedDB já cifrada (AES-GCM) por uma segunda chave do WebCrypto, criada como "não extraível". Uma trava do navegador (Web Locks) faz abas abertas juntas usarem a mesma chave.
- **O que foi medido:**
  1. O conteúdo fica ilegível. Com cifra, um texto marcador gravado no banco não foi achado nem lendo, pela página, tudo o que o site guardou, nem nos arquivos do perfil do navegador no disco (Chrome, Edge, Firefox e WebKit). No controle sem cifra, foi achado nos dois lugares.
  2. Sem a chave certa o banco não abre. Com chave errada ou sem chave, o erro é "file is not a database" e leva cerca de 2,5 s para aparecer (até 3,6 s no Firefox). Com a chave certa, o mesmo arquivo abre em seguida com as 5 linhas gravadas. Banco criado sem cifra e aberto com chave: a mesma recusa.
  3. O custo está na tabela abaixo. Na primeira abertura, a tela com cifra ficou pronta 107 ms depois da sem cifra no Chrome, 301 ms no Edge e 736 ms no Firefox; no WebKit não houve diferença. Nas aberturas seguintes e nas gravações, a diferença não teve um sentido só: em parte das medidas a versão com cifra foi a mais rápida. A maior diferença foi no Edge, nas 100 gravações soltas: 665 ms com cifra e 453 ms sem. Obter a chave levou de 28 a 98 ms no primeiro uso e de 2 a 41 ms depois.
  4. Nem todo armazenamento aceita cifra. `OPFSWriteAheadVFS`, no Chrome, não abriu com cifra em nenhuma de 3 tentativas ("file is not a database") e abriu sem.
  5. No primeiro uso com várias abas abertas juntas, o banco cifrado precisa de uma trava para abrir (D-038).
  6. A chave "não extraível" protege da página, não do disco. O navegador se recusou a entregar a chave ao JavaScript (`exportKey` devolveu `InvalidAccessError`). Mas os bytes dela foram achados, em claro, nos arquivos do perfil do navegador no disco, nos quatro navegadores. Depois de apagar o registro e fechar o navegador, eles ainda estavam no disco no Chrome e no Edge (olhado cerca de 2 s depois); no Firefox e no WebKit não foram mais achados.
  7. Apagar só a chave inutiliza o arquivo: a abertura seguinte dá "file is not a database".
- **Tela pronta e gravação, com e sem cifra, em ms** (`IDBBatchAtomicVFS`; mediana de 3 rodadas, 2 no WebKit; "tela pronta" conta desde o começo do carregamento da página):

| Navegador | Cifra | Tela pronta, primeiro uso | Tela pronta, depois | 1.000 gravações numa transação | 100 gravações soltas |
| --- | --- | --- | --- | --- | --- |
| Chrome | com | 400 | 243 | 186 | 431 |
| Chrome | sem | 293 | 235 | 199 | 466 |
| Edge | com | 652 | 254 | 201 | 665 |
| Edge | sem | 351 | 257 | 215 | 453 |
| Firefox (teste) | com | 1.316 | 508 | 535 | 2.775 |
| Firefox (teste) | sem | 580 | 451 | 558 | 2.683 |
| WebKit (teste) | com | 989 | 917 | 16.316 | 12.118 |
| WebKit (teste) | sem | 1.002 | 950 | 15.562 | 13.343 |

- **O que isso quer dizer:** na web, cifrar com a chave guardada no próprio navegador não dá a mesma proteção que no Android. Quem copia a pasta inteira do perfil do navegador leva o banco e a chave. O que a cifra dá na web: o conteúdo não fica legível para quem olha só o que o site guardou, e a saída da conta pode inutilizar o que sobrar no disco apagando a chave (D-039), com a ressalva do item 6 para o Chrome e o Edge.
- **Opções:**
  1. Sem cifra na web. É o mais simples, todos os armazenamentos do SDK funcionam e a primeira abertura é um pouco mais rápida. O conteúdo fica legível no disco do computador, inclusive o texto já apagado (D-039). Não segue a seção 11 da spec.
  2. Cifra do SDK com chave aleatória guardada no navegador, embrulhada por chave não extraível. É a forma testada: funcionou nos quatro navegadores, com o custo medido acima, e não protege contra a cópia do perfil inteiro.
  3. Chave entregue pelo servidor depois do login, sem ficar guardada no navegador. Não foi testada. Protegeria o disco de quem não tem a sessão, mas a web deixaria de abrir sem internet (PLT-08, PLT-14) e pediria função nova no servidor.
  4. Chave derivada de uma senha ou de um PIN digitado a cada abertura. Não foi testada. Não está no PRD: seria tela nova e regra nova.
- **Proposta:** a opção 2, com o mesmo SDK e a mesma forma de ligar a cifra nas duas plataformas. Fica para o responsável decidir se a política de privacidade deve dizer que, no navegador, a proteção do banco local é menor que no app.
- **Motivo:** cumpre a seção 11 da spec com o que o SDK já traz, custa pouco no que foi medido e, entre as opções com cifra, é a única que mantém a web abrindo sem internet sem regra nova de produto.

## D-038. Várias abas na web: o que foi medido e a proposta (B3b; PLT-06)

- **Data:** 01/12/2026. **Registrado por:** agente da B3b. É proposta. Quem decide é o responsável, no ponto de parada do fim da onda 3.
- **O que foi testado:** três abas do mesmo navegador no mesmo banco cifrado, nos dois modos do SDK: várias abas ligado (`enableMultiTabs`, o padrão) e desligado. A "trava de abertura" é uma trava do navegador (Web Locks) em volta de criar e abrir o banco, que deixa passar uma aba por vez.
- **O que foi medido:**
  1. Primeiro uso, com as três abas abertas no mesmo instante e o banco ainda por criar, 5 tentativas (15 aberturas). Com o SDK puro e banco cifrado, abriram as 15 só em `IDBBatchAtomicVFS` no modo padrão (Chrome, Edge e Firefox) e em `OPFSCoopSyncVFS` (Chrome, Edge e Firefox, nos dois modos). Abriram 5 de 15 em `IDBBatchAtomicVFS` com várias abas desligado (os quatro navegadores), em `IDBBatchAtomicVFS` no modo padrão no WebKit e, no Chrome, em `SimpleOpfsVFS` e na escolha automática do SDK, nos dois modos. As abas que falharam mostraram "file is not a database", e recarregar a aba consertou em todos os casos. Sem cifra, abriram 15 de 15 em todas as combinações. Com cifra e com a trava de abertura, abriram 15 de 15 em todas as combinações, nos quatro navegadores.
  2. Com o banco já criado e a trava ligada, três abas abertas no mesmo instante abriram em todas as combinações.
  3. Como o SDK divide o trabalho, antes de conectar a sincronização (contado no Chrome e no Edge): `IDBBatchAtomicVFS` no modo padrão usa um worker compartilhado pelas três abas; com várias abas desligado, um worker por aba. `OPFSCoopSyncVFS` usa um worker por aba nos dois modos.
  4. O que uma aba grava aparece nas outras sem recarregar. O atraso está na tabela.
  5. Três abas gravando ao mesmo tempo, 200 gravações soltas cada uma: nenhum erro e nenhuma gravação perdida, em todas as combinações. O tempo está na tabela.
  6. Uma aba segurando uma transação de 2 s: a gravação da outra aba esperou de 1,7 a 1,8 s e entrou, sem erro.
  7. Fechar a aba que abriu o banco primeiro: as outras continuaram gravando, e uma aba nova abriu e viu todas as linhas. Recarregar uma aba enquanto outra grava: nenhum erro. No fim, a verificação de integridade do SQLite deu "ok" em todas as combinações.
  8. Sincronização de descida para o banco cifrado, com o ambiente local da vaga 2 (Chrome, Edge e Firefox; `IDBBatchAtomicVFS` e `OPFSCoopSyncVFS`): o perfil desceu na aba que conectou em 118 a 246 ms e apareceu na outra aba sem ela conectar. Com as duas conectadas, uma mudança feita no servidor apareceu nas duas de 194 a 330 ms depois do começo do comando. Fechada a primeira aba, a outra recebeu a mudança seguinte em 185 a 350 ms. Uma aba nova, sem conectar, mostrou o que já tinha descido. Nenhum erro no console. A subida por `sync_apply` é da B3a e não foi repetida aqui.
- **Abas, em ms** (banco cifrado, trava ligada; "disputa" é o tempo para as três abas terminarem 200 gravações soltas cada uma):

| Navegador | Armazenamento | Várias abas | Atraso entre abas, mediana / maior | Disputa | Espera atrás da transação de 2 s |
| --- | --- | --- | --- | --- | --- |
| Chrome | `IDBBatchAtomicVFS` | padrão | 49 / 54 | 3.987 | 1.707 |
| Chrome | `IDBBatchAtomicVFS` | desligado | 60 / 72 | 8.609 | 1.716 |
| Chrome | `OPFSCoopSyncVFS` | padrão | 53 / 62 | 9.864 | 1.727 |
| Chrome | `OPFSCoopSyncVFS` | desligado | 52 / 63 | 10.687 | 1.722 |
| Chrome | `SimpleOpfsVFS` | padrão | 49 / 54 | 11.584 | 1.722 |
| Chrome | `SimpleOpfsVFS` | desligado | 59 / 66 | 10.689 | 1.718 |
| Edge | `IDBBatchAtomicVFS` | padrão | 52 / 65 | 4.754 | 1.697 |
| Edge | `IDBBatchAtomicVFS` | desligado | 57 / 63 | 10.577 | 1.716 |
| Edge | `OPFSCoopSyncVFS` | padrão | 64 / 84 | 19.094 | 1.722 |
| Edge | `OPFSCoopSyncVFS` | desligado | 90 / 110 | 24.758 | 1.730 |
| Firefox (teste) | `IDBBatchAtomicVFS` | padrão | 86 / 200 | 16.436 | 1.728 |
| Firefox (teste) | `IDBBatchAtomicVFS` | desligado | 85 / 96 | 19.144 | 1.738 |
| Firefox (teste) | `OPFSCoopSyncVFS` | padrão | 234 / 412 | 41.950 | 1.780 |
| Firefox (teste) | `OPFSCoopSyncVFS` | desligado | 202 / 581 | 51.710 | 1.767 |
| WebKit (teste) | `IDBBatchAtomicVFS` | padrão | 263 / 391 | 72.117 | 1.794 |
| WebKit (teste) | `IDBBatchAtomicVFS` | desligado | 254 / 378 | 59.328 | 1.780 |

- **Proposta:**
  1. Usar `IDBBatchAtomicVFS`, o padrão do SDK, com várias abas ligado.
  2. Pôr a trava do navegador em volta da criação da chave e da abertura do banco, sempre, em qualquer modo.
  3. Não limitar o app a uma aba: não foi preciso.
- **Motivo:** `IDBBatchAtomicVFS` foi o único armazenamento que abriu nos quatro navegadores e o mais rápido com três abas gravando no Chrome, no Edge e no Firefox. A trava resolveu a única falha encontrada. Dois pontos contra: na saída da conta, o arquivo só some quando as abas saem da página (D-039); e, no Firefox, 100 gravações soltas numa aba só levaram 2.775 ms, contra 1.644 ms com `OPFSCoopSyncVFS`.
- **Alternativas:** `OPFSCoopSyncVFS` (no Chrome, no Edge e no Firefox abre no primeiro uso mesmo sem a trava e some na hora na saída combinada da D-039, mas não abriu no WebKit de teste e levou de 2 a 4 vezes mais tempo com três abas gravando); deixar o SDK escolher o armazenamento (no Chrome, falhou no primeiro uso sem a trava); escolher o armazenamento conforme o navegador (mais código e dois formatos de arquivo para manter); limitar o app a uma aba.

## D-039. Sair da conta na web: como apagar o banco local (B3b; PLT-06)

- **Data:** 01/12/2026. **Registrado por:** agente da B3b. É proposta. Quem decide é o responsável, no ponto de parada do fim da onda 3.
- **O que aconteceu:** a spec (seção 11) diz que sair da conta apaga o banco local. No navegador pode haver outra aba aberta no app na hora da saída. O aviso e a confirmação quando há fila de envio são da seção 4 da spec e não fazem parte desta prova.
- **O que foi medido** (duas abas, banco cifrado; `IDBBatchAtomicVFS` nos quatro navegadores e `OPFSCoopSyncVFS` no Chrome, no Edge e no Firefox):
  1. A limpeza do SDK (`disconnectAndClear`) esvaziou as tabelas em 15 a 55 ms (181 e 299 ms no WebKit, em duas execuções), e a outra aba passou a mostrar zero. Mas o texto apagado continuou no arquivo: no controle sem cifra, o texto marcador ainda foi achado no que o site guardou, depois da limpeza, em todas as combinações.
  2. Apagar os arquivos com a outra aba ainda aberta no app não funcionou. No IndexedDB, o pedido ficou bloqueado e não terminou em 5 s. No OPFS, o navegador recusou (`NoModificationAllowedError`). A outra aba continuou gravando.
  3. Saída combinada, em que as duas abas fecham o banco sem sair da página e uma delas apaga os arquivos: com `OPFSCoopSyncVFS` tudo foi apagado em 8 ms no Chrome e no Edge e em 155 ms no Firefox, e nada sobrou. Com `IDBBatchAtomicVFS`, no Chrome, no Edge e no Firefox o pedido continuou bloqueado e não terminou em 5 s; no WebKit de teste o arquivo foi apagado em 30 ms e nada sobrou.
  4. Com todas as abas fora da página do app, nada sobrou no que o site guarda: o pedido que estava bloqueado se completou, os arquivos do OPFS foram apagados em 3 a 73 ms, e o app, aberto de novo, começou com o banco vazio.
  5. Apagada só a chave, o arquivo cifrado que fica não abre mais ("file is not a database"). Uma aba que abre nessa situação cria chave nova e cai nesse erro.
- **Proposta para a saída da conta na web**, nesta ordem, depois do aviso da seção 4 da spec:
  1. Limpar pelo SDK, o que esvazia as tabelas em todas as abas.
  2. Apagar a chave do banco.
  3. Levar todas as abas para a tela de entrada, que não abre o banco, e apagar o arquivo.
  4. Na abertura do app, se existir arquivo de banco sem chave, apagar o arquivo antes de criar o banco novo.
- **Motivo:** só a limpeza do SDK deixa o texto apagado no disco; com o armazenamento proposto na D-038, no Chrome, no Edge e no Firefox, o arquivo só foi apagado com as abas fora do app; e a chave apagada inutiliza o que sobrar se uma aba demorar a sair.
- **O que não foi medido:** a forma de avisar a outra aba de que ela deve sair. A prova mediu só que a outra aba vê as tabelas vazias.
- **Alternativas:** só a limpeza do SDK (o texto apagado fica no disco e, sem cifra, legível); apagar só a chave e deixar o arquivo (ocupa espaço e, no Chrome e no Edge, os bytes da chave ainda estavam no disco logo depois de apagados, D-037); `OPFSCoopSyncVFS`, que permite apagar sem as abas saírem da página (não abriu no WebKit de teste, D-038).

## D-040. O que a prova B3b não mediu (B3b; PLT-01, PLT-06)

- **Data:** 01/12/2026. **Registrado por:** agente da B3b.
- **Ficou sem medir:**
  1. Safari, no iPhone e no Mac. O WebKit usado é a versão de teste do Playwright para Windows, que não é o Safari. Nela, o próprio OPFS do navegador devolve erro (`UnknownError`), `OPFSCoopSyncVFS` não abre e a gravação é de 20 a 90 vezes mais lenta que no Chrome. Nada disso permite concluir sobre o Safari.
  2. Navegador de celular. Nenhum navegador foi medido em Android nem em iPhone. Para um navegador que não tenha worker compartilhado, o modo que resta é o de várias abas desligado, em que cada aba tem o seu worker; ele foi medido só no computador, e lá funcionou com a trava de abertura.
  3. Aparelho Android de verdade. Os tempos do Android são de emulador.
  4. Volume real. O maior banco medido tinha 1.100 linhas pequenas, sem fotos.
  5. Navegador em janela anônima, com pouco espaço em disco, ou que apaga por conta própria os dados do site.
  6. Firefox instalado pelo usuário. O Firefox medido é a versão de teste do Playwright.
  7. Quanto tempo os bytes da chave apagada continuam no disco no Chrome e no Edge. Foi olhado só cerca de 2 s depois de apagar.
- **Proposta:** medir os itens 1 e 2 em aparelhos de verdade antes de a web ser aberta a usuários. O botão "Medir" da tela de prova faz, em qualquer navegador, as medidas da tabela da D-036; a prova serviu a página só na própria máquina e não montou um endereço que um celular alcance. Quando medir, e com que aparelhos, é decisão do responsável.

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

## D-043. C2b aberta antes de a onda 2 fechar (orquestrador; C2b)

- **Data:** 01/12/2026. **Decidido por:** Rodrigo, responsável pelo produto.
- **O que aconteceu:** o split manda terminar uma onda antes de passar à seguinte. Na onda 2, a B3c e a B3e estão paradas à espera de material do responsável (cinco notas fiscais reais, contas e chaves do fornecedor de IA e dois aparelhos Android de verdade), sem data. A C2b, da onda 3, depende só da C2a, que já está integrada.
- **Decisão:** a C2b começa já, sem esperar a B3c e a B3e. O resto da onda 3 segue as travas do split: D2b espera a escolha do protótipo, B3d e B3f esperam as contas e chaves, e B4 espera a B3a.
- **Motivo:** a C2b é longa, não mexe em nada que as provas mexem e não depende do material que falta.
- **Alternativa apresentada:** esperar a onda 2 fechar, com a base de itens parada até o material chegar.
- **Números D-044 a D-048:** reservados à C2b.

## D-044. Formato dos textos da baseline em `packages/texts` (C2b; BAS-05, DSG-08)

- **Data:** 01/12/2026. **Decidido por:** orquestrador, a pedido do agente da C2b.
- **O que aconteceu:** a spec manda os textos de `text_key`, `inspection_key`, `label_key` e `question_key` ficarem em `packages/texts`, nas três formas de apelido, mas não define o formato do arquivo nem a chave do rótulo de cada opção. O split diz que a B5 dá a estrutura do pacote, um arquivo por área, e que os textos da baseline são da C2b e da C4. A B5 é da onda 4 e a C2b precisa do formato agora.
- **Decisão:**
  1. Os textos da baseline ficam em `packages/texts/baseline.json`, que é a área "baseline". A B5 monta as outras áreas e o carregador mantendo este arquivo e estas chaves.
  2. O arquivo é um objeto plano, chave para valor. O valor é um texto, quando a frase é a mesma nas três formas, ou um objeto com exatamente as chaves `bruta`, `bruto` e `custom` (os valores de `nickname_kind`), quando a frase muda. Em `custom` a frase não depende de gênero (DSG-08) e usa o marcador `{nickname}` onde entra o apelido.
  3. A chave do rótulo de opção é derivada: `<label_key>.option.<valor>`. Exemplo: `sheet.tire.usage_type.option.at`. `sheets.json` e o esquema não mudam.
  4. Os nomes (`name` de item, componente, local, documento, marca, produto, terreno e ocorrência) ficam nos arquivos de `packages/content`, como a seção 5.1 da spec define.
  5. Um teste do `pnpm check` confere que toda chave citada em `packages/content` existe em `baseline.json`, que não sobra chave sem uso e que nenhum valor está vazio.
- **Motivo:** é o menor formato que atende ao que os documentos já dizem, sem adiantar a estrutura que cabe à B5.
- **Alternativas consideradas:** esperar a B5, deixando a baseline sem textos até a onda 4; guardar as três formas em todas as chaves, mesmo quando a frase é igual; guardar a chave de cada opção dentro de `sheets.json`, o que mudaria o esquema da C1.
- **Números:** a reserva da C2b passa a ser D-045 a D-048.

## D-045. Intervalos da baseline: uma página por linha e a faixa pelo menor valor (C2b; BAS-01, BAS-02)

- **Data:** 01/12/2026. **Decidido por:** agente da C2b, com o QA de acordo; registrada pelo orquestrador.
- **O que aconteceu:** o PRD pede fonte anotada para todo intervalo, mas não diz o que fazer quando páginas diferentes dão números diferentes nem quando a página dá uma faixa.
- **Decisão:**
  1. Cada linha de `intervals.json` vem de uma página só, com o trecho lido e a data. Números de páginas diferentes não se misturam.
  2. Só entra recomendação geral, nunca presa a um modelo de veículo.
  3. Páginas aceitas: fabricante de componente ou de lubrificante, entidade do setor e imprensa técnica ou automotiva (BAS-02). Blog de loja ou de oficina, sozinho, não basta.
  4. Quando a página dá uma faixa, entra o menor valor, e a faixa inteira fica no relatório do sistema. São 7 linhas: filtro de óleo, filtro de combustível, correia dentada, vela, óleo do diferencial, graxa do cardan e mangueira do radiador.
  5. Para fluido e peça, o número é intervalo de troca; para serviço, é periodicidade.
- **Motivo:** fato conferido ou fato fora. O menor valor da faixa é o lado prudente e continua sendo um número que a página traz.
- **Aberto para o responsável:** confirmar a regra do menor valor ou escolher outra.

## D-046. Fator de uso severo fica nulo (C2b; BAS-01)

- **Data:** 01/12/2026. **Decidido por:** agente da C2b, depois da reprovação do QA; registrada pelo orquestrador.
- **O que aconteceu:** a primeira entrega trazia o fator 0,50 para todo intervalo. As seis páginas lidas sustentam a metade do prazo só para óleo do motor, filtro de óleo e filtro de ar, e o app aplica o fator a todos os intervalos.
- **Decisão:** o fator fica nulo na baseline. A proposta de 0,50, com as fontes, fica em `packages/content/reports/estrutura.md`.
- **Motivo:** fato conferido ou fato fora; ninguém inventa intervalo.
- **Aberto para o responsável:** adotar 0,50 com as fontes do relatório ou manter nulo.

## D-047. Inspeções da baseline: fonte e marcação de segurança (C2b; BAS-01, BAS-08, CHK-05)

- **Data:** 01/12/2026. **Decidido por:** agente da C2b, com o QA de acordo; registrada pelo orquestrador.
- **Decisão:**
  1. A página sustenta o que conferir; o momento vem do checklist. Páginas aceitas: fabricante, órgão público, entidade do setor e imprensa técnica ou automotiva.
  2. Nenhum número e nenhuma marca no texto da inspeção.
  3. Uma linha tem segurança verdadeiro quando o tema é um dos de BAS-08 (segue o item ou o componente) ou quando trata da fixação de algo preso ao carro (CHK-05).
  4. A linha padrão da ficha de pneu tem segurança verdadeiro; as outras linhas padrão, não.
- **Motivo:** BAS-08 lista os temas de segurança e CHK-05 trata do que vai preso ao carro; os dois juntos cobrem o que pode ferir alguém.
- **Aberto para o responsável:** a segurança por fixação além dos temas de BAS-08; a linha padrão de pneu com segurança; os pivôs da suspensão, que ficaram sem a marca porque BAS-08 não os lista. Tudo isso entra na aprovação dos itens de segurança, na C5.

## D-048. Onde fica a fonte de terrenos e ocorrências, e a forma dos textos da baseline (C2b; BAS-01, CHK-11, DSG-07)

- **Data:** 01/12/2026. **Decidido por:** agente da C2b e orquestrador, com o QA de acordo.
- **Decisão:**
  1. Os esquemas de `terrains.json` e `occurrences.json` não têm campo de fonte. A página e o trecho de cada inspeção de saída e de volta ficam só nos relatórios de sistema.
  2. Toda inspeção de linha com segurança verdadeiro (de item, padrão, de saída por terreno e de volta por ocorrência) e toda pergunta de coerência estão em texto neutro, sem primeira pessoa, no molde do `doc/DESIGN.md`, 11.2. Um teste do `pnpm check` confere.
  3. As inspeções de linha sem segurança ficam na voz do carro (CHK-11). Nenhuma depende de gênero, por isso nenhuma chave precisou das três formas de apelido.
  4. `packages/texts` ganhou `tsconfig.json` e o script de conferência de tipos, além do arquivo e do teste. Carregador, tipo e API são da B5.
- **Motivo:** o `doc/DESIGN.md` (11.1 e 11.2) pede texto neutro em item de segurança e em aviso da interface, e a spec, seção 10, só dá voz a lembrete e checklist. A primeira entrega trazia esses textos na voz do carro; o orquestrador devolveu antes de integrar.
- **Aberto para o responsável:** o `doc/DESIGN.md`, 11.1, cita a voz do checklist no cartão "Na trilha" e na frase do resumo. Se as instruções de inspeção sem segurança também tiverem de ser neutras, a troca é só de texto, em `packages/texts/baseline.json`.

## D-049. Medição da B3a no Cloud Run: o agente instala a ferramenta, cria o projeto e liga a cobrança (B3a; PLT-10)

- **Data:** 01/12/2026. **Decidido por:** Rodrigo, responsável pelo produto.
- **O que aconteceu:** a medição da hospedagem da prova B3a pede um projeto no Google Cloud. A autorização anterior deixava com o responsável a instalação da Google Cloud CLI, o login e a criação do projeto. Perguntado pelo ID do projeto, ele respondeu que um agente precisa criar o projeto.
- **Decisão:** o agente da B3a instala a Google Cloud CLI de fonte oficial, aceitando a licença do instalador em nome do responsável, cria um projeto só para a prova e liga nele a conta de cobrança que o responsável já tem. O login é do responsável, no navegador.
- **Limites:** o agente para e avisa se houver mais de uma conta de cobrança ou nenhuma, se aparecer termo novo, cadastro de pagamento ou verificação, ou se o Windows pedir elevação. Sobe um serviço só, na região de São Paulo, por no máximo 4 horas, e apagar o serviço é sempre o último passo, conferido com a listagem vazia. O projeto fica criado e vazio; apagá-lo é decisão do responsável. O ID do projeto, o e-mail da conta e o número da conta de cobrança ficam fora do repositório, que é público (D-006).
- **Alternativas apresentadas:** o agente cria o projeto e o responsável liga a cobrança; o responsável instala a ferramenta e o agente só cria o projeto; adiar a medição e deixar a hospedagem como medição pendente.
- **Números D-045 a D-048:** reservados à C2b (D-044). Por isso esta decisão é a D-049.

## D-050. Protótipo escolhido: o 3, "O carro" (D2a, D2b; DSG-12, DSG-13)

- **Data:** 01/12/2026. **Decidido por:** Rodrigo, responsável pelo produto.
- **O que aconteceu:** a Cinema entregou os 5 protótipos navegáveis em `doc/prototipos/`, sobre a identidade 01 (D-041), e o QA aprovou a entrega contra o pedido. A escolha é do responsável.
- **Decisão:** o app segue o protótipo 3, "O carro" (`doc/prototipos/p3-o-carro.html` e a pasta `doc/prototipos/p3/`), como está, sem ajustes e sem misturar ideias dos outros quatro. A Cinema escreve `doc/DESIGN.md` a partir dele (D2b), e o responsável aprova o documento.
- **Alternativas apresentadas:** os outros quatro protótipos (Painel, Diário, Conversa e Trilha); fechar o 3 com ajustes. A Cinema recomendava, em página separada, o 1, "Painel", com o 3 como segunda opção.
- **Efeito:** o ponto de parada da escolha do protótipo está liberado. Os outros quatro protótipos continuam em `doc/prototipos/`, sem uso.

## D-051. Medição no Cloud Run adiada da B3a para a B4 (B3a, B4; PLT-10, PLT-02)

- **Data:** 01/12/2026. **Decidido por:** Rodrigo, responsável pelo produto.
- **O que aconteceu:** com a autorização da D-049, o agente da B3a instalou a Google Cloud CLI e o responsável fez o login. A conta tem duas contas de cobrança, as duas fechadas. Sem conta de cobrança aberta o Cloud Run não publica serviço, e reabrir ou criar uma pede forma de pagamento e aceite de termos, que são do responsável. Nada foi criado na nuvem: nenhum projeto, nenhuma API ativada, nenhum custo.
- **Decisão:** a medição no Cloud Run sai da B3a e passa para a B4, que já tem ponto de parada de conta e pagamento no Cloud Run. A B3a fecha com a prova local e com a medição local, e a proposta de hospedagem entra com a parte do Cloud Run marcada como medição pendente.
- **Alternativas apresentadas:** o responsável reabrir ou criar a conta de cobrança agora e a medição seguir na B3a; fazer o login com outra conta do Google que tenha cobrança aberta.
- **Efeito:** o resultado da prova técnica (ponto de parada 8) chega ao responsável sem número medido no Cloud Run para a sincronização; esse número vem com a B4. A montagem da medição fica no ramo da prova, pronta e nunca publicada. A Google Cloud CLI e o login do responsável ficam na máquina. A parte da D-049 que autoriza criar o projeto e ligar a cobrança não foi usada; a B4 pede autorização de novo antes de criar qualquer coisa.

## D-052. Os 12 pontos do `doc/DESIGN.md` (D2b; DSG-12, DSG-13, PLT-13, PLT-15, GAR-05)

- **Data:** 01/12/2026. **Decidido por:** Rodrigo, responsável pelo produto.
- **O que aconteceu:** a Cinema escreveu `doc/DESIGN.md` a partir do protótipo 3 (D-050), o QA aprovou, e o documento trouxe 12 pontos que a identidade e o protótipo não resolviam juntos, cada um com opções e uma recomendação. Dois deles tocavam a spec: as abas (seção 7) e a voz do carro na tela inicial (seção 10).
- **Decisão:** a recomendação da Cinema nos 12 pontos.
  1. Abas: a barra do protótipo 3, com cinco posições: Carro (que é a tela inicial), Histórico, Lançar, Viagens e Conta. A ficha, os upgrades, o mapa elétrico, a calibragem e as oficinas abrem a partir do Carro. A Conta é tela inteira. O rótulo é "Viagens".
  2. Cores de estado no modo claro: escurecer só os tons abaixo de 7:1 (`#754500`, `#185b31`, `#4b5058` e `#902f05` para o laranja de ação usado como texto). O grafite sobre laranja-sinal (6,25:1) fica como está, só em texto grande e curto.
  3. Borda dos campos: cor própria, `#908978` no claro e `#717987` no escuro.
  4. Contorno do ícone no modo escuro: `#676d74`.
  5. Sombras: só no pino, no botão Lançar e na folha.
  6. Letra condensada (75%): só nos pinos e nas etiquetas.
  7. O carro com letra grande: a partir de 130%, pontos numerados no desenho e a lista "Peças do carro" logo abaixo.
  8. Barra com letra grande: o rótulo cresce até 130%; o nome inteiro fica para o leitor de tela.
  9. Sete zonas no desenho e mais de 20 componentes: cada componente pertence a uma zona, o pino mostra o pior estado da zona e a folha da zona lista os componentes dela. Componente sem zona aparece em "O que vence" e no histórico. O mapa de componente para zona é conteúdo de `packages/content`; o orquestrador escolhe a tarefa que o escreve.
  10. Desenho: a picape genérica para todos na versão 1. A zona "Caçamba" tem o rótulo "Traseira" nos textos.
  11. Voz na tela inicial: o balão é a voz de um lembrete. Só aparece com item vencido ou vencendo e só fala disso; sem nada vencendo, não há balão.
  12. Confirmados o botão principal em grafite com fio laranja no modo claro e o que o documento acrescentou ao protótipo: estados dos componentes, comportamento em 200%, respiro e tamanhos mínimos do logotipo.
- **Alternativas apresentadas:** no ponto 1, seis posições, ou as cinco abas da spec com o Lançar flutuando; no ponto 10, perguntar a carroceria no cadastro e ter um segundo desenho, de jipe; no ponto 11, balão sempre, ou nenhum balão na tela inicial; nos outros nove, ver um a um as opções que o documento lista.
- **Efeito:** por decisão do responsável, a seção 7 da spec (mapa do app) e, no split, o texto da B5 e a linha de navegação da tabela de riscos passam a citar a barra do protótipo 3. O ponto 11 cabe no que a seção 10 da spec já diz (voz só em lembrete e checklist), e ela não muda. A Cinema troca a seção 14 do documento pelo registro destas decisões; o documento entra no ramo principal depois do aceite final do responsável.

## D-053. B4 em duas fases: a parte local agora, a nuvem depois (B4; PLT-02, PLT-05)

- **Data:** 01/12/2026. **Decidido por:** responsável, por pergunta do orquestrador.
- **O que aconteceu:** com a B3a e a B3b integradas, a B4 ficou liberada pelas tarefas anteriores. A parte da nuvem continua presa ao ponto de parada 6: a conta do Google Cloud do responsável não tem conta de cobrança aberta (D-051), e login, pagamento e aceite de contrato são dele.
- **Decisão:** a B4 começa pela parte local e para antes de qualquer coisa na nuvem.
  1. Fase 1: o arquivo Android instalável por build local, instalado num emulador da tarefa; a imagem do serviço que vai para o Cloud Run, montada e testada no Docker desta máquina; os comandos de publicação escritos e conferidos com a documentação oficial, sem rodar. Nenhum comando que crie, altere ou leia a conta do Google Cloud.
  2. A chave de assinatura definitiva do Android não é gerada na fase 1: é segredo e ação sem volta. O agente usa chave de teste descartável, fora do repositório, e propõe como a definitiva nasce e onde fica guardada. Quem decide é o responsável.
  3. Fase 2: publicar no Cloud Run, abrir no endereço `run.app` e fazer a medição herdada da B3a. Só começa com conta de cobrança aberta e nova autorização do responsável, que antes recebe a lista do que será criado na nuvem e o custo esperado.
  4. O QA confere a fase 1 como entrega parcial. A aprovação final e o commit único da tarefa só vêm depois da fase 2. A faixa de decisões da B4 é de D-054 a D-058.
- **Motivo:** a parte local não depende da nuvem nem custa nada, e adianta o que a B5 vai usar (o build do Android). O que pede conta, pagamento ou aceite continua parado, como manda o `CLAUDE.md`.
- **Alternativas apresentadas:** esperar a conta de cobrança para começar a tarefa inteira; conferir uma conta de cobrança já aberta e delegar a tarefa inteira.

## D-054. Comandos de build: arquivo Android, web e imagem do serviço web (B4; PLT-02)

- **Data:** 01/12/2026. **Decidido por:** agente da B4. O identificador do app Android foi decidido pelo responsável.
- **Estado:** FASE 1 DA B4 (parte local). Tudo aqui foi rodado nesta máquina. Nada foi publicado na nuvem (D-058).
- **Decisão:** três comandos na raiz do repositório, cada um com o roteiro na pasta de quem ele monta.
  1. `pnpm build:android` monta o arquivo Android instalável, por build local, sem loja. Com `--abi x86_64` (ou outros nomes, separados por vírgula) monta só as arquiteturas pedidas; sem a opção, as quatro do projeto gerado. O arquivo sai em `apps/mobile/dist/android/diariodabruta-<versão>.apk`.
  2. `pnpm build:web` exporta o app para a web, como arquivos prontos, em `apps/mobile/dist/web`.
  3. `pnpm build:image` monta a imagem do serviço web com o Docker da máquina, com o nome `diariodabruta-web:local`; `--tag` troca o nome (D-056, D-057).
- **O que a máquina precisa ter:** Node na versão do `.nvmrc` e o pnpm que o `package.json` da raiz fixa. Para o Android: o SDK do Android, apontado por `ANDROID_HOME`, e o JDK 17, apontado por `JAVA_HOME` (ou por `DDB_JAVA_HOME`, quando o `JAVA_HOME` da máquina é de outra versão). Para a imagem: o Docker. O build do Android usou o que já estava instalado: ferramentas de build 37.0.0, plataforma 37, NDK 27.1.12297006 e Gradle 9.4.1. Nenhum componente foi baixado com aceite de licença.
- **Como o comando do Android funciona:** gera a pasta `android/` a partir da configuração do app (`expo prebuild`, sempre do zero), monta o pacote de lançamento com o Gradle, troca a assinatura provisória do projeto gerado pela da chave informada e só entrega o arquivo depois de conferir quatro coisas: o único certificado da assinatura é o da chave informada; o pacote está alinhado, com página de 16 KiB para as bibliotecas nativas; o app não libera tráfego sem criptografia e não pode ser depurado; o identificador do pacote é o da configuração. Se uma conferência falha, o arquivo é apagado e o comando termina com erro. A chave de assinatura mora fora do repositório e chega por três variáveis de ambiente, `DDB_ANDROID_KEYSTORE` (caminho do arquivo), `DDB_ANDROID_KEY_ALIAS` (nome da chave) e `DDB_ANDROID_KEYSTORE_PASSWORD` (senha do arquivo e da chave). A senha nunca vai por argumento nem aparece na saída. O comando recusa chave que esteja dentro do repositório (D-055).
- **Identificador e versão:** o identificador definitivo do app Android é `br.com.diariodabruta.app`, decidido pelo responsável em 01/12/2026, e está em `apps/mobile/app.json`. A versão do app (`0.0.0`) também vem desse arquivo. A configuração definitiva não leva `usesCleartextTraffic`.
- **Pastas geradas, todas fora do git:** `apps/mobile/android/`, `apps/mobile/dist/` e `apps/mobile/.expo/`.
- **O que sobe e o que é prova:** sobem os três comandos, a configuração do app, a imagem e o servidor do serviço web e a definição do serviço. O app e a página usados para provar são descartáveis e ficam no último commit do ramo, que não integra (D-030): a tela da prova B3b, com o identificador de teste `test.diariodabruta.provab4`, e uma página pública de prova em `/prova/`. No ramo principal, só com a parte que sobe, os comandos existem mas não têm app para montar até a B5 entregar a casca do app.
- **O que foi medido (app de prova, chave de teste descartável, apagada no fim):**
  1. `pnpm build:android --abi x86_64`: 283 s, dos quais 4 min 38 s de Gradle; arquivo de 29.281.521 bytes.
  2. `pnpm build:android`, com as quatro arquiteturas (`arm64-v8a`, `armeabi-v7a`, `x86`, `x86_64`): 298 s, dos quais 4 min 52 s de Gradle; arquivo de 93.105.607 bytes.
  3. Os dois arquivos: assinatura nos esquemas v2 e v3, um signatário só, alinhados, versão mínima do Android 7.0 (API 24), versão alvo API 36.
  4. Os dois arquivos, num emulador criado para a prova (`ddb-b4`, Android 16, API 36, x86_64, da imagem de sistema já instalada): instalam, abrem, mostram a plataforma `android` e o banco local cifrado, gravam uma nota, e a nota continua lá depois de fechar o app à força e abrir de novo. O sistema confirma que o app instalado não pode ser depurado e não libera tráfego sem criptografia. Abertura a frio do arquivo de `x86_64`, três vezes: 677, 756 e 902 ms. O emulador foi apagado no fim e a pasta de dados dele não existe mais.
  5. Recusas conferidas: sem as variáveis da chave; chave dentro do repositório; senha errada; nome de arquitetura inválido. Em todas o comando para antes de montar.
- **O que a prova achou e as tarefas seguintes precisam saber:**
  1. O projeto gerado pelo Expo pede permissões que o app de prova não usa: além de `INTERNET` e `VIBRATE`, `READ_EXTERNAL_STORAGE` e `WRITE_EXTERNAL_STORAGE` (até a API 32), `SYSTEM_ALERT_WINDOW`, `USE_BIOMETRIC` e `USE_FINGERPRINT`. A lista definitiva depende das telas do app e não foi decidida aqui; quem montar a casca do app (B5) fecha a lista na configuração do app. Achado do QA, no aparelho da prova: o app instalado sai com a cópia de segurança automática do Android ligada (`ALLOW_BACKUP`), que pode copiar os dados do app para a nuvem do usuário. É o padrão do Expo quando a configuração do app não diz nada (`android.allowBackup`). Ligada ou desligada, a escolha também é da B5 e não foi feita aqui.
  2. O projeto gerado sai sempre com o número interno de versão (`versionCode`) 1. A regra de como esse número cresce a cada versão não está nos documentos e fica em aberto para a tarefa que cuidar da marca de versão.
  3. As ferramentas de assinatura mudam o texto da saída de uma versão para outra; a conferência do certificado lê a impressão digital, não a frase.
  4. O arquivo com as quatro arquiteturas tem 93 MB. Um arquivo só com a arquitetura dos aparelhos de verdade (`--abi arm64-v8a`) não foi montado nem medido.
- **O que não foi feito:** instalar num aparelho de verdade. O "pronto quando" da tarefa pede isso; nesta fase a prova é no emulador.
- **Motivo:** o split pede build local, sem loja, com os comandos documentados e nenhuma chave em arquivo versionado. Conferir o arquivo dentro do próprio comando evita entregar por engano um pacote assinado com a chave provisória, que é pública.
- **Alternativas:** o serviço de build do Expo na nuvem (pede conta e sai do "build local"); guardar a pasta `android/` no git (o projeto gerado passa a ser mantido à mão e diverge da configuração); configurar a assinatura dentro do projeto gerado, por extensão de configuração (mais código para o mesmo efeito, e a senha passaria pelo Gradle).

## D-055. Chave de assinatura definitiva do Android: proposta de como nasce, onde fica e quem guarda (B4; PLT-02)

- **Data:** 01/12/2026. **Decidido por:** agente da B4 propõe; quem decide é o responsável. NENHUMA CHAVE DEFINITIVA FOI GERADA.
- **O que está em jogo, pela documentação oficial do Android (developer.android.com/studio/publish/app-signing, lida em 01/12/2026):** o Android só atualiza um app instalado se a versão nova vier assinada com o mesmo certificado; com outro certificado, o app novo precisa de outro identificador e é instalado como um app diferente. Fora do serviço de assinatura do Google Play, quem perde a chave perde a possibilidade de atualizar o app, e uma chave gerada não pode ser gerada de novo. A validade recomendada é de 25 anos ou mais, e, para publicar no Google Play, a validade tem de terminar depois de 22 de outubro de 2033. A documentação manda guardar o arquivo da chave em lugar seguro e não entregar a chave nem as senhas a ninguém.
- **Proposta:**
  1. **Quem gera e quando:** o responsável, na máquina dele, sem agente olhando a senha. A chave precisa existir antes de o primeiro arquivo Android ir para alguém de fora (o teste fechado): quem instalar um arquivo assinado com uma chave só recebe atualização assinada com a mesma. Até lá, todo build de desenvolvimento usa chave de teste descartável e o identificador de teste.
  2. **Como nasce:** com o comando que a documentação oficial mostra (developer.android.com/build/building-cmdline), trocando só o nome do arquivo e o da chave: `keytool -genkey -v -keystore <pasta fora do repositório>\diariodabruta.p12 -keyalg RSA -keysize 2048 -validity 10000 -alias diariodabruta`. O comando pergunta a senha e os dados do titular. Com o `keytool` do JDK 17 desta máquina, o mesmo comando gerou, num ensaio com chave descartável já apagada, um arquivo do tipo PKCS12, com chave RSA de 2048 bits e validade até abril de 2054, que atende às duas exigências de validade acima. `pnpm build:android` usa uma senha só, para o arquivo e para a chave.
  3. **Onde fica:** fora de qualquer repositório e de qualquer pasta que um agente leia. A senha, no gerenciador de senhas do responsável. Pelo menos uma cópia do arquivo fora da máquina e fora da internet, guardada por ele. A documentação oficial só diz "lugar seguro"; o lugar concreto é escolha do responsável.
  4. **Quem guarda:** só o responsável. Agente nenhum recebe o arquivo nem a senha. Para montar a versão que vai para fora, o responsável define as três variáveis de ambiente na sessão dele e roda `pnpm build:android`; a senha não aparece em comando, saída, registro nem conversa.
  5. **O que o repositório garante:** arquivos de chave não entram no git (`.gitignore`) nem no contexto da imagem (`Dockerfile.dockerignore`), e o comando de build recusa chave dentro do repositório.
- **Decisão que fica para a 1.0.0 e que convém o responsável conhecer antes de gerar a chave:** pela mesma página oficial, publicar pela primeira vez no Google Play obriga a configurar o serviço de assinatura do Google Play. Lá há dois caminhos. No primeiro, o Google gera a chave que assina o que chega aos usuários e a chave do responsável vira só a "chave de envio"; nesse caso o app baixado da loja tem assinatura diferente da dos arquivos distribuídos por fora, e quem instalou por fora teria de reinstalar. No segundo, o responsável entrega ao Google a chave que já usa; a página recomenda esse caminho para quem quer a mesma chave em mais de uma loja, e avisa que, depois de configurado, não se consegue de volta uma cópia da chave que está com o Google.
- **Alternativas:** um agente gerar a chave (a senha passaria por uma conversa, o que o `CLAUDE.md` proíbe); guardar a chave cifrada no repositório (o repositório é público, D-006, e a senha vira o único segredo); adiar a chave até a loja (os aparelhos do teste fechado teriam de reinstalar o app).

## D-056. Serviço web: a imagem e o servidor que entregam o app web e as páginas públicas (B4; PLT-02, PLT-05)

- **Data:** 01/12/2026. **Decidido por:** agente da B4.
- **Decisão:**
  1. **Uma imagem só, com arquivos prontos.** A imagem é montada em duas etapas a partir de `node:24.19.0-bookworm-slim`, fixada por versão e por resumo: a primeira instala as dependências exatamente como estão no `pnpm-lock.yaml`, exporta o app para a web e junta a exportação com as páginas públicas de `apps/public/pages`; a segunda leva só o servidor e a pasta do site. Nada de `node_modules` na imagem final. A imagem sai para `linux/amd64`, roda com o usuário sem privilégio `node` e não leva segredo: o contexto do build começa fechado e abre só o que o build usa (`apps/public/Dockerfile.dockerignore`).
  2. **Páginas públicas:** cada arquivo de `apps/public/pages` é servido no mesmo caminho em que está na pasta. Uma página pública nunca toma o lugar de um arquivo do app: se os caminhos batem, a montagem para.
  3. **Servidor próprio, sem dependência** (`apps/public/src/server.ts`): só leitura (`GET` e `HEAD`), só de dentro da pasta do site; tipo de conteúdo certo para cada arquivo, inclusive `.wasm` (D-036); endereço que não é arquivo nem tem cara de arquivo devolve a página do app, para as rotas do app funcionarem; arquivo que não existe responde 404; pasta sem a barra no fim redireciona (308).
  4. **Guarda no navegador:** as pastas da exportação em que o nome do arquivo muda quando o conteúdo muda podem ser guardadas por um ano; todo o resto é conferido a cada visita, com resposta 304 quando não mudou.
  5. **Compressão pronta de antemão:** a montagem deixa a versão `br` e a `gzip` de cada arquivo de texto com 1 KiB ou mais, e o servidor entrega a que o navegador aceita. A documentação do Cloud Run lida não diz que a plataforma comprime as respostas; o serviço não depende disso.
  6. **Cabeçalhos de segurança:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer` e `Strict-Transport-Security` de um ano.
  7. **Registro:** o servidor não escreve nenhum endereço pedido no registro. Ele só registra que subiu e que está desligando.
  8. **Contrato do Cloud Run** (cloud.google.com/run/docs, lido em 01/12/2026): o contêiner ouve em todos os endereços, na porta que a plataforma informa em `PORT` (8080 por padrão); não faz HTTPS, que é da plataforma; não grava em disco; ao receber o aviso de desligamento (SIGTERM), termina o que está atendendo e sai.
- **O que foi medido nesta máquina (imagem `ddb-b4-web:prova`, com o app e a página de prova; conferência automática com 48 itens, todos certos):**
  1. A imagem: `linux/amd64`, usuário `node`, 357.274.733 bytes segundo o Docker e 90.638.423 bytes comprimida. Dentro dela, só o servidor e a pasta do site (137 arquivos, 18 MB, já com as versões comprimidas).
  2. O contêiner rodou com disco só de leitura, sem nenhuma capacidade extra, com 512 MiB e 1 CPU, que são os limites da definição do serviço (D-057): primeira resposta 702 ms depois de ligar; 31,83 MiB de memória parado; desligou em 371 ms com código 0 ao receber SIGTERM.
  3. Responde na porta 8080, numa porta diferente informada em `PORT` (9090) e na 8080 quando `PORT` não vem.
  4. Num navegador de verdade (Edge, sem janela): o app web abre, mostra a plataforma `web` e o banco local cifrado, grava uma nota e a nota continua lá depois de recarregar; nenhum pedido falhou; a página pública de prova abre em `/prova/`.
  5. O programa do app: 636.705 bytes; 147.459 em `br`; 178.487 em `gzip`.
  6. Nenhum endereço pedido aparece no registro do contêiner.
  7. Testes automáticos do servidor e da definição do serviço: 23, em `apps/public/src`, rodados por `pnpm check`.
- **Limites e o que fica para as tarefas seguintes:**
  1. O Cloud Run reserva os caminhos que começam com `/_ah/` e, segundo a documentação, "alguns caminhos terminados em `z`". O app e as páginas públicas não devem usar endereços assim. Visto na fase 2: `/healthz` e `/statusz` são respondidos pela própria plataforma, com um 404 dela, e nem chegam ao serviço nem ao registro de pedidos; `/_ah/health` e `/prova/z` chegaram ao serviço. Só esses quatro foram pedidos.
  2. Não há política de segurança de conteúdo (`Content-Security-Policy`). Ela depende do que o app definitivo carrega (o banco local na web usa WebAssembly e processos em segundo plano, D-037) e fica para quando a casca do app existir (B5).
  3. O app de prova não tem ícone de aba; o navegador pede `/favicon.ico` e recebe 404. O ícone vem com a identidade, na casca do app.
  4. O split pede que código de link público não apareça no registro de acesso do Cloud Run. O servidor não registra endereço, mas o registro de pedidos é da plataforma. Visto na fase 2: **a plataforma grava o endereço inteiro de cada pedido**, com o caminho e a consulta, mais o IP de quem pediu, o navegador e a página de origem, e o projeto guarda isso por 30 dias, que é o padrão. Um pedido de teste com um código no caminho e outro com um código na consulta apareceram os dois, por inteiro, nesse registro. O que vem depois de `#` no endereço não aparece, porque o navegador não envia. Do jeito que o serviço está, portanto, um código de link público posto no caminho ou na consulta fica no registro. Como cumprir o pedido do split não foi decidido aqui e fica para a tarefa dos links públicos, com os caminhos que existem: o código viajar depois do `#` e ser trocado por um pedido que não o leve no endereço; ou tirar do registro os pedidos das páginas de link, com um filtro de exclusão no Cloud Logging, que é configuração do projeto e não foi criada nem testada. O IP no registro é dado pessoal guardado por 30 dias e interessa ao texto de privacidade.
  5. O redirecionamento de HTTP para HTTPS é da plataforma. Visto na fase 2: o pedido sem criptografia recebe 302 para o mesmo endereço em `https`.
  6. Visto na fase 2: pedido que tenta subir de pasta (`/../`, cru ou codificado) não chega ao serviço. A plataforma arruma o caminho e responde 302 para o caminho arrumado, que então cai na página do app. No contêiner local, sem a plataforma na frente, o servidor responde 404.
- **O que foi medido no Cloud Run, na fase 2 (a mesma imagem, publicada em São Paulo, D-057 e D-058):**
  1. A conferência automática, apontada para o endereço `run.app`: 46 itens, todos certos. São os mesmos itens de resposta e de navegador da conferência local, menos os que só existem com o contêiner na mão (porta, memória, desligamento, registro do contêiner), mais o HTTPS e os caminhos reservados.
  2. No Edge, sem janela, pelo endereço público: o app web abre, mostra a plataforma `web` e o banco local cifrado, grava uma nota e a nota continua lá depois de recarregar; nenhum pedido falhou; a página pública de prova abre em `/prova/`. Nenhum login do Google na frente.
  3. Os cabeçalhos de segurança, a guarda no navegador e a compressão chegam ao navegador como o servidor manda: `br` e `gzip` com os mesmos tamanhos medidos na máquina. A plataforma acrescenta `server: Google Frontend`, `alt-svc` e um identificador de rastreio.
  4. Serviço parado e primeiro pedido: 1,06 s até a resposta, medido uma vez, desta máquina. O registro da plataforma mostra 0,86 s entre ligar a instância e o servidor estar ouvindo. Os pedidos seguintes: 0,09 s.
  5. A plataforma desligou a instância 15 minutos depois do último pedido, e o servidor registrou o desligamento. Com isso o mínimo de zero instâncias foi visto funcionando.
- **Motivo:** o PRD pede a web no Cloud Run (PLT-05) e o split pede um serviço só para o app web e as páginas públicas. Arquivos prontos atrás de um servidor pequeno dão uma imagem sem dependência em tempo de execução, que liga rápido e pode ficar com zero instâncias quando ninguém usa.
- **Alternativas:** um servidor web pronto, como nginx ou Caddy (mais uma imagem base para acompanhar e a mesma configuração de rotas, guarda e cabeçalhos para escrever; o Node já é a ferramenta do repositório); um pacote de servidor de arquivos do npm (dependência nova para o que cabe em um arquivo); hospedagem de arquivos estáticos fora do Cloud Run (o PRD pede Cloud Run); montar a imagem na nuvem (mais um serviço pago e com acesso ao código; o build local basta).

## D-057. Serviço web no Cloud Run: definição do serviço e comandos de publicação, rodados na fase 2 (B4; PLT-02, PLT-05)

- **Data:** 01/12/2026. **Decidido por:** agente da B4. Região, teto de instâncias, projeto e conta de cobrança são do responsável (D-058).
- **Estado:** COMANDOS RODADOS NA FASE 2, em 01/12/2026, com a autorização do responsável (D-058). Na fase 1 cada comando do `gcloud` abaixo foi conferido contra a ajuda da própria ferramenta (`--help`, versão 594.0.1) e contra a documentação oficial (cloud.google.com/run/docs e cloud.google.com/artifact-registry/docs, lidas em 01/12/2026). Na fase 2 os passos 2 a 10 foram rodados nessa ordem, com o login do responsável, que é o dono do projeto, e todos terminaram sem erro. Os comandos para desfazer não foram rodados.
- **Decisão, a definição do serviço (`apps/public/service.yaml`):** serviço `diariodabruta-web`; aberto à internet, sem login do Google na frente; nenhuma instância ligada quando ninguém usa (mínimo 0); cobrança por pedido; 1 CPU, 512 MiB, 80 pedidos por instância e 300 s por pedido, que são os padrões documentados do Cloud Run, escritos no arquivo para não dependerem de padrão que mude; porta 8080; conta de serviço própria, sem permissão nenhuma. O arquivo versionado não leva projeto, conta nem imagem. Três valores entram por parâmetro a cada publicação e o arquivo preenchido sai fora do git, em `apps/public/dist/service.yaml`: a imagem, que tem de vir fixada pelo resumo (`@sha256:`), a conta de serviço e o teto de instâncias. O teto não tem padrão: é também o teto de gasto, e os documentos não dão esse número.
- **Comandos de publicação, na ordem.** `PROJETO`, `REGIAO`, `CONTA_DE_COBRANCA`, `VERSAO`, `RESUMO`, `CONTA_DE_SERVICO` e `TETO` são valores de quem publica; nenhum deles é escrito em arquivo versionado. O projeto vai em todo comando que o aceita (`--project`), para a configuração da ferramenta na máquina não ser alterada.
  1. Só o responsável, uma vez: abrir a conta de cobrança no painel do Google Cloud (forma de pagamento e aceite de termos). Não há comando para isso aqui.
  2. Criar o projeto e ligar a cobrança: `gcloud projects create PROJETO --name="Diario da Bruta"` e `gcloud billing projects link PROJETO --billing-account=CONTA_DE_COBRANCA`. Na fase 2 o nome usado foi "Diario da Bruta Web".
  3. Ativar os dois serviços usados: `gcloud services enable run.googleapis.com artifactregistry.googleapis.com --project=PROJETO`. Este passo cria coisas que ninguém pediu; estão em "O que a fase 2 mostrou", item 1.
  4. Criar o registro de imagens: `gcloud artifacts repositories create diariodabruta --repository-format=docker --location=REGIAO --project=PROJETO`.
  5. Criar a conta do serviço, sem dar nenhuma permissão a ela: `gcloud iam service-accounts create diariodabruta-web --display-name="Servico web" --project=PROJETO`. O comando devolve o e-mail da conta, que é o `CONTA_DE_SERVICO` dos passos seguintes.
  6. Deixar o Docker da máquina entrar no registro: `gcloud auth configure-docker REGIAO-docker.pkg.dev`. Este comando acrescenta uma linha ao arquivo de configuração do Docker do usuário. A linha manda o Docker chamar um programa que vem com o `gcloud` (`docker-credential-gcloud`); o envio do passo 7 só funciona se a pasta `bin` do `gcloud` estiver no `PATH` de quem roda o `docker push`. Nesta máquina ela não está no `PATH` do sistema, o próprio comando avisa disso, e ela foi posta no `PATH` só da sessão que fez o envio.
  7. Montar e enviar a imagem: `pnpm build:image --tag REGIAO-docker.pkg.dev/PROJETO/diariodabruta/web:VERSAO` e `docker push REGIAO-docker.pkg.dev/PROJETO/diariodabruta/web:VERSAO`. O envio mostra o resumo da imagem (`sha256:` e 64 dígitos), que é o `RESUMO`.
  8. Preencher a definição: `pnpm --filter @diariodabruta/public run service --image REGIAO-docker.pkg.dev/PROJETO/diariodabruta/web@RESUMO --service-account CONTA_DE_SERVICO --max-instances TETO`.
  9. Conferir sem aplicar e depois publicar: `gcloud run services replace apps/public/dist/service.yaml --region=REGIAO --project=PROJETO --dry-run` e o mesmo comando sem `--dry-run`.
  10. Ler o endereço `run.app` do serviço: `gcloud run services describe diariodabruta-web --region=REGIAO --project=PROJETO --format=yaml` (campo `status.url`).
- **Comandos para desfazer:** `gcloud run services delete diariodabruta-web --region=REGIAO --project=PROJETO`; `gcloud artifacts repositories delete diariodabruta --location=REGIAO --project=PROJETO`; `gcloud iam service-accounts delete CONTA_DE_SERVICO --project=PROJETO`. Apagar o projeto inteiro é ação sem volta e é do responsável.
- **Permissões de quem publica, pela documentação:** publicar pede o papel de desenvolvedor do Cloud Run, o de usuário da conta de serviço sobre a conta do serviço e o de leitor do registro de imagens; enviar imagem pede o de escritor do registro; ativar serviços pede o de administrador de uso de serviços; deixar o serviço aberto sem login pede o de administrador do Cloud Run.
- **O que a documentação lida não tinha fechado, e a resposta da fase 2:**
  1. Se a conta permite serviço aberto sem login do Google (`run.googleapis.com/invoker-iam-disabled`), dúvida que também está na D-034: permite. A plataforma aceitou a anotação e o serviço responde a quem não tem login nenhum. O serviço da medição (D-058) foi aberto pelo outro caminho, dando o papel de quem chama a `allUsers`, e também funcionou; nesse caminho os pedidos feitos nos primeiros segundos depois do comando ainda receberam 401 da plataforma.
  2. Se `gcloud run services replace` aceita a definição do jeito que está escrita: aceita, com `--dry-run` e de verdade, sem mudar nenhum campo do arquivo. A publicação levou 12 s.
  3. Os papéis mínimos para criar o registro de imagens e a conta de serviço: não foram testados, porque tudo rodou com o login do dono do projeto. Se apagar o registro apaga as imagens dele também não foi testado: nada foi apagado.
  4. Como o registro de pedidos da plataforma aparece e o que ele guarda: está na D-056, limite 4.
- **O que a fase 2 mostrou e a documentação lida não dizia:**
  1. **O que aparece sem ninguém pedir.** Logo depois de criado, o projeto tinha 23 serviços do Google ligados, um deles ligado pelo próprio `gcloud projects create`. O passo 3 pede dois e liga quatro: com o Cloud Run vêm o Pub/Sub e o Container Registry. Ficaram 27. Ao ativar o Cloud Run, o Google cria sozinho uma segunda conta de serviço, a "conta padrão do Compute", e dá a ela o papel de editor do projeto inteiro. O serviço web não usa essa conta: ele roda com a conta criada no passo 5, que não tem papel nenhum, e isso foi conferido na lista de papéis do projeto. Mas um serviço publicado sem dizer a conta roda com a padrão, com poder de editor. Tirar esse papel da conta padrão é uma mudança de permissão que ninguém autorizou e não foi feita; fica como recomendação para o projeto definitivo.
  2. **O que o registro de imagens guarda.** O envio do passo 7 levou 17 s e deixou três itens: a imagem (91.131.050 bytes), um atestado de como ela foi montada, que o Docker gera sozinho (1.721 bytes), e o índice que aponta para os dois. O `RESUMO` que o envio mostra, e que vai para a definição, é o do índice. O registro ficou com 91 MB.
  3. **Dois endereços.** O serviço ganha dois endereços `run.app`, e os dois respondem. O do campo `status.url` tem um código sorteado no meio e é o que se passa adiante. O outro leva o número do projeto no nome, e por isso não é escrito em lugar nenhum.
  4. **O que a plataforma acrescenta à definição.** Uma conferência de partida padrão, que só olha se a porta 8080 abriu, com até 240 s de espera. O mínimo de zero instâncias não volta escrito na leitura do serviço, por ser o padrão; o teto volta.
  5. **O teto de instâncias** da fase 2 foi 1, por decisão do responsável.
- **Motivo:** definição em arquivo, publicada por `services replace`, deixa no git tudo o que o serviço é, menos o que identifica a conta; o que o serviço roda é sempre uma imagem fixada pelo resumo, montada nesta máquina a partir do `pnpm-lock.yaml`.
- **Alternativas:** `gcloud run deploy` com as opções na linha de comando (a configuração do serviço ficaria num comando, não num arquivo conferido por teste); publicar a partir do código, com a imagem montada na nuvem (mais um serviço pago, D-056); guardar o projeto e a região na configuração do `gcloud` (altera a máquina e esconde de quem lê o comando para onde ele aponta).

## D-058. Fase 2 da B4: o que foi criado na nuvem, o que a medição da sincronização mostrou, quanto custa e o que depende do responsável (B4; PLT-02, PLT-10)

- **Data:** 01/12/2026. **Decidido por:** agente da B4 lista e propõe; quem decide e autoriza é o responsável. A divisão da B4 em duas fases é decisão do responsável, de 01/12/2026.
- **Estado:** FASE 2 FEITA, em 01/12/2026. O responsável abriu a conta de cobrança e autorizou criar o que está na lista abaixo, em São Paulo, com o serviço web limitado a 1 instância e a medição da sincronização ligada por no máximo 6 horas e apagada no fim. O serviço web está publicado e abre no endereço `run.app`. O serviço da medição ficou ligado 3 h 54 min e foi apagado; a listagem depois disso mostra só o serviço web. Os resultados estão em "O que foi criado e o que ficou" e "O que a medição da sincronização mostrou", mais abaixo. O arquivo Android ainda não foi instalado num aparelho de verdade.
- **O que a fase 2 faz:** publica o serviço web com os comandos da D-057, abre o app web e a página de prova no endereço `run.app`, confere o que a D-056 e a D-057 deixaram em aberto, e roda no Cloud Run a medição do serviço de sincronização que a B3a deixou pronta (D-034, D-051). Instalar o arquivo Android num aparelho de verdade também ficou para depois da fase 1.
- **A lista que o responsável autorizou, um a um (escrita antes da fase 2):**
  1. Conta de cobrança aberta, pelo responsável (forma de pagamento e aceite de termos).
  2. Um projeto no Google Cloud, ligado a essa conta de cobrança.
  3. Dois serviços ativados no projeto: Cloud Run e Artifact Registry.
  4. Um registro de imagens (Artifact Registry, formato Docker) com a imagem do serviço web, que mede 90.638.423 bytes comprimida nesta máquina.
  5. Uma conta de serviço sem nenhuma permissão, que é a identidade do serviço web.
  6. O serviço web `diariodabruta-web`, aberto à internet, com zero instância parada.
  7. Só durante a medição: o serviço `ddb-b3a-medicao`, da montagem da B3a (dois contêineres, cada um com 1 CPU e 1 GiB, uma instância sempre ligada, CPU sempre alocada, 3600 s por pedido, imagens trazidas do Docker Hub). Ele é apagado no fim da medição.
  8. Registros dos dois serviços no Cloud Logging, que o Cloud Run grava sozinho.
  9. Na máquina, e não na nuvem: uma linha a mais na configuração do Docker do usuário (D-057, passo 6).
- **Preços, das páginas oficiais lidas em 01/12/2026, em dólares:**
  1. Cloud Run (cloud.google.com/run/pricing). São Paulo (`southamerica-east1`) é região de faixa 2; `us-central1` é de faixa 1. Cobrança por pedido: CPU a 0,0000336 por CPU-segundo em São Paulo (0,000024 na faixa 1), memória a 0,0000035 por GiB-segundo (0,0000025), e 0,40 por milhão de pedidos. Cobrança por instância: CPU a 0,0000216 por CPU-segundo em São Paulo (0,000018), memória a 0,0000024 por GiB-segundo (0,000002). Com mínimo 0, instância parada não é cobrada.
  2. Parte gratuita do Cloud Run, por mês e por conta de cobrança: na cobrança por pedido, 180.000 CPU-segundos, 360.000 GiB-segundos e 2 milhões de pedidos; na cobrança por instância, 240.000 CPU-segundos e 450.000 GiB-segundos. A página diz que a parte gratuita é aplicada como desconto em dinheiro, calculado com os preços da faixa 1.
  3. Artifact Registry: até 0,5 GiB guardado por mês sem custo, por conta de cobrança; depois, 0,10 por GiB por mês.
  4. Cloud Logging: os primeiros 50 GiB por projeto por mês sem custo; depois, 0,50 por GiB.
  5. Dados que saem para a internet (cloud.google.com/vpc/network-pricing, nível Premium): saindo de São Paulo, 0,19 por GiB até 1.024 GiB.
  6. Conta nova do Google Cloud: crédito de 300 dólares por 90 dias, com cartão exigido. As contas de cobrança do responsável já existem e estão fechadas (D-051); se o crédito vale para elas não foi conferido.
- **Contas do agente com esses preços (contas, não medição):**
  1. Serviço web em São Paulo, 1 CPU e 512 MiB, cobrança por pedido. Uma instância ocupada o tempo todo custaria 0,12726 por hora, sem contar pedidos e dados; esse é o gasto máximo de CPU e memória por hora para cada unidade do teto de instâncias. Mil pedidos de 0,1 s custam 0,003935 antes da parte gratuita, que cobre esse uso inteiro. Parado, zero.
  2. Imagem no registro: 90.638.423 bytes, abaixo do 0,5 GiB sem custo. Cada versão nova enviada soma ao que está guardado até alguém apagar as antigas.
  3. Medição da sincronização em São Paulo, 2 CPU e 2 GiB sempre ligados, cobrança por instância: 0,1728 por hora, 1,0368 em 6 horas (o tamanho da sessão longa que a D-034 pede), 4,1472 em 24 horas. Em `us-central1`: 0,144 por hora e 3,456 em 24 horas. Vinte e quatro horas somam 172.800 CPU-segundos e 172.800 GiB-segundos, dentro da parte gratuita do mês se nada mais a usar. A página de preços não foi lida no ponto que diz como dois contêineres na mesma instância são somados; a conta acima soma os dois.
  4. Nenhum custo fixo por ter projeto com cobrança ligada foi encontrado nas páginas lidas; isso é leitura do agente, não frase da página.
- **O que foi criado e o que ficou:**
  1. Ficou: um projeto novo, criado pelo agente com o nome "Diario da Bruta Web" e ligado à conta de cobrança que o responsável abriu. O identificador, o número do projeto, o e-mail da conta e a conta de cobrança não estão em nenhum arquivo versionado. Outro projeto da mesma conta, de nome parecido e mais antigo, não foi tocado.
  2. Ficou: os serviços do Google ligados no projeto, 27 ao todo, dos quais dois pedidos (D-057, item 1 de "O que a fase 2 mostrou").
  3. Ficou: o registro de imagens `diariodabruta`, em São Paulo, com uma imagem do serviço web (91 MB).
  4. Ficou: a conta de serviço do serviço web, sem papel nenhum. E, fora da lista, a conta padrão que o Google cria sozinho, com papel de editor (D-057, mesmo item).
  5. Ficou: o serviço web `diariodabruta-web`, aberto à internet, com no máximo 1 instância e zero parada. Parado, não custa.
  6. Ficou: os registros dos dois serviços no Cloud Logging, guardados por 30 dias.
  7. Ficou, na máquina: a linha na configuração do Docker do usuário.
  8. Apagado: o serviço `ddb-b3a-medicao`. A permissão de acesso aberto que ele tinha saiu com ele.
  9. Apagar o projeto, o registro ou o serviço web é decisão do responsável (D-057, "Como desfazer").
- **O que a medição da sincronização mostrou (D-034, D-051). A montagem da B3a, publicada como ela deixou, em São Paulo, uma instância; o cliente de medição nesta máquina, pela internet:**
  1. **O serviço sobe no Cloud Run do jeito montado.** O Postgres como contêiner ao lado funciona, e o serviço abre a quem não tem login do Google; por cerca de 40 s depois de publicado, a plataforma ainda recusou os pedidos com 401. Eram as duas dúvidas que a D-034 deixou para a nuvem. Uma mudança foi feita na cópia temporária da montagem: a montagem não diz com que conta o serviço roda, e por isso ele rodaria com a conta padrão, que tem papel de editor; na medição ele rodou com a conta sem papel nenhum. A montagem da B3a no ramo dela não foi alterada.
  2. **A plataforma corta toda conexão em 3600 s.** Com sessão de 6 horas, as 3 conexões diretas duraram 3602,5 a 3602,6 s, duas vezes seguidas, e quem fechou foi a plataforma, não a sessão. É o tempo limite de pedido, que a montagem põe no máximo que o Cloud Run aceita. O registro da plataforma mostra esses pedidos com 3601,0 s, e o corte vale igual para a conexão por WebSocket. Na cópia local o corte era o da sessão, em 3599,4 s. Na prática a cadência é a mesma: com o Cloud Run, todo aparelho reconecta de hora em hora, mesmo que a sessão dure mais.
  3. **Dentro de cada conexão, nada se perdeu.** Cada conexão direta recebeu 360 mudanças em 3602 s, uma a cada 10 s, com espera máxima de 10,2 s. O primeiro ponto de controle chegou em 114 a 311 ms.
  4. **Em cada corte, os aparelhos de teste ficaram cerca de 5 s fora.** O aparelho por WebSocket ficou 5,1 e 5,9 s fora; o por HTTP, 4,9 e 5,3 s. Na cópia local era 0 s. Os dois voltaram sozinhos nas duas vezes.
  5. **O que a medição longa não deu.** Ela foi encerrada pelo orquestrador aos 170 minutos, depois de dois cortes, e o resumo que o programa de medição grava no fim não foi gravado. Por isso faltam dois números que a D-034 pede: quantas mudanças cada aparelho de teste viu e se algum pulou mudança, e quanto as conexões diretas esperaram pela mudança seguinte depois de reabrir.
  6. **Conexões ao mesmo tempo.** 50 pedidas: 50 receberam as três mudanças seguintes, com primeiro ponto de controle de mediana 698 ms e máximo de 1022 ms (383 ms de mediana na cópia local). 200 pedidas logo depois: 150 receberam e 50 foram recusadas com 429 (mediana 1313 ms, máximo 2209 ms). 220 pedidas em seguida: todas recusadas com 429. O motivo é o item 7: as conexões do degrau anterior continuavam contando. Os degraus de 200 e 220 numa instância limpa, um de cada vez, não foram refeitos.
  7. **Achado: conexão por HTTP que o aparelho fecha continua ocupando lugar no serviço, por até uma hora.** Quando o cliente fecha uma conexão de sincronização por HTTP, o Cloud Run não avisa o serviço. O serviço continua mandando mudanças para ninguém, e a conexão segue contando no limite de 200 até a plataforma cortar, aos 3600 s. Medido três vezes: as 200 conexões abandonadas do degrau aparecem no registro da plataforma com 3601,0 s cada; um pedido novo por minuto foi recusado com 429 durante 58 minutos e aceito no minuto seguinte ao corte; e quatro jeitos de fechar foram testados um a um. Fechando por HTTP/1.1, por HTTP/2 e pelo cliente de sincronização de verdade em modo HTTP, o pedido só acabou aos 3601 s. **Fechando por WebSocket, o serviço soube na hora:** o pedido acabou aos 34 s, e aos 23 s quando o processo do cliente foi morto sem fechar nada. Aparelho que perde a rede sem fechar nada não foi testado. Na cópia local, sem a plataforma na frente, o lugar era liberado na hora.
  8. **O que o achado muda.** A nota da própria biblioteca de sincronização (`@powersync/common` 2.5.0, a versão da prova) diz que o modo HTTP é o padrão, menos em React Native sem Expo; o app usa Expo. Com o padrão, no Cloud Run, o limite de 200 passa a contar os aparelhos que abriram o app na última hora, e não os que estão com ele aberto. Caminhos, sem decidir: o app pedir WebSocket; baixar o tempo limite de pedido do serviço, o que faz todo aparelho reconectar mais vezes, com cerca de 5 s fora em cada uma; subir o limite de conexões do serviço. Só o primeiro foi medido aqui, e só no cliente de teste.
  9. **Resposta à pergunta da seção 15 da spec:** o serviço auto-hospedado aguenta conexão longa no Cloud Run até 3600 s, que é o teto da plataforma; a volta depois do corte levou cerca de 5 s e foi automática. A condição que apareceu é a do item 7. A escolha da hospedagem continua sendo do responsável (D-034).
- **Custo da fase 2, calculado com os preços acima (a fatura não foi consultada):** o serviço da medição ficou ligado 14.044 s, o que dá 0,67 dólar antes da parte gratuita, que cobre esse uso se nada mais a usou no mês. O serviço web atendeu algumas centenas de pedidos e ficou parado o resto do tempo; a imagem está abaixo do meio gibibyte sem custo; os registros ficam longe dos 50 GiB sem custo. Daqui para a frente, com o serviço web parado, o gasto esperado é zero.
- **O que depende do responsável:**
  1. Manter ou apagar o serviço web, o registro de imagens e o projeto. Enquanto ficam, o endereço `run.app` responde a qualquer pessoa e mostra a tela de prova, que é descartável.
  2. A hospedagem da sincronização (D-034), agora com a medição acima.
  3. O papel de editor da conta padrão do projeto (D-057): tirar é mudança de permissão, não feita.
  4. Como os códigos de link público ficam fora do registro de pedidos (D-056, limite 4).
  5. O teto de instâncias definitivo do serviço web, que é o teto de gasto. Os documentos não dão o número; a fase 2 usou 1.
  6. Instalar o arquivo Android num aparelho de verdade.
  7. A chave de assinatura definitiva do Android (D-055).
- **Motivo:** o `CLAUDE.md` manda parar em pagamento, aceite de contrato e ação sem volta. A lista existe para o responsável autorizar sabendo cada recurso e cada preço, sem número inventado.

## D-059. Identificador definitivo do app Android: `br.com.diariodabruta.app` (B4, B5; PLT-02)

- **Data:** 01/12/2026. **Decidido por:** responsável, por pergunta do orquestrador. Os números D-054 a D-058 são a faixa da B4 (D-053).
- **O que aconteceu:** o agente da B4 avisou, antes de escrever código, que nenhum documento traz o identificador do app Android (o nome de pacote). Ele não aparece para o usuário, mas não muda depois: app instalado com outro identificador não atualiza por cima, e é o mesmo que vai para a loja na 1.0.0.
- **Decisão:** o identificador definitivo do app Android é `br.com.diariodabruta.app`. Ele entra na configuração de build de `apps/mobile` que sobe para o ramo principal. Apps de prova usam identificador de teste, para nunca instalar por cima do app de verdade. O nome do app no aparelho é "Diário da Bruta", o nome do produto nos documentos.
- **Fora desta decisão:** o identificador do iPhone, que é da 1.0.0, e a chave de assinatura definitiva do Android, que o responsável decide a partir da proposta da B4 (D-053).
- **Motivo:** segue o costume de usar o domínio principal ao contrário (o PRD, em PLT-16, traz `diariodabruta.com.br`), com "app" no fim, o que deixa espaço para outro app da mesma marca.
- **Alternativas apresentadas:** `br.com.diariodabruta`, sem o "app"; decidir depois, com a fase 1 da B4 seguindo só com identificador de teste.

## D-060. Três pontos da baseline decididos pelo responsável: uso severo, faixa de prazo e voz do checklist (C2b, C4, C5; BAS-01, CHK-11)

- **Data:** 01/12/2026. **Decidido por:** responsável, em três perguntas do orquestrador, depois da integração da C2b.
- **Decisão:**
  1. O fator de uso severo continua nulo. O app não encurta prazo por uso severo enquanto não houver fonte que sustente o ajuste para todos os intervalos. Fecha o ponto aberto da D-046.
  2. Quando a fonte dá uma faixa, o intervalo gravado é o menor valor, e a faixa inteira fica no relatório. Fecha o ponto aberto da D-045.
  3. As instruções de inspeção sem ligação com segurança ficam na voz do carro; as de segurança e as perguntas de coerência ficam neutras. Fecha o ponto aberto da D-048.
- **Motivo:** nos três, o responsável ficou com o que a C2b entregou e o QA aprovou.
- **Alternativas apresentadas:** fator de 0,50 para todos os prazos, ou só para óleo do motor, filtro de óleo e filtro de ar, o que mudaria a regra de cálculo da spec; o maior valor da faixa, ou tirar os 7 prazos com faixa; o checklist inteiro em texto neutro.
- **Segue aberto:** a marcação de segurança (D-047), com os pivôs da suspensão, e as demais dúvidas de `packages/content/reports/estrutura.md`, para a aprovação dos itens de segurança na C5.

## D-061. Fase 2 da B4 autorizada pelo responsável (B4; PLT-02, PLT-05, PLT-10)

- **Data:** 01/12/2026. **Decidido por:** responsável, em pergunta do orquestrador, com a lista e o custo levantados na fase 1 (D-053, D-058).
- **O que aconteceu:** o responsável abriu uma conta de cobrança nova no Google Cloud. Ponto de parada 6 liberado.
- **Decisão:** o agente da B4 cria um projeto novo, ligado à conta de cobrança aberta, na região de São Paulo; publica o serviço web com no máximo 1 instância e mínimo 0; liga por 6 horas o serviço temporário da medição de sincronização herdada da B3a (D-034, D-051) e o apaga no fim. Só entra o que está na lista da fase 1. O custo esperado é perto de 1 dólar.
- **Limites:** o ID do projeto, o número da conta de cobrança e o e-mail da conta não entram em arquivo versionado, commit nem mensagem. Nenhuma chave de assinatura definitiva é gerada (D-055). Se algo for custar mais do que a lista previa, o agente para e o orquestrador chama o responsável.
- **Alternativas apresentadas:** medição de 1 hora, mais barata e aquém das 6 horas pedidas; mudar região, limite de instâncias ou quem cria o projeto; não publicar ainda.
- **Segue pendente com o responsável:** a chave de assinatura definitiva e a instalação em aparelho de verdade.

## D-062. Provas de IA: notas tiradas da internet e um fornecedor só, o Gemini (B3c, B3d; IA-02, IA-15, PRV-06, DIC-01)

- **Data:** 01/12/2026. **Decidido por:** responsável.
- **O que aconteceu:** o split pedia cinco notas fiscais reais cedidas pelo responsável e a medição em pelo menos dois fornecedores de IA, com contas e chaves criadas por ele.
- **Decisão:**
  1. As cinco notas da B3c são fotos reais de notas e cupons achadas na internet pelo agente, em vez de notas cedidas pelo responsável.
  2. O fornecedor de IA das provas é o Gemini, com modelo barato. A B3c mede o modelo pequeno e o maior desse fornecedor. Um segundo fornecedor só entra se o Gemini não passar nos testes das notas.
  3. A chave é criada pelo responsável e fica num arquivo fora de qualquer repositório, nesta máquina. Nenhum agente a escreve em arquivo versionado, registro, nota de entrega ou mensagem.
- **Cuidados postos pelo orquestrador:** as fotos ficam fora do repositório, que é público, e são apagadas ao fim da prova; nome, CPF, endereço e telefone de consumidor são cobertos antes de qualquer envio; o que sobe em `e2e/ai/` não traz nota real nem dado pessoal; antes do primeiro envio, a B3c confere nos termos oficiais que a chave está num plano em que o fornecedor não treina com os dados (PRV-06) e, se não estiver, para.
- **Motivo:** o responsável quis destravar as provas sem juntar notas próprias nem abrir conta em uma segunda empresa. O servidor fala com a IA por uma interface única, e trocar de fornecedor depois não mexe no app.
- **Alternativas apresentadas:** Gemini e mais um fornecedor, para comparar custo e acerto antes de escolher, como o split pedia.
- **Números:** B3c, de D-063 a D-067; B3d, de D-068 a D-072. Vagas do ambiente local (D-017): B3c na 4, B3d na 5.

## D-073. Modelo dos agentes de tarefa: Opus 5.5 ou Sonnet 5.5, conforme a atividade

- **Data:** 01/12/2026. **Decidido por:** responsável.
- **O que aconteceu:** as três tarefas abertas (B4, B3c e B3d) estavam em Fable 5.2 com esforço alto, porque o split pede "modelo e esforço mais altos" nas tarefas de servidor e segurança. O responsável perguntou o motivo e mandou mudar.
- **Decisão:**
  1. O agente de uma tarefa roda em Opus 5.5 ou em Sonnet 5.5, conforme a atividade. Economizar é regra sempre que a qualidade não perde.
  2. Onde o split pede "modelo e esforço mais altos", o orquestrador lê Opus 5.5 com esforço alto. O resto vai para Sonnet 5.5 com esforço alto, salvo dúvida real sobre a dificuldade, dita ao responsável.
  3. O orquestrador continua em Fable 5.2 e o QA em Opus 5.5, os dois com esforço alto.
- **Aplicação nesta data:** a B4 fica em Fable 5.2 até o fim, para não trocar de agente no meio da publicação na nuvem. B3c e B3f em Opus 5.5 (dado pessoal de nota, chave, teto de gasto e link público). B3d em Sonnet 5.5 (código de prova descartável, sem dado pessoal, conferido pelo QA).
- **Motivo:** custo. O QA confere toda entrega antes de qualquer coisa entrar no ramo principal.
- **Alternativas apresentadas:** as duas provas de IA em Sonnet 5.5; as duas em Opus 5.5; deixar como estava.
- **Números:** B3f, de D-074 a D-078. Vaga do ambiente local (D-017): B3f na 6.

## D-074. Página pública da oficina por link: o que foi provado (B3f; DEF-03, PLT-07)

- **Data:** 01/12/2026. **Decidido por:** agente da B3f.
- **O que foi montado, só no ramo da tarefa:**
  - Uma migração de prova (`0020306_prova_link_oficina.sql`) com quatro tabelas:
    - `shop_confirmation`, com os nomes da spec. Ficam de fora as chaves estrangeiras para `vehicle`, `visit` e `record`, que ainda não existem.
    - `config_public` e `config_private`, só com `shop_link_days` e `rl_link_attempts_per_hour`.
    - `rate_counter`, numa forma simplificada: uma chave única no lugar de `scope` e `subject`.
  - Nas quatro, a segurança por linha é ligada na mesma migração, sem nenhuma política, e só a credencial de serviço tem permissão.
  - Pela seção 3.1 da spec, `config_public` é do conjunto Global (sincronizado, só leitura). As outras três são de "não sincroniza". Na prova, `config_public` fica fora da sincronização porque só as funções a leem. A tabela definitiva, com a política de leitura e a entrada na sincronização, é da B7, que segue a seção 16 da spec.
  - Quatro funções com o contrato da seção 8.3: `shop_link_create`, `shop_link_revoke`, `shop_link_view` e `shop_link_answer`. As duas últimas são públicas.
  - A página da oficina, em `apps/public/prova`, servida por um servidor local que grava registro de acesso, no lugar do Cloud Run.
  - O roteiro `provar.mjs`, que dirige um Chrome sem janela, com perfil novo, sem cookie e sem sessão.
- **Como o link funciona:**
  - O código tem 256 bits, em base64url. O banco guarda só o SHA-256 dele (`token_hash`).
  - O endereço é `/oficina#<código>`. A página lê o fragmento, tira o código da barra e do histórico do navegador e o manda às funções no corpo de um POST.
  - A validade vem de `config_public.shop_link_days`. Chave ausente faz a função devolver `unavailable`.
  - O dono revoga o link. Um link novo para o mesmo alvo encerra o pendente.
  - Sobre o uso único:
    - A leitura não gasta o uso.
    - A resposta trava a linha (`for update`) e só vale com o link `pending`.
  - A marcação `self` segue a OFI-11: sessão de quem criou, ou resumo de rede e navegador igual ao de quem criou.
  - Depois da transação, o dono recebe e-mail pela interface única (D-077). Se o envio falhar, a resposta continua gravada.
- **Proteções da página:**
  - título e descrição genéricos;
  - `noindex` na página e no cabeçalho;
  - `Referrer-Policy: no-referrer`;
  - política de conteúdo que só deixa carregar da própria página e falar com as funções;
  - nada de terceiros, sem cookie, `no-store`.
- **O que passou: 49 de 49 itens, em 3 rodadas seguidas.** Os testes `pnpm test:g` (16 de 16) também passaram com as tabelas de prova no ar.
  - **Link e banco:** a página abre pelo link no navegador sem sessão e grava a confirmação. O banco tem o resumo, e o código não está em nenhuma coluna.
  - **Pedidos do navegador:** nenhum leva o código no endereço nem leva `Referer`. O código só vai no corpo das duas chamadas às funções.
  - **Respostas:**
    - segunda resposta: `conflict_state`;
    - "não reconheço" grava `not_recognized`;
    - confirmar sem telefone: `invalid`, e o link fica pendente;
    - `self` pelos dois caminhos.
  - **Revogação e validade:**
    - revogar sem sessão: `unauthenticated`;
    - revogar por outra conta: `not_allowed`;
    - revogar link já respondido: `conflict_state`;
    - link revogado ou código inventado: `not_found`;
    - link vencido: `expired`.
  - **Limites e acesso ao banco:**
    - a 11ª tentativa na hora, do mesmo endereço, devolve `rate_limited`;
    - a API do banco não entrega `shop_confirmation`: nem sem sessão (401), nem ao dono (403).
  - **E-mails:** o dono recebe um por resposta, sem link e sem o código.
- **Prova de que o código não aparece nos registros de acesso:**
  - O roteiro junta o registro do servidor da página e os registros de todos os contêineres do ambiente desde o início da rodada: gateway das funções, funções, banco, login, API do banco, arquivos, caixa de e-mails e sincronização.
  - Nenhum dos 9 códigos da rodada aparece neles, nem o resumo de nenhum.
  - Controle: um marcador posto de propósito na consulta do endereço aparece no registro da página e no do gateway. Ou seja, a busca acharia o código se ele estivesse no endereço.
- **Conclusão para a tabela de decisões da seção 2:** nesta parte a prova passou. A página pública abre por link sem conta e grava a confirmação, e o código fica fora dos registros de acesso. Fica para o Cloud Run de verdade (B4, B8) repetir a mesma busca no registro de acesso do serviço.

## D-075. Pontos pequenos decididos na prova da página da oficina (B3f; DEF-03, OFI-11)

- **Data:** 01/12/2026. **Decidido por:** agente da B3f. Valem para a prova; a F3-02 confirma ou troca.
- **Decisão:**
  1. Link revogado responde `not_found`, e não `expired`. Quem tem o código não fica sabendo que houve link. A spec lista só `not_found` e `expired` para `shop_link_view`.
  2. Ler um link já respondido devolve só "já respondido", sem o conteúdo da resposta. A página não mostra o formulário de novo.
  3. O limite de `rl_link_attempts_per_hour` conta toda chamada às funções públicas, certa ou errada, por endereço de rede, numa janela de uma hora. A chave em `rate_counter` guarda só o SHA-256 do endereço. Um uso normal gasta 2 ou 3 chamadas.
  4. `creator_hash` e `opener_hash` são o SHA-256 de "endereço de rede | navegador", sem sal.
  5. As funções conferem a sessão elas mesmas, com as chaves públicas do login, como na B3a. Por isso ficam com `verify_jwt` desligado: as públicas não têm sessão.
  6. As respostas das funções liberam CORS para qualquer origem, sem cookie nem credencial do navegador. A origem da página em produção só se conhece no Cloud Run.
- **Pontos para o orquestrador:**
  - O item 4 deixa o resumo comparável entre linhas. Um sal secreto em `config_private` impediria isso e não muda a regra da OFI-11. Proponho que a F3-02 decida.
  - O item 3 depende de o endereço de quem chama chegar certo pelo gateway (`x-forwarded-for`). Isso precisa ser conferido na produção.
- **Alternativas:** contar só as tentativas com código errado (deixa ler sem limite quem tem um código válido); devolver o conteúdo da resposta na releitura (expõe o nome da oficina a quem só tem o link).

## D-076. Fornecedor de e-mail transacional: Resend (B3f; PLT-07)

- **Data:** 01/12/2026. **Proposto por:** agente da B3f. **Situação:** o responsável criou a conta no Resend em 01/12/2026; o teste está na D-078. A conta e o aceite do contrato são dele.
- **Comparação,** só com páginas oficiais lidas em 01/12/2026:

| Fornecedor | Grátis | 1º pago | Sem domínio próprio | Região | Contrato de dados (DPA) | Cartão no cadastro |
| --- | --- | --- | --- | --- | --- | --- |
| Resend | 3.000/mês, 100/dia, sem prazo | US$ 20 (50 mil) | Só do remetente de teste para o e-mail da própria conta | EUA, UE, São Paulo, Tóquio (por domínio) | Vale com o aceite; cláusulas-padrão; não cita a LGPD | Não |
| Brevo | 300/dia, com a marca no rodapé | a partir de US$ 9 | Qualquer destino, mas troca o remetente por um endereço dela | UE | Parte dos termos; cláusulas-padrão; não cita a LGPD | Não, mas a conta passa por aprovação |
| Amazon SES | Créditos de US$ 200 | US$ 0,10 por mil | Só para endereços verificados (modo de teste, até 200/dia) | São Paulo e UE | Parte dos termos; cita a LGPD | Sim (as páginas se contradizem) |
| Postmark | 100/mês | US$ 15 (10 mil) | Não aceita cadastro nem remetente Gmail | EUA | Parte dos termos; não cita a LGPD | Não confirmado |
| Mailgun | 100/dia | US$ 15 (10 mil) | Até 5 destinatários autorizados | EUA ou UE | Não confirmado | Não, mas exige celular por SMS |
| MailerSend | 500/mês | US$ 7 (5 mil) | 2 destinatários | UE | Parte dos termos | Sim |
| SendGrid | Teste de 60 dias | US$ 19,95 | Remetente único, só para teste | Não confirmado | Não confirmado | Não |
| Mailtrap | 4.000/mês, 150/dia | US$ 15 (10 mil) | Só para o e-mail da conta | EUA | Parte dos termos | Não |

- **Reputação de entrega:** nenhum dos oito publica taxa de entrega comparável nas páginas lidas. Nos planos de entrada, os IPs são compartilhados.
- **Proposta: Resend.**
  - Entrega o e-mail de teste amanhã, sem domínio e sem cartão: do remetente `onboarding@resend.dev` para o e-mail da própria conta.
  - Quando o domínio chegar (L-06), o domínio pode ser criado na região de São Paulo, e a chamada não muda: só o remetente.
  - Tem chave que só envia (`sending_access`), que depois pode ser restrita ao domínio.
  - A API é um POST HTTP simples, que a função faz com `fetch`, sem biblioteca.
- **Pontos para o responsável decidir:**
  1. O contrato de dados do Resend usa cláusulas-padrão, mas não cita a LGPD.
     - O processamento principal e os subprocessadores ficam nos EUA. Entre os subprocessadores estão a AWS, o Supabase e dois fornecedores de IA.
     - O Resend trata como controlador próprio os dados de conta e de uso.
     - O único da lista que cita a LGPD é o Amazon SES, mas ele pede cartão, revisão manual para sair do modo de teste e uma integração mais pesada.
  2. O grátis tem teto de 100 e-mails por dia; acima disso, US$ 20 por mês.
  3. Sem domínio, nenhum dos fornecedores entrega a qualquer pessoa sem restrição, salvo o Brevo, que troca o remetente e avisa que pode cair no spam. Os e-mails para usuários de verdade dependem do domínio (L-06).
- **Fontes:**
  - Resend:
    - https://resend.com/pricing
    - https://resend.com/docs/dashboard/domains/regions
    - https://resend.com/legal/dpa
    - https://resend.com/legal/subprocessors
    - https://resend.com/docs/knowledge-base/403-error-resend-dev-domain
    - https://resend.com/docs/api-reference/api-keys/create-api-key
    - https://resend.com/docs/api-reference/emails/send-email
  - Brevo:
    - https://www.brevo.com/pricing/
    - https://www.brevo.com/legal/termsofuse/
    - https://help.brevo.com/hc/en-us/articles/14925263522578
  - Amazon SES:
    - https://aws.amazon.com/ses/pricing/
    - https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html
    - https://aws.amazon.com/compliance/brazil-data-privacy/
  - Postmark:
    - https://postmarkapp.com/pricing
    - https://postmarkapp.com/blog/why-cant-i-use-gmail-address
  - Mailgun:
    - https://www.mailgun.com/pricing/
    - https://documentation.mailgun.com/docs/mailgun/user-manual/domains/domains-sandbox
  - MailerSend:
    - https://www.mailersend.com/pricing
    - https://www.mailersend.com/help/sandbox-mode-and-the-professional-trial
  - SendGrid:
    - https://support.sendgrid.com/hc/en-us/articles/35270136965403
    - https://www.twilio.com/docs/sendgrid/ui/sending-email/sender-verification
  - Mailtrap:
    - https://mailtrap.io/pricing/
    - https://docs.mailtrap.io/general/sending-domain
- **Alternativas apresentadas:** Amazon SES, se o contrato precisar citar a LGPD; Brevo, se o teste precisar chegar a outro endereço antes do domínio.

## D-077. Interface única de envio de e-mail e onde fica a chave (B3f; PLT-07, DEF-05)

- **Data:** 01/12/2026. **Decidido por:** agente da B3f.
- **Decisão:**
  - **A interface:** as funções só chamam `sendEmail({ to, subject, text, tag })`. Quem entrega é escolhido pela configuração do servidor (`EMAIL_DRIVER`):
    - `local`: a caixa de e-mails do ambiente local (D-022), pela API de envio dela;
    - `resend`: o fornecedor proposto na D-076.
  - **Em caso de erro:** só o código HTTP e o nome do fornecedor vão para o registro, nunca o corpo nem a chave.
  - **Conteúdo do e-mail:** só texto, sem link nem botão que execute ação (seção 10, TRF-03).
  - **A função de teste (`prova_email_send`):**
    - exige sessão;
    - envia para o e-mail da conta, ou para `EMAIL_TEST_TO`, posto pelo responsável no servidor;
    - nunca envia para um endereço vindo da chamada.
  - **Onde a chave fica no ambiente local:**
    - O arquivo é `C:\Users\T-GAMER\.diariodabruta\email.env`, fora de qualquer repositório.
    - `pnpm local:up` lê o arquivo e passa os valores às funções como segredos do servidor.
    - Sem o arquivo, vale a caixa local.
    - A saída das ferramentas esconde a chave.
  - **Em produção (B8):** a chave vai direto do painel do Resend para os segredos das funções no Supabase, pelo responsável.
- **Provado:**
  - Pela caixa local, o e-mail ao dono e o e-mail de teste chegam.
  - Pelo Resend, o e-mail de teste saiu em 01/12/2026 (D-078).
- **Limite conhecido:** no ambiente local, quem tem acesso ao Docker desta máquina vê os segredos das funções pela inspeção do contêiner. Vale o mesmo cuidado da D-022.
- **Passo a passo para o responsável (amanhã):**
  1. Entrar em https://resend.com e criar a conta com o e-mail onde quer receber o teste. Não pede cartão. Aceitar os termos é decisão sua.
  2. Confirmar o cadastro pelo e-mail que chegar.
  3. No painel, abrir "API Keys" e criar uma chave com o nome `diariodabruta-local`.
  4. Em "Permission", escolher "Sending access", a que só envia. Nunca "Full access".
  5. Copiar a chave, que começa com `re_`, sem colar em conversa, captura de tela nem arquivo do projeto.
  6. Criar a pasta `C:\Users\T-GAMER\.diariodabruta`, se não existir, e nela o arquivo `email.env`, com cinco linhas:
     - `EMAIL_DRIVER=resend`
     - `EMAIL_API_KEY=` seguido da chave
     - `EMAIL_FROM=onboarding@resend.dev`
     - `EMAIL_FROM_NAME=Diário da Bruta`
     - `EMAIL_TEST_TO=` seguido do e-mail da conta do Resend
  7. Avisar o orquestrador. O agente reinicia o ambiente e manda o e-mail de teste, sem nunca abrir o arquivo.

## D-078. E-mail de teste pelo Resend: o que foi provado (B3f; PLT-07)

- **Data:** 01/12/2026. **Registrado por:** agente da B3f. A conta no Resend, a chave e o arquivo `email.env` são do responsável (D-077).
- **O que foi feito:**
  1. Com o arquivo do responsável no lugar, o agente subiu o ambiente local na vaga 6. O ambiente leu o arquivo e passou os valores às funções como segredos do servidor.
  2. O agente rodou `apps/public/prova/email-real.mjs`, que entra com uma conta de teste e chama `prova_email_send`.
  3. A função mandou o e-mail pela mesma interface única das outras funções (`sendEmail`), com `EMAIL_DRIVER=resend`. O código não mudou: só a configuração.
- **Resultado:**
  - O Resend aceitou o envio e devolveu o identificador `01a23429-d9d5-7bb9-b481-5394962ca92d`.
  - A chave não apareceu na saída, nos registros nem no repositório.
  - Uma consulta ao estado da entrega foi recusada pelo Resend com `restricted_api_key`. A recusa confirma que a chave só envia, como pede a D-077. Por isso, quem confere a chegada é o responsável: na caixa de entrada do e-mail da conta ou no painel do Resend, em "Emails".
- **Conclusão para a tabela de decisões da seção 2:** o e-mail transacional está provado pela interface única, na caixa local e no Resend.
- **O que fica para depois, com login do responsável:**
  - O domínio `diariodabruta.com.br` já existe (D-087). Falta verificá-lo no Resend, com os registros de DNS criados na Hostinger, de preferência na região de São Paulo (D-076).
  - Depois disso, só `EMAIL_FROM` muda, e o e-mail pode ir a qualquer destinatário.
  - Em produção, a chave vai do painel do Resend direto para os segredos das funções no Supabase (B8).

## D-079. B3e: prova no celular simulado agora, aparelhos de verdade depois (B3e; LEM-08)

- **Data:** 01/12/2026. **Decidido por:** responsável.
- **O que aconteceu:** o split pede a prova da notificação local com o app fechado em dois aparelhos Android de verdade, um deles com economia de bateria agressiva. O responsável não tem os aparelhos à mão e lembrou que a máquina já tem um celular simulado instalado.
- **Decisão:** a B3e roda agora no celular simulado, com o modo de economia do Android forçado. A conferência em dois aparelhos de verdade fica como pendência do responsável, antes do início do teste fechado.
- **O que o simulado não prova:** a economia de bateria própria de cada fabricante, que encerra o app fechado. A B3e entrega o roteiro para repetir a prova nos aparelhos de verdade.
- **Motivo:** não deixar a tarefa parada. O risco que sobra, de o lembrete não tocar em alguns aparelhos, é coberto pela conferência adiada.
- **Alternativas apresentadas:** fechar a prova só com o simulado; esperar os aparelhos de verdade, como o split pede.
- **Números:** B3e, de D-080 a D-084.

## D-080. Prova B3e: notificação local com o app fechado, medida no celular simulado (B3e; LEM-08, PLT-03)

- **Data:** 01/12/2026. **Registrado por:** agente da B3e. É resultado de prova, com proposta. A parte em aparelho de verdade ficou adiada por decisão do responsável (D-079); o roteiro para ela está em D-082.
- **O que foi montado:** um app de prova em `apps/mobile` (Expo SDK 58.1.0, React Native 0.88.1, `expo-notifications` 58.1.10), com uma tela e um agendador que usa o próprio caminho que a F1-07 vai usar: `scheduleNotificationAsync` com gatilho de data, no Android. A biblioteca grava o pedido no aparelho e arma um alarme do sistema; quando o alarme dispara, o próprio sistema entrega a notificação, sem o código do app rodar. Em `AlarmManager`, sem a permissão de alarme exato ela usa `setAndAllowWhileIdle` (janela de entrega) e, com a permissão, `setExactAndAllowWhileIdle` (hora exata). O código de prova é descartável e fica só no ramo `feature/LEM-08-prova-notificacao`.
- **Onde foi medido:** emulador `ddb-b3e`, criado para a prova, imagem `system-images;android-36;google_apis;x86_64` (revisão 7), **Android 16 (API 36)**, modelo `sdk_gphone64_x86_64`, patch de segurança 05/07/2025, emulador 37.3.10.0. É a única imagem instalada na máquina; **não houve segunda versão de Android para repetir a prova**. A plataforma `android-37.0` existe no SDK sem imagem de sistema, e baixar uma imagem pede aceite de licença, ponto de parada (D-030): não foi baixada.
- **Como foi medido:** o roteiro `apps/mobile/prova/medir-notificacao.mjs` lê a hora do aparelho, pede ao app por link (`ddbb3e://agendar`) que agende para "agora mais N segundos", põe o aparelho na situação e espera. A hora em que tocou é a do evento `notification_enqueue` do sistema (`logcat -b events`), o registro que o próprio Android grava quando a notificação é postada; o atraso é essa hora menos a hora marcada, as duas no relógio do aparelho. Cada rodada começa com os dados do app limpos, e o roteiro só conta a notificação cujo identificador ele mesmo agendou. O app de prova foi compilado em modo de produção, só para x86_64, em duas versões: **A**, com a permissão de alarme exato declarada (para poder ligá-la e desligá-la por `appops`), e **B**, o app final de prova, **sem** declarar essa permissão, que é o caminho padrão proposto em D-083. A rodada final foi repetida em B.
- **Fechar o app pelos recentes** foi feito de verdade, deslizando o cartão na tela de recentes por `adb input`; o roteiro confere em seguida que o processo morreu e que o pacote não ficou marcado como "parado".
- **O que não se mede aqui:** tudo o que depende do fabricante do aparelho (D-082) e qualquer versão de Android que não seja a 16.
- **Resultados e proposta:** D-081 e D-083. O que ficou para o responsável: D-084.

## D-081. O que a prova B3e mediu, situação por situação (B3e; LEM-08)

- **Data:** 01/12/2026. **Registrado por:** agente da B3e. Android 16 (API 36), emulador. Atraso = hora em que tocou menos a hora marcada.
- **Leitura rápida:** com o app fechado pelos recentes, depois de reiniciar o aparelho, na soneca profunda forçada, com o app em espera e com a economia de bateria do Android ligada, **a notificação tocou em todas as situações**. As únicas em que não tocou foram: "forçar parada", sem a permissão de notificação, e quando a hora passou com o aparelho desligado. Sem a permissão de alarme exato, a notificação **atrasa**: em todas as rodadas o sistema segurou a entrega até perto do fim de uma janela, e a janela cresce com a antecedência (tabela 3).
- **Tabela 1: app B, sem alarme exato declarado (caminho padrão proposto).** Marcado para 45 s depois de agendar, salvo onde dito.

| Situação | Aconteceu | Atraso |
| --- | --- | --- |
| App em segundo plano (processo vivo) | tocou | 32,7 s |
| App fechado pelos recentes (processo morto, pacote não "parado") | tocou, nas duas rodadas | 32,7 s e 32,8 s |
| "Forçar parada" do app | **não tocou** (pacote "parado"; o sistema apagou o alarme) | sem entrega |
| Sem a permissão de notificação | **não tocou**: o sistema não registrou notificação nenhuma, e o app não recebeu erro | sem entrega |
| Reiniciar o aparelho com a hora ainda no futuro (marcado para 240 s) | tocou, depois de o aparelho ligar de novo | 130,2 s (na primeira rodada a espera acabou 120 s depois da hora e ainda não tinha tocado; repetida com 480 s de espera) |
| Reiniciar com a hora passando enquanto o aparelho estava desligado (25 s) | **não tocou** em 240 s de espera; a biblioteca descarta o lembrete cuja hora já passou ao religar (`DateTrigger.nextTriggerDate` devolve nulo e o pedido é removido) | sem entrega |
| Soneca profunda ("Doze") forçada por adb, aparelho fora da tomada (120 s) | tocou | 89,0 s |
| Soneca profunda, três lembretes (90 s, 270 s e 450 s) | tocaram os três: o primeiro 156,8 s depois do início da rodada; o segundo e o terceiro **juntos**, 470,0 s depois do início | 66,8 s, 200,0 s e 20,0 s |
| App em espera, faixa "raro" (`am set-inactive`) | tocou | 6,4 s |
| App em espera, faixa "restrito" (`am set-standby-bucket restricted`) | tocou | 67,0 s |
| Economia de bateria do Android ligada (`low_power 1`), fora da tomada (60 s) | tocou | 44,0 s |

- **Tabela 2: app A, com a permissão de alarme exato declarada e concedida.** O mesmo roteiro, com `appops set ... SCHEDULE_EXACT_ALARM allow`. Em todas as situações em que tocou, tocou **na hora** (de 0,02 s a 0,12 s de atraso): segundo plano 0,02 s; recentes 0,11 s; economia do Android 0,10 s; soneca profunda 0,12 s; dois lembretes na soneca 0,10 s e 0,05 s; faixa "raro" 0,11 s; faixa "restrito" 0,12 s; reiniciar com a hora no futuro 0,08 s; entrega por `setAlarmClock` (`delivery: 'alarmClock'`) 0,11 s. Não tocaram, como na tabela 1: "forçar parada", sem permissão de notificação e hora passada com o aparelho desligado. Com a permissão declarada e **negada** por `appops`, o app voltou ao comportamento da tabela 1 (32,6 s, e 33,3 s mesmo pedindo `alarmClock`): sem a permissão, `alarmClock` cai no caminho com janela, como a biblioteca avisa.
- **Tabela 3: a janela de entrega sem alarme exato, lida em `dumpsys alarm`.** O sistema guarda o alarme com uma janela que começa na hora marcada e nunca antes dela; a notificação saiu perto do fim da janela quando nada mais acordava o aparelho. Janela medida (as de 800 s, 1 hora e 1 dia foram lidas à mão em `dumpsys alarm`, e o `canAskAgain` depois de duas negações foi lido à mão na tela, de modo que não estão nos arquivos de medição): 45 s de antecedência, 32,6 s; 60 s, 43,8 s; 90 s, 1 min 6,5 s; 120 s, 1 min 28,7 s; 240 s, 2 min 58,7 s; 800 s, 9 min 59 s; 1 hora, 44 min 59 s; **1 dia, 1 hora 0 min 0 s**. É cerca de três quartos do tempo que falta, com teto de 1 hora, o que bate com a documentação oficial: "the system invokes the alarm within one hour of the supplied trigger time, unless any battery-saving restrictions are in effect such as battery saver or Doze" (https://developer.android.com/develop/background-work/services/alarms/schedule). Na prática, **um lembrete marcado para as 8h, sem alarme exato, pode chegar até as 9h**; na soneca profunda a documentação diz que os alarmes `...AllowWhileIdle` "can't fire more than once per nine minutes, per app" (https://developer.android.com/training/monitoring-device-state/doze-standby). No emulador, entre a primeira e a segunda entrega da rodada dos três lembretes passaram 5 min 13 s; o emulador pode usar tempos diferentes dos de um aparelho de verdade, e a prova não mediu o limite de nove minutos.
- **Observações da leitura do sistema:** o app A com a permissão negada e o app B têm a mesma marca no alarme (`flags=0x20`, janela diferente de zero); com a permissão, `window=0 exactAllowReason=permission`. O pacote recém-instalado vem "parado" (`stopped=true`) e com a permissão de notificação negada; a documentação diz que o receptor de reinício só funciona depois de o usuário abrir o app ao menos uma vez. Três ou mais notificações do mesmo app juntam-se numa notificação-resumo criada pelo sistema, que também aparece em `notification_enqueue`: o roteiro ignora esse evento. Depois de "forçar parada", apenas abrir o app arma de novo os alarmes que estavam gravados (medido: 1 alarme, 0 depois de forçar parada, 1 depois de abrir).
- **Rodadas descartadas, para não haver dúvida:** três rodadas de A não entram nas tabelas: `soneca-tres` e `soneca-tres-sem-alarme-exato`, porque o roteiro ainda contava como entrega a notificação-resumo do sistema e um lembrete antigo que voltou quando o app abriu, e `soneca-dois-sem-alarme-exato`, porque o processo do app ainda estava vivo depois de "fechado". O roteiro foi corrigido (dados do app limpos a cada rodada, entrega conferida pelo identificador de cada lembrete, segunda tentativa de deslizar o cartão) e a soneca com três lembretes foi refeita em B. As rodadas de A que ficam têm um lembrete só e usam a primeira notificação do app depois da hora marcada; atrasos de 0,02 s a 0,12 s mostram que é a certa. Os dados brutos de todas as rodadas ficam em `apps/mobile/.medicoes/` (fora do git) até o QA aprovar.
- **Fonte dos fatos fora da medição:** a leitura do código da biblioteca (`ExpoSchedulingDelegate.kt`, `NotificationTriggers.kt`, `NotificationPermissionsModule.kt` em `expo-notifications` 58.1.10) e as três páginas oficiais do Android citadas em D-083.

## D-082. O que o celular simulado não prova, e o roteiro para dois aparelhos de verdade (B3e; LEM-08)

- **Data:** 01/12/2026. **Registrado por:** agente da B3e. **Pendência do responsável, antes do teste fechado.** O split pede o resultado em dois aparelhos Android de verdade, um deles com economia de bateria agressiva; o responsável adiou essa parte por não haver aparelho (D-079), e **a B3e só fecha por inteiro quando ela for feita**.
- **O que o emulador não prova:**
  1. **A economia de bateria agressiva de cada fabricante.** O emulador é um Android "limpo" do Google. Em muitos aparelhos (as marcas mais citadas são Xiaomi, Huawei, Oppo, Vivo, OnePlus e Samsung), uma camada do fabricante, por cima do Android, mata o app fechado e apaga os alarmes dele, às vezes depois de algumas horas com a tela apagada, e só um ajuste feito pelo usuário (permitir início automático, tirar a restrição de bateria) devolve o comportamento normal. Quem lista isso é o site comunitário https://dontkillmyapp.com, que **não é fonte oficial** do Android. Essa camada não existe no emulador, então um "tocou" no emulador **não garante** que toque nesses aparelhos.
  2. **Bateria e soneca de verdade.** A soneca e a espera foram forçadas por comando; o aparelho de verdade entra nelas sozinho, depois de horas parado, e a duração real das janelas pode ser outra.
  3. **Outras versões de Android.** Só o Android 16 foi medido. Antes do Android 13 a permissão de notificação não é pedida, e as regras do alarme exato mudaram entre as versões.
  4. **A notificação na tela bloqueada de verdade e o que o usuário vê.** Teste manual por etapa, como diz a seção 13 da spec.
- **Roteiro, em linguagem simples, para o Rodrigo ou o QA, em cada um dos dois aparelhos** (um comum e, se houver, um de Xiaomi, Huawei, Oppo, Vivo, OnePlus ou Samsung):
  1. **Antes de começar, anote:** modelo do aparelho (Configurações, Sobre o telefone), versão do Android, nome e versão da camada do fabricante, e se a "economia de bateria" está ligada.
  2. **Instale o app de prova** (arquivo `.apk`, gerado como diz `apps/mobile/prova/LEIA-ME.md`) e abra. Toque em "Pedir permissão de notificação" e permita. A tela deve dizer "notificação: granted".
  3. **Teste 1, app em segundo plano:** toque em "Agendar daqui a 1 min", aperte o botão Início e deixe a tela ligada. Anote a hora que a tela mostra em "Marcada para" e a hora em que a notificação apareceu.
  4. **Teste 2, app fechado, tela apagada:** toque em "Agendar daqui a 10 min", feche o app deslizando-o na lista de recentes, apague a tela e deixe o aparelho parado, fora da tomada, por 15 minutos. Anote a hora marcada, a hora que tocou ou "não tocou".
  5. **Teste 3, de um dia para o outro:** toque em "Agendar daqui a 8 horas", feche o app pelos recentes, deixe o aparelho parado, fora da tomada, com a tela apagada, a noite toda. De manhã, anote a hora marcada e a hora que tocou ou "não tocou".
  6. **Teste 4, reiniciar:** toque em "Agendar daqui a 10 min", reinicie o aparelho e **não abra o app**. Anote se tocou e a que horas.
  7. **Teste 5, forçar parada (só para registrar):** toque em "Agendar daqui a 1 min", vá em Configurações, Apps, Prova B3e, "Forçar parada". Anote se tocou. O esperado, e o que o emulador mostrou, é que **não** toca.
  8. **Repita os testes 2 e 3 com a economia de bateria do sistema ligada** e, no aparelho de fabricante, **com o ajuste de fábrica** (sem mexer em nada) **e depois com o app liberado** (permitir início automático, bateria "sem restrições"). Anote se o ajuste mudou o resultado.
  9. **Para cada teste, anote:** modelo, versão do Android, versão da camada do fabricante, o teste, a hora marcada, a hora em que tocou (ou "não tocou"), e se havia economia de bateria ligada. Se a notificação chegar atrasada, o atraso é só a diferença entre as duas horas.
  10. **Cole o resultado em `doc/decisoes.md`** numa decisão nova, com o modelo, a versão do sistema e o que aconteceu com o app fechado, que é o que o split pede como "pronto".
- **Material:** o app de prova se compila com os três comandos de `apps/mobile/prova/LEIA-ME.md` (que fica só no ramo de prova); com o aparelho ligado por cabo, `adb install` instala. O roteiro de medição por adb (`medir-notificacao.mjs`) só roda em emulador `ddb-`.

## D-083. O que o app precisa pedir ao usuário para a notificação chegar, e o que a F1-07 deve respeitar (B3e; LEM-08, PLT-03)

- **Data:** 01/12/2026. **Registrado por:** agente da B3e. É proposta para a F1-07 (spec, seção 10), construída só sobre o que foi medido (D-081) e sobre a documentação oficial do Android. **Nenhum texto de interface definitivo foi escrito**: a redação dos pedidos é do design e de `packages/texts`.
- **1. Permissão de notificação (Android 13 em diante): é o único pedido indispensável.** Sem ela, nada aparece e o app não recebe erro (medido). Documentação oficial: "If a user installs your app on a device that runs Android 13 or higher, your app's notifications are off by default. Your app must wait to send notifications until after you request the new permission and the user grants that permission to your app" (https://developer.android.com/develop/ui/views/notifications/notification-permission). Medido na tela real: o pedido do sistema aparece, e **depois de duas negações o sistema não o mostra mais** (`canAskAgain` passou a falso e o botão deixou de abrir a tela). Então o app precisa: pedir num momento com contexto, quando o usuário liga os lembretes ou cadastra o veículo, e não na primeira abertura; ler o estado da permissão a cada abertura; e, se estiver negada de vez, mostrar no app que os lembretes estão desligados no sistema e levar o usuário à tela de ajustes de notificação do app.
- **2. Alarme exato: proposta de não pedir.** Sem a permissão, o lembrete atrasa até 1 hora (tabela 3 de D-081), e um aviso de manutenção por km ou por prazo não depende de minuto exato. Pedir a permissão custa uma tela do sistema ("Alarmes e lembretes"), que a documentação diz **não vir concedida** em app novo: "The SCHEDULE_EXACT_ALARM permission is not pre-granted to fresh installs of apps targeting Android 13 (API level 33) and higher" (https://developer.android.com/develop/background-work/services/alarms/schedule); o usuário pode revogá-la, e então os alarmes exatos do app são cancelados. A outra permissão, `USE_EXACT_ALARM`, é concedida na instalação, mas a página a liga a uso limitado e a uma política da Google Play ("Subject to an upcoming Google Play policy - Limited use cases"; o exemplo dado é despertador e agenda), e este app não é isso: não adotar sem decisão do responsável. A F1-07 usa o gatilho de data da biblioteca, **sem declarar** `SCHEDULE_EXACT_ALARM`. Se o responsável quiser hora exata, é decisão dele (D-084): muda uma linha de manifesto e uma tela de pedido, e o resto do código é o mesmo.
- **3. Nada de pedir isenção de bateria.** A documentação oficial avisa: "Google Play policies prohibit apps from requesting direct exemption from Power Management features---Doze and App Standby---in Android 6.0 and above unless the core function of the app is adversely affected" (https://developer.android.com/training/monitoring-device-state/doze-standby). A prova mostrou que, no Android do Google, a soneca, a espera restrita e a economia de bateria atrasam o lembrete, mas não o perdem, então o app não precisa disso. Um aviso na tela sobre "início automático" de certos fabricantes só depois do resultado dos aparelhos de verdade (D-082).
- **4. A F1-07 precisa tratar quatro comportamentos medidos:**
  1. **"Forçar parada" apaga os alarmes do app e só a abertura do app os arma de novo.** É por isso que a spec manda reagendar a cada abertura (seção 10); isso passa a ser requisito de verdade, não conforto.
  2. **O lembrete cuja hora passa com o aparelho desligado não toca depois.** A biblioteca o descarta ao religar. A regra RL8 a RL10 já faz o item aparecer na tela inicial ao abrir; qualquer aviso atrasado depois de religar seria regra nova (D-084).
  3. **Reagendar deve cancelar antes o que já está agendado:** os pedidos ficam gravados no app e voltam sozinhos quando ele abre, então reagendar sem cancelar duplica o lembrete.
  4. **Vários lembretes de uma vez chegam juntos:** na soneca, o segundo e o terceiro saíram no mesmo instante, e o sistema junta três ou mais notificações do mesmo app num resumo. A regra de uma notificação por veículo por dia (LEM-09) já ajuda; a F1-07 não deve contar com a hora exata de cada uma.
- **5. O que a biblioteca traz:** `expo-notifications` 58.1.10 declara `POST_NOTIFICATIONS`, `RECEIVE_BOOT_COMPLETED`, `WAKE_LOCK`, `ACCESS_NETWORK_STATE` e `com.google.android.c2dm.permission.RECEIVE` (recebimento de push da Google, que o app não usa nos lembretes locais). Só a primeira exige pedido ao usuário. A lista precisa ir para as fichas das lojas (L-02).

## D-084. Pendências da B3e para o responsável (B3e; LEM-08)

- **Data:** 01/12/2026. **Registrado por:** agente da B3e. Nada abaixo bloqueia a F1-07; tudo muda no máximo uma linha de manifesto ou uma regra de aviso.
- **Pendências:**
  1. **Conferência em dois aparelhos de verdade, antes do teste fechado**, com o roteiro de D-082. É o que falta para a B3e fechar como o split pede. Se um dos dois for de um fabricante com bateria agressiva, a decisão sobre avisar o usuário a liberar o app (D-083, item 3) sai desse resultado.
  2. **Alarme exato: sim ou não.** Proposta: não, aceitando até 1 hora de atraso nos lembretes (D-081, tabela 3; D-083, item 2). Se a resposta for "sim", o responsável decide também a permissão (`SCHEDULE_EXACT_ALARM`, pedida ao usuário numa tela do sistema) e o texto do pedido.
  3. **Aviso atrasado depois de religar o aparelho.** Hoje o lembrete cuja hora passou com o aparelho desligado se perde, e o item só aparece na tela inicial (D-083, item 4.2). Se o responsável quiser um aviso ao abrir ou ao ligar, é regra nova da seção 10 da spec.
  4. **Segunda versão de Android.** Só havia a imagem do Android 16. Baixar outra pede aceite de licença (ponto de parada, D-030). Se o responsável quiser a prova em mais uma versão do emulador antes dos aparelhos, ele autoriza o download; senão os dois aparelhos de verdade devem ter versões diferentes de Android.
- **Número de decisão:** esta tarefa usou D-080 a D-084, a faixa inteira.

## D-085. A leitura de nota por IA sai do produto; B3c cancelada (B3c; IA-02)

- **Data:** 01/12/2026. **Decidido por:** responsável.
- **O que aconteceu:** com a B3c parada à espera da chave no plano pago, o responsável propôs simplificar o produto: sem IA para ler a nota, o usuário lança item a item. O orquestrador recomendou adiar a decisão para o ponto de parada 8 ou adiar a função para depois do lançamento; o responsável decidiu cortar já.
- **Decisão:** a leitura de nota por IA sai do produto. A B3c é cancelada sem a medição com notas reais e sem aprovação final. O ramo `feature/IA-02-prova-nota` fica guardado só no computador do responsável, como registro do que foi medido com dados inventados; não sobe. As decisões D-063 a D-067 não entram neste arquivo e os números ficam sem uso.
- **O que não muda com esta decisão:** o funil do dicionário (B3d) segue como está, com o Gemini. O que acontece com os outros usos de IA, com a foto da nota como comprovante e com o que o plano pago oferece só o responsável decide, depois do levantamento de impacto.
- **Consequência:** o PRD, a spec e o split precisam refletir o corte. Nenhum documento muda antes de o responsável ver o levantamento e decidir os pontos em aberto.
- **Motivo:** simplificar o produto.
- **Alternativas apresentadas:** terminar a B3c e decidir com o acerto medido nas notas reais; adiar a leitura de nota para depois da 1.0.0.

## D-086. Alcance do corte: sai toda a IA no lançamento; a foto fica como anexo

- **Data:** 01/12/2026. **Decidido por:** responsável, em quatro respostas ao orquestrador, depois do levantamento de impacto da D-085.
- **1. Alcance:** sai toda a IA no lançamento. Foto lida por IA (nota, rótulo, etiqueta de pneu, hodômetro), voz e texto livre deixam de existir; todo lançamento é por formulário, item a item. A IA fica só no funil do dicionário (termo que não está na lista) e na pergunta sobre o carro.
- **2. Comprovante:** a foto da nota ou do serviço continua podendo ser anexada ao registro, sem leitura. O nível "com evidência" continua valendo pelo anexo.
- **3. Código da nota:** a leitura do código de barras ou QR da nota no aparelho sai também. Com ela saem a guarda da chave da nota e o aviso de nota repetida em outro veículo. Pode voltar numa versão futura.
- **4. Plano pago:** a linha "lançamento por foto, voz e texto livre" sai da tabela. O pago fica com o que já sobra: veículos sem limite, mais espaço para fotos e documentos, checklist completo, relatório de venda e PDF, e motoristas convidados. A oferta por fim da cota de IA no lançamento some.
- **Alternativas apresentadas:** cortar só a nota; cortar toda foto lida por IA e manter voz e texto livre; manter a leitura do código da nota, por câmera ou digitada; decidir o plano pago depois.
- **Consequência:** o PRD, a spec e o split são revistos por um agente, com conferência do QA. O que os documentos deixarem em aberto por causa do corte (por exemplo, a cota do que resta de IA) volta ao responsável como pendência; ninguém inventa regra.
- **Números:** revisão dos documentos, de D-088 a D-090.

## D-087. Domínio do produto: diariodabruta.com.br

- **Data:** 01/12/2026. **Informado por:** responsável.
- **O que aconteceu:** o responsável comprou o domínio `diariodabruta.com.br` na Hostinger.
- **O que isso permite:** remetente de e-mail no domínio próprio, depois de verificado no fornecedor de e-mail (registros de DNS criados pelo responsável na Hostinger), e endereço próprio para as páginas públicas e os links.
- **O que não muda agora:** a prova B3f fecha primeiro com o remetente de teste do fornecedor, que não pede domínio. Ligar o domínio é passo posterior, com login do responsável.

## D-088. Revisão dos documentos pelo corte da IA no lançamento: o que mudou e como ficam os IDs cortados (IA-02; D-085, D-086)

- **Data:** 01/12/2026. **Registrado por:** agente da revisão dos documentos, no ramo `feature/IA-02-corte-ia-lancamento`. Aplica só as quatro decisões da D-086; nenhuma regra de negócio, cota, preço ou texto legal novo.
- **Convenção para o que saiu:** nada foi renumerado. Requisito cortado fica com o ID e a linha "Cortado em 01/12/2026 (D-086)" no lugar da regra, com o critério vazio. Tarefa do split cortada fica com o título e a marca "Cortada (D-086)", sem corpo; onda sem tarefa fica com "Sem tarefas". Jornada, cenário e caso de teste cortados (J7, J8, S4, P5, P6) ficam na tabela com "Cortado(a) em 01/12/2026 (D-086)". Telas, funções, tabelas de apoio e chaves de configuração que só serviam ao lançamento por IA saíram das tabelas, porque não têm ID.
- **PRD:** resumo, princípio 7, etapa 2 e "Fora da versão 1" sem lançamento por foto, voz e texto livre. Seção 9: IA-01 a IA-07, IA-14, IA-15, IA-17 e IA-19 a IA-24 cortados; IA-13 sem a leitura de QR e código de barras; IA-16 refeita só com o que já valia para o texto digitado (o termo novo que chega ao juiz do funil conta 1 envio) e marcada como pendência; IA-18 mede custo por chamada. EVD-05 sem a guarda da chave; EVD-06 cortado. Plano: sai a linha "Lançamento por foto, voz e texto livre" e o gatilho "fim da cota de IA" de PLN-05. PLT-06, PLT-09 e PLT-15 sem leitura no aparelho, áudio e voz. PRV-06 diz o que vai à IA agora (termo novo e pergunta com os trechos dos registros). DEF-07 passa a "texto vindo do usuário ou dos registros é dado, nunca instrução", com termo, pergunta e registro no critério, sem enfraquecer a regra. Riscos sem foto, voz e "IA extrai dado errado". Novo bloco "Decisões do corte da IA no lançamento" e nova linha "Código da nota" na seção 23, como a D-086 diz que pode voltar.
- **Spec:** seção 2 sem leitura de texto em foto, QR e transcrição; B3c cancelada, com o que ela decidiria passado a pendência. `visit_private` sem `invoice_key` e `invoice_digest` e sem os índices deles. `ai_call_log.result` sem `unreadable`; `subscription.trigger` sem `ai_quota`; `local_outbox` sem `launch_parse`. Seção 4 sem a fila de foto e voz; S4 cortado. Seção 6 reescrita: `launch_parse` e o formato da proposta cortados; a IA fica em `dict_resolve` (passo 4 do funil) e `ask_vehicle`; regras do pedido à IA, cota e conjuntos de teste reduzidos ao que sobra (instrução maliciosa e perguntas livres). Seção 7: telas "Lançar por texto, foto ou voz" e "Revisão" fora; Visita sem `invoice_check`; estado "erro de leitura" fora. Seção 8: `launch_parse` e `invoice_check` fora; limite `launch_parse` fora. Casos P5 e P6 cortados. Seções 11 e 12 sem áudio; `record_created.origin` sem `photo`, `voice` e `text`. Jornadas J7 e J8 cortadas. Seção 14: B3c, F2-03, F2-04 e F2-05 cortadas; F1-04 sem nota repetida. Seções 15 e 16: saem `ai_max_audio_seconds`, `ai_max_images`, `ai_model_large`, `ai_model_transcribe`, `launch_confidence_min` e `rl_launch_parse_interval_seconds`; `ai_model_small` e `ai_daily_cost_cap_micros` ficam "a definir".
- **Split:** contagem das tarefas e travas; B3c, F2-03, F2-04a, F2-04b e F2-05 cortadas; ondas 20, 21 e 22 sem tarefas; ponto de parada 12 cortado e ponto 4 sem as notas reais. F1-13 e F1-04 sem `invoice_check` nem nota repetida. F2-01 sem o esqueleto de `launch_parse` e sem o modelo maior. F2-10 só com o termo novo. M-0.2.0, M-0.3.0, L-01 e M-1.0.0 sem J7, J8, S4, P5 e P6. Pares de tarefas e dono de funções sem `launch_parse`.
- **DESIGN.md:** saem os tokens `ia` e `iaBorda` e os pares de contraste deles, a regra 6 de cor (fica o número, com a marca do corte), o botão "Atalho" de foto e voz, o campo "Lido pela IA", o campo "Transcrição", o aviso da leitura, o campo lido, o microfone, o estado "Erro de leitura", a tela "Revisão da leitura" e a frase de erro de leitura. A seção 7.15 vira "Lançar e câmera": a câmera fica, para anexar foto sem leitura. A seção 13 ganha uma linha explicando a diferença em relação ao protótipo 3.

## D-089. Decisões editoriais da revisão: onde o corte pedia reposicionar o que fica (IA-02; D-086)

- **Data:** 01/12/2026. **Registrado por:** agente da revisão dos documentos. Nenhuma cria regra: mudam de lugar regras que já existiam e que dependiam de peças cortadas. O QA e o orquestrador podem pedir outra leitura.
- **1. O funil é chamado na tela de escolha do item.** A spec só listava `dict_resolve` na tela "Revisão", que saiu. Para o funil continuar funcionando no papel (DIC-18, REG-01, IA-09), a tela "Escolha do item" passa a citar `dict_resolve` a partir da etapa 2, e a F2-02 entrega essa chamada no app. A ordem entre o funil e o "criar item" da seção 5.4 não está escrita em lugar nenhum (ver D-090).
- **2. F2-10 fica, só com o termo novo.** A fila do termo novo sem sinal já era regra (DIC-18; spec, seção 4). A tarefa perde foto e voz, passa a depender só de F2-02 e troca o ramo para `feature/DIC-18-fila-sem-sinal-termo`, porque IA-17 foi cortado. Quando a cota acaba na saída da fila, o registro continua com `item_text`.
- **3. Casos P9, P10 e P11 refeitos com `dict_resolve`.** Eles testavam a cota com `launch_parse`; a mesma cota continua valendo para o termo novo que chega ao passo 4 do funil. A F2-01 testa no nível da cota e a F2-02 repete de ponta a ponta, como a F2-04a fazia com P5.
- **4. Conjunto de textos com instrução maliciosa (DEF-07) vai para F2-02 e F2-06.** O split o punha na F2-03 (leitura aceita pelo responsável em 30/11/2026). Com ela cortada, cada parte roda onde a IA é chamada: `dict_resolve` na F2-02, `ask_vehicle` na F2-06, com a mesma exigência de 100%.
- **5. Requisitos compartilhados, um a um.** IA-06 cortado: o formulário já pede o essencial (REG-02). IA-07 cortado: sem leitura não há tela de revisão, e o registro só nasce quando o usuário salva o formulário; o princípio 8 do PRD fica como está. IA-13 fica, sem o QR. IA-15 cortado: o modelo maior só servia à leitura do lançamento; no funil, certeza baixa vira pergunta ao usuário (spec, 5.5); com ele saem `ai_model_large` e `launch_confidence_min`. IA-16 fica, com a redação reduzida ao que já valia para o texto digitado, e marcada como pendência. IA-17 cortado (DIC-18 cobre o termo). IA-18 fica, medindo por chamada. IA-08 a IA-12 ficam como estavam.
- **6. O que a B3c decidiria.** `ai_model_small` e `ai_daily_cost_cap_micros` ficam "a definir" e a cláusula de não treino (PRV-06) fica sem dono; o ponto de parada 8 do split já põe "fornecedor e modelos de IA, teto diário de gasto" nas mãos do responsável e não mudou.
- **7. Fora da versão 1 e seção 23 do PRD.** O lançamento por IA e a leitura do código da nota entraram em "Fora da versão 1". Só a leitura do código ganhou linha na seção 23, porque a D-086 diz que ela pode voltar; o "entra quando" é "decisão do responsável", sem condição inventada.
- **8. IA-13 fica só na F2-02.** Na tabela de requisito para feature da spec, IA-13 aponta só para F2-02, onde o funil para no passo 2 quando o termo já está no dicionário. A busca local da F1-02 atende REG-01 e não cita IA-13, e ficou assim; a conta de IDs com feature na seção 14 da spec passou a 235, porque os 17 cortados ficam sem feature. Ajuste pedido pelo QA na primeira conferência.

## D-090. Pendências do responsável deixadas pelo corte da IA no lançamento (IA-02; D-086)

- **Data:** 01/12/2026. **Registrado por:** agente da revisão dos documentos. Nada abaixo trava a etapa 1. Os documentos ficaram coerentes com o que já foi decidido e marcam estes pontos como pendência.
- **Pendências:**
  1. **Cota de IA (IA-16; spec, seção 6 e 16).** A cota gratuita de 10 envios por mês e o teto pago de 300 foram pensados para o lançamento por IA. Falta decidir: se o termo novo do funil continua gastando cota, quanto vale a cota gratuita (`ai_free_sends_per_month`) e o teto pago (`ai_paid_sends_per_month`), e o que o app faz com um termo novo quando a cota acaba (hoje o registro só continua com o texto digitado). A pergunta sobre o carro tem cota própria e não mudou. Antes da 1.0.0 a cota não barra ninguém (PLN-11).
  2. **Modelo, não treino e teto diário (spec, seções 2, 6, 15 e 16).** Eram decisões da B3c, cancelada: o modelo (`ai_model_small`), a garantia de que o fornecedor não treina com os dados (PRV-06) e o teto diário de gasto (`ai_daily_cost_cap_micros`). Sem eles, nenhuma função de IA roda. Caminho possível: decidir no ponto de parada 8, com o que a B3d medir no Gemini.
  3. **Nome e conteúdo da etapa 2.** Ela continua chamada "Lançamento inteligente" no PRD, na spec e no split, mas não tem mais lançamento por IA: entrega funil, pergunta sobre o carro e viagem.
  4. **Persona Carla e jornada da seção 9 do PRD.** Carla "não quer digitar" e quer o histórico "quase sozinho", o que o app deixou de fazer. A jornada dela saiu; a seção 9 ficou sem jornada de teste.
  5. **Fornecedor e total da nota (`invoice_supplier`, `invoice_total_cents` em `visit_private`).** Só a IA os preenchia. A tela de visita manual não tem esses campos. Decidir se entram à mão na visita ou se saem. O valor pago de cada registro continua existindo e continua privado do dono.
  6. **Gatilhos de oferta (PLN-05; `subscription.trigger`).** Saiu "fim da cota de IA". Se o fim da cota de perguntas sobre o carro ou de termos novos deve abrir oferta, é regra nova.
  7. **F2-10 só com o termo novo** (D-089, item 2): confirmar que a tarefa fica assim.
  8. **"Importar histórico" na seção 23 do PRD.** A ideia (a IA propõe registros a partir de planilha ou anotações) continua listada para depois da versão 1. Decidir se fica, já que a IA saiu do lançamento.
  9. **Ícone `microfone`** no conjunto de ícones do `doc/DESIGN.md` e no anexo do desenho: é peça da identidade e não foi tirado. Decidir se fica.
- **Fora da área da revisão, não alterado:** `CLAUDE.md` ainda diz "Texto vindo de foto, nota ou voz é dado, nunca instrução", "Valor pago e chave da nota ficam em tabelas privadas do dono" e "Nada que a IA extrai é gravado sem confirmação do usuário"; `doc/PROGRESSO.md` ainda lista F2-03, F2-04a, F2-04b e F2-05 como "a fazer", a F2-10 com o ramo antigo e o ponto de parada 12 como "não chegou"; `doc/brief-cinema-2-prototipos.md` (tela 5) e o protótipo 3 em `doc/prototipos/` trazem os atalhos de foto e voz no lançar.
- **Omissões que já existiam antes do corte:** a spec não diz em que ordem a escolha do item chama o funil e oferece o "criar item" da seção 5.4; e o passo 5 do funil aplica na garagem do usuário, sem perguntar, a decisão do juiz com certeza alta, o que convive mal com a regra de `CLAUDE.md` "Nada que a IA extrai é gravado sem confirmação do usuário". Não foram mexidas.
- **Número de decisão:** esta revisão usou D-088 a D-090, a faixa inteira.

## D-091. Sessão do responsável no Resend e no Cloudflare; chave de envio criada pelo orquestrador (B3f; PLT-07)

- **Data:** 01/12/2026. **Decidido por:** responsável, ao sair: o orquestrador pode usar a sessão dele no Resend e no Cloudflare para configurar o que as tarefas precisarem.
- **O que foi feito:** pela sessão já aberta no navegador do responsável, o orquestrador criou no Resend uma chave só de envio, chamada `diariodabruta-local`, e a gravou no arquivo `email.env`, fora do repositório, junto com o destinatário de teste (o e-mail da própria conta). A chave foi copiada pelo botão da página e gravada por script: não passou por conversa, captura de tela, registro nem repositório. Nada mais foi mexido na conta: nem as outras chaves, nem domínio, nem plano. No Cloudflare nada foi mexido.
- **Conferência da entrega:** o painel do Resend mostra o envio de teste da B3f como entregue (D-078). Ver a caixa de entrada fica com o responsável.
- **Limites que continuam valendo:** só esses dois serviços. Senha, código de verificação, pagamento, troca de plano, aceite de contrato e ação sem volta continuam parando e chamando o responsável. Ligar o domínio (D-087) depende de DNS e de escolhas do ponto de parada 8.
- **Onde isto ajusta a D-077 e a D-078:** elas dizem que a conta, a chave e o arquivo são do responsável. Continuam sendo; quem criou a chave e preencheu o arquivo, a pedido dele, foi o orquestrador.

## D-092. Domínio verificado no Resend; registros de DNS criados na Hostinger (PLT-07; D-076, D-087)

- **Data:** 01/12/2026. **Decidido por:** responsável. Ele adicionou o domínio `diariodabruta.com.br` no Resend, na região de São Paulo (como propõe a D-076), e autorizou o orquestrador, só desta vez, a usar a sessão dele na Hostinger para criar os 3 registros de DNS que o Resend pede.
- **O que foi criado na Hostinger:** um TXT em `resend._domainkey` (a chave pública de assinatura), um CNAME em `rsend` e um CNAME em `send`, os três com os valores mostrados pelo Resend. Conferido no servidor de nomes do domínio; o Resend passou a mostrar o domínio como verificado.
- **Efeito colateral:** ao receber o primeiro registro, a Hostinger apagou sozinha 3 registros de fábrica do domínio novo: o TXT `_dmarc` com `v=DMARC1; p=reject`, o TXT da raiz com `v=spf1 -all` e o MX nulo da raiz. Está no histórico de DNS da Hostinger, que permite restaurar.
- **Decisão sobre a proteção:** o responsável escolheu deixar como está por ora. O domínio fica sem regra de DMARC e sem SPF na raiz até a B8. Proposta do orquestrador para a B8: recriar o `_dmarc` com `p=reject` e o SPF da raiz com `-all`, que não atrapalham o envio pelo Resend (a assinatura é do próprio domínio e o endereço de retorno fica em `send`); o MX nulo fica de fora enquanto o domínio for remetente.
- **O que não mudou:** o remetente dos testes continua sendo o de teste do fornecedor (D-077). A troca para um endereço do domínio próprio, e qual endereço, fica para a B8. A Hostinger continua fora da autorização geral (D-091): a de hoje valeu para estes 3 registros.

## D-093. content:check: a aprovação de segurança é conferida no passo 10, não no 4 (C4; BAS-02, BAS-08)

- **Data:** 01/12/2026. **Decidido por:** agente da C4, aceito pelo orquestrador.
- **O que aconteceu:** a spec, seção 5.7, põe no passo 4 "todo `safety` tem `approved_by`", e o split pede os passos 1 a 9 verdes na C4, com o 10 verde só depois da C5. Antes da C5 nenhuma linha tem `approved_by`, então as duas coisas não fecham juntas.
- **Decisão:**
  1. O passo 4 confere só a fonte: intervalo, fator de uso severo, inspeção específica e antecipação de lembrete.
  2. O passo 10 confere a aprovação inteira: toda linha que pede aprovação tem `approved_by`, e cada `approved_by` está em commit do responsável (D-094). Sem aprovação, o passo fica pendente; aprovação em commit de agente faz o passo falhar.
  3. Pedem aprovação as linhas de `intervals.json` e `inspections.json` com `safety` verdadeiro, as de item com `safety` verdadeiro, as de item dos componentes de freios, direção e rodas e pneus, as de item da ficha de pneu, as de cinta e guincho, e a inspeção padrão da ficha de pneu. Hoje são 31.
  4. `content:check --strict`, para a esteira de versão, trata passo pendente como falha.
- **Motivo:** cumpre o que o split pede para a C4 e para a C5 sem afrouxar a regra: a falta de aprovação continua aparecendo, como pendência, até a C5.
- **Aberto para o responsável:** conferir a lista de temas do item 3; rodas e pneus entra inteiro (alinhamento, balanceamento, rodízio), pelo lado prudente.

## D-094. content:check: como o passo 10 reconhece o commit do responsável (C4; BAS-08)

- **Data:** 01/12/2026. **Decidido por:** agente da C4, aceito pelo orquestrador.
- **O que aconteceu:** o passo 10 aceita `approved_by` só em commit do responsável. Os agentes e o responsável usam a mesma identidade no git desta máquina, então nome e e-mail do autor não separam um do outro, e o repositório é público, sem lugar para e-mail.
- **Decisão:** para cada `approved_by` preenchido, o script acha por `git blame` o commit que escreveu a linha. A linha vale quando está em commit e a mensagem desse commit não tem o rodapé `Co-Authored-By`, que todo commit de agente leva. Linha fora de commit, ou em commit com o rodapé, faz o passo falhar.
- **Motivo:** é a única marca que hoje separa o commit de agente do commit do responsável.
- **Limite:** a regra depende de o agente seguir a instrução do rodapé.
- **Aberto para o responsável:** reforçar com commit assinado (chave própria do responsável) e fazer o passo 10 exigir a assinatura.

## D-095. Versão da baseline: resumo dos arquivos que vão para o banco (C4; BAS-10)

- **Data:** 01/12/2026. **Decidido por:** agente da C4, aceito pelo orquestrador.
- **O que aconteceu:** o passo 11 confere `dict_meta.baseline_version`, mas nenhum documento diz o formato da versão.
- **Decisão:** a versão é o começo, em 12 caracteres hexadecimais, do SHA-256 dos 14 arquivos de `packages/content` que vão para o banco (fora `coverage_tests.json` e `normalize_cases.json`), cada um com o nome e o conteúdo em JSON compacto. O `content:check` mostra a versão. O passo 11 fica pendente enquanto nenhuma migração grava `baseline_version`; passa quando uma migração grava a versão atual; falha quando a baseline mudou depois da última carga.
- **Motivo:** muda sozinha a cada mudança da baseline, sem ninguém lembrar de subir número, e serve de prova de que a carga é a da versão do código (BAS-10, spec 5.6, recarga).
- **Aberto para o responsável:** trocar por número de versão escrito à mão, se preferir algo legível. A F1-02 grava esta versão na migração de carga.

## D-096. Conciliação dos códigos provisórios das frases de teste: quem fez e o que o responsável revê (C4; BAS-11, BAS-13; D-027)

- **Data:** 01/12/2026. **Decidido por:** orquestrador, com base na D-027. A revisão é do responsável.
- **O que aconteceu:** as 200 frases de `coverage_tests.json` nasceram com item esperado em código provisório (D-027). O agente da C4 ajusta a baseline e não pode ver as 50 frases reservadas (BAS-13). Depois de conciliar as 150 de ajuste, sobravam 16 reservadas apontando para código que não existe, e a cobertura delas parava em 62%.
- **Decisão:** (1) o agente da C4 conciliou à mão as frases de ajuste (58 trocas) e montou com elas uma tabela de código provisório para código real, aplicada por script às 200 frases; nas reservadas ela trocou 4 linhas, sem o agente abri-las. (2) Um agente à parte, que não ajusta a baseline, conferiu depois disso as 50 reservadas contra o nome e os sinônimos de cada item e trocou o item esperado de outras 16. Frase sem item na baseline ficaria como falha; não houve nenhuma. (3) O agente da C4 aplicou esse commit sem abrir. A cobertura das reservadas fechou em 88%.
- **Trocas feitas pela tabela nas reservadas (4):** `itm_guincho_eletrico` para `itm_guincho`; `itm_filtro_ar_motor` para `itm_filtro_ar`; `itm_silencioso_escape` para `itm_silencioso`; `itm_fluido_direcao_hidraulica` para `itm_fluido_direcao`.
- **Trocas feitas pelo agente à parte nas reservadas (16):** `itm_tapete_veiculo` para `itm_tapete`; `itm_toldo_lateral` para `itm_toldo`; `itm_kit_suspensao_elevada` para `itm_kit_lift`; `itm_limpeza_bicos_injetores` para `itm_bico_injetor`; `itm_placa_desatolamento` para `itm_prancha_desatolagem`; `itm_bomba_direcao_hidraulica` para `itm_bomba_direcao`; `itm_filtro_decantador` para `itm_filtro_separador`; `itm_semi_eixo` para `itm_semieixo`; `itm_flexivel_escape` para `itm_flexivel_escapamento`; `itm_fogao_camping` para `itm_fogareiro`; `itm_regulagem_folga_direcao` para `itm_reparo_caixa_direcao`; `itm_boia_tanque_combustivel` para `itm_boia_combustivel`; `itm_radio_multimidia` para `itm_multimidia`; `itm_coroa_pinhao` para `itm_relacao_diferencial`; `itm_engate_reduzida` para `itm_alavanca_reduzida`; `itm_reaperto_parafusos` para `itm_reaperto`.
- **Dúvidas para o responsável:** (a) o decantador foi para o filtro separador de combustível; se a frase quis o decantador de óleo, o item é `itm_catch_can`. (b) O rádio foi para a multimídia; poderia ser o rádio PX ou o VHF. (c) A regulagem da folga da direção foi para o reparo da caixa de direção; a alternativa é `itm_caixa_direcao`, e não existe item de regulagem. (d) O engate da reduzida foi para a alavanca da reduzida; poderia ser o atuador da tração. É o caso mais fraco: se nenhum dos dois servir, a frase conta como falha. (e) O fogão de camping foi para o fogareiro, mais específico que a cozinha embarcada. (f) Nas frases de ajuste, apontado pelo QA: as molas foram para `itm_mola_helicoidal`, e o sinônimo "molas" foi criado com esse alvo; picape costuma ter feixe de molas, e existe `itm_feixe_molas`.
- **Efeito:** se o responsável mudar algum item esperado, o `content:check` é rodado de novo e o percentual das reservadas pode mudar. O número D-096 era da faixa reservada à C4 e não foi usado pelo agente.
- **Cuidado:** esta decisão cita itens esperados de frases reservadas. Agente que ajusta a baseline não lê esta decisão, pela mesma regra que o impede de abrir as frases reservadas (BAS-13).

## D-097. Tema, componentes, navegação e textos do app: como ficou, e o que o DESIGN deixou para o responsável (B5; DSG-14, DSG-15, PLT-12, PLT-13, PLT-15, DSG-08)

- **Data:** 01/12/2026. **Decidido por:** agente da B5, com as respostas do orquestrador ao plano (versão, cópia de segurança, fonte e pontos de IA estão nas D-099 e D-100).
- **Estrutura de `apps/mobile/src/`:** `tema/` (cores, tipografia, medidas, regras de fonte grande, provedor), `icones/` (os 65 desenhos do anexo A.1 e o componente), `marca/` (pneu, rastro), `carro/` (o carro cheio, pequeno e vazio), `componentes/` (o catálogo), `textos/` (provedor da forma de apelido), `catalogo/` (a tela do catálogo), `telas/` e `app/` (a casca de navegação). Os nomes dos tokens de cor e dos estilos de letra são os do DESIGN, em português; os componentes também (`Botao`, `Cartao`, `SeloEstado`...), sem acento no nome. Os valores de cor, tamanho, medida e tipografia foram copiados das tabelas do DESIGN. Testes comparam o código com o próprio `doc/DESIGN.md` (26 tokens nos dois modos, 21 estilos de letra, os pares de contraste da seção 2.3, o conjunto de ícones), para os dois nunca divergirem sem alguém perceber.
- **Navegação:** `expo-router`, com a barra própria do DESIGN 7.3 (cinco posições: Carro, que é a tela inicial, Histórico, Lançar, Viagens e Conta). Cada posição é uma rota de `src/app/(abas)/` que, por enquanto, mostra só o estado vazio do DESIGN, com texto de `packages/texts`. O Lançar é uma rota como as outras até a feature dele existir. A barra some com o teclado aberto no Android (evento do teclado); na web não há teclado de tela, então nada muda ali. A faixa de 24 dp onde o Lançar sobe fica dentro do contêiner da barra, porque o Android não entrega toque fora da área do pai; o contêiner deixa passar o toque onde não há botão.
- **Fonte do sistema:** no Android o próprio `Text` multiplica o tamanho pela fonte do sistema; na web e no catálogo (que simula 100%, 130%, 175% e 200%) o app multiplica à mão e desliga o escalonamento do sistema. As regras da seção 9 do DESIGN são funções puras em `tema/escala-fonte.ts` e têm teste. O rótulo da barra tem teto de 130%.
- **Textos:** `packages/texts` ganhou as áreas `nav`, `selos`, `comum`, `a11y`, `voz` e `catalogo`, ao lado de `baseline` (que não mudou). Mesmo formato da D-044 (objeto plano; texto único ou as três formas `bruta`, `bruto` e `custom`; marcador `{nickname}` e marcadores de valor como `{n}`). `get_text(chave, apelido, params)` busca o texto; o tipo `TextKey` faz a chave errada falhar na checagem de tipos. Testes: três formas exatas, mesmos marcadores nas três, forma `custom` sem artigo do carro nem adjetivo de gênero, nenhuma chave repetida entre áreas, nenhuma chave sobrando, e uma varredura com a API do TypeScript que falha se achar texto escrito direto em `apps/mobile/src` (texto no JSX, ou literal com letras em propriedade de texto, como rótulo, título e rótulo para leitor de tela). A varredura tem teste próprio que prova que ela acha o que deve.
- **Medidas que o DESIGN não fechou ou que se contradizem, e o que foi feito (para o responsável rever):**
  1. Em tela abaixo de 360 dp o palco do carro usa o modo de fonte grande (pontos numerados e lista "Peças do carro"). O DESIGN 9.4 diz que em 320 dp valem as regras de 130%; sem isso as etiquetas do palco da ficha encolhiam para 42 dp, abaixo dos 48 dp da PLT-13.
  2. O botão Lançar tem 8 dp de margem de cada lado da sua posição, e não os 2 dp do DESIGN 7.3: a regra 4.5.3 pede 8 dp entre alvos. As outras quatro abas ficam com a largura toda da posição (72 dp em 360 dp) para o nome caber inteiro; o Lançar fica com 56 dp de largura (mínimo de 48 dp).
  2b. **Texto nunca parte no meio de uma palavra** (DESIGN 9.1, 9.2 e 9.3). O texto quebra entre palavras. Quando a palavra mais larga não cabe na largura que o texto recebe, a letra encolhe só o necessário para ela caber, sem passar do piso de 12 sp (3.2, regra 1). A conta usa a largura real de cada letra de cada instância da Archivo, em `apps/mobile/src/tema/larguras.ts`, gerada dos arquivos de fonte por `apps/mobile/scripts/gerar-larguras.py`, e não mede nada na tela. Casos que o DESIGN descreve: o rótulo da barra cresce até 130% e, se o nome mais largo não couber na posição, todos os rótulos encolhem juntos, na mesma proporção; o botão "Ficha" do topo vira só o ícone quando o apelido, ao lado do botão inteiro, precisaria de mais de duas linhas (9.3); a contagem da sanfona desce para baixo do título em fonte grande; os campos de apelido e os títulos do cabeçalho levam reticências só onde o DESIGN manda (o apelido acima de duas linhas, o sobretítulo em uma linha em 100%).
  3. O campo de digitar: a caixa de 52 dp inteira é o próprio campo (o toque em qualquer ponto dela foca). Antes só o miolo, de 44 dp, era o alvo.
  4. Palco da ficha do carro: o DESIGN não dá a altura do topo do carro. Ficou em 60 dp, o valor que deixa as linhas de etiquetas (topo 4 e 244) sem cortar o carro nem os pontos.
  5. O divisor entre linhas de marcar passou a ser a borda de baixo da própria linha, para duas linhas vizinhas se encostarem (regra 4.5.3, "borda comum").
- **Sobras de IA no DESIGN, para o responsável (D-086):** (i) os ícones `microfone` e `teclado` do anexo A.1 e da seção 5 não foram construídos; (ii) a caixa do campo que falta (7.7) tem só "Não sei"; o segundo botão ("Foto do rótulo") é opcional por propriedade e não tem texto padrão; (iii) a caixa de cota esgotada (7.17) saiu genérica, "limite do plano", com a saída gratuita como botão principal e o texto em `packages/texts`; a frase "Lançar à mão" não foi usada. A seção 13 do DESIGN já lista a retirada dos atalhos de foto e voz, mas estes três pontos ainda citam IA.
- **O catálogo:** a tela `/catalogo` existe só com `EXPO_PUBLIC_CATALOGO=1` no momento do build. Sem a variável ela redireciona para o Carro e o conteúdo do catálogo não entra no pacote (conferido: o pacote da rota tem 257 bytes e o código do catálogo não aparece em nenhum arquivo, `pnpm test:trava` depois de `pnpm build:web`). Os textos de exemplo do catálogo (área `catalogo`, uns 20 KB) continuam no pacote de produção porque o registro de textos importa todas as áreas; separar isso fica para quando o tamanho do pacote importar.
- **Dependências novas** (versões do SDK 58, no catálogo do `pnpm-workspace.yaml`): `expo-router`, `react-native-screens`, `react-native-safe-area-context`, `react-native-svg`, `expo-font`, `expo-linking`, `expo-constants`, `expo-status-bar` e, só para os roteiros, `playwright-core`.
- **Motivo:** o menor conjunto que entrega o catálogo do DESIGN, a casca com as cinco posições e os textos nas três formas de apelido, sem inventar valor.
- **Alternativas:** navegação feita à mão (sem dependência, mas refaria pilha, voltar e links de convite nas etapas seguintes); biblioteca de ícones de terceiros (proibida pelo DESIGN, seção 5).

## D-098. Inspeção automática dos alvos de toque e condições de aparelho do catálogo (B5; PLT-13, PLT-15, DSG-15)

- **Data:** 01/12/2026. **Decidido por:** agente da B5.
- **O que confere (as regras de alvo são as mesmas na web e no Android, em `e2e/catalogo/regras-de-alvos.mjs`, com teste):** todo alvo tem 48 × 48 dp ou mais; dois alvos vizinhos ficam a 8 dp um do outro ou se encostam numa borda comum (alvo dentro de outro conta como o mesmo toque); todo alvo tem nome para leitor de tela; nada rola para o lado; a casca de navegação tem as cinco posições, na ordem, no terço de baixo da tela, e cada uma abre a sua rota. **Só na web, texto:** palavra partida no meio (compara os retângulos de cada palavra, com `Range.getClientRects`; palavra com hífen ou barra pode quebrar ali) e texto cortado (elemento com `overflow` escondido cujo conteúdo é maior que a caixa, ou texto que passa da caixa de um contêiner que corta o que sobra), exceto onde o DESIGN admite reticências (testID `truncavel-*`: apelido do topo e títulos do cabeçalho). No Android a conferência de texto é a revisão das capturas (`--capturas`) de cada seção em 100% e 200%, porque a árvore de vistas do `uiautomator` não diz onde a linha quebra.
- **Web (`pnpm test:alvos`):** Playwright com o Chromium que já está na máquina (a versão do Playwright pede uma compilação do Chromium que não está instalada; o roteiro usa o Chromium mais novo da pasta do Playwright, e não baixa nada; `DDB_CHROMIUM` aponta outro). Abre cada uma das 18 seções do catálogo em tela de 360 dp, claro e escuro, com fonte em 100%, 130% e 200%, e também em 320 dp com 100% e 200%, mais a casca de navegação: 129 telas. A fonte do sistema não existe no navegador; o catálogo a simula (parâmetro `fonte`). Antes é preciso `EXPO_PUBLIC_CATALOGO=1 pnpm build:web`.
- **Android (`pnpm --filter @diariodabruta/e2e test:alvos:android`):** emulador `ddb-b5` (x86_64, Android 16, imagem já instalada), tela em 360 dp (`wm size 1080x2400` e `wm density 480`), fonte do sistema de verdade (`settings put system font_scale`), escuro por `cmd uimode night`. Abre cada seção por link (`diariodabruta://catalogo?secao=...`), lê a árvore de vistas com `uiautomator dump`, rola por partes e aplica as mesmas regras, em dp. Precisa só de `adb`; o Maestro não é necessário para esta conferência, porque ele não entrega o tamanho e a posição dos alvos.
- **Como abrir o catálogo:** no Android, instalar o APK feito com `EXPO_PUBLIC_CATALOGO=1 pnpm build:android --abi x86_64` e abrir o link `diariodabruta://catalogo`; na web, `EXPO_PUBLIC_CATALOGO=1 pnpm build:web`, servir `apps/mobile/dist/web` (`node e2e/catalogo/servidor.mjs 8099`) e abrir `/catalogo`. No catálogo, os controles de cima trocam tema, fonte, largura e forma do apelido.
- **O que a inspeção achou e foi corrigido:** campo de digitar com 44 dp de altura; etiquetas do palco da ficha com 42 dp em 320 dp; abas a 2 dp do Lançar; linhas do checklist separadas por 1 a 5 dp; falta de `aria-selected` nas abas na web. Os resultados do Android estão na linha abaixo.
- **Roteiros Maestro:** `e2e/catalogo/casca.yaml` (a barra tem as cinco posições, abre no Carro e cada uma leva à sua tela) e `e2e/catalogo/catalogo.yaml` (abre o catálogo e as seções por link, e confere o texto de exemplo nas três formas de apelido). Rodam com `maestro --device <serial do emulador ddb-b5> test <arquivo>` (o serial muda a cada partida; ache o do `ddb-b5` com `adb devices` e `adb -s <serial> emu avd name`, e nunca use o de outro projeto); o Maestro já estava instalado na máquina. Na entrega da B5 os dois roteiros rodaram no AVD `ddb-b5` (o Maestro imprime "Running on ddb-b5").
- **Primeira reprovação do QA (02/12/2026), o que mudou:** a inspeção media só alvos e deixou passar palavra partida no meio ("Históric/o" na barra a 360 dp, "A / B…" e "BRT4X4 / 4" no topo em 200%, "diferencia / l" nas sugestões). Agora a inspeção da web também acha palavra partida e texto cortado (ver acima), e o código segue o DESIGN 9.2 e 9.3 (D-097, ponto 2b). Os pontos de reprovação 2 a 4 também foram corrigidos: rebase sobre o main com a D-096, `playwright-core` na versão 1.65.1 (13/11/2026), sem exceção na idade mínima do pnpm, e os roteiros Maestro sem serial de outro projeto.
- **Resultado (02/12/2026):** web, 129 telas, sem palavra partida, sem texto cortado e sem alvo fora da regra, a 360 e 320 dp, em claro e escuro, com fonte em 100%, 130% e 200%; Android no emulador `ddb-b5`, 54 telas (18 seções × claro, escuro e fonte de 200%, a 360 dp), sem problemas de alvo, com revisão das capturas de 200% (barra de abas e topo inteiros); os dois roteiros Maestro passam no `ddb-b5`. Achados do Android: o `uiautomator` troca as aspas por apóstrofos em texto com aspas (o roteiro agora lê os dois); a barra de status e a de navegação cortam alvos que passam por baixo delas (o roteiro ignora o que toca as bordas da tela e confere na rolagem seguinte). O ensaio no Android foi feito com chave de depuração descartável, criada fora do repositório e apagada no fim (D-055). O emulador `ddb-b5` foi apagado.

## D-099. Configuração do app Android: permissões, cópia de segurança e número de versão (B5; PLT-02; achados da D-054)

- **Data:** 01/12/2026. **Decidido por:** agente da B5, com o aval do orquestrador. Pontos 2 e 3 vão ao responsável.
- **Permissões:** `apps/mobile/app.json` declara só `android.permission.INTERNET` e bloqueia `READ_EXTERNAL_STORAGE`, `WRITE_EXTERNAL_STORAGE`, `SYSTEM_ALERT_WINDOW` e `VIBRATE`, que o projeto gerado pelo Expo pede sem o app usar (D-054, achado 1). `USE_BIOMETRIC` e `USE_FINGERPRINT` vinham de uma dependência da prova e não aparecem mais. O que cada etapa precisar (notificação, câmera) entra na configuração junto com a feature. Teste no `pnpm check` confere a lista; o `AndroidManifest.xml` gerado foi lido no build e o arquivo `.apk` foi examinado com `aapt2 dump permissions`: só `INTERNET` (mais a permissão interna do próprio app para receptores dinâmicos, que o Android cria sozinho); as quatro permissões bloqueadas aparecem com `tools:node="remove"` e não chegam ao arquivo.
- **Build do Android com bibliotecas nativas, no Windows (achado novo, afeta quem rodar `pnpm build:android` aqui):** o `expo-router` e o catálogo trazem bibliotecas nativas com código C++ (`react-native-screens`, `react-native-safe-area-context`, `react-native-svg`). O CMake 3.22.1 que o SDK usa por padrão traz o Ninja 1.10, que não aceita caminho de arquivo com mais de 260 caracteres, e o build para com "Filename longer than 260 characters", mesmo com o suporte a caminhos longos ligado no Windows e mesmo com o repositório numa pasta curta (os caminhos passam de 270 caracteres em qualquer pasta). O SDK desta máquina já traz o CMake 3.31.6, com o Ninja 1.12, que aceita. Solução: o plugin `apps/mobile/plugins/cmake-versao.js` escolhe a versão do CMake pela variável `DDB_CMAKE_VERSION`; sem a variável nada muda. No Windows: `DDB_CMAKE_VERSION=3.31.6 pnpm build:android --abi x86_64`. Nenhum componente foi baixado. Além disso, `react-native-gesture-handler`, `react-native-reanimated` e `react-native-worklets` (pares opcionais do `expo-router`, que o app não usa) ficam de fora do build do Android por `expo.autolinking.exclude` em `apps/mobile/package.json`: menos código nativo e nenhuma permissão a mais.
- **Cópia de segurança automática do Android desligada** (`android.allowBackup: false`). Motivo: o banco local guarda valores pagos e notas fiscais, que são da pessoa (CLAUDE.md), e a cópia de segurança do Android os levaria para a nuvem do usuário fora do controle do app. **Para o responsável:** o efeito é que, ao trocar de aparelho, os dados voltam pela sincronização do app, não pela cópia de segurança do Android.
- **Número de versão (`versionCode`):** a regra que os documentos não davam. Decisão do orquestrador: `versionCode = maior × 1.000.000 + menor × 1.000 + correção`, tirado da versão do app (`0.1.0` vira 1000, `1.0.0` vira 1000000). Sem contador manual. O número fica escrito em `app.json` (nada de `app.config.ts`, e os scripts de build da B4 não mudaram), e um teste do `pnpm check` falha se ele não bater com a fórmula. Como a versão `0.0.0` daria zero, e o Android não aceita zero, a versão do app passou a `0.0.1` (versionCode 1). **A regra é revista antes do primeiro envio à loja (1.0.0).**
- **Também em `app.json`:** `scheme: diariodabruta` (links do catálogo e, depois, de convite e transferência), `userInterfaceStyle: automatic` (o app segue o modo do sistema) e o plugin do `expo-router`.

## D-100. Fonte Archivo no app: instâncias fixas geradas do recorte latino do repositório (B5; DSG-14)

- **Data:** 01/12/2026. **Decidido por:** agente da B5, com o aval do orquestrador. A diferença para o DESIGN vai ao responsável.
- **Decisão:** o app usa nove instâncias fixas da Archivo (400, 500, 600 e 700 em largura 100%; 800 em 100%, 112% e 125%; 700 e 800 em 75%), uma por combinação que a escala tipográfica usa (3.2). Elas saem de `apps/mobile/scripts/gerar-fontes.py` (precisa de `fonttools` e `brotli`), que lê `doc/identidade/fontes/archivo/Archivo-var.woff2` e escreve `apps/mobile/assets/fontes/*.ttf` (46 KB cada), junto com a licença `OFL.txt`. O nome do arquivo é `Archivo-<peso>-<largura>`. Um teste confere que toda combinação usada tem arquivo, e que a licença está ao lado. A web usa os mesmos arquivos.
- **Diferença para o DESIGN (3.1), para o responsável:** o DESIGN manda usar a "Archivo completa". O único arquivo no repositório é o recorte latino (235 glifos), que cobre todo o português e os símbolos que o app usa. Baixar a família completa pede rede e não muda nada em português. Caractere fora do recorte (um apelido com letra de outro alfabeto, por exemplo) cai na fonte do sistema, que é a reserva. Se o responsável quiser a família completa, é só trocar o arquivo de origem e rodar o script de novo.
- **Motivo:** o React Native não aplica o eixo de largura de fonte variável do mesmo jeito no Android e na web; instância fixa tem o mesmo desenho nos dois.

## D-101. Nota de correção da D-097, ponto 2b: a 320 dp os nomes das abas ficam abaixo de 12 sp (B5; DSG-14, PLT-13; ressalva do QA)

- **Data:** 02/12/2026. **Decidido por:** orquestrador, a partir da ressalva do QA na aprovação da B5. A escolha é do responsável.
- **O que aconteceu:** a D-097, ponto 2b, diz que a letra encolhe sem passar do piso de 12 sp (DESIGN 3.2, regra 1). No código integrado isso não vale para a barra de baixo em tela de 320 dp: na web os nomes das abas ficam com 11,2 px, em qualquer tamanho de fonte, e o Lançar com 12. Causa, em `Navegacao.tsx`: todos os nomes encolhem juntos pelo menor fator; o Lançar (15 sp) para no piso, 12/15 = 0,8, e esse 0,8 aplicado aos nomes de 14 sp dá 11,2.
- **Por que a tarefa foi aprovada assim:** o "pronto quando" da B5 pede 360 dp, e o DESIGN 9.4 diz que 360 dp é a menor largura que o app garante. A 360 dp nada fica abaixo do piso.
- **O que fica para o responsável:** (a) mesmo corrigindo a conta, a 320 dp "Histórico" com 12 sp ou mais não cabe em um quinto da barra sem partir a palavra. O DESIGN pede ao mesmo tempo cinco posições iguais, piso de 12 sp e nenhuma palavra partida; em 320 dp as três coisas não cabem juntas. (b) A 360 dp os nomes das abas ficam em cerca de 13,2 px em todos os tamanhos de fonte: encolhem do 14 nominal para caber "Histórico" e não crescem até 130% como pede o DESIGN 9.3. Na prática, a fonte do sistema não aumenta a barra.
- **Decisão:** nada muda no código agora. O texto da D-097, ponto 2b, vale com esta ressalva. Se o responsável escolher outra saída (nome mais curto, ícone sem nome em tela estreita, posições de largura diferente ou piso menor só na barra), a mudança entra em tarefa própria.

## D-102. Decisões do responsável em 02/12/2026 sobre as pendências da C4, da B4 e da B5 (BAS-08, BAS-10, BAS-11, PLT-02, DSG-14)

- **Data:** 02/12/2026. **Decidido por:** responsável, em perguntas feitas uma a uma pelo orquestrador.
- **Fornecedor da IA do funil (B3d; D-062):** segue o Gemini na faixa gratuita. As medições da prova ficam na amostra que a cota diária permite. Ligar o faturamento ou trocar de fornecedor continua sendo escolha do responsável no ponto de parada 8.
- **Dúvidas da conciliação das frases de teste (D-096):** (a) decantador: fica o filtro separador. (b) Rádio: muda para `itm_radio_px`. (c) Regulagem da folga da direção: muda para `itm_caixa_direcao`. (d) Engate da reduzida: fica a alavanca da reduzida. (e) Fogão de camping: fica o fogareiro. (f) Molas: fica a mola helicoidal, e o sinônimo "molas" continua com esse destino. As duas trocas entram em tarefa própria (R1), feita por agente que não ajusta a baseline, e o `content:check` roda de novo.
- **Acréscimos da C4 ao dicionário:** aceitos o item "Iluminação interna" com os seus sinônimos, "downpipe" como sinônimo de escapamento esportivo e "gaiola de proteção" como sinônimo de santo antônio.
- **Aprovação de segurança (D-094):** o `content:check` passa a aceitar `approved_by` só em commit assinado pelo responsável. A chave de assinatura é criada pelo responsável e fica só com ele; nenhum agente a cria nem a lê. A mudança entra em tarefa própria (R3), antes da C5.
- **Versão da baseline (D-095):** fica a automática, calculada do conteúdo dos arquivos.
- **Sobras da prova na nuvem (D-058):** a página pública de teste e as imagens são apagadas. O projeto fica, vazio, para a publicação definitiva. As outras pendências da D-058 (celular de verdade, chave definitiva do Android, teto de instâncias, papel da conta padrão, códigos de link nos registros) continuam abertas.
- **Barra de baixo (D-097, D-101):** fica como está. Os nomes das abas não crescem com a fonte do sistema e, abaixo de 360 dp, podem ficar abaixo de 12 sp. Revisão no teste fechado.
- **Android e fonte (D-099, D-100):** aceitas a cópia de segurança do Android desligada, a regra do número interno de versão (a rever antes da loja) e a Archivo só no recorte latino.
- **Documentos depois do corte da IA (D-085, D-086):** o `CLAUDE.md` e o `doc/DESIGN.md` são corrigidos, tirando só o que o corte removeu; a mudança é mostrada ao responsável (tarefa R2). O pedido 2 da Cinema e o protótipo 3 ficam como registro histórico.
- **E-mail de teste (B3f):** chegou na caixa de entrada do responsável.
