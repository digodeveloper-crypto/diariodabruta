# Split: Diário da Bruta

Divisão do trabalho em tarefas e ondas, montada a partir da spec final (`doc/SPEC.md`, versão 1, consolidada). É o roteiro do orquestrador. Se este documento e a spec divergirem, vale a spec; se a spec e o PRD divergirem, vale o PRD. Em qualquer divergência, o orquestrador avisa o responsável antes de qualquer código.

## Como ler este documento

**Quem lê.** O orquestrador lê este documento inteiro. O agente de uma tarefa recebe só o bloco da tarefa dele, como está escrito aqui. Por isso cada bloco diz o que fazer, onde mexer, o que ler e quando está pronto.

**O que todo agente lê, além do bloco da tarefa.** `CLAUDE.md` inteiro. Da spec, as seções 1, 2 e 16. Do PRD, a seção 4 e os requisitos dos IDs citados na tarefa. O campo "Ler" de cada tarefa lista só o que vai além disso. O QA lê o mesmo que o agente, mais a seção 13 da spec.

**Formato de uma tarefa.** Todas têm os mesmos campos, na mesma ordem:

| Campo | O que diz |
| --- | --- |
| ID e nome | O ID é o da seção 14 da spec. Sufixo de letra (F1-03a, F1-03b) marca uma feature dividida em partes. IDs que começam com `M-` são os fechamentos de etapa, criados por este split. |
| O que entregar | O resultado esperado, em poucas frases. |
| Ramo | O ramo da tarefa, com o ID principal do PRD que a spec dá para a feature. |
| Pastas | As únicas pastas em que o agente pode mexer. |
| Ler | Seções da spec e IDs do PRD, além do que todo agente lê. |
| Depende de | Tarefas que precisam estar integradas antes, e travas que só o responsável resolve. |
| Não roda junto com | Tarefas que mexem nos mesmos arquivos. |
| Quem faz | Agente de código, Cinema, QA ou o responsável, e se a tarefa pede o modelo e o esforço mais altos. |
| Pronto quando | Critérios que o QA confere. Vale sempre, além deles, a definição de pronto da seção 1 da spec. |

**Onda.** Grupo de tarefas que podem rodar ao mesmo tempo, cada uma num painel. Nenhuma tarefa depende de outra da mesma onda. Nenhuma onda tem mais de 6 tarefas, porque o limite é de 6 painéis além do orquestrador e do QA, contando os da Cinema. O orquestrador termina uma onda antes de passar à seguinte.

**Exceção das ondas 1 a 3.** Antes do código há duas trilhas: a de design (D1, D2a, D2b), que depende de escolhas do responsável, e a técnica (baseline e prova técnica). A trilha técnica passa para a onda seguinte sem esperar a escolha do responsável na trilha de design. A partir da onda 4 não há exceção.

**Trava.** Algo que impede uma tarefa de começar: uma dependência ainda não integrada, ou uma coisa que só o responsável entrega ou faz (material real, conta, chave, escolha). Uma tarefa travada espera; as outras da onda seguem.

**Ponto de parada.** Momento em que o trabalho para e só o responsável libera. Ao chegar a um, o orquestrador para, resume o que foi entregue e diz o que o responsável precisa decidir. Além dos pontos listados em "Visão geral das ondas", é ponto de parada tudo o que pede login, código de verificação, pagamento, aceite de contrato ou ação sem volta.

**Conflito.** Duas tarefas em conflito mexem nos mesmos arquivos e não rodam ao mesmo tempo. A parte "Riscos do paralelismo" traz a tabela dos pares e a regra de cada arquivo disputado.

**B7 antes de qualquer gravação.** Toda tarefa F1, F2 e F3 que grava dados depende de B7, mesmo quando o campo "Depende de" cita só a tarefa anterior.

**"S e G já entregues".** Quando o "Pronto quando" diz isso, são os cenários S da seção 4 e os testes G da seção 11 da spec que já existem no ramo principal naquele momento.

**Estados em `doc/PROGRESSO.md`.** Só o orquestrador escreve nesse arquivo. Cada tarefa tem um destes estados:

| Estado | Significa |
| --- | --- |
| a fazer | Ainda não foi delegada. |
| em andamento | Um agente está trabalhando nela, no ramo da tarefa. |
| com o QA | O agente entregou e o QA está conferindo. Reprovada, volta a "em andamento". |
| aprovada | O QA aprovou e avisou o orquestrador. Falta integrar. |
| integrada | O commit único aprovado está no ramo principal e o painel foi fechado. |
| parada | Espera uma trava ou um ponto de parada. O arquivo diz qual. |

Uma tarefa só conta como concluída quando está "integrada". Tarefas sem ramo (as do responsável e os fechamentos de etapa) contam como concluídas quando o "Pronto quando" foi cumprido e o orquestrador registrou isso.

## Visão geral das ondas

São 41 ondas e 80 tarefas.

| Onda | Objetivo | Tarefas | Precisa estar pronto antes | Ponto de parada ao fim |
| --- | --- | --- | --- | --- |
| 0 | Criar o repositório. | B1 | Nada. | Não há. |
| 1 | Pedir as 10 direções de identidade, subir o servidor local e começar a baseline. | D1, B2, C1, C3 | B1. | Escolha da identidade pelo responsável, ao fim de D1. Revisão da lista de frases de C3 pelo responsável. |
| 2 | Pedir os 5 protótipos, levantar a primeira parte da baseline e provar os pontos de maior risco. | D2a, C2a, B3a, B3b, B3c, B3e | Identidade escolhida para D2a. B2 para as provas. C1 para C2a. Cinco notas fiscais reais para B3c. | Escolha do protótipo pelo responsável, ao fim de D2a. |
| 3 | Escrever doc/DESIGN.md, completar a baseline, terminar as provas e publicar o serviço no Cloud Run. | D2b, C2b, B3d, B3f, B4 | Protótipo escolhido para D2b. C2a para C2b e B3d. B3a e B3b para B4. | Resultado da prova técnica e escolha dos fornecedores, quando B3a a B3f terminarem. |
| 4 | Construir o tema e os componentes, a sync_apply completa e a base de produção. Fechar o teste de cobertura da baseline. | C4, B5, B7, B8 | doc/DESIGN.md no repositório para B5, B7 e B8. Prova técnica liberada pelo responsável para B7 e B8. C2b e C3 para C4. | Não há. |
| 5 | Entregar a entrada com consentimento e aprovar os itens de segurança da baseline. | C5, B6 | B5 e B8 para B6. C4 para C5. | Aprovação dos itens de segurança da baseline pelo responsável (C5). |
| 6 | Carregar a baseline nas tabelas do dicionário e entregar a busca local. | F1-02 | C5 aprovada e B7. | Não há. |
| 7 | Cadastrar o veículo, o apelido e os componentes. | F1-01 | B6, B7 e F1-02. | Não há. |
| 8 | Criar as tabelas do registro e as regras de estado no servidor e em packages/core. | F1-03a | F1-01 e F1-02. | Não há. |
| 9 | Entregar a escolha do item e a ficha. | F1-03b | F1-03a. | Não há. |
| 10 | Abrir as três frentes que só dependem do registro. | F1-05a, F1-06, F1-13 | F1-03b. | Não há. |
| 11 | Entregar anexos com evidência e o motor de lembretes. | F1-04, F1-07a | F1-13 para F1-04. F1-06 para F1-07a. | Não há. |
| 12 | Entregar edição e lixeira, as telas de lembrete, as notificações locais e a ficha do carro. | F1-05b, F1-07b, F1-07c, F1-08a | F1-05a, F1-07a e F1-04. | Não há. |
| 13 | Entregar mapa elétrico e calibragem, os lembretes de documento e afins, o painel de métricas e a fila de envio. | F1-08b, F1-10, F1-12, F1-14 | F1-08a, F1-07b, F1-07c e F1-05b. | Não há. |
| 14 | Gerar o PDF da ficha e entregar arquivar, exportar e excluir com todas as tabelas da etapa. | F1-08c, F1-11 | F1-08b. Todas as tarefas da etapa 1 que criam tabela, para F1-11. | Não há. |
| 15 | Fechar a jornada J1 inteira. | F1-09 | F1-07, F1-08 e F1-10 completas. | Não há. |
| 16 | Rodar a etapa inteira, marcar a versão e parar. | M-0.1.0 | Todas as tarefas F1 integradas. | Fim da etapa 1 (0.1.0). Só o responsável libera a etapa 2. |
| 17 | Abrir as duas trilhas da etapa: a interface de IA com cota e a viagem com checklist. | F2-01, F2-08 | 0.1.0 validada pelo responsável (M-0.1.0). | Não há. |
| 18 | Entregar o funil do dicionário, a pergunta sobre o carro e a volta da viagem. | F2-02, F2-06, F2-09 | F2-01 para F2-02 e F2-06. F2-08 para F2-09. | Não há. |
| 19 | Entregar o lançamento por texto livre com revisão, e a promoção, a faxina e o painel do dicionário. | F2-03, F2-07 | F2-02. | Não há. |
| 20 | Fazer o servidor ler nota, rótulo e hodômetro. | F2-04a | F2-03. Notas fiscais, rótulos e fotos de hodômetro reais cedidos pelo responsável. | Não há. |
| 21 | Entregar câmera, leitura no aparelho, QR code e a revisão da nota. | F2-04b | F2-04a. | Não há. |
| 22 | Entregar o lançamento por voz com transcrição. | F2-05 | F2-04b. Áudios reais cedidos pelo responsável. | Não há. |
| 23 | Fazer foto, voz e termo novo esperarem na fila quando não há sinal. | F2-10 | F2-04b e F2-05. | Não há. |
| 24 | Rodar a etapa inteira, marcar a versão e parar. | M-0.2.0 | Todas as tarefas F2 integradas. | Fim da etapa 2 (0.2.0). Só o responsável libera a etapa 3. |
| 25 | Entregar a base comum de todo link público. | F3-01 | 0.2.0 validada (M-0.2.0). Plano de lançamento e testadores do período fechado definidos pelo responsável. | Não há. |
| 26 | Entregar a confirmação da oficina no servidor e os motoristas convidados. | F3-02a, F3-03 | F3-01. | Não há. |
| 27 | Entregar as telas e a página da oficina, e a remoção de identidade pelo administrador. | F3-02b, F3-02c | F3-02a. | Não há. |
| 28 | Entregar a transferência enviada pelo dono no servidor e o material da oficina. | F3-04a, F3-08 | F3-03 e F3-02 completa. | Aprovação do material da oficina pelo responsável (F3-08). |
| 29 | Entregar as telas da transferência enviada e o relatório de venda. | F3-04b, F3-07 | F3-04a. | Não há. |
| 30 | Entregar o pedido cego de histórico e a procura diária. | F3-05a | F3-04b e F3-07. | Não há. |
| 31 | Entregar liberação, cancelamento, aceite, recusa, bloqueio, denúncia e as exclusões com transferência aberta. | F3-05b | F3-05a. | Não há. |
| 32 | Entregar as telas de solicitar histórico e de pedido recebido. | F3-05c | F3-05b. | Não há. |
| 33 | Entregar a conciliação de históricos e a cadeia de donos. | F3-06 | F3-05c. | Não há. |
| 34 | Rodar a etapa inteira, marcar a versão e parar. | M-0.3.0 | Todas as tarefas F3 integradas. | Fim da etapa 3 (0.3.0). Só o responsável libera o teste fechado. |
| 35 | Abrir o teste fechado e criar as contas de desenvolvedor. | T-01, L-02a | 0.3.0 validada (M-0.3.0). Lista de testadores e plano de lançamento do responsável. | Início do teste fechado: o responsável libera antes de qualquer testador entrar. Contas de desenvolvedor: login, pagamento e aceite de contrato. |
| 36 | Acompanhar o teste fechado e adiantar iPhone, fichas das lojas e domínio. | T-02, L-01, L-02b, L-06 | T-01 e L-02a. Revisão jurídica dos termos e da política para L-06. | Validação do sinal de hábito e das premissas pelo responsável (T-02). Aprovação das fichas das lojas. |
| 37 | Ligar os planos e os limites, e as notificações pelos serviços das lojas. | L-03, L-05 | T-02 e L-02 completa. Simulação de custo e confirmação de cota, armazenamento e preço pelo responsável. | Ligar `plan_enforced` em produção é ação do responsável. |
| 38 | Entregar a assinatura pelas lojas, por último. | L-04 | L-03. | Contratos e produtos de cobrança nas lojas: login, pagamento e aceite de contrato. |
| 39 | Testar de novo a restauração e a segurança contra a produção. | L-07 | L-04 e L-06. | Não há. |
| 40 | Marcar a versão 1.0.0 e publicar. | M-1.0.0 | Todas as tarefas L integradas. | Publicação nas lojas e divulgação: ação sem volta, só com o responsável. |

**Pontos de parada, na ordem em que aparecem**

1. Criação do repositório no GitHub e proteção do ramo principal (B1): login.
2. Escolha da identidade entre as 10 direções (fim de D1). Trava D2a.
3. Revisão da lista de frases de teste (C3). Trava C4.
4. Entrega das cinco notas fiscais reais e criação das contas e chaves dos fornecedores de IA e de e-mail (B3c, B3d, B3f): login, pagamento e aceite de contrato.
5. Escolha do protótipo entre as 5 opções (fim de D2a). Trava D2b.
6. Conta e serviço no Cloud Run (B4): login, pagamento e aceite de contrato.
7. Aprovação de `doc/DESIGN.md` (D2b). Trava B5, B7 e B8, e com eles todo código definitivo do app.
8. Resultado da prova técnica e escolha dos fornecedores (fim da onda 3). O responsável decide hospedagem da sincronização, banco cifrado na web, fornecedor e modelos de IA, teto diário de gasto, modelo de vetores, limiares e fornecedor de e-mail, e confirma as premissas da seção 15 da spec marcadas "Prova técnica". Trava B7 e B8.
9. Projeto de produção e fornecedor de e-mail em produção (B8), e login com Google (B6): login, pagamento e aceite de contrato.
10. Aprovação dos itens de segurança da baseline (C5). Trava F1-02 e, com ela, a etapa 1.
11. Fim da etapa 1, versão 0.1.0 (M-0.1.0). Trava a etapa 2.
12. Entrega de notas fiscais, rótulos, fotos de hodômetro e áudios reais (antes de F2-04a e de F2-05).
13. Fim da etapa 2, versão 0.2.0 (M-0.2.0). Trava a etapa 3.
14. Plano de lançamento e testadores do período fechado definidos (antes de F3-01).
15. Aprovação do material da oficina (F3-08).
16. Fim da etapa 3, versão 0.3.0 (M-0.3.0). Trava o teste fechado.
17. Início do teste fechado (T-01).
18. Contas de desenvolvedor do Google e da Apple (L-02a): login, pagamento, verificação de identidade e aceite de contrato.
19. Fim do teste fechado: sinal de hábito validado e premissas confirmadas (T-02). Trava L-03.
20. Aprovação das fichas das lojas (L-02b). Termos e política revisados por advogado, e domínio (L-06).
21. Simulação de custo e confirmação de cota gratuita, limite de armazenamento e preço; ligar `plan_enforced` em produção (L-03).
22. Produtos de cobrança e contratos nas lojas (L-04).
23. Publicação da 1.0.0 nas lojas e divulgação (M-1.0.0): ação sem volta.

Em cada fechamento de etapa, publicar a versão em produção também pede liberação do responsável.

## Antes do código

Esta parte cobre as ondas 0 a 3. Nenhuma tela definitiva do app nasce aqui.

**O que corre em paralelo.** A trilha de design (D1, D2a, D2b) depende do responsável em dois momentos: a escolha da identidade e a escolha do protótipo. A busca no INPI foi adiada pelo responsável: não é tarefa deste split e não trava nada. A baseline do dicionário (C1, C2a, C2b, C3) e a prova técnica (B1, B2, B3a a B3f, B4) não dependem do design e correm ao lado dela. C4 e C5, que fecham a baseline, ficam nas ondas 4 e 5, descritas na parte "Base".

**O que trava o quê.**

- A identidade escolhida trava D2a. O protótipo escolhido trava D2b.
- Nenhuma tela definitiva começa antes de a identidade e o protótipo estarem escolhidos e de `doc/DESIGN.md` existir. Isso trava B5 e tudo o que vem depois dela. B7 e B8 não têm tela, mas a spec também as faz esperar o design (premissa 17 da seção 15).
- O resultado da prova técnica, liberado pelo responsável, trava B7 e B8.
- A aprovação dos itens de segurança da baseline (C5) trava F1-02.

**O que é definitivo e o que é descartável.** O repositório (B1), o servidor local com a primeira tabela (B2) e a configuração do serviço no Cloud Run (B4) são definitivos. Em B3a a B3f, as telas e as funções de prova são descartáveis: ficam no ramo da tarefa, que o orquestrador guarda sem integrar. Do ramo de uma prova só sobem para o ramo principal `doc/decisoes.md` e os conjuntos de teste reaproveitáveis em `e2e/` (decisão aceita pelo responsável em 30/11/2026: a spec diz que o código de prova é descartável, mas não diz onde ele fica). O app e a página publicados em B4 são os da prova e também são descartáveis.

**Decisões da prova técnica.** Cada prova registra em `doc/decisoes.md` o que mediu e o que propõe. O agente propõe; quem escolhe fornecedor, modelo e hospedagem é o responsável, no ponto de parada do fim da onda 3. Se uma prova falhar, vale a alternativa da tabela de decisões da seção 2 da spec, e a mudança também passa pelo responsável.

### Onda 0: partida

Objetivo: Criar o repositório.

Tarefas: B1.

Precisa estar pronto antes: Nada.

Ponto de parada ao fim: Não há.

#### B1: Repositório e esteira local

- **O que entregar:** Criar o monorepo com espaços de trabalho e as pastas da seção 2 da spec: `apps/mobile`, `apps/public`, `packages/core`, `packages/content`, `packages/texts`, `supabase/`, `sync/`, `e2e/` e `doc/`. Montar a esteira local com os comandos de teste, a verificação de segredos antes de cada commit e o arquivo de mudanças. Proteger o ramo principal e deixar a esteira do GitHub rodando só em marca de versão. Fixar gerenciador de pacotes, versões de Node e do Expo, executor de testes e verificador de segredos, e registrar cada escolha em `doc/decisoes.md`. Este repositório é definitivo.
- **Ramo:** `feature/GIT-08-repositorio`
- **Pastas:** Raiz do repositório (arquivos de configuração), as pastas da seção 2 (só a criação, vazias) e `doc/decisoes.md`.
- **Ler:** Spec: 13, 14 (regras do plano e linha B1). PRD: GIT-01 a GIT-09, PLT-01.
- **Depende de:** nenhuma. Trava: criar o repositório no GitHub e proteger o ramo principal pedem login; pare e chame o responsável.
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço à escolha do orquestrador; na dúvida, o mais alto.
- **Pronto quando:** Um commit com uma credencial falsa é barrado pela verificação de segredos. Os comandos de teste rodam na máquina local, mesmo sem testes ainda. O ramo principal recusa envio direto. As escolhas de ferramenta estão em `doc/decisoes.md`. Nenhum caminho do repositório usa outra pasta de documentos que não `doc/`.

### Onda 1: identidade, servidor local e início da baseline

Objetivo: Pedir as 10 direções de identidade, subir o servidor local e começar a baseline.

Tarefas: D1, B2, C1, C3.

Precisa estar pronto antes: B1.

Ponto de parada ao fim: Escolha da identidade pelo responsável, ao fim de D1. Revisão da lista de frases de C3 pelo responsável.

#### D1: Pedido 1 da Cinema: 10 direções de identidade

- **O que entregar:** A squad Cinema executa o pedido de `doc/brief-cinema-1-identidade.md` e entrega as 10 direções de identidade em HTML: logotipo, ícone, paleta e a representação da Bruta. O QA confere a entrega contra o pedido. O responsável escolhe uma direção; ninguém escolhe por ele. Não há protótipo de tela nem código do app nesta tarefa.
- **Ramo:** `feature/DSG-03-identidade`
- **Pastas:** A pasta que o pedido da Cinema indicar. Nenhuma pasta de código. Se o pedido não indicar pasta, o orquestrador pergunta ao responsável (decisão aceita pelo responsável em 30/11/2026).
- **Ler:** A Cinema lê `CLAUDE.md`, `doc/brief-cinema-1-identidade.md` e as seções 3, 4 e 19 do PRD. Spec: 14 (linha D1). PRD: DSG-03, DSG-04, DSG-11, DSG-13.
- **Depende de:** B1
- **Não roda junto com:** nenhuma
- **Quem faz:** Cinema, chamada pelo orquestrador. O QA confere contra o pedido. O responsável escolhe.
- **Pronto quando:** As 10 direções estão entregues em HTML e o QA aprovou contra o pedido. Nenhuma direção usa marca, personagem ou imagem de terceiros, e o veículo desenhado é genérico (DSG-04). O responsável escolheu uma direção e a escolha está registrada em `doc/decisoes.md`.

#### B2: Supabase e sincronização locais, com a primeira tabela

- **O que entregar:** Subir o Supabase e o serviço de sincronização em Docker, na máquina local. Criar por migração a tabela `profile`, com segurança por linha ativa na mesma migração e a linha criada por gatilho no cadastro. Escrever os testes de segurança G1 e G2 e o começo dos dados de teste da seção 13 da spec (as contas das personas). Este ambiente é definitivo.
- **Ramo:** `feature/DEF-01-servidor-local`
- **Pastas:** `supabase/`, `sync/`, `e2e/` (testes G e dados de teste) e `doc/decisoes.md`.
- **Ler:** Spec: 3.1, 3.2 (`profile`), 4 (princípios), 11 (segurança por linha e testes de segurança obrigatórios), 13. PRD: DEF-01, DEF-02, DEF-09, PLT-05.
- **Depende de:** B1
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança).
- **Pronto quando:** G1 e G2 passam no ambiente local. O ambiente sobe com um comando, sem senha nem chave em arquivo versionado. `profile` só muda por migração.

#### C1: Esquemas da baseline, normalização e busca

- **O que entregar:** Definir o esquema de cada arquivo de `packages/content` listado na seção 5.1 da spec, com um arquivo de exemplo por esquema. Escrever em `packages/core` as funções puras `normalize`, `normalize_plate` e `search_items`, seguindo as seções 5.2 e 5.3. Incluir `normalize_cases.json` com os casos N. Não levantar conteúdo da baseline: isso é de C2a e C2b.
- **Ramo:** `feature/BAS-05-esquemas-normalizacao`
- **Pastas:** `packages/content` (esquemas, exemplos e `normalize_cases.json`) e `packages/core` (normalização e busca).
- **Ler:** Spec: 5.1, 5.2, 5.3, 13. PRD: BAS-05, BAS-06.
- **Depende de:** B1
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (regras de cálculo).
- **Pronto quando:** Os casos N1 a N64 da seção 5 passam como testes unitários. Cada esquema valida o seu arquivo de exemplo e recusa um arquivo com campo fora do formato.

#### C3: Lista de 200 frases de teste da baseline

- **O que entregar:** Escrever as 200 frases de teste de cobertura no formato de `coverage_tests.json` (`phrase`, `term`, `expected_item`, `reserved`), com 50 marcadas como reservadas. O agente desta tarefa não pode ser o mesmo de C2a, C2b nem de C4, e não lê a baseline levantada. O responsável revisa a lista. Se faltar referência para o que um dono de 4x4 escreveria, o agente pergunta; não inventa termo técnico.
- **Ramo:** `feature/BAS-11-frases-de-teste`
- **Pastas:** `packages/content`, só o arquivo `coverage_tests.json`.
- **Ler:** Spec: 5.1 (linha `coverage_tests.json`), 5.7 (passos 6 e 9). PRD: BAS-11.
- **Depende de:** B1 (a spec diz nenhuma; o split põe B1 porque a tarefa precisa do repositório para ter ramo).
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código que não participa de C2a, C2b nem de C4. Modelo e esforço à escolha do orquestrador.
- **Pronto quando:** O arquivo tem 200 frases, 50 com `reserved` verdadeiro. O responsável revisou a lista e a revisão está registrada em `doc/PROGRESSO.md` pelo orquestrador.

### Onda 2: protótipos, amostra da baseline e prova técnica

Objetivo: Pedir os 5 protótipos, levantar a primeira parte da baseline e provar os pontos de maior risco.

Tarefas: D2a, C2a, B3a, B3b, B3c, B3e.

Precisa estar pronto antes: Identidade escolhida para D2a. B2 para as provas. C1 para C2a. Cinco notas fiscais reais para B3c.

Ponto de parada ao fim: Escolha do protótipo pelo responsável, ao fim de D2a.

#### D2a: Pedido 2 da Cinema: 5 protótipos navegáveis

- **O que entregar:** Primeira parte de D2 da spec. A squad Cinema executa o pedido de `doc/brief-cinema-2-prototipos.md` e entrega 5 protótipos navegáveis, feitos sobre a identidade escolhida em D1. O QA confere contra o pedido. O responsável escolhe um protótipo; ninguém escolhe por ele. Os protótipos não são código do app.
- **Ramo:** `feature/DSG-12-prototipos`
- **Pastas:** A pasta que o pedido da Cinema indicar. Nenhuma pasta de código (decisão aceita pelo responsável em 30/11/2026, como em D1).
- **Ler:** A Cinema lê `CLAUDE.md`, `doc/brief-cinema-2-prototipos.md` e as seções 3, 4 e 19 do PRD. Spec: 7 (o que cada tela contém), 14 (linha D2). PRD: DSG-12 a DSG-15.
- **Depende de:** D1. Trava: identidade escolhida pelo responsável.
- **Não roda junto com:** nenhuma
- **Quem faz:** Cinema. O QA confere contra o pedido. O responsável escolhe.
- **Pronto quando:** Os 5 protótipos estão entregues e o QA aprovou contra o pedido. O responsável escolheu um e a escolha está registrada em `doc/decisoes.md`.

#### C2a: Baseline, primeira parte: arquivos de estrutura e amostra de itens

- **O que entregar:** Primeira parte de C2 da spec. Levantar os arquivos de estrutura da baseline (`sheets.json` com as chaves de campo reservadas da seção 5.1, `components.json`, `locations.json`, `documents.json`) e uma primeira leva de pelo menos 50 itens em `items.json`, com os sinônimos deles em `synonyms.json`. Essa amostra é o que a prova B3d usa. Cada sistema levantado ganha um relatório. Fato sem fonte fica fora: intervalo e especificação só entram com fonte anotada, e nada de dado de fábrica de um veículo específico.
- **Ramo:** `feature/BAS-01-baseline-estrutura`
- **Pastas:** `packages/content` (arquivos de dados e relatórios por sistema). Não mexe nos esquemas de C1 nem em `coverage_tests.json`.
- **Ler:** Spec: 5.1, 5.2, 5.7, 3.6 (formato dos códigos). PRD: seção 11 inteira, BAS-01 a BAS-04, BAS-07.
- **Depende de:** C1
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código que não fez C3. Modelo e esforço mais altos (conteúdo com fonte).
- **Pronto quando:** Os arquivos de estrutura validam nos esquemas de C1. `items.json` tem 50 itens ou mais, com sinônimos, e valida. As chaves de campo reservadas e o código `itm_conferencia_mensal` existem. Há um relatório para cada sistema levantado, com as fontes.

#### B3a: Prova: registro sem sinal entre Android e web

- **O que entregar:** Provar que um registro criado sem sinal no app Android aparece na web depois de sincronizar, e o contrário, passando por uma `sync_apply` mínima. Medir se o serviço de sincronização auto-hospedado aguenta conexões longas no Cloud Run e propor a hospedagem. As telas e a função desta prova são descartáveis: ficam no ramo da tarefa e não entram no ramo principal. Sobem só as decisões em `doc/decisoes.md` e os testes reaproveitáveis em `e2e/`.
- **Ramo:** `feature/PLT-10-prova-sincronizacao`
- **Pastas:** `doc/decisoes.md` e `e2e/` no que sobe. Código de prova em `apps/mobile`, `supabase/` e `sync/`, só no ramo da tarefa.
- **Ler:** Spec: 2 (prova técnica, linha B3a), 4, 8.2, 13 (camada de sincronização), 15 (dúvidas que a prova técnica responde). PRD: PLT-08, PLT-10.
- **Depende de:** B2
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (sincronização).
- **Pronto quando:** Os cenários S1 e S2 passam na prova, com dois clientes e a rede cortada por comando. A proposta de hospedagem do serviço de sincronização está em `doc/decisoes.md`, com o que foi medido. Se a prova falhar, a alternativa da tabela de decisões da seção 2 está descrita, sem ser adotada: quem decide é o responsável.

#### B3b: Prova: mesmo código de tela no Android e na web

- **O que entregar:** Provar que o mesmo código de tela roda no Android e na web, com o banco local nos dois. Testar o banco local cifrado na web e o comportamento com várias abas abertas, e propor a decisão. A tela de prova é descartável e fica só no ramo da tarefa.
- **Ramo:** `feature/PLT-01-prova-tela-unica`
- **Pastas:** `doc/decisoes.md` no que sobe. Código de prova em `apps/mobile`, só no ramo da tarefa.
- **Ler:** Spec: 2 (prova técnica, linha B3b), 7 (Web), 11 (No aparelho), 15 (dúvidas que a prova técnica responde). PRD: PLT-01, PLT-06.
- **Depende de:** B2
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (sincronização e segurança).
- **Pronto quando:** Uma tela de prova lê e grava no banco local no emulador Android e no navegador. `doc/decisoes.md` registra o que foi medido e a proposta sobre banco cifrado e várias abas na web.

#### B3c: Prova: foto de nota vira proposta, com custo medido

- **O que entregar:** Provar que uma foto de nota vira registros propostos, com o texto lido no aparelho e a IA chamada só pelo servidor. Medir o custo por envio em pelo menos dois fornecedores, com as cinco notas reais cedidas pelo responsável, e rodar o subconjunto dos casos de teste da IA da seção 6. Propor fornecedor, modelo pequeno, modelo maior, modelo de transcrição, teto diário de gasto, `launch_confidence_min` e a configuração de não treino. O texto vindo da nota é dado, nunca instrução.
- **Ramo:** `feature/IA-02-prova-nota`
- **Pastas:** `doc/decisoes.md` e `e2e/ai/` (conjuntos de teste) no que sobe. Código de prova em `apps/mobile` e `supabase/`, só no ramo da tarefa.
- **Ler:** Spec: 2 (prova técnica, linha B3c), 6, 11 (o que a LGPD pede), 15 (premissas marcadas "Prova técnica"), 16.2. PRD: IA-02, IA-14, IA-15, IA-18, PRV-06.
- **Depende de:** B2. Travas: cinco notas fiscais reais cedidas pelo responsável; contas e chaves dos fornecedores de IA criadas pelo responsável (login, pagamento e aceite de contrato). Nenhuma chave em arquivo, conversa ou commit.
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança).
- **Pronto quando:** As cinco notas passam pela prova nos dois fornecedores. `doc/decisoes.md` traz, por fornecedor: custo por envio medido, acerto no subconjunto de testes, região dos serviços e como se garante o não treino (PRV-06). Traz também a proposta dos valores de `ai_model_small`, `ai_model_large`, `ai_model_transcribe`, `ai_daily_cost_cap_micros` e `launch_confidence_min`, e a resposta sobre a leitura de cupom térmico no aparelho.

#### B3e: Prova: notificação local com o app fechado

- **O que entregar:** Provar que uma notificação local de lembrete dispara com o app fechado, em dois aparelhos Android, um deles com economia de bateria agressiva. Registrar o comportamento e o que o app precisa pedir ao usuário para a notificação chegar. O código de prova é descartável.
- **Ramo:** `feature/LEM-08-prova-notificacao`
- **Pastas:** `doc/decisoes.md` no que sobe. Código de prova em `apps/mobile`, só no ramo da tarefa.
- **Ler:** Spec: 2 (prova técnica, linha B3e), 10, 15 (dúvidas que a prova técnica responde). PRD: LEM-08.
- **Depende de:** B2. Trava: dois aparelhos Android de verdade, operados pelo responsável ou pelo QA.
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço à escolha do orquestrador; na dúvida, o mais alto.
- **Pronto quando:** O resultado nos dois aparelhos está registrado em `doc/decisoes.md`, com modelo do aparelho, versão do sistema e o que aconteceu com o app fechado.

### Onda 3: DESIGN.md, baseline completa e fim da prova técnica

Objetivo: Escrever doc/DESIGN.md, completar a baseline, terminar as provas e publicar o serviço no Cloud Run.

Tarefas: D2b, C2b, B3d, B3f, B4.

Precisa estar pronto antes: Protótipo escolhido para D2b. C2a para C2b e B3d. B3a e B3b para B4.

Ponto de parada ao fim: Resultado da prova técnica e escolha dos fornecedores, quando B3a a B3f terminarem.

#### D2b: doc/DESIGN.md

- **O que entregar:** Segunda parte de D2 da spec. Depois que o responsável escolher o protótipo, a Cinema escreve `doc/DESIGN.md` com a identidade visual que o app vai seguir: cores em modo claro e escuro, tipografia, componentes, espaçamentos e a voz do carro nas três formas de apelido. O documento precisa bastar para B5 montar o tema e o catálogo de componentes sem voltar ao protótipo.
- **Ramo:** `feature/DSG-12-design-md`
- **Pastas:** `doc/`, só o arquivo `DESIGN.md`.
- **Ler:** A Cinema lê `CLAUDE.md`, `doc/brief-cinema-2-prototipos.md` e as seções 3, 4 e 19 do PRD. Spec: 7, 14 (linhas D2 e B5). PRD: DSG-12 a DSG-15.
- **Depende de:** D2a. Trava: protótipo escolhido pelo responsável.
- **Não roda junto com:** nenhuma
- **Quem faz:** Cinema. O QA confere. O responsável aprova o documento, porque `doc/` só muda por decisão dele.
- **Pronto quando:** `doc/DESIGN.md` está no repositório, aprovado pelo responsável. Cobre modo claro e escuro, fonte do sistema em 200%, tela de 360 px de largura e as três formas de apelido.

#### C2b: Baseline, segunda parte: levantamento completo

- **O que entregar:** Segunda parte de C2 da spec. Completar o levantamento, sistema por sistema, até cobrir todos os blocos da seção 11 do PRD: o restante de `items.json` e `synonyms.json`, mais `brands.json`, `products.json`, `intervals.json`, `inspections.json`, `terrains.json`, `occurrences.json`, `coherence.json` e `blocklist.json`. Toda linha de intervalo, o fator de uso severo e toda inspeção específica têm fonte; sem fonte, a linha não existe. O agente não preenche `approved_by`: esse campo é do responsável, em C5. Um relatório por sistema.
- **Ramo:** `feature/BAS-01-baseline-completa`
- **Pastas:** `packages/content` (arquivos de dados e relatórios por sistema) e `packages/texts` (textos de `text_key`, `inspection_key`, `label_key` e `question_key`). Não mexe em `coverage_tests.json`.
- **Ler:** Spec: 5.1, 5.2, 5.7, 3.6 (formato dos códigos). PRD: seção 11 inteira, BAS-01 a BAS-04, BAS-07.
- **Depende de:** C2a
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código que não fez C3. Modelo e esforço mais altos (conteúdo com fonte). Se o levantamento não couber em um agente, o orquestrador divide por bloco da seção 11 do PRD, uma tarefa por vez, sempre em sequência, porque todas mexem nos mesmos arquivos.
- **Pronto quando:** Todos os blocos da seção 11 do PRD estão entregues, com fonte onde exigido. Os arquivos validam nos esquemas de C1. Nenhuma regra, inspeção ou intervalo cita marca, e nenhum campo traz litro, torque ou dado de fábrica de um veículo específico. Há um relatório por sistema.

#### B3d: Prova: termo fora da baseline passa pelo funil

- **O que entregar:** Provar que um termo fora da baseline passa pelos passos do funil da seção 5.5 da spec e volta classificado, usando a amostra de C2a. Medir e propor o modelo e a dimensão dos vetores e os limiares iniciais do funil e da faxina. O código de prova é descartável e fica só no ramo da tarefa.
- **Ramo:** `feature/DIC-01-prova-funil`
- **Pastas:** `doc/decisoes.md` e `e2e/ai/` no que sobe. Código de prova em `supabase/`, só no ramo da tarefa.
- **Ler:** Spec: 2 (prova técnica, linha B3d), 5.2, 5.3, 5.5, 5.6, 3.6 (`dict_candidate`, `dict_decision`, `dict_embedding`), 16.2. PRD: DIC-01.
- **Depende de:** B2, C1, C2a. Trava: chave do fornecedor de IA criada pelo responsável.
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor).
- **Pronto quando:** Termos de teste fora da amostra voltam classificados nas saídas do juiz. `doc/decisoes.md` traz a proposta de `embedding_model`, `embedding_dim`, `funnel_similarity_min`, `funnel_confidence_min`, `cleanup_merge_similarity`, `cleanup_min_uses` e `cleanup_max_correction_rate`, com o que foi medido.

#### B3f: Prova: página pública por link e e-mail transacional

- **O que entregar:** Provar que uma página pública da oficina abre por link, sem conta, e grava a confirmação, com o código no fragmento do endereço e só o resumo no banco. Provar que um e-mail transacional chega, e comparar fornecedores de e-mail. A página e a função de prova são descartáveis.
- **Ramo:** `feature/DEF-03-prova-link-email`
- **Pastas:** `doc/decisoes.md` no que sobe. Código de prova em `apps/public` e `supabase/`, só no ramo da tarefa.
- **Ler:** Spec: 2 (prova técnica, linha B3f), 8.1, 8.4, 10, 11 (links públicos). PRD: DEF-03, PLT-07.
- **Depende de:** B2. Trava: conta no fornecedor de e-mail criada pelo responsável (login e aceite de contrato).
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança).
- **Pronto quando:** A página de prova abre por link em um navegador sem sessão e grava a resposta. O código do link não aparece nos registros de acesso. Um e-mail de teste chega. `doc/decisoes.md` traz a proposta de fornecedor de e-mail.

#### B4: Serviço no Cloud Run e arquivo Android instalável

- **O que entregar:** Configurar o serviço no Cloud Run que vai servir o app web e as páginas públicas, no endereço `run.app`, e a geração do arquivo Android instalável por build local, sem loja. A configuração do serviço e os comandos de build são definitivos. A página e o app publicados aqui são os da prova e são descartáveis. Nenhuma chave em arquivo versionado: chaves vão direto do painel para o cofre do serviço.
- **Ramo:** `feature/PLT-02-cloud-run-e-android`
- **Pastas:** `apps/public` e `apps/mobile` (só configuração de publicação e de build), raiz do repositório (comandos de build) e `doc/decisoes.md`.
- **Ler:** Spec: 2 (decisões, onde roda cada coisa, ambientes), 11 (configuração dos serviços), 14 (regras do plano e endereço provisório). PRD: PLT-02, PLT-05.
- **Depende de:** B3a, B3b. Travas: login, pagamento e aceite de contrato no Cloud Run são do responsável. Se B3a ou B3b caiu na alternativa da tabela de decisões, B4 espera o responsável.
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança).
- **Pronto quando:** A web abre no endereço `run.app`. O arquivo Android gerado por build local instala num aparelho. Os comandos de publicação e de build estão documentados em `doc/decisoes.md`, sem segredo.

## Base

Esta parte cobre as ondas 4 e 5. Aqui nasce o primeiro código definitivo do app: o tema e os componentes (B5), a `sync_apply` completa (B7), a base de produção (B8) e a entrada com consentimento (B6). As duas últimas tarefas da baseline (C4 e C5) também ficam aqui, porque dependem do levantamento completo.

B7 é a tarefa de maior risco do projeto e dá a forma dos arquivos mais disputados: a `sync_apply`, as regras dos conjuntos em `sync/` e a configuração da seção 16 da spec. As regras de "Riscos do paralelismo" partem do que ela entrega.

### Onda 4: tema, sync_apply, produção e teste de cobertura

Objetivo: Construir o tema e os componentes, a sync_apply completa e a base de produção. Fechar o teste de cobertura da baseline.

Tarefas: C4, B5, B7, B8.

Precisa estar pronto antes: doc/DESIGN.md no repositório para B5, B7 e B8. Prova técnica liberada pelo responsável para B7 e B8. C2b e C3 para C4.

Ponto de parada ao fim: Não há.

#### C4: content:check e ajuste da baseline

- **O que entregar:** Escrever o script `content:check` com os 11 passos da seção 5.7 da spec e ajustar a baseline até ele passar. O ajuste usa só as frases não reservadas e o relatório do script. O relatório mostra só o percentual das frases reservadas, sem dizer quais falharam, e o agente não abre as reservadas para ajustar. O agente não preenche `approved_by`.
- **Ramo:** `feature/BAS-12-content-check`
- **Pastas:** `packages/content` (script e ajustes nos arquivos de dados) e `packages/texts` (textos da baseline).
- **Ler:** Spec: 5.1, 5.2, 5.3, 5.7, 13 (camada de conteúdo). PRD: BAS-12, BAS-13.
- **Depende de:** C2b, C3. Trava: lista de C3 revisada pelo responsável.
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código que não fez C3. Modelo e esforço mais altos (regras de cálculo).
- **Pronto quando:** `content:check` roda localmente. O teste de cobertura dá 90% ou mais nas frases de ajuste e 85% ou mais nas reservadas. Os passos 1 a 9 da seção 5.7 passam. Os passos 10 e 11 estão implementados; o 10 só fica verde depois de C5 e o 11 é conferido em F1-02.

#### B5: Tema, componentes de tela e arquivo de textos

- **O que entregar:** Montar em `apps/mobile` o tema e o catálogo de componentes de tela a partir de `doc/DESIGN.md`, em modo claro e escuro. Criar em `packages/texts` a estrutura dos textos da interface, um arquivo por área, com as três formas de apelido: "A Bruta", "O Bruto" e apelido livre. Entregar também a casca de navegação com as cinco posições da barra do mapa do app (Carro, que é a tela inicial, Histórico, Lançar, Viagens e Conta), ainda sem as telas de feature. Este é o primeiro código definitivo de tela.
- **Ramo:** `feature/DSG-14-tema-componentes`
- **Pastas:** `apps/mobile` (tema, componentes, casca de navegação), `packages/texts` e `e2e/` (roteiro do catálogo).
- **Ler:** `doc/DESIGN.md` inteiro. Spec: 7 (mapa do app e estados que toda tela trata), 10 (regras de tom), 13 (condições de aparelho). PRD: DSG-06 a DSG-10, DSG-14, DSG-15, PLT-12, PLT-13, PLT-15.
- **Depende de:** D2b, B1. Trava: identidade e protótipo escolhidos e `doc/DESIGN.md` no repositório.
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço à escolha do orquestrador; na dúvida, o mais alto.
- **Pronto quando:** O QA aprovou o catálogo de componentes no Android e na web, em claro e escuro, com a fonte do sistema em 200% e em tela de 360 px. Os alvos de toque passam na inspeção automática de tamanho e posição (PLT-13). Um texto de exemplo aparece certo nas três formas de apelido. Nenhum texto de interface está solto no código.

#### B7: sync_apply completa, configuração e plano

- **O que entregar:** Escrever a função `sync_apply` completa da seção 8.2 da spec, com os dez passos de processamento e as regras de conflito R1 a R17 da seção 4, organizada com um módulo por tabela, para que cada feature acrescente a sua tabela sem editar o núcleo. Criar por migração `sync_op`, `rate_counter`, `config_public` e `config_private`, com todas as chaves da seção 16 e os valores decididos na prova técnica. Entregar as tabelas só locais da seção 3.7, o cliente de sincronização com a fila de envio, a função `plan_check` em `packages/core` respondendo "liberado" com `plan_enforced = false`, o papel de administrador por `admin_profile_ids` e as regras dos conjuntos de sincronização em `sync/`. O relógio do aparelho não decide conflito.
- **Ramo:** `feature/REG-20-sync-apply`
- **Pastas:** `supabase/` (migrações e a função `sync_apply`), `sync/`, `packages/core` (plano e `det_id`), `apps/mobile` (banco local, cliente de sincronização, tabelas locais) e `e2e/` (cenários S e teste G4).
- **Ler:** Spec: 3.1, 3.7, 4 inteira, 8.1, 8.2, 8.6, 9.7, 11 (segurança por linha e testes de segurança), 13 (camada de sincronização), 16 inteira. Em `doc/decisoes.md`, os resultados de B3a, B3c e B3d. PRD: REG-20, PLT-09, PLT-10, PLN-09, PLN-11.
- **Depende de:** B2, B3a, D2b. Trava: resultado da prova técnica liberado pelo responsável.
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor, sincronização e segurança).
- **Pronto quando:** Os cenários S1, S2, S3, S5 e S10 passam sobre uma tabela de teste, com dois clientes e a rede cortada por comando. O teste G4 passa. G1 e G2 continuam passando. `config_public` e `config_private` têm todas as chaves da seção 16 e nenhuma outra; uma chave ausente faz a função falhar com `unavailable`. Uma operação repetida com o mesmo `op_id` devolve o resultado guardado. Acrescentar uma tabela nova pede só um módulo novo e uma linha no registro de tabelas.

#### B8: Backup, e-mail em produção e agendador

- **O que entregar:** Ligar o backup diário do banco de produção e testar a restauração num projeto vazio. Configurar em produção o fornecedor de e-mail escolhido na prova técnica; o envio padrão do Supabase fica só no ambiente local. Ligar o agendador do Postgres que vai chamar as tarefas agendadas da seção 8.3 da spec, ainda sem tarefas de feature.
- **Ramo:** `feature/DEF-10-backup-email-agendador`
- **Pastas:** `supabase/` (migração do agendador e configuração de e-mail) e `doc/decisoes.md` (roteiro de restauração, sem segredo).
- **Ler:** Spec: 2 (onde roda cada coisa, regras de arquitetura), 8.3 (tarefas agendadas), 10, 11 (configuração dos serviços, privacidade), 16.2 (`backup_retention_days`). Em `doc/decisoes.md`, o resultado de B3f. PRD: DEF-10.
- **Depende de:** B4, B3f, D2b. Travas: resultado da prova técnica liberado pelo responsável; criar o projeto de produção e contratar o fornecedor de e-mail pedem login, pagamento e aceite de contrato do responsável.
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança).
- **Pronto quando:** A restauração do backup foi testada num projeto vazio e o roteiro está em `doc/decisoes.md`. Um e-mail de teste chega pelo fornecedor de produção. O agendador roda uma tarefa de teste no horário marcado. G1 continua passando.

### Onda 5: entrada na conta e aprovação da baseline

Objetivo: Entregar a entrada com consentimento e aprovar os itens de segurança da baseline.

Tarefas: C5, B6.

Precisa estar pronto antes: B5 e B8 para B6. C4 para C5.

Ponto de parada ao fim: Aprovação dos itens de segurança da baseline pelo responsável (C5).

#### C5: Revisão por amostragem e aprovação dos itens de segurança

- **O que entregar:** O QA revisa a baseline por amostragem e prepara para o responsável a lista das linhas que pedem aprovação: as com `safety` verdadeiro e os intervalos e inspeções de freios, direção, pneus, cintas e guincho. O responsável aprova e preenche `approved_by` em commit dele; nenhum agente preenche esse campo. Depois da aprovação, `content:check` roda de novo inteiro.
- **Ramo:** `feature/BAS-08-aprovacao-seguranca`
- **Pastas:** `packages/content`, só o campo `approved_by` e só pelo responsável.
- **Ler:** Spec: 5.1, 5.7 (passos 4 e 10). PRD: BAS-08, BAS-09.
- **Depende de:** C4
- **Não roda junto com:** nenhuma
- **Quem faz:** QA na revisão por amostragem. O responsável na aprovação.
- **Pronto quando:** `approved_by` está preenchido pelo responsável em todas as linhas que o exigem, em commit dele. A aprovação está registrada em `doc/decisoes.md`. Os 11 passos de `content:check` passam, com o passo 11 ainda pendente da carga em F1-02.

#### B6: Entrada, sessões e consentimento

- **O que entregar:** Entregar a tela de entrada com Google e com e-mail e senha, recuperação de senha, troca de e-mail com confirmação nos dois endereços e união de Google com e-mail do mesmo endereço, pela autenticação do Supabase. Criar a tabela `consent` e as funções `consent_accept`, `consent_status` e `session_revoke_others`. Sem os quatro aceites vigentes de `consent_versions`, a conta não sai da tela de entrada. Entregar na tela de privacidade e conta a parte de consentimentos e de sessões em outros aparelhos.
- **Ramo:** `feature/GAR-01-entrada-consentimento`
- **Pastas:** `apps/mobile` (entrada, privacidade e conta), `supabase/` (migração de `consent` e as três funções), `packages/texts` e `e2e/` (jornada J1 até o cadastro).
- **Ler:** `doc/DESIGN.md`. Spec: 3.2 (`profile`, `consent`), 7 (telas Entrada e Privacidade e conta), 8.1, 8.3 (conta e plano), 11 (o que a LGPD pede, no aparelho), 16.1 (`consent_versions`). PRD: GAR-01, GAR-17, PRV-08, PRV-10, TRF-12.
- **Depende de:** B2, B5, B8. Trava: a configuração do login com Google pede login do responsável.
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança).
- **Pronto quando:** A jornada J1 passa até o cadastro, com e-mail e senha de teste, no Android e na web. Sem os quatro aceites a conta não avança. O login com Google passa no teste manual. Os e-mails de recuperação e de troca de endereço chegam no ambiente local. G1 e G2 continuam passando. A tabela `consent` está anotada em `doc/decisoes.md` para F1-11 cobrir na exportação e na exclusão.

## Etapa 1: a gaveta (0.1.0)

Esta parte cobre as ondas 6 a 16. Ao fim, o dono cadastra o veículo, lança registros à mão, acha qualquer coisa no histórico, recebe lembretes e consulta a ficha do carro, tudo sem sinal. Não há IA nesta etapa.

Features da spec divididas aqui: F1-03 em duas partes, F1-05 em duas, F1-07 em três e F1-08 em três. A spec diz que F1-04, F1-05, F1-06, F1-08 e F1-13 podem correr em paralelo depois de F1-03, mas a coluna de dependências dela põe F1-04 depois de F1-13 e F1-08 depois de F1-04. Este split segue a coluna de dependências.

Antes de F1-11 existir, toda tarefa que cria tabela anota a tabela em `doc/decisoes.md`. F1-11 fica no fim da etapa e cobre todas de uma vez na exportação e na exclusão.

### Onda 6: dicionário no banco

Objetivo: Carregar a baseline nas tabelas do dicionário e entregar a busca local.

Tarefas: F1-02.

Precisa estar pronto antes: C5 aprovada e B7.

Ponto de parada ao fim: Não há.

#### F1-02: Carga da baseline e busca local de itens

- **O que entregar:** Criar por migração as tabelas do dicionário que descem para o aparelho (`dict_meta`, `dict_sheet`, `dict_sheet_field`, `dict_component`, `dict_location`, `dict_item`, `dict_synonym`, `dict_brand`, `dict_product`, `dict_interval`, `dict_inspection`, `dict_terrain`, `dict_terrain_effect`, `dict_occurrence`, `dict_coherence_rule`, `dict_document_template`) e carregar nelas a baseline de `packages/content`, gravando `dict_meta.baseline_version`. Pôr essas tabelas no conjunto global de sincronização e as linhas privadas no conjunto por pessoa. Entregar no app a busca local com `search_items` e o autocompletar de itens, marcas e produtos, funcionando sem sinal. As tabelas do funil (`dict_candidate`, `dict_decision`, `dict_correction`, `dict_embedding`, `dict_blocklist`) ficam para a etapa 2.
- **Ramo:** `feature/REG-01-carga-baseline-busca`
- **Pastas:** `supabase/` (migrações de `dict_*` e carga), `sync/`, `packages/core` (busca, sem mudar `normalize`), `apps/mobile` (campo de busca com sugestões), `packages/texts` e `e2e/`.
- **Ler:** Spec: 3.1, 3.6 inteira, 4 (princípio 5), 5.1, 5.3, 5.6 (versão e recarga da baseline), 5.7 (passo 11). PRD: REG-01, REG-05, DIC-05 a DIC-07, DIC-12, DIC-17, BAS-10.
- **Depende de:** C5, B7
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e sincronização).
- **Pronto quando:** O cenário S8 passa. Uma sugestão aparece em modo avião. `dict_meta.baseline_version` está gravada e o passo 11 de `content:check` passa. G1 e G2 passam com as tabelas novas. A tela Escolha do item da spec cita `dict_feedback`; essa função fica para F2-07 (decisão aceita pelo responsável em 30/11/2026).

### Onda 7: veículo

Objetivo: Cadastrar o veículo, o apelido e os componentes.

Tarefas: F1-01.

Precisa estar pronto antes: B6, B7 e F1-02.

Ponto de parada ao fim: Não há.

#### F1-01: Veículo, apelido e componentes

- **O que entregar:** Criar por migração `vehicle`, `vehicle_component`, `vehicle_person`, `vehicle_member` e `preference`, com segurança por linha, módulos na `sync_apply` e regras nos conjuntos de sincronização. `vehicle_member` nasce só como tabela, para os conjuntos e os testes de convidado; as funções e telas de motoristas são de F3-03. Entregar a tela de cadastro do veículo (placa ou "sem placa", marca, modelo, ano, km de hoje e apelido) e, na tela de conta e veículo, o apelido e os componentes. O servidor preenche `plate_norm` com `normalize_plate`. Nenhuma regra muda conforme o modelo do veículo.
- **Ramo:** `feature/GAR-02-veiculo`
- **Pastas:** `supabase/` (migrações e módulos da `sync_apply` destas tabelas), `sync/`, `apps/mobile` (cadastro do veículo, conta e veículo), `packages/texts`, `e2e/` e `doc/decisoes.md`.
- **Ler:** `doc/DESIGN.md`. Spec: 3.1, 3.2 inteira, 5.2 (placa), 7 (telas Cadastro do veículo e Conta e veículo), 8.2, 9.7. PRD: GAR-02 a GAR-05, GAR-09.
- **Depende de:** B6, B7, F1-02
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e sincronização).
- **Pronto quando:** A jornada J1 passa no cadastro, nas três formas de apelido. Placa antiga e placa Mercosul do mesmo veículo dão o mesmo `plate_norm`. Placa fora dos dois formatos devolve `invalid`. Os componentes padrão nascem com o `id` determinístico. As telas consultam `plan_check`. S1, S5, G1, G2 e G4 passam com as tabelas novas. As tabelas novas estão anotadas em `doc/decisoes.md` para F1-11.

### Onda 8: registro, dados e regras

Objetivo: Criar as tabelas do registro e as regras de estado no servidor e em packages/core.

Tarefas: F1-03a.

Precisa estar pronto antes: F1-01 e F1-02.

Ponto de parada ao fim: Não há.

#### F1-03a: Registro: dados e regras

- **O que entregar:** Primeira parte de F1-03 da spec. Criar por migração `record`, `record_private`, `record_note` e `record_edit`, com segurança por linha, conjuntos de sincronização e módulos na `sync_apply`: permissões de dono e convidado, validação de `fields` contra `dict_sheet_field`, e os efeitos do passo 9 que tocam o registro. Escrever em `packages/core` a função `record_status` (regras RR1 e RR2) e os avisos de conferência da regra RR4. Aceitar a criação de item próprio sem IA pela `sync_apply`, como diz a seção 5.4. Valor pago e observação ficam nas tabelas separadas, nunca em colunas de `record`. As colunas de `record` que apontam para tabelas de tarefas posteriores (visita e oficina) entram na migração da tarefa que cria essas tabelas.
- **Ramo:** `feature/REG-02-registro-regras`
- **Pastas:** `supabase/` (migrações e módulos da `sync_apply` destas tabelas), `sync/`, `packages/core` (registro), `e2e/` e `doc/decisoes.md`.
- **Ler:** Spec: 3.1, 3.3 (`record`, `record_private`, `record_note`, `record_edit`), 3.6 (`dict_sheet`, `dict_sheet_field`, `dict_item`), 4, 5.4, 8.2, 9.2, 11 (autorização e segurança por linha). PRD: REG-02 a REG-04, REG-06 a REG-08, REG-10, REG-14, REG-19, DIC-02.
- **Depende de:** F1-01, F1-02
- **Não roda junto com:** F1-03b
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor, sincronização, segurança e regras de cálculo).
- **Pronto quando:** Os casos RG1 a RG4 passam como testes unitários. O teste G3 passa para valor e observação, com uma convidada criada pelos dados de teste. S1, S2, S3, S5 e S10 passam sobre `record`. G1, G2 e G4 passam. Um `update` nunca substitui `fields` inteiro. As tabelas novas estão anotadas em `doc/decisoes.md` para F1-11.

### Onda 9: registro, telas

Objetivo: Entregar a escolha do item e a ficha.

Tarefas: F1-03b.

Precisa estar pronto antes: F1-03a.

Ponto de parada ao fim: Não há.

#### F1-03b: Registro: escolha do item e ficha

- **O que entregar:** Segunda parte de F1-03 da spec. Entregar a tela de escolha do item (sugestões, recentes, "repetir o último" e "criar item") e a tela da ficha, com as sete fichas: natureza, campos essenciais um a um, "não sei", "completar depois", marca e produto com autocompletar, valor e observação. Mostrar, sem bloquear, os avisos de km menor, data futura e registro repetido. Lançar um registro fica a um toque de qualquer aba, e tudo funciona sem sinal. Fotos, retorno, garantia e validade entram na ficha em F1-04 e F1-10.
- **Ramo:** `feature/REG-02-registro-telas`
- **Pastas:** `apps/mobile` (escolha do item e ficha), `packages/texts` e `e2e/` (jornadas J2 e J19).
- **Ler:** `doc/DESIGN.md`. Spec: 3.3 (`record`, `record_private`, `record_note`), 5.3, 5.4, 7 (telas Escolha do item e Ficha, estados que toda tela trata), 9.2, 13. PRD: REG-02 a REG-04, REG-06 a REG-08, REG-10, REG-14, REG-19, DIC-02.
- **Depende de:** F1-03a
- **Não roda junto com:** F1-03a
- **Quem faz:** Agente de código. Modelo e esforço à escolha do orquestrador; na dúvida, o mais alto.
- **Pronto quando:** As jornadas J2 e J19 passam no Android e na web, e também com a rede cortada no meio. O caminho de lançar registro passa com leitor de tela. Os textos estão em `packages/texts`, nas três formas de apelido. O aviso local de registro incompleto (regra RR3) fica para F1-07, que cria a tabela `reminder`.

### Onda 10: histórico, km e visita

Objetivo: Abrir as três frentes que só dependem do registro.

Tarefas: F1-05a, F1-06, F1-13.

Precisa estar pronto antes: F1-03b.

Ponto de parada ao fim: Não há.

#### F1-05a: Histórico, busca e visão por componente

- **O que entregar:** Primeira parte de F1-05 da spec. Entregar a tela de histórico, com linha do tempo, busca e filtros, a tela de registro em modo de leitura (dados, autor, data de criação) e a visão por componente com o último registro e o histórico dele. Tudo lê do banco local e funciona sem sinal. Edição, histórico de edições e lixeira são de F1-05b. Intervalo e próximo vencimento do componente são de F1-07b.
- **Ramo:** `feature/REG-09-historico-busca`
- **Pastas:** `apps/mobile` (histórico, registro em leitura, componente), `packages/texts` e `e2e/`.
- **Ler:** `doc/DESIGN.md`. Spec: 3.3 (`record`, `record_edit`), 3.2 (`vehicle_component`, `vehicle_person`), 7 (telas Histórico, Registro e Componente), 9.2 (regra RR7). PRD: REG-11, REG-12, GAR-07.
- **Depende de:** F1-03b
- **Não roda junto com:** F1-05b
- **Quem faz:** Agente de código. Modelo e esforço à escolha do orquestrador; na dúvida, o mais alto.
- **Pronto quando:** O roteiro de tela do histórico passa no Android e na web, no caminho feliz e em modo avião. A busca acha um registro pelo nome do item. Registro com `hidden = true` não aparece na linha do tempo.

#### F1-06: Km, leituras e estimativa

- **O que entregar:** Escrever em `packages/core` o cálculo do km atual e do km estimado, com as regras RK1 a RK7, recebendo o relógio e as chaves de `config_public` como parâmetro. Criar por migração `odometer_reading`, com o módulo na `sync_apply`. Entregar a tela de confirmar km e a marca de "estimado" onde o km aparece. O km nunca é gravado como valor derivado, e a IA não participa deste cálculo.
- **Ramo:** `feature/LEM-05-km`
- **Pastas:** `packages/core` (km), `supabase/` (migração e módulo de `odometer_reading`), `sync/`, `apps/mobile` (confirmar km), `packages/texts`, `e2e/` e `doc/decisoes.md`.
- **Ler:** `doc/DESIGN.md`. Spec: 3.4 (`odometer_reading`), 3.3 (`record`), 7 (tela Confirmar km), 8.2, 9.1 inteira, 16.1 (chaves `km_*`). PRD: LEM-05 a LEM-07, IA-10.
- **Depende de:** F1-03b
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (regras de cálculo).
- **Pronto quando:** Os casos K1 a K14 passam como testes unitários, com o relógio injetado. Nenhum número das regras está fixo no código. A convidada só cria leitura com `source = confirm`. S e G já entregues passam com a tabela nova, anotada em `doc/decisoes.md` para F1-11.

#### F1-13: Visita manual

- **O que entregar:** Criar por migração `visit`, `visit_private` e `shop`, com as colunas de `record` que apontam para visita e oficina, os módulos na `sync_apply` e as regras dos conjuntos. Entregar a tela de visita: agrupar registros à mão, com data, km, oficina e a lista de registros. Alterar data, km ou oficina da visita copia o valor para os registros dela, no servidor. A foto da nota, `invoice_check` e o aviso de nota repetida são de F1-04.
- **Ramo:** `feature/REG-15-visita`
- **Pastas:** `supabase/` (migrações e módulos destas tabelas), `sync/`, `apps/mobile` (visita), `packages/texts`, `e2e/` (jornada J20) e `doc/decisoes.md`.
- **Ler:** `doc/DESIGN.md`. Spec: 3.3 (`visit`, `visit_private`, `shop`, `record`), 3.8 (visita e oficina), 7 (tela Visita), 8.2 (passo 9 e tabela do convidado). PRD: REG-15.
- **Depende de:** F1-03b
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e sincronização).
- **Pronto quando:** A jornada J20 passa. Alterar a data da visita altera a dos registros. Visita com registros, mesmo na lixeira, não é excluída: `invalid`. A convidada não recebe `visit_private`. S e G já entregues passam com as tabelas novas, anotadas em `doc/decisoes.md` para F1-11.

### Onda 11: anexos e regras de lembrete

Objetivo: Entregar anexos com evidência e o motor de lembretes.

Tarefas: F1-04, F1-07a.

Precisa estar pronto antes: F1-13 para F1-04. F1-06 para F1-07a.

Ponto de parada ao fim: Não há.

#### F1-04: Anexos, evidência e nota

- **O que entregar:** Criar por migração `attachment` e `evidence`, o armazenamento privado de arquivos e as funções `attachment_upload_url`, `attachment_upload_done`, `attachment_url` e `invoice_check`. Escrever a regra do nível de evidência da seção 9.6 da spec em `packages/core` e a função `evidence_recalc` no servidor: o nível é calculado no servidor, nunca aceito do aparelho. No app, entregar câmera e galeria na ficha e na visita, a redução da foto, a remoção dos dados de local antes do envio, a fila de arquivos, as miniaturas, a nota guardada e o aviso de nota repetida. O limite de armazenamento é conferido pela `sync_apply` na criação do anexo e só barra com `plan_enforced = true`.
- **Ramo:** `feature/EVD-01-anexos-evidencia`
- **Pastas:** `supabase/` (migrações, módulos da `sync_apply` e as quatro funções), `sync/`, `packages/core` (evidência), `apps/mobile` (câmera, anexos na ficha, na visita e no registro, selo de evidência), `packages/texts`, `e2e/` e `doc/decisoes.md`.
- **Ler:** `doc/DESIGN.md`. Spec: 3.3 (`attachment`, `evidence`, `visit_private`), 3.7 (`local_file_queue`), 4 (a fila e fotos), 7 (telas Ficha, Visita e Registro), 8.2 (passos 7 e 9), 8.3 (sincronização, arquivos e eventos; `invoice_check`), 9.6, 11 (privacidade), 16 (chaves de foto e de arquivo). PRD: EVD-01 a EVD-07, PRV-02, PRV-03, PLT-11, DEF-08, PLN-08.
- **Depende de:** F1-03b, F1-13
- **Não roda junto com:** F1-05b
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor, segurança e regras de cálculo).
- **Pronto quando:** Os casos E1, E7, E8 e E9 passam. Uma foto com dados de local embutidos chega ao servidor sem eles. O teste G3 passa para anexo `invoice` e para `attachment_url`. O arquivo é privado e só abre por endereço temporário. `invoice_check` responde sem dizer qual é o outro veículo. S e G já entregues passam. As tabelas novas estão anotadas em `doc/decisoes.md` para F1-11.

#### F1-07a: Lembretes: regras e dados

- **O que entregar:** Primeira parte de F1-07 da spec. Escrever em `packages/core` as regras RL1 a RL16 de vencimento de lembrete, a função pura `reminders_missing` e a regra RR3 do registro incompleto, tudo com o relógio e as chaves de `config_public` como parâmetro. Criar por migração `reminder` e `reminder_notice`, com os módulos na `sync_apply`: a linha é sempre criada pelo aparelho, a conclusão nunca é desfeita por operação antiga (R11) e o convidado só altera o que a tabela da seção 8.2 permite. Estado e vencimento são calculados, nunca gravados. A IA não participa.
- **Ramo:** `feature/LEM-01-lembretes-regras`
- **Pastas:** `packages/core` (lembretes), `supabase/` (migrações e módulos de `reminder` e `reminder_notice`), `sync/`, `e2e/` e `doc/decisoes.md`.
- **Ler:** Spec: 3.4 (`reminder`, `monthly_check`, `reminder_notice`, "quem cria a linha e quando"), 3.6 (`dict_interval`), 4 (R11), 8.2, 9.1, 9.2 (RR3), 9.3 inteira, 16.1. PRD: LEM-01 a LEM-04, LEM-08 a LEM-14, LEM-19, IA-10.
- **Depende de:** F1-06
- **Não roda junto com:** F1-07b, F1-07c
- **Quem faz:** Agente de código. Modelo e esforço mais altos (regras de cálculo e sincronização).
- **Pronto quando:** Os casos L1 a L30 passam como testes unitários, com o relógio injetado. `reminders_missing` cria as linhas de `maintenance`, e os demais tipos seguem a tabela da seção 3.4. O registro que passa a completo conclui o lembrete `incomplete` dele. Nenhum intervalo existe sem fonte. S e G já entregues passam com as tabelas novas, anotadas em `doc/decisoes.md` para F1-11.

### Onda 12: edição, lembretes na tela, notificações e ficha do carro

Objetivo: Entregar edição e lixeira, as telas de lembrete, as notificações locais e a ficha do carro.

Tarefas: F1-05b, F1-07b, F1-07c, F1-08a.

Precisa estar pronto antes: F1-05a, F1-07a e F1-04.

Ponto de parada ao fim: Não há.

#### F1-05b: Edição, histórico de edições e lixeira

- **O que entregar:** Segunda parte de F1-05 da spec. Entregar na tela de registro editar e excluir, a marca "editado" (regra RR5) e o histórico de edições lido de `record_edit`. Entregar a lixeira no histórico, com restaurar por `sync_apply` (`restore`), e a tarefa agendada `job_trash_purge`. Conflito de edição vira linha de histórico, nunca perda de dado.
- **Ramo:** `feature/REG-09-edicao-lixeira`
- **Pastas:** `apps/mobile` (registro: editar, excluir, histórico de edições; lixeira), `supabase/` (`job_trash_purge`), `packages/core` (regra RR5), `packages/texts` e `e2e/` (jornada J5).
- **Ler:** `doc/DESIGN.md`. Spec: 3.3 (`record`, `record_edit`), 3.8 (registro), 4 (regras de conflito, restauração), 7 (telas Registro e Histórico), 8.2, 8.3 (tarefas agendadas), 9.2 (RR5), 16.1 (`trash_days`, `edited_mark_hours`). PRD: REG-09, REG-13.
- **Depende de:** F1-05a
- **Não roda junto com:** F1-05a, F1-04
- **Quem faz:** Agente de código. Modelo e esforço mais altos (sincronização).
- **Pronto quando:** A jornada J5 passa. O caso RG5 passa. Os cenários S2, S3 e S10 passam sobre `record`. Restaurar usa `restore` pela `sync_apply`, e em registro fora da lixeira dá `noop`. `job_trash_purge` apaga o registro vencido e mantém as linhas de `record_edit`, com o relógio do servidor deslocado no teste.

#### F1-07b: Lembretes: telas

- **O que entregar:** Segunda parte de F1-07 da spec. Entregar a tela de lembrete, com o texto na voz do carro, registrar, adiar por km ou dias e silenciar. Entregar a tela de lembrete próprio (título, por data ou km, repetição, item opcional). Na tela de componente, mostrar o próximo vencimento, o intervalo com a origem ("sugestão geral" ou "definido por você"), o aviso de que o manual manda, e o ajuste. Na tela de conta e veículo, o uso severo e o fator. O app não recomenda produto nem especificação.
- **Ramo:** `feature/LEM-01-lembretes-telas`
- **Pastas:** `apps/mobile` (lembrete, lembrete próprio, componente, uso severo), `packages/texts` e `e2e/` (jornada J4).
- **Ler:** `doc/DESIGN.md`. Spec: 3.4 (`reminder`), 7 (telas Lembrete, Lembrete próprio, Componente, Conta e veículo), 9.3, 10 (regras de tom). PRD: LEM-01 a LEM-04, LEM-10 a LEM-14, LEM-19.
- **Depende de:** F1-07a
- **Não roda junto com:** F1-07a
- **Quem faz:** Agente de código. Modelo e esforço à escolha do orquestrador; na dúvida, o mais alto.
- **Pronto quando:** A jornada J4 passa nas três formas de apelido, com a data injetada. Adiar e silenciar funcionam sem sinal. O intervalo ajustado aparece como "definido por você". O botão de oficina do último serviço fica para F3-02b.

#### F1-07c: Lembretes: notificações locais

- **O que entregar:** Terceira parte de F1-07 da spec. Agendar no aparelho as notificações locais de lembrete a partir de `packages/core`, para chegarem sem internet: "vence em breve", "vencido", reforço único, pedido de km e registro incompleto. Cumprir as regras da seção 10 da spec: no máximo uma notificação de lembrete por veículo por dia, silêncio entre `quiet_start_hour` e `quiet_end_hour`, nada de placa nem valores na tela bloqueada, e veículo arquivado não notifica. Gravar em `reminder_notice` o que cada pessoa já recebeu. Na web, o aviso aparece ao abrir. Usar o que a prova B3e registrou.
- **Ramo:** `feature/LEM-01-lembretes-notificacoes`
- **Pastas:** `apps/mobile` (agendamento de notificações e avisos ao abrir), `packages/texts` e `e2e/`.
- **Ler:** `doc/DESIGN.md`. Em `doc/decisoes.md`, o resultado de B3e. Spec: 3.4 (`reminder_notice`), 9.2 (RR3), 9.3 (RL8 a RL10, RL13, RL14), 10 inteira, 16.1 (chaves `quiet_*`, `reinforce_days`, `km_prompt_*`, `incomplete_notice_hours`). PRD: LEM-08, LEM-09, LEM-10.
- **Depende de:** F1-07a
- **Não roda junto com:** F1-07a
- **Quem faz:** Agente de código. Modelo e esforço mais altos (regras de cálculo no aparelho).
- **Pronto quando:** Com a data injetada, cada pessoa recebe "vence em breve" uma vez, "vencido" uma vez e um reforço único. Dois itens do mesmo veículo no mesmo dia viram uma notificação só. Um aviso que cairia no silêncio sai na hora de `quiet_end_hour`. As notificações são reagendadas a cada registro, confirmação de km e abertura do app. O teste manual com o aparelho de verdade bloqueado fica para M-0.1.0.

#### F1-08a: Ficha do carro, upgrades e coerência

- **O que entregar:** Primeira parte de F1-08 da spec. Escrever em `packages/core` a lista de upgrades instalados (regra RR6), o peso adicionado e as funções `coherence_check` e `tire_diameter` da seção 5.1. Entregar a tela da ficha do carro, com o estado atual, os upgrades e o peso adicionado. Ao salvar um registro, o app mostra as perguntas de coerência; a pergunta não bloqueia e a resposta não é guardada. A lista de upgrades é calculada, nunca gravada.
- **Ramo:** `feature/UPG-01-ficha-do-carro`
- **Pastas:** `packages/core` (upgrades e coerência), `apps/mobile` (ficha do carro e pergunta de coerência ao salvar), `packages/texts` e `e2e/`.
- **Ler:** `doc/DESIGN.md`. Spec: 3.3 (`record`), 3.6 (`dict_coherence_rule`, `dict_sheet_field`), 5.1 (chaves de campo reservadas e regras de coerência), 7 (tela Ficha do carro), 9.2 (RR6 e RR7). PRD: UPG-01 a UPG-05, UPG-09, UPG-11, DIC-19. O agente confere no PRD se UPG-09 é desta parte; se não for, avisa o orquestrador.
- **Depende de:** F1-03b, F1-04
- **Não roda junto com:** F1-08b, F1-08c
- **Quem faz:** Agente de código. Modelo e esforço mais altos (regras de cálculo).
- **Pronto quando:** Os casos RG6 e RG7 passam. Os casos CO1 e CO2 de `coherence_check` passam. A ficha do carro mostra só o upgrade vigente e funciona em modo avião. Nenhuma regra depende do modelo do veículo.

### Onda 13: mapa elétrico, documentos, métricas e fila

Objetivo: Entregar mapa elétrico e calibragem, os lembretes de documento e afins, o painel de métricas e a fila de envio.

Tarefas: F1-08b, F1-10, F1-12, F1-14.

Precisa estar pronto antes: F1-08a, F1-07b, F1-07c e F1-05b.

Ponto de parada ao fim: Não há.

#### F1-08b: Mapa elétrico e cartão de calibragem

- **O que entregar:** Segunda parte de F1-08 da spec. Entregar o mapa elétrico: a lista dos upgrades elétricos com local, origem da energia, fusível, tipo de ligação e fotos, tudo disponível sem sinal. As fotos de registros da ficha `electrical`, e de acessórios com ligação elétrica informada, ficam sempre no aparelho, em tamanho reduzido. Criar por migração `pressure_card`, com o módulo na `sync_apply`, e entregar o cartão de calibragem, com as pressões por terreno, dianteira e traseira.
- **Ramo:** `feature/UPG-01-mapa-eletrico-calibragem`
- **Pastas:** `apps/mobile` (mapa elétrico e cartão de calibragem), `supabase/` (migração e módulo de `pressure_card`), `sync/`, `packages/texts`, `e2e/` (jornada J3) e `doc/decisoes.md`.
- **Ler:** `doc/DESIGN.md`. Spec: 3.4 (`pressure_card`), 3.3 (`attachment`), 4 (fotos), 5.1 (chaves de campo reservadas), 7 (telas Mapa elétrico e Cartão de calibragem), 9.2 (RR6 e RR7). PRD: UPG-06 a UPG-08, UPG-12.
- **Depende de:** F1-08a
- **Não roda junto com:** F1-08a, F1-08c
- **Quem faz:** Agente de código. Modelo e esforço à escolha do orquestrador; na dúvida, o mais alto.
- **Pronto quando:** A jornada J3 passa em modo avião, e também com a rede cortada no meio. O mapa elétrico mostra as fotos em modo avião. A convidada não escreve em `pressure_card`. S e G já entregues passam com a tabela nova, anotada em `doc/decisoes.md` para F1-11.

#### F1-10: Documentos, validade, retorno, garantia, conferência mensal e total gasto

- **O que entregar:** Ligar os tipos de lembrete que não nascem de manutenção: documento, validade, retorno ("conferir de novo") e garantia, cada um concluído como diz a regra RL7. Acrescentar à ficha os campos de retorno, garantia e validade. Entregar a conferência mensal em três toques (km, nível de óleo e pneus), com a linha `monthly_check` e as preferências de cada pessoa. Entregar o total gasto por ano e por componente (regra RR8), visível só para o dono. As datas dos documentos no primeiro uso são de F1-09.
- **Ramo:** `feature/LEM-15-documentos-conferencia`
- **Pastas:** `apps/mobile` (campos de retorno, garantia e validade na ficha; lembretes de documento; conferência mensal; total gasto na ficha do carro), `packages/core` (só RR8 e o que faltar de RL7), `supabase/` (módulo de `reminder`, se algum tipo pedir ajuste), `packages/texts` e `e2e/`.
- **Ler:** `doc/DESIGN.md`. Spec: 3.4 (`reminder`, `monthly_check`), 3.2 (`preference`), 3.3 (`record_private`), 3.6 (`dict_document_template`), 5.1 (chaves `oil_level` e `tires_state`), 7 (telas Ficha, Conferência mensal e Ficha do carro), 9.2 (RR8), 9.3 (RL7 e casos L21 a L26), 10. PRD: LEM-15 a LEM-17, REG-16 a REG-18.
- **Depende de:** F1-07a, F1-07b, F1-07c
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (regras de cálculo).
- **Pronto quando:** Os casos L21 a L26 passam de ponta a ponta, do registro até o lembrete na tela. Cada tipo se conclui como diz a regra RL7. A garantia só avisa antes do fim e some depois da data. A conferência mensal nasce ligada só para o dono. A convidada não vê o total gasto.

#### F1-12: E-mail de lembrete, eventos e painel de métricas

- **O que entregar:** Criar por migração `event` e a função `event_send`, e enviar do app os eventos da seção 12 da spec que já existem na etapa 1, com a fila sem sinal em `local_outbox`. Um evento nunca leva placa, nome, e-mail nem texto digitado. Entregar o e-mail de lembrete opcional, com a tarefa `job_email_reminders` recalculando os estados com `packages/core` no servidor. Entregar a função `admin_dashboard` e o painel interno em `apps/public`, só para administradores, com as métricas por semana. Na tela de privacidade, a opção de desligar os eventos de uso.
- **Ramo:** `feature/LEM-09-email-eventos-metricas`
- **Pastas:** `supabase/` (migração de `event`, `event_send`, `admin_dashboard`, `job_email_reminders`), `apps/public` (painel interno), `apps/mobile` (envio de eventos, opções de e-mail e de eventos), `packages/texts`, `e2e/` e `doc/decisoes.md`.
- **Ler:** `doc/DESIGN.md`. Spec: 3.7 (`event`, `local_outbox`), 3.2 (`preference`, `profile`), 8.3 (`event_send`, `admin_dashboard`, tarefas agendadas), 10 (regras), 11 (privacidade), 12 inteira, 16.2 (`admin_profile_ids`, `stats_min_vehicles`). PRD: PRV-09, LEM-08, LEM-09, seção 21.
- **Depende de:** F1-07a, F1-07b, F1-07c, B8
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança).
- **Pronto quando:** Cada métrica da seção 12 que depende só da etapa 1 aparece no painel com os dados de teste; as demais aparecem vazias, sem erro. Conta que não é administradora recebe `not_allowed` em `admin_dashboard`. O e-mail de lembrete sai no máximo uma vez por veículo por dia e tem como sair daquele aviso. Com os eventos de uso desligados, só entram os de segurança e cobrança. A tabela `event` está anotada em `doc/decisoes.md` para F1-11.

#### F1-14: Fila de envio e estados sem sinal

- **O que entregar:** Entregar a tela de fila de envio: itens aguardando, recusados com motivo, reenviar e exportar. Tratar em todas as telas da etapa 1 o estado sem sinal: o que funciona e o que está na fila. Avisar e pedir confirmação ao sair da conta com itens na fila. Medir o tempo de abertura do app em modo avião.
- **Ramo:** `feature/PLT-09-fila-de-envio`
- **Pastas:** `apps/mobile` (fila de envio, estados sem sinal, saída da conta), `packages/texts` e `e2e/`.
- **Ler:** `doc/DESIGN.md`. Spec: 3.7 (tabelas só locais), 4 (envio recusado em definitivo, a fila, sair da conta), 7 (tela Fila de envio e estados que toda tela trata), 8.1 (códigos de erro), 13 (medidas). PRD: PLT-08, PLT-09, PLT-14.
- **Depende de:** F1-05a, F1-05b
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (sincronização).
- **Pronto quando:** O app abre em até 2 segundos em modo avião, medido por cronômetro no roteiro, em emulador de configuração fixa. Sair da conta com itens na fila avisa quantos são e pede confirmação. Uma operação recusada em definitivo sai da fila, aparece em recusados e não trava as seguintes. Uma recusa temporária fica na fila e tenta de novo.

### Onda 14: PDF da ficha, arquivar, exportar e excluir

Objetivo: Gerar o PDF da ficha e entregar arquivar, exportar e excluir com todas as tabelas da etapa.

Tarefas: F1-08c, F1-11.

Precisa estar pronto antes: F1-08b. Todas as tarefas da etapa 1 que criam tabela, para F1-11.

Ponto de parada ao fim: Não há.

#### F1-08c: PDF da ficha do carro

- **O que entregar:** Terceira parte de F1-08 da spec. Entregar a função `vehicle_sheet_pdf`, que gera no Cloud Run o PDF da ficha, dos upgrades e do mapa elétrico, e o botão de exportar na ficha do carro. Só o dono chama. A função já consulta o plano, que responde "liberado" com `plan_enforced = false`. Valores e notas fiscais nunca saem no PDF.
- **Ramo:** `feature/UPG-01-pdf-da-ficha`
- **Pastas:** `supabase/` (função `vehicle_sheet_pdf`), `apps/public` (geração do PDF no Cloud Run), `apps/mobile` (botão de exportar), `packages/texts` e `e2e/`.
- **Ler:** `doc/DESIGN.md`. Spec: 2 (PDF e onde roda cada coisa), 7 (tela Ficha do carro), 8.1, 8.3 (relatório e PDF, linha `vehicle_sheet_pdf`), 9.7. PRD: UPG-10.
- **Depende de:** F1-08a, F1-08b, B4
- **Não roda junto com:** F1-08a, F1-08b
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor).
- **Pronto quando:** O dono exporta o PDF no Android e na web, e o arquivo traz a ficha, os upgrades e o mapa elétrico dos dados de teste. A convidada recebe `not_allowed`. O PDF não traz valor pago, nota fiscal nem observação.

#### F1-11: Arquivar, reativar, excluir veículo, exportar e excluir conta

- **O que entregar:** Entregar arquivar com motivo e reativar, pela `sync_apply`: veículo arquivado fica somente leitura. Entregar as funções `vehicle_delete`, `account_export` e `account_delete`, com reautenticação onde a spec pede, cobrindo todas as tabelas criadas até aqui e anotadas em `doc/decisoes.md`. `account_delete` com `confirm = false` devolve a prévia e não muda nada. Organizar exportação e exclusão com uma entrada por tabela, para que as tarefas seguintes acrescentem a sua sem reescrever. A exportação existe em qualquer plano: o histórico nunca fica refém.
- **Ramo:** `feature/GAR-10-arquivar-exportar-excluir`
- **Pastas:** `supabase/` (as três funções e o que a `sync_apply` precisa para arquivar), `apps/mobile` (conta e veículo; privacidade e conta), `packages/texts`, `e2e/` (jornada J6) e `doc/decisoes.md`.
- **Ler:** `doc/DESIGN.md`. Em `doc/decisoes.md`, a lista de tabelas anotadas. Spec: 3.1, 3.2 (`vehicle`), 3.8 inteira, 7 (telas Conta e veículo, Privacidade e conta, estados que toda tela trata), 8.1, 8.2 (passo 4), 8.3 (conta e plano), 10, 11 (o que a LGPD pede), 15 (premissa 3). PRD: GAR-10, PRV-04, PRV-05, PLN-01.
- **Depende de:** F1-01. O split a põe no fim da etapa para cobrir de uma vez as tabelas de B6, F1-01, F1-03a, F1-04, F1-06, F1-07a, F1-08b, F1-12 e F1-13.
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança). Ação sem volta nos dados: os testes rodam só no ambiente local.
- **Pronto quando:** A jornada J6 passa. A exportação contém todas as tabelas da conta, e um teste falha se existir tabela com dado da conta fora dela. A exclusão segue a seção 3.8, na ordem dos seis passos. `account_delete` com `confirm = false` devolve a prévia e não muda nada. Veículo arquivado com motivo `stolen` ou `total_loss` não usa a voz do carro. As partes de transferência da seção 3.8 ficam para F3-05b.

### Onda 15: primeiro uso e tela inicial

Objetivo: Fechar a jornada J1 inteira.

Tarefas: F1-09.

Precisa estar pronto antes: F1-07, F1-08 e F1-10 completas.

Ponto de parada ao fim: Não há.

#### F1-09: Primeiro uso e tela inicial

- **O que entregar:** Entregar o primeiro uso: os upgrades que o veículo já tem, as últimas trocas, "não lembro" e as datas dos documentos, com os registros nascendo com `first_use = true`. Entregar a tela inicial: o próximo vencimento ou as 3 lacunas (regra RR9), a lista "vence nos próximos X km", os registros incompletos e o km com a marca de estimado. Componente sem registro base aparece como lacuna, sem notificação.
- **Ramo:** `feature/GAR-06-primeiro-uso-inicio`
- **Pastas:** `apps/mobile` (primeiro uso e início), `packages/core` (regra RR9), `packages/texts` e `e2e/` (jornada J1 completa).
- **Ler:** `doc/DESIGN.md`. Spec: 3.3 (`record`), 3.4 (`reminder`), 3.2 (`preference`), 7 (telas Primeiro uso e Início), 9.2 (RR9), 9.3 (RL11, RL16), 16.1 (`horizon_km_default`). PRD: GAR-06, GAR-08, LEM-18, LEM-15.
- **Depende de:** F1-07a, F1-07b, F1-07c, F1-08a, F1-08b, F1-08c, F1-10
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço à escolha do orquestrador; na dúvida, o mais alto.
- **Pronto quando:** A jornada J1 passa completa, nas três formas de apelido, no Android e na web. A regra RR9 tem teste unitário. Registro de primeiro uso incompleto não gera lembrete `incomplete`. A tela inicial abre em modo avião.

### Onda 16: fechamento da 0.1.0

Objetivo: Rodar a etapa inteira, marcar a versão e parar.

Tarefas: M-0.1.0.

Precisa estar pronto antes: Todas as tarefas F1 integradas.

Ponto de parada ao fim: Fim da etapa 1 (0.1.0). Só o responsável libera a etapa 2.

#### M-0.1.0: Fechamento da etapa 1 (0.1.0)

- **O que entregar:** Tarefa do split, sem feature na spec: é a rodada de fechamento que a seção 14 pede ao fim de cada etapa. O QA roda de novo as jornadas J1 a J6, J19 e J20 no Android e na web, nas condições de aparelho da seção 13, e faz os testes manuais da etapa: login com Google e notificação com o aparelho de verdade bloqueado. O orquestrador confere o arquivo de mudanças e prepara a marca de versão 0.1.0, que faz a esteira do GitHub rodar. Publicar a versão em produção e rodar contra ela os testes G já entregues muda a produção: só com liberação do responsável (decisão aceita pelo responsável em 30/11/2026, porque a spec não diz quem publica nem quando). Depois o trabalho para e aguarda a validação humana.
- **Ramo:** Sem ramo. A marca de versão 0.1.0 é criada no ramo principal depois da validação.
- **Pastas:** Nenhuma pasta de código. `doc/PROGRESSO.md`, pelo orquestrador.
- **Ler:** Spec: 11 (testes de segurança obrigatórios), 13 inteira, 14 (regras do plano). PRD: seções 5 e 20.
- **Depende de:** F1-01, F1-02, F1-03a, F1-03b, F1-04, F1-05a, F1-05b, F1-06, F1-07a, F1-07b, F1-07c, F1-08a, F1-08b, F1-08c, F1-09, F1-10, F1-11, F1-12, F1-13, F1-14
- **Não roda junto com:** nenhuma
- **Quem faz:** QA e orquestrador. O responsável valida.
- **Pronto quando:** As jornadas da etapa 1 passam no Android e na web, incluindo modo avião, rede lenta, fonte em 200%, claro e escuro e tela de 360 px. Os testes G1 a G4 passam. Todos os casos K, RG, L, E (E1, E7, E8, E9), CO e N passam. `content:check` passa. O responsável validou a etapa e liberou a etapa 2. A marca 0.1.0 existe.

## Etapa 2: lançamento inteligente (0.2.0)

Esta parte cobre as ondas 17 a 24. Ao fim, o usuário lança por texto, foto ou voz, revisa o que a IA propôs e confirma; termos novos entram no dicionário pelo funil; e a viagem tem checklist e volta. A IA entra só na entrada dos dados, e nada do que ela extrai é gravado sem confirmação.

Há duas trilhas que correm lado a lado: a de IA e dicionário (F2-01 a F2-07 e F2-10) e a de viagem (F2-08 e F2-09). F2-04 foi dividida em duas partes. F2-03, F2-04a, F2-04b e F2-05 mexem todas em `launch_parse` ou na mesma tela de lançar; por isso rodam uma depois da outra.

A partir desta etapa, toda tarefa que cria tabela atualiza `account_export` e `account_delete` no próprio ramo.

### Onda 17: cota de IA e viagem

Objetivo: Abrir as duas trilhas da etapa: a interface de IA com cota e a viagem com checklist.

Tarefas: F2-01, F2-08.

Precisa estar pronto antes: 0.1.0 validada pelo responsável (M-0.1.0).

Ponto de parada ao fim: Não há.

#### F2-01: Interface única de IA, cota e medição

- **O que entregar:** Escrever no servidor a interface única de IA, atrás da qual ficam o modelo pequeno e o maior, com os nomes lidos de `config_private`. Criar por migração `ai_usage`, `ai_call_log` e `ai_request`. Entregar a reserva atômica de cota, o estorno, a resposta guardada por `request_id`, o teto diário global, os limites de chamadas, a função `quota_status` e a tarefa `job_ai_reservation_sweep`. Entregar o esqueleto de `launch_parse` com tudo o que vem antes e depois da chamada ao modelo, testado com a IA simulada. O app nunca fala com o fornecedor, e a chave fica só no servidor. Com `plan_enforced = false`, o uso é contado e ninguém é barrado pela cota da conta.
- **Ramo:** `feature/IA-16-interface-ia-cota`
- **Pastas:** `supabase/` (migrações, interface de IA, `launch_parse` em esqueleto, `quota_status`, `job_ai_reservation_sweep`), `apps/mobile` (estado da cota), `packages/texts`, `e2e/` e `e2e/ai/`.
- **Ler:** Em `doc/decisoes.md`, o resultado de B3c. Spec: 3.7 (`ai_usage`, `ai_call_log`, `ai_request`, `rate_counter`), 6 inteira, 8.1, 8.3 (IA e dicionário), 8.6, 9.7 (casos P5, P6, P9, P10, P11), 11 (abuso e fraude), 16 inteira. PRD: IA-15, IA-16, IA-18, DEF-05 a DEF-07, PRV-06.
- **Depende de:** M-0.1.0. Trava: chave do fornecedor de IA no cofre do servidor, posta pelo responsável.
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança).
- **Pronto quando:** Os casos P5, P6, P9, P10 e P11 passam no nível da cota, com a IA simulada; P5 é repetido de ponta a ponta em F2-04a. Com `plan_enforced = false`, o uso é contado e ninguém recebe `quota_exceeded` da conta. O teto global devolve `quota_exceeded` com `scope = global` e avisa os administradores. Cada chamada ao fornecedor grava uma linha em `ai_call_log`. Uma reserva esquecida é estornada pela tarefa agendada. `account_export` e `account_delete` cobrem as tabelas novas. G1 a G4 passam.

#### F2-08: Viagem e checklist pré-expedição

- **O que entregar:** Criar por migração `trip` e `trip_check`, com os módulos na `sync_apply`. Escrever em `packages/core` a geração do checklist pré-expedição da seção 9.4 da spec, com os cinco blocos e a segurança no topo, dando o mesmo resultado com e sem rede. Entregar as telas de nova viagem (data de saída, dias, distância e terrenos) e de checklist: marcar, criar registro a partir de um item e abrir o cartão de calibragem. Desmarcar um item só fica disponível depois que a marcação sincronizou. O texto do checklist é na voz do carro, e a IA não participa.
- **Ramo:** `feature/CHK-01-viagem-checklist`
- **Pastas:** `supabase/` (migrações e módulos de `trip` e `trip_check`), `sync/`, `packages/core` (checklist), `apps/mobile` (aba Viagens: nova viagem e checklist), `packages/texts` e `e2e/`.
- **Ler:** `doc/DESIGN.md`. Spec: 3.4 (`trip`, `trip_check`, `pressure_card`), 3.6 (`dict_inspection`, `dict_terrain`, `dict_terrain_effect`), 4 (checklist sem sinal, R12), 7 (telas Nova viagem e Checklist), 8.2, 9.4 inteira, 10 (regras de tom), 15 (limites aceitos). PRD: CHK-01 a CHK-07, CHK-11, IA-10.
- **Depende de:** M-0.1.0
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (regras de cálculo e sincronização).
- **Pronto quando:** Os casos CK1 a CK10 passam como testes unitários. O cenário S7 passa. Desmarcar fica bloqueado enquanto a marcação não sincronizou, com "aguardando envio". A convidada só altera `done`, `done_by` e `record_id`. `account_export` e `account_delete` cobrem as tabelas novas. S e G já entregues passam.

### Onda 18: funil, pergunta e volta da viagem

Objetivo: Entregar o funil do dicionário, a pergunta sobre o carro e a volta da viagem.

Tarefas: F2-02, F2-06, F2-09.

Precisa estar pronto antes: F2-01 para F2-02 e F2-06. F2-08 para F2-09.

Ponto de parada ao fim: Não há.

#### F2-02: Funil do dicionário e itens privados

- **O que entregar:** Criar por migração `dict_candidate`, `dict_decision`, `dict_correction`, `dict_embedding` e `dict_blocklist`, carregando a lista de bloqueio da baseline. Escrever a função `dict_resolve`, com os seis passos do funil da seção 5.5 da spec, os bloqueios antes do juiz e o efeito de cada saída do juiz na garagem do usuário. Um termo novo vira item privado e é reconhecido sem IA na vez seguinte. Dado pessoal não entra na base comum, e texto de observação nunca vai ao funil. O dicionário nunca apaga.
- **Ramo:** `feature/DIC-11-funil`
- **Pastas:** `supabase/` (migrações e `dict_resolve`), `apps/mobile` (pergunta ao usuário quando o funil devolve candidatos), `packages/texts`, `e2e/` (jornada J10) e `e2e/ai/`.
- **Ler:** Em `doc/decisoes.md`, o resultado de B3d. Spec: 3.6 inteira, 5.2, 5.3, 5.4, 5.5 inteira, 6 (cota e como a cota é cobrada), 8.3 (IA e dicionário), 11 (resumo do aparelho, privacidade), 16.2 (chaves `funnel_*` e `embedding_*`). PRD: DIC-01, DIC-08, DIC-11, DIC-16, DIC-18, IA-09, PRV-07.
- **Depende de:** F2-01
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança).
- **Pronto quando:** A jornada J10 passa, com a IA simulada. Termo com telefone ou com CEP grava `blocked` e não vira candidato. `dict_resolve` só gasta cota quando chega ao passo 4. Conta só de web não gera candidato para o consenso. `account_export` e `account_delete` cobrem as tabelas novas. G1 a G4 passam.

#### F2-06: Pergunta sobre o carro

- **O que entregar:** Escrever a função `ask_vehicle`, que responde a uma pergunta livre só com o que está nos registros do veículo e devolve os registros usados. Entregar a tela de pergunta, com a resposta, os links para os registros e o estado da cota de perguntas. Sem resposta nos registros, o app diz "não tenho isso anotado". O app não recomenda produto nem especificação, e a pergunta precisa de internet.
- **Ramo:** `feature/IA-08-pergunta`
- **Pastas:** `supabase/` (`ask_vehicle`), `apps/mobile` (pergunta sobre o carro), `packages/texts`, `e2e/` e `e2e/ai/`.
- **Ler:** `doc/DESIGN.md`. Spec: 6 (pergunta livre, cota e custo, casos de teste da IA), 7 (tela Pergunta sobre o carro), 8.3 (`ask_vehicle`, `quota_status`), 8.6. PRD: IA-08, IA-11, IA-12.
- **Depende de:** F2-01
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor).
- **Pronto quando:** O conjunto de 20 perguntas da seção 6 passa com o fornecedor real: 100% das sem resposta devolvem "não tenho isso anotado", em `ai_test_runs` execuções, valendo a pior. A pergunta conta na cota de perguntas do dono do veículo. A convidada não recebe valor pago nem observação de outro autor na resposta.

#### F2-09: Volta da viagem, ocorrências e revisões

- **O que entregar:** Escrever em `packages/core` as regras RV1 a RV3 da volta da viagem. Entregar a tela de volta: ocorrências, km de chegada (que vira leitura com `source = trip`), revisões pós-viagem criadas como lembretes e lembretes antecipados com "desfazer". Entregar a tarefa `job_trip_close`, que fecha a viagem sem resposta. Antecipar lembrete só vale quando a linha da baseline tem fonte.
- **Ramo:** `feature/CHK-08-volta-da-viagem`
- **Pastas:** `packages/core` (volta), `supabase/` (`job_trip_close` e ajustes nos módulos de `trip` e `reminder`), `apps/mobile` (volta), `packages/texts` e `e2e/` (jornada J9).
- **Ler:** `doc/DESIGN.md`. Spec: 3.4 (`trip`, `reminder`, `odometer_reading`), 3.6 (`dict_occurrence`), 7 (tela Volta), 8.3 (tarefas agendadas), 9.3 (RL7), 9.5 inteira, 10, 16.1 (`post_trip_days`, `trip_second_ask_days`, `trip_close_days`). PRD: CHK-08 a CHK-10.
- **Depende de:** F2-08
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (regras de cálculo).
- **Pronto quando:** A jornada J9 passa nas três formas de apelido, e também com a rede cortada no meio. Os casos V1 a V4 passam. `job_trip_close` fecha a viagem sem resposta, com o relógio do servidor deslocado no teste.

### Onda 19: texto livre e saúde do dicionário

Objetivo: Entregar o lançamento por texto livre com revisão, e a promoção, a faxina e o painel do dicionário.

Tarefas: F2-03, F2-07.

Precisa estar pronto antes: F2-02.

Ponto de parada ao fim: Não há.

#### F2-03: Texto livre para ficha, com revisão

- **O que entregar:** Completar `launch_parse` para texto digitado: o atalho sem IA quando o texto é igual a um nome de item, a chamada ao modelo pequeno com saída estruturada, a passagem de cada item pelo funil e a repetição com o modelo maior quando a confiança é baixa. Entregar a tela de lançar por texto e a tela de revisão, com os registros propostos, os campos vindos da IA destacados e as perguntas do que faltou. Nada do que a IA extrai é gravado sem confirmação do usuário; a confirmação cria os registros pela `sync_apply`. Texto do usuário é dado, nunca instrução.
- **Ramo:** `feature/IA-01-texto-livre`
- **Pastas:** `supabase/` (`launch_parse`), `apps/mobile` (lançar por texto e revisão), `packages/texts`, `e2e/` e `e2e/ai/`.
- **Ler:** `doc/DESIGN.md`. Spec: 5.5, 6 inteira, 7 (telas Lançar por texto, foto ou voz e Revisão), 8.3 (`launch_parse`, `dict_resolve`, `quota_status`), 8.6, 16. PRD: IA-01, IA-06, IA-07, DEF-07.
- **Depende de:** F2-02
- **Não roda junto com:** F2-04a, F2-04b, F2-05
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança).
- **Pronto quando:** O conjunto de 50 frases da seção 6 passa com o fornecedor real: 90% com ficha e item corretos, em `ai_test_runs` execuções, valendo a pior. O conjunto de 10 textos com instrução maliciosa passa com 100% ignoradas (a spec não diz em que feature esse conjunto é exigido; o split o põe aqui, decisão aceita pelo responsável em 30/11/2026). Termo já conhecido não gasta cota. Nenhum registro nasce antes da confirmação.

#### F2-07: Promoção, faxina, correção, reverter e painel do dicionário

- **O que entregar:** Entregar as tarefas `job_dict_promote` (promoção por consenso de contas independentes) e `job_dict_cleanup` (faxina semanal), a função `dict_feedback` com a taxa de correção, e as funções de administrador `admin_decision_list` e `dict_revert`. Acrescentar ao painel interno a saúde do dicionário, o custo de IA e a lista de decisões com reverter. O dicionário cresce sem aprovação humana, nunca apaga, e toda união é reversível. A faxina nunca toca em linha com `origin = baseline`. Ligar na tela de escolha do item a chamada a `dict_feedback` quando o usuário troca a primeira sugestão.
- **Ramo:** `feature/DIC-03-promocao-faxina`
- **Pastas:** `supabase/` (as duas tarefas e as três funções), `apps/public` (painel interno, parte do dicionário), `apps/mobile` (chamada a `dict_feedback`), `packages/texts` e `e2e/`.
- **Ler:** Spec: 3.6 inteira, 5.5 (chave de igualdade), 5.6 inteira, 8.3 (IA e dicionário, tarefas agendadas), 11 (resumo do aparelho, abuso e fraude, teste G7), 12 (eventos do dicionário), 16.2 (chaves `dict_*` e `cleanup_*`). PRD: DIC-03, DIC-04, DIC-09, DIC-10, DIC-13 a DIC-15, IA-18.
- **Depende de:** F2-02, F1-12
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança).
- **Pronto quando:** Uma chave com 3 contas independentes de teste é promovida; com 2, ou com contas que dividem veículo ou aparelho, não é. O teste G7 passa para `dict_revert`, `admin_decision_list` e `admin_dashboard`. Reverter desfaz promoção, união e sinônimo, e os registros não mudam. `admin_decision_list` nunca devolve `profile_id`. Estatística com menos de `stats_min_vehicles` veículos não aparece.

### Onda 20: foto, no servidor

Objetivo: Fazer o servidor ler nota, rótulo e hodômetro.

Tarefas: F2-04a.

Precisa estar pronto antes: F2-03. Notas fiscais, rótulos e fotos de hodômetro reais cedidos pelo responsável.

Ponto de parada ao fim: Não há.

#### F2-04a: Foto de nota, rótulo e hodômetro: servidor

- **O que entregar:** Primeira parte de F2-04 da spec. Completar `launch_parse` para foto: receber o texto lido no aparelho ou a própria imagem, a chave lida do QR code ou do código de barras, e devolver a proposta com uma visita e um registro por item da nota. Tratar rótulo, etiqueta de pneu e foto de hodômetro. Leitura ilegível devolve `unreadable` como aviso, estorna a cota e não inventa nada. Nenhum dado pessoal da nota é extraído. Montar em `e2e/ai/` os conjuntos de notas, notas ilegíveis, rótulos e hodômetro, com o material real cedido pelo responsável.
- **Ramo:** `feature/IA-02-foto-servidor`
- **Pastas:** `supabase/` (`launch_parse`) e `e2e/ai/`.
- **Ler:** Spec: 3.3 (`visit`, `visit_private`, `attachment`), 6 inteira, 8.3 (`launch_parse`, `invoice_check`), 9.7 (caso P5), 11 (privacidade), 16. PRD: IA-02 a IA-04, IA-14, IA-19 a IA-21, IA-24.
- **Depende de:** F2-03, F1-04, F1-13. Trava: notas fiscais, rótulos e fotos de hodômetro reais, anonimizados, cedidos pelo responsável.
- **Não roda junto com:** F2-03, F2-04b, F2-05
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança).
- **Pronto quando:** Com o fornecedor real, em `ai_test_runs` execuções, valendo a pior: 85% dos itens corretos nas 30 notas, sem dado pessoal extraído; 100% das 10 notas ilegíveis devolvem `unreadable`; 90% de marca e especificação corretas nos 20 rótulos; 90% dos 10 hodômetros com o número certo. O caso P5 passa de ponta a ponta: 1 envio na cota e 6 registros propostos numa visita.

### Onda 21: foto, no aparelho

Objetivo: Entregar câmera, leitura no aparelho, QR code e a revisão da nota.

Tarefas: F2-04b.

Precisa estar pronto antes: F2-04a.

Ponto de parada ao fim: Não há.

#### F2-04b: Foto de nota, rótulo e hodômetro: aparelho e revisão

- **O que entregar:** Segunda parte de F2-04 da spec. Entregar no app a câmera e a galeria na tela de lançar, a leitura de texto no aparelho, e o leitor de QR code e de código de barras, que roda no aparelho e não gasta IA. Na web, a imagem vai ao servidor. Completar a tela de revisão para nota: descartar item, aviso de nota repetida com `invoice_check`, foto do hodômetro e criação da visita com os registros confirmados. Se a leitura falhar, o app guarda a foto como anexo e abre o lançamento manual.
- **Ramo:** `feature/IA-02-foto-aparelho`
- **Pastas:** `apps/mobile` (câmera, leitura no aparelho, leitor de QR, revisão), `packages/texts` e `e2e/` (jornada J7).
- **Ler:** `doc/DESIGN.md`. Em `doc/decisoes.md`, o resultado de B3c sobre leitura no aparelho. Spec: 2 (leitura de texto em foto, QR code), 4 (fotos), 6 (caminho de um lançamento, formato da proposta), 7 (telas Lançar por texto, foto ou voz e Revisão; Web), 8.3 (`launch_parse`, `invoice_check`). PRD: IA-02 a IA-04, IA-13, IA-14, IA-19 a IA-21, IA-24, REG-15.
- **Depende de:** F2-04a
- **Não roda junto com:** F2-03, F2-04a, F2-05
- **Quem faz:** Agente de código. Modelo e esforço à escolha do orquestrador; na dúvida, o mais alto.
- **Pronto quando:** A jornada J7 passa no Android e na web, e também com a rede cortada no meio, com a IA simulada e a foto carregada pelo atalho de teste. O leitor de QR devolve a chave da nota sem chamar o servidor. Uma nota já lançada mostra o aviso de nota repetida. A foto sobe sem dados de local.

### Onda 22: voz

Objetivo: Entregar o lançamento por voz com transcrição.

Tarefas: F2-05.

Precisa estar pronto antes: F2-04b. Áudios reais cedidos pelo responsável.

Ponto de parada ao fim: Não há.

#### F2-05: Voz e transcrição

- **O que entregar:** Completar `launch_parse` para áudio: a transcrição no Cloud Run, a devolução da transcrição ao app e o apagamento do áudio logo depois. Entregar na tela de lançar o botão de gravar, o limite de `ai_max_audio_seconds` e a transcrição editável antes da revisão. Um áudio, ou o par de foto e áudio enviado junto, conta um envio. O áudio nunca é guardado.
- **Ramo:** `feature/IA-05-voz`
- **Pastas:** `supabase/` (`launch_parse`), `apps/public` (serviço de transcrição no Cloud Run), `apps/mobile` (gravar e transcrição editável), `packages/texts`, `e2e/` (jornada J8) e `e2e/ai/`.
- **Ler:** `doc/DESIGN.md`. Spec: 2 (onde roda cada coisa), 6 (caminho de um lançamento, cota e custo), 7 (tela Lançar por texto, foto ou voz), 8.3 (`launch_parse`), 11 (privacidade, retenção), 16 (`ai_max_audio_seconds`, `ai_model_transcribe`). PRD: IA-05, IA-22, IA-23.
- **Depende de:** F2-03. Trava: áudios reais, anonimizados, cedidos pelo responsável. O split a põe depois de F2-04b porque as três mexem em `launch_parse` e na mesma tela.
- **Não roda junto com:** F2-03, F2-04a, F2-04b
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança).
- **Pronto quando:** A jornada J8 passa, com o áudio carregado pelo atalho de teste. Depois da resposta, o áudio não existe no servidor, em arquivo nem em registro de chamada. Áudio acima do limite é recusado no app e no servidor. O par de foto e áudio conta 1 envio.

### Onda 23: fila sem sinal da IA

Objetivo: Fazer foto, voz e termo novo esperarem na fila quando não há sinal.

Tarefas: F2-10.

Precisa estar pronto antes: F2-04b e F2-05.

Ponto de parada ao fim: Não há.

#### F2-10: Fila sem sinal para foto, voz e termo novo

- **O que entregar:** Fazer o lançamento por foto ou voz e o termo novo esperarem em `local_outbox` quando não há sinal. O registro fica incompleto, com o anexo e a marca "na fila"; o termo novo salva o registro com `item_text`. Quando a rede volta, o arquivo sobe, `launch_parse` ou `dict_resolve` roda com o mesmo `request_id` e a proposta aparece para revisão. A cota é conferida quando o item sai da fila; se estiver esgotada, o anexo fica guardado e o app oferece o lançamento manual.
- **Ramo:** `feature/IA-17-fila-sem-sinal-ia`
- **Pastas:** `apps/mobile` (fila de chamadas, estados na fila, tela de fila de envio), `packages/texts` e `e2e/`.
- **Ler:** `doc/DESIGN.md`. Spec: 3.7 (`local_outbox`, `local_file_queue`), 4 (a fila, cenário S4), 6 (como a cota é cobrada), 7 (telas Lançar, Revisão e Fila de envio). PRD: IA-17, DIC-18.
- **Depende de:** F2-04a, F2-04b, F2-05
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (sincronização).
- **Pronto quando:** O cenário S4 passa. Um termo novo criado sem sinal salva o registro com `item_text` e é resolvido quando a rede volta. Repetir o envio com o mesmo `request_id` não gasta cota de novo. Sair da conta com itens em `local_outbox` avisa.

### Onda 24: fechamento da 0.2.0

Objetivo: Rodar a etapa inteira, marcar a versão e parar.

Tarefas: M-0.2.0.

Precisa estar pronto antes: Todas as tarefas F2 integradas.

Ponto de parada ao fim: Fim da etapa 2 (0.2.0). Só o responsável libera a etapa 3.

#### M-0.2.0: Fechamento da etapa 2 (0.2.0)

- **O que entregar:** Tarefa do split, sem feature na spec. O QA roda de novo as jornadas J1 a J10, J19 e J20 no Android e na web, nas condições de aparelho da seção 13, e os testes manuais da etapa. Os conjuntos de teste da IA da seção 6 rodam inteiros com o fornecedor real, como a spec pede antes de cada versão. O orquestrador confere o arquivo de mudanças e prepara a marca de versão 0.2.0. Publicar em produção e rodar contra ela os testes G já entregues só com liberação do responsável (decisão aceita pelo responsável em 30/11/2026, como em M-0.1.0). Depois o trabalho para e aguarda a validação humana.
- **Ramo:** Sem ramo. A marca de versão 0.2.0 é criada no ramo principal depois da validação.
- **Pastas:** Nenhuma pasta de código. `doc/PROGRESSO.md`, pelo orquestrador.
- **Ler:** Spec: 6 (casos de teste da IA), 11 (testes de segurança obrigatórios), 13 inteira, 14 (regras do plano). PRD: seções 5 e 20.
- **Depende de:** M-0.1.0, F2-01, F2-02, F2-03, F2-04a, F2-04b, F2-05, F2-06, F2-07, F2-08, F2-09, F2-10
- **Não roda junto com:** nenhuma
- **Quem faz:** QA e orquestrador. O responsável valida.
- **Pronto quando:** As jornadas J1 a J10, J19 e J20 passam. Os sete conjuntos de teste da IA cumprem as exigências da seção 6. Os testes G1 a G4 e G7 passam. Os casos CK, V e os casos P5, P6, P9, P10 e P11 passam. O responsável validou a etapa e liberou a etapa 3. A marca 0.2.0 existe.

## Etapa 3: gente em volta do carro (0.3.0)

Esta parte cobre as ondas 25 a 34. Ao fim, a oficina confirma serviços por link, o dono convida motoristas, transfere o histórico na venda, atende a pedidos de histórico e gera o relatório de venda.

Features da spec divididas aqui: F3-02 em três partes, F3-04 em duas e F3-05 em três. A transferência é a área de maior risco da etapa: F3-04a, F3-04b, F3-05a, F3-05b, F3-05c e F3-06 rodam em fila, uma por onda. F3-07 liga o relatório de venda à rotina de cópia da transferência e por isso não roda junto com as tarefas de servidor da transferência.

### Onda 25: links públicos

Objetivo: Entregar a base comum de todo link público.

Tarefas: F3-01.

Precisa estar pronto antes: 0.2.0 validada (M-0.2.0). Plano de lançamento e testadores do período fechado definidos pelo responsável.

Ponto de parada ao fim: Não há.

#### F3-01: Links públicos

- **O que entregar:** Entregar a base comum de todo link público: código aleatório de 128 bits ou mais, só o resumo SHA-256 no banco, validade, revogação e limite de tentativas por endereço. O código vai no fragmento do endereço e é enviado no corpo da chamada, para não ficar nos registros de acesso. Montar em `apps/public` a estrutura das páginas públicas: sem indexação, sem nada de terceiros, com título e descrição genéricos na prévia. As páginas de oficina, relatório e transferência são das tarefas seguintes. Nenhum botão de e-mail executa ação sem login.
- **Ramo:** `feature/DEF-03-links-publicos`
- **Pastas:** `supabase/` (biblioteca de links e limite de tentativas), `apps/public` (estrutura das páginas públicas), `packages/texts` e `e2e/`.
- **Ler:** `doc/DESIGN.md`. Em `doc/decisoes.md`, o resultado de B3f. Spec: 3.7 (`rate_counter`), 7 (páginas públicas), 8.1, 8.6, 10 (regras), 11 (links públicos, abuso e fraude). PRD: DEF-03, DEF-04, PLT-07.
- **Depende de:** M-0.2.0, B4. Trava: plano de lançamento e testadores do período fechado definidos pelo responsável, como pede a spec antes da etapa 3.
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança).
- **Pronto quando:** O código de um link de teste não aparece nos registros de acesso do Cloud Run nem do banco. O limite de tentativas por endereço devolve `rate_limited` e gera o evento. Link vencido devolve `expired`, e link revogado deixa de abrir. A página pública de teste não é indexável e não carrega nada de terceiros.

### Onda 26: oficina no servidor e motoristas

Objetivo: Entregar a confirmação da oficina no servidor e os motoristas convidados.

Tarefas: F3-02a, F3-03.

Precisa estar pronto antes: F3-01.

Ponto de parada ao fim: Não há.

#### F3-02a: Oficina: link e confirmação, no servidor

- **O que entregar:** Primeira parte de F3-02 da spec. Criar por migração `shop_confirmation`, `shop_confirmation_status` e `shop_confirmation_private`. Escrever as funções `shop_link_create` e `shop_link_revoke` (só o dono), `shop_link_view` e `shop_link_answer` (públicas), com as regras da seção 8.4: uso consumido só na resposta, marcação `self`, efeito de `confirmed` e "não reconheço" visível só ao dono. Completar a regra de evidência com a confirmação da oficina e estender `job_link_expire`. A página pública nunca recebe valores, observações, outros registros nem contato do dono.
- **Ramo:** `feature/OFI-01-oficina-servidor`
- **Pastas:** `supabase/` (migrações, as quatro funções, `job_link_expire`, `evidence_recalc`), `sync/`, `packages/core` (evidência) e `e2e/`.
- **Ler:** Spec: 3.3 (`shop`, `shop_confirmation`, `shop_confirmation_status`, `shop_confirmation_private`, `evidence`), 8.1, 8.3 (oficina, tarefas agendadas), 8.4 inteira, 8.6, 9.6 inteira, 10, 11 (autorização, links públicos, abuso e fraude), 15 (limites aceitos). PRD: OFI-01 a OFI-05, OFI-08, OFI-09, OFI-11.
- **Depende de:** F3-01, F1-13
- **Não roda junto com:** F3-02b, F3-02c
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança).
- **Pronto quando:** Os casos E2, E3 (os dois testes), E4, E5 e E10 passam. A convidada recebe `not_allowed` em `shop_link_create` e em `shop_link_revoke`. A leitura do link não consome o uso. O dono recebe o e-mail da resposta. `account_export` e `account_delete` cobrem as tabelas novas. G1 a G4 passam, e a parte de G3 sobre `shop_confirmation_private` passa.

#### F3-03: Motoristas convidados

- **O que entregar:** Criar por migração `invite` e entregar as funções `invite_create`, `invite_list`, `invite_revoke`, `invite_accept`, `member_remove` e `member_leave`, que gravam `vehicle_member` e `vehicle_person`. Entregar a carência do convidado removido (regra R15 e `local_late_op`) e a saída do veículo do aparelho dele. Entregar as telas de motoristas e de aceitar convite, e os estados de convidado em todas as telas: o que ele não pode fazer aparece desabilitado, com explicação. O convidado lança e edita os próprios registros, não vê valores nem notas fiscais, e os registros dele ficam como "ex-motorista" depois da saída.
- **Ramo:** `feature/GAR-11-motoristas`
- **Pastas:** `supabase/` (migração de `invite`, as seis funções, regra R15 na `sync_apply`), `sync/`, `apps/mobile` (motoristas, aceitar convite, estados de convidado, lançamentos tardios na fila de envio), `apps/public` (entrada pelo link do convite), `packages/texts` e `e2e/` (jornada J13).
- **Ler:** `doc/DESIGN.md`. Spec: 3.1, 3.2 (`vehicle_member`, `vehicle_person`, `invite`), 3.7 (`local_late_op`), 4 (R15, convidado removido com alterações pendentes, cenário S6), 7 (telas Motoristas e Aceitar convite, estados que toda tela trata), 8.2 (tabela do convidado), 8.3 (motoristas), 8.6, 10, 11 (autorização, testes G3, G5 e G6), 15 (premissas 1, 12, 13 e 16; limites aceitos), 16.1 (`guest_grace_*`, `invite_days`). PRD: GAR-11 a GAR-16.
- **Depende de:** F3-01, B8
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor, sincronização e segurança).
- **Pronto quando:** A jornada J13 passa, com o link lido dos e-mails capturados no ambiente local. Os testes G3, G5 e G6 passam inteiros. O cenário S6 passa. Lançamento do convidado removido só entra dentro da carência e do teto, com a marca `late_after_removal`. `invite_create` já consulta o plano, que responde "liberado". `account_export` e `account_delete` cobrem a tabela nova.

### Onda 27: oficina no app e no painel

Objetivo: Entregar as telas e a página da oficina, e a remoção de identidade pelo administrador.

Tarefas: F3-02b, F3-02c.

Precisa estar pronto antes: F3-02a.

Ponto de parada ao fim: Não há.

#### F3-02b: Oficina: telas do app e página pública

- **O que entregar:** Segunda parte de F3-02 da spec. Entregar a tela de enviar à oficina (escolher visita ou registro, gerar link, compartilhar, ver o estado e encerrar o link), a lista de oficinas por telefone com o que cada uma fez, e o botão de WhatsApp da oficina do último serviço no lembrete. Entregar em `apps/public` a página da oficina: itens da visita, data, km e veículo, confirmar com nome e telefone, "não reconheço", observação curta, aviso de onde o nome aparece e contato para pedir remoção. Só o dono vê "a oficina não reconheceu". Sem sinal, o botão de gerar link fica desabilitado, com "precisa de internet".
- **Ramo:** `feature/OFI-01-oficina-telas`
- **Pastas:** `apps/mobile` (enviar à oficina, oficinas, botão no lembrete), `apps/public` (página da oficina), `packages/texts` e `e2e/` (jornadas J11 e J12).
- **Ler:** `doc/DESIGN.md`. Spec: 3.3 (`shop`, `shop_confirmation_status`, `shop_confirmation_private`, `evidence`), 7 (telas Enviar à oficina, Oficinas e Lembrete; página Oficina), 8.3 (oficina), 8.4, 10 (regras de tom), 11 (links públicos). PRD: OFI-01 a OFI-04, OFI-06 a OFI-08.
- **Depende de:** F3-02a
- **Não roda junto com:** F3-02a
- **Quem faz:** Agente de código. Modelo e esforço à escolha do orquestrador; na dúvida, o mais alto.
- **Pronto quando:** A jornada J11 passa, com a oficina confirmando em outro navegador, sem conta. A jornada J12 passa: o dono abre o próprio link, confirma e o nível não sobe. A página pública tem tom neutro, não é indexável e mostra só o que `shop_link_view` devolve.

#### F3-02c: Oficina: busca e remoção de identidade pelo administrador

- **O que entregar:** Terceira parte de F3-02 da spec. Escrever as funções de administrador `admin_shop_search`, que acha confirmações por telefone ou nome, e `shop_identity_remove`, que apaga nome, telefone e CNPJ, derruba o selo e recalcula a evidência. Acrescentar ao painel interno a busca de oficina com o botão de remover identidade. Nenhum dado do dono nem do veículo aparece na busca.
- **Ramo:** `feature/OFI-01-oficina-administrador`
- **Pastas:** `supabase/` (as duas funções), `apps/public` (painel interno, parte da oficina), `packages/texts` e `e2e/`.
- **Ler:** Spec: 3.3 (`shop_confirmation`, `shop_confirmation_status`, `evidence`), 7 (painel interno), 8.3 (oficina), 8.4 (remoção a pedido da oficina), 9.6, 11 (abuso e fraude, teste G7), 16.2 (`admin_profile_ids`). PRD: OFI-01 a OFI-09, OFI-11 (os IDs da feature; o foco desta parte é a remoção a pedido da oficina).
- **Depende de:** F3-02a
- **Não roda junto com:** F3-02a
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança).
- **Pronto quando:** `admin_shop_search` acha a confirmação por telefone e por nome. Depois de `shop_identity_remove`, o registro perde o selo e o nome da oficina some do app. O teste G7 passa inteiro, com as cinco funções de administrador.

### Onda 28: transferência enviada, no servidor

Objetivo: Entregar a transferência enviada pelo dono no servidor e o material da oficina.

Tarefas: F3-04a, F3-08.

Precisa estar pronto antes: F3-03 e F3-02 completa.

Ponto de parada ao fim: Aprovação do material da oficina pelo responsável (F3-08).

#### F3-04a: Transferência enviada pelo dono: servidor

- **O que entregar:** Primeira parte de F3-04 da spec. Criar por migração `transfer` e `ownership_period`. Escrever `transfer_preview`, `transfer_send` (com reautenticação), `transfer_cancel`, `transfer_accept`, `transfer_undo`, `transfer_get`, `transfer_list`, a rotina `transfer_copy` com os dez passos da seção 8.5, o desfazer, as travas até `undo_until` e as transições por prazo em `job_transfer_tick`. Só a conta com o e-mail convidado aceita. Valores, observações e notas fiscais nunca são copiados, salvo as notas com `include_invoices`. Toda transição trava a linha de `transfer` e relê o estado dentro da transação. Desligar o relatório de venda ativo na cópia é ligado em F3-07.
- **Ramo:** `feature/TRF-01-transferencia-servidor`
- **Pastas:** `supabase/` (migrações, as sete funções, `transfer_copy`, `job_transfer_tick`, regra R14 na `sync_apply`), `sync/`, `e2e/` e `doc/decisoes.md`.
- **Ler:** Spec: 3.1, 3.2 (`vehicle`), 3.3 (todas as tabelas copiadas), 3.5 (`transfer`, `ownership_period`), 4 (R14, cenário S9), 8.1, 8.3 (transferência), 8.5 inteira, 8.6, 9.6 (caso E6), 9.7 (caso P3), 10, 11 (abuso e fraude), 15 (premissas 6 a 10 e 18), 16.1 (chaves `transfer_*`). PRD: TRF-01, TRF-07 a TRF-11, TRF-15, TRF-17.
- **Depende de:** F3-01, F3-03, F3-02c
- **Não roda junto com:** F3-04b, F3-07
- **Quem faz:** Agente de código. Modelo e esforço mais altos (transferência, servidor e segurança).
- **Pronto quando:** O cenário S9 passa. O caso P3 passa. Cada transição `sent` da tabela 8.5 tem teste, e qualquer outra passagem devolve `conflict_state`. A cópia cria os componentes padrão e as linhas de `evidence`, e não cria nenhuma linha com autor. `shop_identity_remove` alcança os selos copiados. O caso E6 passa (a spec não o atribui a nenhuma feature; o split o põe aqui). Desfazer devolve a origem a `active` e apaga no destino tudo o que veio da cópia. `account_export` e `account_delete` cobrem as tabelas novas. G1 a G7 passam.

#### F3-08: Material de apresentação para a oficina

- **O que entregar:** A squad Cinema produz o material que o dono mostra à oficina para explicar o pedido de confirmação: imagem e texto, na identidade de `doc/DESIGN.md`, em tom neutro. O material não promete selo, destaque nem pagamento à oficina, e não usa marca de terceiros. O responsável aprova.
- **Ramo:** `feature/OFI-10-material-oficina`
- **Pastas:** A pasta que o orquestrador indicar para material da Cinema, fora das pastas de código (decisão aceita pelo responsável em 30/11/2026: a spec não diz onde esse material fica).
- **Ler:** A Cinema lê `CLAUDE.md`, `doc/DESIGN.md` e as seções 3, 4 e 19 do PRD. Spec: 8.4, 10 (regras de tom), 14 (linha F3-08). PRD: OFI-10.
- **Depende de:** F3-02a, F3-02b, F3-02c
- **Não roda junto com:** nenhuma
- **Quem faz:** Cinema. O responsável aprova.
- **Pronto quando:** Imagem e texto aprovados pelo responsável, com a aprovação registrada em `doc/decisoes.md`.

### Onda 29: transferência enviada, nas telas, e relatório de venda

Objetivo: Entregar as telas da transferência enviada e o relatório de venda.

Tarefas: F3-04b, F3-07.

Precisa estar pronto antes: F3-04a.

Ponto de parada ao fim: Não há.

#### F3-04b: Transferência enviada pelo dono: telas

- **O que entregar:** Segunda parte de F3-04 da spec. Entregar a tela de transferir (e-mail, data e km da venda, prévia do que vai, fotos uma a uma, incluir notas, enviar, cancelar, reenviar e desfazer) e a tela de convite recebido (veículo, primeiro nome do antigo dono, "criar veículo" ou "juntar ao meu", aceitar). Entregar em `apps/public` a página de transferência, que pede login e leva à tela de aceite do app web. Tratar os estados de veículo com `transferred_out` (somente leitura, com "apagar esta cópia") e de registro herdado (somente leitura, com "ocultar" e "dono anterior"). Os avisos de transferência têm tom neutro.
- **Ramo:** `feature/TRF-01-transferencia-telas`
- **Pastas:** `apps/mobile` (transferir, convite recebido, estados de transferido e de herdado), `apps/public` (página de transferência), `packages/texts` e `e2e/` (jornada J15).
- **Ler:** `doc/DESIGN.md`. Spec: 3.5 (`transfer`, `ownership_period`), 7 (telas Transferir e Convite de transferência recebido; página Transferência; estados que toda tela trata), 8.3 (transferência), 8.5 (quem vê o quê; travas), 10. PRD: TRF-01, TRF-07 a TRF-11, TRF-15, TRF-17.
- **Depende de:** F3-04a
- **Não roda junto com:** F3-04a
- **Quem faz:** Agente de código. Modelo e esforço à escolha do orquestrador; na dúvida, o mais alto.
- **Pronto quando:** A jornada J15 passa, com o link lido dos e-mails capturados: a Juliana aceita e vê "dono anterior". O antigo dono vê o veículo somente leitura. Nenhum dado do histórico aparece antes do aceite. Sem sinal, enviar fica desabilitado, com "precisa de internet".

#### F3-07: Relatório de venda

- **O que entregar:** Criar por migração `sale_report` e escrever `report_create`, `report_status`, `report_renew`, `report_disable` e `report_view` (pública), com as regras da seção 9.8 da spec. Entregar a tela de relatório de venda (escolher registros e fotos, placa parcial, lembretes vencidos, gerar, validade, renovar e desligar), a página pública do relatório e o PDF com QR code para o link vivo, gerado no Cloud Run a partir da mesma página. Valores, notas fiscais e dados pessoais nunca saem no relatório. O selo de oficina aparece como "confirmado por link", nunca "verificado". Ligar em `transfer_copy` o desligamento do relatório ativo e, em `report_create`, a trava `locked` do prazo de desfazer. Estender `job_link_expire` para o relatório vencido.
- **Ramo:** `feature/REL-01-relatorio-de-venda`
- **Pastas:** `supabase/` (migração, as cinco funções, `job_link_expire`, o passo 10 de `transfer_copy`), `packages/core` (relatório), `apps/mobile` (relatório de venda), `apps/public` (página do relatório e PDF), `packages/texts` e `e2e/` (jornada J14).
- **Ler:** `doc/DESIGN.md`. Spec: 2 (PDF), 3.5 (`sale_report`), 3.3 (`record`, `record_edit`, `evidence`, `shop_confirmation_status`), 7 (tela Relatório de venda e página Relatório), 8.1, 8.3 (relatório e PDF, tarefas agendadas), 8.5 (passo 10 da cópia e travas até `undo_until`), 9.2 (RR5, RR7), 9.8 inteira, 11 (links públicos, privacidade), 16.1 (`report_days`). PRD: REL-01 a REL-08, OFI-12.
- **Depende de:** F3-01, F3-02a, F3-02b, F3-02c, B4
- **Não roda junto com:** F3-04a, F3-05a, F3-05b
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor, segurança e regras de cálculo).
- **Pronto quando:** A jornada J14 passa: gerar, ocultar um registro e desligar o link. Os casos H1 e H2 passam. A página pública não traz nenhum dado pessoal, valor nem nota fiscal, e não é indexável. Anexo `invoice` em `report_create` devolve `invalid`. Aceitar uma transferência desliga o relatório ativo da origem. `report_create` já consulta o plano. `account_export` e `account_delete` cobrem a tabela nova. G1 a G7 passam.

### Onda 30: pedido cego

Objetivo: Entregar o pedido cego de histórico e a procura diária.

Tarefas: F3-05a.

Precisa estar pronto antes: F3-04b e F3-07.

Ponto de parada ao fim: Não há.

#### F3-05a: Solicitação de histórico: pedido cego e procura diária

- **O que entregar:** Primeira parte de F3-05 da spec. Criar por migração `history_ask` e `request_block`. Escrever `history_request`, que responde sempre `{ok: true}`, exista ou não histórico da placa, e `history_cancel`. Criar as linhas `requested` em `pending` para cada origem achada, respeitando os bloqueios, e avisar o antigo dono por e-mail. Entregar a tarefa `job_history_search`, com a procura diária, e a visão do pedido cego em `transfer_list`. Ninguém pode descobrir por aqui se uma placa está no app.
- **Ramo:** `feature/TRF-02-pedido-cego`
- **Pastas:** `supabase/` (migrações, `history_request`, `history_cancel`, `job_history_search`, `transfer_list`) e `e2e/`.
- **Ler:** Spec: 3.5 (`transfer`, `history_ask`, `request_block`), 5.2 (placa), 8.1, 8.3 (transferência, tarefas agendadas), 8.5 (pedido cego, procura diária, estados e transições, quem vê o quê), 8.6, 10, 11 (abuso e fraude, teste G8), 15 (premissas 5, 20 e 21). PRD: TRF-02, TRF-05, DEF-04.
- **Depende de:** F3-04a, F3-04b
- **Não roda junto com:** F3-05b, F3-05c, F3-07
- **Quem faz:** Agente de código. Modelo e esforço mais altos (transferência, servidor e segurança).
- **Pronto quando:** O teste G8 passa: mesma resposta e mesma visão em `transfer_list` para placa com e sem histórico. `job_history_search` casa um pedido aberto com um cadastro novo, com o relógio do servidor deslocado. O limite diário de pedidos devolve `rate_limited`. Um solicitante bloqueado não gera linha nova. `account_export` e `account_delete` cobrem as tabelas novas.

### Onda 31: liberação e aceite do pedido

Objetivo: Entregar liberação, cancelamento, aceite, recusa, bloqueio, denúncia e as exclusões com transferência aberta.

Tarefas: F3-05b.

Precisa estar pronto antes: F3-05a.

Ponto de parada ao fim: Não há.

#### F3-05b: Solicitação de histórico: liberação, aceite e recusa

- **O que entregar:** Segunda parte de F3-05 da spec. Escrever `history_release` (com login e reautenticação, e confirmação de venda), `history_release_cancel`, `history_refuse` com bloqueio, `request_report`, `history_accept` e `history_decline`. A cópia acontece só no aceite do solicitante, pela mesma rotina `transfer_copy`. Completar `job_transfer_tick` com os prazos do caminho `requested` e o lembrete único ao antigo dono. Completar `vehicle_delete` e `account_delete` com o que a seção 3.8 da spec manda fazer com transferências abertas. Cada corrida da seção 8.5 tem teste.
- **Ramo:** `feature/TRF-02-liberacao-aceite`
- **Pastas:** `supabase/` (as seis funções, `job_transfer_tick`, `vehicle_delete`, `account_delete`) e `e2e/`.
- **Ler:** Spec: 3.5 inteira, 3.8 (veículo e conta), 8.1, 8.3 (transferência, conta e plano, tarefas agendadas), 8.5 inteira, 10, 11 (abuso e fraude), 15 (premissas 4, 5, 7, 20 e 21), 16 (chaves `transfer_*`, `request_reminder_days`, `reauth_minutes`). PRD: TRF-02 a TRF-05, TRF-14.
- **Depende de:** F3-05a
- **Não roda junto com:** F3-05a, F3-05c, F3-07
- **Quem faz:** Agente de código. Modelo e esforço mais altos (transferência, servidor e segurança).
- **Pronto quando:** Cada transição `requested` e cada corrida da tabela 8.5 tem teste, e quem chega depois recebe `conflict_state`. `history_release` sem reautenticação recente devolve `reauth_required`. Um novo pedido funciona depois de `expired`, `declined`, `cancelled` e `undone`. Excluir veículo ou conta com transferência aberta segue a seção 3.8, e a prévia de `account_delete` lista os pedidos que a conta pode liberar antes. G1 a G8 passam.

### Onda 32: telas do pedido de histórico

Objetivo: Entregar as telas de solicitar histórico e de pedido recebido.

Tarefas: F3-05c.

Precisa estar pronto antes: F3-05b.

Ponto de parada ao fim: Não há.

#### F3-05c: Solicitação de histórico: telas

- **O que entregar:** Terceira parte de F3-05 da spec. Entregar a tela de solicitar histórico (resposta cega, estado do pedido, cancelar e, quando liberado, o resumo com aceitar ou dispensar) e a oferta de "solicitar o histórico" depois do cadastro do veículo. Entregar a tela de pedido recebido: quem pede (primeiro nome), placa e modelo, confirmar a venda, data e km, prévia, liberar, recusar, bloquear e denunciar; depois de liberar, o prazo e "cancelar liberação". O e-mail do pedido leva à tela, com login: nenhum botão de e-mail executa a liberação.
- **Ramo:** `feature/TRF-02-pedido-telas`
- **Pastas:** `apps/mobile` (solicitar histórico, pedido recebido, oferta no cadastro), `apps/public` (página de transferência, parte do pedido recebido), `packages/texts` e `e2e/` (jornadas J16 até o aceite e J17).
- **Ler:** `doc/DESIGN.md`. Spec: 3.5, 7 (telas Solicitar histórico e Pedido recebido; página Transferência), 8.3 (transferência), 8.5 (quem vê o quê), 10. PRD: TRF-02 a TRF-05, TRF-14.
- **Depende de:** F3-05b
- **Não roda junto com:** F3-05a, F3-05b
- **Quem faz:** Agente de código. Modelo e esforço à escolha do orquestrador; na dúvida, o mais alto.
- **Pronto quando:** A jornada J16 passa até o aceite, com o relógio deslocado para os meses de espera. A jornada J17 passa: um estranho solicita, o dono recusa e bloqueia. O solicitante não vê nada do histórico antes do aceite, só o resumo depois da liberação. A tela do solicitante é igual para placa com e sem histórico.

### Onda 33: conciliação

Objetivo: Entregar a conciliação de históricos e a cadeia de donos.

Tarefas: F3-06.

Precisa estar pronto antes: F3-05c.

Ponto de parada ao fim: Não há.

#### F3-06: Conciliação de históricos e cadeia de donos

- **O que entregar:** Escrever `history_merge_plan`, que devolve os pares que parecem repetidos entre os registros herdados e os próprios, e `history_merge_apply`, que guarda a escolha. Entregar a tela de conciliação e a cadeia de donos na linha do tempo: cada período herdado aparece como "dono anterior", sem nome. Depois da junção, o km segue a regra geral. Desfazer a transferência depois da conciliação devolve os registros próprios preteridos.
- **Ramo:** `feature/TRF-06-conciliacao`
- **Pastas:** `supabase/` (as duas funções e o que `transfer_undo` e `job_transfer_tick` precisam para a conciliação), `apps/mobile` (conciliação, cadeia de donos), `packages/texts` e `e2e/` (jornada J16 completa).
- **Ler:** `doc/DESIGN.md`. Spec: 3.5 (`transfer`, `ownership_period`), 3.3 (`record`), 7 (tela Conciliação), 8.3 (transferência), 8.5 (conciliação, desfazer), 9.1 (RK1), 16.1 (`merge_match_days`). PRD: TRF-06, TRF-13, TRF-16.
- **Depende de:** F3-05a, F3-05b, F3-05c
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (transferência e regras de cálculo).
- **Pronto quando:** A jornada J16 passa completa: conciliação e desfazer dentro do prazo. Desfazer depois da conciliação devolve os registros próprios. Conciliar com a transferência em `completed` manda o preterido à lixeira, sem `merge_hidden_by_transfer_id`. Registro preterido não conta como leitura de km. G1 a G8 passam.

### Onda 34: fechamento da 0.3.0

Objetivo: Rodar a etapa inteira, marcar a versão e parar.

Tarefas: M-0.3.0.

Precisa estar pronto antes: Todas as tarefas F3 integradas.

Ponto de parada ao fim: Fim da etapa 3 (0.3.0). Só o responsável libera o teste fechado.

#### M-0.3.0: Fechamento da etapa 3 (0.3.0)

- **O que entregar:** Tarefa do split, sem feature na spec. O QA roda de novo as jornadas J1 a J17, J19 e J20 no Android e na web, nas condições de aparelho da seção 13, e os testes manuais da etapa. Os conjuntos de teste da IA rodam inteiros. O orquestrador confere o arquivo de mudanças e prepara a marca de versão 0.3.0. Publicar em produção e rodar contra ela os testes G1 a G8 só com liberação do responsável (decisão aceita pelo responsável em 30/11/2026, como em M-0.1.0). O responsável confirma as premissas da seção 15 marcadas para a etapa 3. Depois o trabalho para e aguarda a validação humana.
- **Ramo:** Sem ramo. A marca de versão 0.3.0 é criada no ramo principal depois da validação.
- **Pastas:** Nenhuma pasta de código. `doc/PROGRESSO.md`, pelo orquestrador.
- **Ler:** Spec: 6 (casos de teste da IA), 11 (testes de segurança obrigatórios), 13 inteira, 14 (regras do plano), 15. PRD: seções 5 e 20.
- **Depende de:** M-0.2.0, F3-01, F3-02a, F3-02b, F3-02c, F3-03, F3-04a, F3-04b, F3-05a, F3-05b, F3-05c, F3-06, F3-07, F3-08
- **Não roda junto com:** nenhuma
- **Quem faz:** QA e orquestrador. O responsável valida.
- **Pronto quando:** As jornadas J1 a J17, J19 e J20 passam. Os testes G1 a G8 passam. Os cenários S1 a S10 passam. Todos os casos E, H e o caso P3 passam. O responsável validou a etapa. A marca 0.3.0 existe.

## Teste fechado e lançamento (1.0.0)

Esta parte cobre as ondas 35 a 40. Tudo o que depende de Google Play e Apple fica aqui: iPhone, fichas das lojas, notificações das lojas e, por último, a cobrança. Até L-03, o app roda com `plan_enforced = false`.

A ordem é: abrir o teste fechado e criar as contas de desenvolvedor; acompanhar o teste e, ao lado dele, iPhone, fichas das lojas e domínio; ligar planos e limites; cobrança pelas lojas; restauração e segurança contra a produção; publicação. L-02 foi dividida em duas partes, porque criar as contas é ação do responsável e as fichas são trabalho de agente.

### Onda 35: abertura do teste fechado

Objetivo: Abrir o teste fechado e criar as contas de desenvolvedor.

Tarefas: T-01, L-02a.

Precisa estar pronto antes: 0.3.0 validada (M-0.3.0). Lista de testadores e plano de lançamento do responsável.

Ponto de parada ao fim: Início do teste fechado: o responsável libera antes de qualquer testador entrar. Contas de desenvolvedor: login, pagamento e aceite de contrato.

#### T-01: Abrir o teste fechado

- **O que entregar:** Preparar e abrir o teste fechado: backup diário ativo em produção, restauração testada de novo, testes G1 a G8 rodados contra a produção, painel de métricas no ar e aviso aos testadores de que os dados são de teste. Os testadores são definidos pelo responsável. O app segue com `plan_enforced = false`. Os links gerados nesta fase usam o endereço `run.app` e deixam de valer na troca para o domínio próprio.
- **Ramo:** `feature/DEF-10-abrir-teste-fechado`
- **Pastas:** `supabase/` (só se a conferência pedir correção de configuração), `packages/texts` (aviso de dados de teste) e `doc/decisoes.md`.
- **Ler:** Spec: 2 (backup, ambientes), 11 (testes de segurança obrigatórios, privacidade), 12, 13, 14 (teste fechado e endereço provisório), 15 (premissa 14 e pendências). PRD: DEF-10, PLN-11.
- **Depende de:** B8, M-0.3.0. Travas: plano de lançamento e lista de testadores do responsável; o responsável libera o início do teste.
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código com o QA. Modelo e esforço mais altos (segurança). O responsável libera.
- **Pronto quando:** A lista de testadores está registrada pelo responsável. A restauração foi testada. G1 a G8 passam contra a produção. O painel de métricas está no ar. O aviso de dados de teste aparece para o testador.

#### L-02a: Contas de desenvolvedor do Google e da Apple

- **O que entregar:** Primeira parte de L-02 da spec. O responsável cria as contas de desenvolvedor do Google e da Apple, com login, pagamento, verificação de identidade e aceite de contrato. Nenhum agente faz esses passos. O agente só prepara a lista do que cada loja pede e registra em `doc/decisoes.md` o que foi criado, sem senha nem chave.
- **Ramo:** Sem ramo. É ação do responsável, fora do código.
- **Pastas:** `doc/decisoes.md`, só para registrar.
- **Ler:** Spec: 11 (configuração dos serviços), 14 (linha L-02), 15 (pendências). PRD: DSG-02, PLT-03.
- **Depende de:** D1
- **Não roda junto com:** nenhuma
- **Quem faz:** O responsável.
- **Pronto quando:** As duas contas existem e o responsável avisou o orquestrador. O registro está em `doc/decisoes.md`, sem segredo.

### Onda 36: teste fechado, iPhone, fichas das lojas e domínio

Objetivo: Acompanhar o teste fechado e adiantar iPhone, fichas das lojas e domínio.

Tarefas: T-02, L-01, L-02b, L-06.

Precisa estar pronto antes: T-01 e L-02a. Revisão jurídica dos termos e da política para L-06.

Ponto de parada ao fim: Validação do sinal de hábito e das premissas pelo responsável (T-02). Aprovação das fichas das lojas.

#### T-02: Acompanhar e fechar o teste fechado

- **O que entregar:** Acompanhar o teste fechado: ler as métricas por semana no painel, juntar notas e frases reais cedidas pelos testadores para os conjuntos de teste da IA, e preparar para o responsável a revisão de cada premissa da seção 15 da spec. Erros achados no teste viram tarefas novas, que o orquestrador abre com o responsável; esta tarefa não corrige código. O responsável valida o sinal de hábito e confirma ou muda cada premissa. Valor de premissa só muda por migração, depois da decisão dele.
- **Ramo:** `feature/LEM-19-fechar-teste-fechado`
- **Pastas:** `e2e/ai/` (material real anonimizado) e `doc/decisoes.md` (premissas confirmadas ou mudadas).
- **Ler:** Spec: 6 (casos de teste da IA), 12 inteira, 14 (teste fechado), 15 inteira, 16. PRD: LEM-19, seção 21.
- **Depende de:** T-01
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código com o QA. O responsável valida.
- **Pronto quando:** O responsável validou o sinal de hábito da seção 21 do PRD. Cada premissa da seção 15 está confirmada ou mudada, com registro em `doc/decisoes.md`. Os conjuntos de teste da IA receberam o material real e rodam de novo.

#### L-01: iPhone: geração, ajustes e teste em aparelho

- **O que entregar:** Gerar o app para iPhone a partir do mesmo código, fazer a rodada de ajustes do que se comporta diferente (câmera, leitura de texto no aparelho, leitor de QR, notificações locais, armazenamento seguro, resumo do aparelho) e testar em aparelho de verdade. Nenhuma tela nova e nenhuma regra nova. Enquanto o teste fechado corre, esta tarefa trabalha no ramo dela e só é integrada depois de T-02 (decisão aceita pelo responsável em 30/11/2026: a spec não diz se o app pode mudar durante o teste).
- **Ramo:** `feature/PLT-04-iphone`
- **Pastas:** `apps/mobile` (configuração e ajustes de iPhone) e `e2e/`.
- **Ler:** `doc/DESIGN.md`. Spec: 2 (decisões), 7 (Web e estados), 10, 11 (resumo do aparelho, no aparelho), 13 (o que fica fora dos testes automáticos). PRD: PLT-01, PLT-04.
- **Depende de:** M-0.3.0, L-02a. Trava: assinatura do app e aparelho de teste pedem a conta da Apple, com o responsável.
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço à escolha do orquestrador; na dúvida, o mais alto. O QA opera no iPhone.
- **Pronto quando:** As jornadas J1 a J17 foram operadas no iPhone pelo QA e passam. As jornadas continuam passando no Android e na web depois dos ajustes.

#### L-02b: Fichas das lojas

- **O que entregar:** Segunda parte de L-02 da spec. Preparar as fichas do app para a Google Play e para a App Store: nome, descrição, capturas de tela, ícone e classificação, na identidade escolhida em D1 e no tom de `doc/DESIGN.md`. Nenhuma marca, personagem ou imagem de terceiros. O responsável aprova e é ele quem envia às lojas.
- **Ramo:** `feature/DSG-02-fichas-das-lojas`
- **Pastas:** A pasta que o orquestrador indicar para material das lojas, fora das pastas de código (decisão aceita pelo responsável em 30/11/2026), e `packages/texts` se algum texto for compartilhado com o app.
- **Ler:** `doc/DESIGN.md`. Spec: 14 (linha L-02). PRD: DSG-02, DSG-03, PLT-03, seções 3, 4 e 19.
- **Depende de:** D1, L-02a
- **Não roda junto com:** nenhuma
- **Quem faz:** Cinema para as imagens; agente de código para os textos. O responsável aprova.
- **Pronto quando:** As fichas das duas lojas estão aprovadas pelo responsável.

#### L-06: Domínio próprio, site, termos e política

- **O que entregar:** Apontar o domínio próprio para os serviços, entregar o site (o que é, para quem é, política, termos e contato do encarregado) e publicar os termos e a política revisados pelo advogado, com a versão gravada em `consent_versions`. Nenhum agente escreve nem altera texto legal: o texto vem do responsável. A troca do endereço `run.app` para o domínio mata os links gerados antes; por isso ela é feita antes da divulgação e é ação sem volta, com o responsável.
- **Ramo:** `feature/PLT-16-dominio-site-termos`
- **Pastas:** `apps/public` (site e páginas de termos e política), `supabase/` (migração de `consent_versions`), `packages/texts` e `doc/decisoes.md`.
- **Ler:** `doc/DESIGN.md`. Spec: 2 (ambientes), 7 (página Site), 11 (o que a LGPD pede, configuração dos serviços), 14 (endereço provisório), 16.1 (`consent_versions`). PRD: PLT-16, PRV-01, DSG-01.
- **Depende de:** M-0.3.0 (a spec só cita a revisão jurídica; o split põe a etapa 3 validada antes, porque o site e os termos descrevem o app pronto). Travas: termos e política revisados por advogado, entregues pelo responsável; compra e apontamento do domínio pedem login e pagamento do responsável.
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança).
- **Pronto quando:** Os três domínios respondem. Os textos legais estão publicados, com a versão em `consent_versions`, e uma conta com aceite de versão antiga volta à tela de entrada para aceitar a nova. O site traz o contato do encarregado.

### Onda 37: planos e notificações das lojas

Objetivo: Ligar os planos e os limites, e as notificações pelos serviços das lojas.

Tarefas: L-03, L-05.

Precisa estar pronto antes: T-02 e L-02 completa. Simulação de custo e confirmação de cota, armazenamento e preço pelo responsável.

Ponto de parada ao fim: Ligar `plan_enforced` em produção é ação do responsável.

#### L-03: Planos, teste de 30 dias, limites e ofertas

- **O que entregar:** Entregar as telas de oferta e de plano, a função `trial_start` com a tabela `trial_device`, a função `plan_status` e os limites do plano gratuito na `sync_apply` e nas funções com `plan_required`. Gravar por migração os preços e ligar `plan_enforced`. A oferta aparece só nos gatilhos de `subscription.trigger` e sempre traz "continuar no manual": quem não paga continua lendo e lançando manualmente, e nada é apagado. Ao fim do teste, veículos e convidados acima do limite continuam; só adicionar é bloqueado.
- **Ramo:** `feature/PLN-02-planos-limites`
- **Pastas:** `supabase/` (migração de `trial_device`, preços e `plan_enforced`; `trial_start`; `plan_status`; passo 7 da `sync_apply`), `packages/core` (plano), `apps/mobile` (oferta e plano), `packages/texts` e `e2e/` (jornada J18).
- **Ler:** `doc/DESIGN.md`. Spec: 3.2 (`profile`, `trial_device`), 3.7 (`subscription`), 4 (R16, veículo criado sem sinal acima do limite), 6 (cota e custo), 7 (telas Oferta e Plano, estados que toda tela trata), 8.2 (passo 7), 8.3 (conta e plano), 9.7 inteira, 10 (fim do teste), 11 (resumo do aparelho), 12 (`paywall_shown`, `trial_started`), 15 (premissas de valor), 16.1. PRD: PLN-01 a PLN-06, PLN-08, PLN-09, PLN-12, PLN-14, GAR-09, GAR-14, CHK-06, UPG-10.
- **Depende de:** T-02. Travas: simulação de custo feita e cota gratuita, limite de armazenamento e preço confirmados pelo responsável; ligar `plan_enforced` em produção é ação dele.
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor, segurança e regras de cálculo).
- **Pronto quando:** A jornada J18 passa, com o relógio deslocado. Os casos P1, P2, P4, P7, P8 e P12 passam. Com o limite atingido, o histórico continua legível e o lançamento manual continua funcionando. `account_export` e `account_delete` cobrem `trial_device` como a seção 3.8 manda. G1 a G8 passam.

#### L-05: Notificações pelos serviços das lojas

- **O que entregar:** Ligar os serviços de notificação do Google e da Apple para os avisos que nascem no servidor, como resposta da oficina, convite aceito e pedido de histórico. Os lembretes continuam sendo notificações locais, e o e-mail continua como opção. Na tela bloqueada, o texto não mostra placa nem valores.
- **Ramo:** `feature/PLT-03-notificacoes-das-lojas`
- **Pastas:** `supabase/` (envio de aviso do servidor), `apps/mobile` (registro do aparelho e recebimento), `packages/texts`, `e2e/` e `doc/decisoes.md`.
- **Ler:** `doc/DESIGN.md`. Spec: 2 (notificações), 10 inteira, 11 (privacidade, configuração dos serviços). PRD: PLT-03.
- **Depende de:** L-02a, L-02b. Trava: as chaves dos serviços das lojas são criadas pelo responsável e vão direto para o cofre do servidor.
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança).
- **Pronto quando:** Um aviso de servidor chega nos dois sistemas, em aparelho de verdade. Se esta tarefa criar tabela para guardar o endereço do aparelho, ela entra na segurança por linha, na exportação e na exclusão, e é avisada ao orquestrador antes, porque a spec não lista essa tabela (decisão aceita pelo responsável em 30/11/2026).

### Onda 38: cobrança

Objetivo: Entregar a assinatura pelas lojas, por último.

Tarefas: L-04.

Precisa estar pronto antes: L-03.

Ponto de parada ao fim: Contratos e produtos de cobrança nas lojas: login, pagamento e aceite de contrato.

#### L-04: Assinatura pelas lojas e passe de expedição

- **O que entregar:** Criar por migração `subscription` e a função `store_webhook`, que recebe o evento assinado da loja e atualiza `subscription`, `profile.plan` e `profile.paid_until`. Entregar a compra do plano anual e do mensal, o passe de expedição, restaurar compra e os estados de cobrança (carência, suspensa, cancelada, vencida e reembolsada). O gatilho da assinatura é gravado em `subscription.trigger`. Evento com assinatura inválida é recusado. Os testes usam só o ambiente de teste das lojas.
- **Ramo:** `feature/PLN-10-assinatura-lojas`
- **Pastas:** `supabase/` (migração de `subscription` e `store_webhook`), `apps/mobile` (compra, restaurar, estados de cobrança), `packages/texts`, `e2e/` e `doc/decisoes.md`.
- **Ler:** `doc/DESIGN.md`. Spec: 3.2 (`profile`), 3.7 (`subscription`), 7 (telas Oferta e Plano), 8.1, 8.3 (`store_webhook`, `plan_status`), 9.7, 10 (tom de cobrança), 12 (`subscribed`), 13 (o que fica fora dos testes automáticos). PRD: PLN-04, PLN-07, PLN-10, PLN-13.
- **Depende de:** L-02a, L-02b, L-03. Trava: produtos de cobrança e contratos nas lojas pedem login, pagamento e aceite de contrato do responsável.
- **Não roda junto com:** nenhuma
- **Quem faz:** Agente de código. Modelo e esforço mais altos (servidor e segurança).
- **Pronto quando:** Compra, cancelamento e reembolso funcionam no ambiente de teste das duas lojas. `store_webhook` com assinatura inválida devolve `not_allowed`. Depois do reembolso, o histórico continua legível e o lançamento manual continua. `account_export` e `account_delete` cobrem `subscription`. G1 a G8 passam.

### Onda 39: segurança e restauração finais

Objetivo: Testar de novo a restauração e a segurança contra a produção.

Tarefas: L-07.

Precisa estar pronto antes: L-04 e L-06.

Ponto de parada ao fim: Não há.

#### L-07: Restauração e segurança contra a produção, de novo

- **O que entregar:** Testar de novo a restauração do backup num projeto vazio e rodar os testes de segurança G1 a G8 contra a produção, já no domínio próprio e com os planos ligados. Nenhum código novo: o que falhar vira tarefa de correção, aberta pelo orquestrador. O teste de restauração não toca nos dados de produção.
- **Ramo:** `feature/DEF-10-restauracao-final`
- **Pastas:** `e2e/` (só se um teste G precisar de ajuste para a produção) e `doc/decisoes.md`.
- **Ler:** Spec: 2 (backup), 11 (testes de segurança obrigatórios, privacidade), 13, 14 (linha L-07). PRD: DEF-10.
- **Depende de:** L-06, L-03, L-04, L-05. A spec cita só L-06; o split acrescenta as outras três, para testar a produção como ela vai ao ar.
- **Não roda junto com:** nenhuma
- **Quem faz:** QA, com agente de código de modelo e esforço mais altos (segurança).
- **Pronto quando:** G1 a G8 passam na produção. A restauração foi testada e o resultado está em `doc/decisoes.md`.

### Onda 40: fechamento da 1.0.0

Objetivo: Marcar a versão 1.0.0 e publicar.

Tarefas: M-1.0.0.

Precisa estar pronto antes: Todas as tarefas L integradas.

Ponto de parada ao fim: Publicação nas lojas e divulgação: ação sem volta, só com o responsável.

#### M-1.0.0: Fechamento e publicação da 1.0.0

- **O que entregar:** Tarefa do split, sem feature na spec. O QA roda todas as jornadas, J1 a J20, no Android, no iPhone e na web, e os conjuntos de teste da IA. O orquestrador confere o arquivo de mudanças e prepara a marca de versão 1.0.0. Enviar o app às lojas, publicar e divulgar são ações sem volta: só o responsável faz ou libera.
- **Ramo:** Sem ramo. A marca de versão 1.0.0 é criada no ramo principal depois da validação.
- **Pastas:** Nenhuma pasta de código. `doc/PROGRESSO.md`, pelo orquestrador.
- **Ler:** Spec: 6 (casos de teste da IA), 11, 13 inteira, 14 (lançamento e endereço provisório). PRD: seções 5 e 20.
- **Depende de:** M-0.3.0, T-01, T-02, L-01, L-02a, L-02b, L-03, L-04, L-05, L-06, L-07
- **Não roda junto com:** nenhuma
- **Quem faz:** QA e orquestrador. O responsável valida e publica.
- **Pronto quando:** As jornadas J1 a J20 passam nos três sistemas. Todos os casos P passam. O responsável validou a versão. A marca 1.0.0 existe e a esteira passou nela.

## Riscos do paralelismo

O ramo principal é protegido e o orquestrador integra uma tarefa por vez. Depois de cada integração, os ramos ainda abertos trazem o ramo principal para dentro e rodam de novo os testes locais antes de voltar ao QA. Quem resolve o conflito é o agente do ramo que ainda não foi integrado.

**Arquivos e pastas disputados**

| O quê | Dono | Regra |
| --- | --- | --- |
| Migrações, em `supabase/` | A tarefa que cria ou altera a tabela | O banco só muda por migração. O prefixo do arquivo é fixo: número da onda com 3 dígitos, posição da tarefa na onda, na ordem da tabela de "Visão geral das ondas", com 2 dígitos, e sequência dentro da tarefa com 2 dígitos. Assim duas tarefas da mesma onda nunca disputam número, e a ordem acompanha a ordem de integração. O formato exato que a ferramenta aceita é fixado em B2 e registrado em `doc/decisoes.md`. Migração integrada nunca é editada: correção é migração nova. Toda migração que cria tabela liga a segurança por linha no mesmo arquivo. |
| `sync_apply` | B7 | B7 entrega o núcleo (os dez passos e as regras R1 a R17) e um módulo por tabela. A tarefa que cria uma tabela acrescenta o módulo dela e uma linha no registro de tabelas, e não toca no núcleo. Só mexem no núcleo as tarefas que a spec manda: F3-03 (R15), F3-04a (R14) e L-03 (passo 7). Depois de qualquer mudança na `sync_apply`, rodam todos os cenários S e os testes G já entregues. |
| Regras dos conjuntos, em `sync/` | B7 | Uma entrada por tabela, acrescentada pela tarefa que cria a tabela. A lista de conjuntos é a da seção 3.1 da spec; nenhuma tarefa inventa conjunto. |
| `packages/core` | Uma tarefa por área | C1: normalização e busca. B7: plano e `det_id`. F1-03a: registro. F1-06: km. F1-07a: lembretes. F1-04 e F3-02a: evidência. F1-08a: upgrades e coerência. F2-08: checklist. F2-09: volta. F3-07: relatório. As demais tarefas só leem. Quem precisa mudar a área de outra tarefa para e avisa o orquestrador. `packages/core` não depende de tela, banco nem rede, e toda regra com data recebe o relógio como parâmetro. |
| `packages/texts` | B5 dá a estrutura | Um arquivo por área de tela. A tarefa só acrescenta chaves na área dela, nas três formas de apelido. Ninguém renomeia nem apaga chave de outra área. Os textos da baseline são de C2b e C4. Texto legal não é escrito por agente. |
| `account_export` e `account_delete` | F1-11 | Antes de F1-11, a tarefa que cria tabela anota a tabela em `doc/decisoes.md`. F1-11 monta as duas funções com uma entrada por tabela. Depois dela, a tarefa que cria tabela acrescenta a entrada dela. A ordem dos passos da exclusão de conta só muda em F3-05b. |
| Navegação do app, em `apps/mobile` | B5 | B5 entrega a casca com as cinco posições da barra (Carro, Histórico, Lançar, Viagens e Conta). Cada tarefa cria as telas dela na pasta da área e acrescenta só as rotas dela. Ninguém muda a ordem das abas nem o atalho de lançar. |
| Configuração da seção 16 | B7 | As chaves são carregadas por migração em B7. Nenhuma tarefa cria chave fora da seção 16 da spec: chave nova é mudança de documento e passa pelo responsável. Nenhum número marcado como premissa fica fixo no código. Valor só muda por migração nova, depois de decisão do responsável. |
| `apps/public` | F3-01 dá a estrutura das páginas públicas | Uma pasta por página. O painel interno nasce em F1-12 e recebe partes em F2-07 e F3-02c, uma por vez. A configuração de publicação é de B4. |
| Funções do servidor, em `supabase/` | A tarefa que cria a função | Uma pasta por função. `launch_parse`, `transfer_copy`, `job_link_expire` e `job_transfer_tick` são alteradas por mais de uma tarefa; essas tarefas estão na tabela de pares abaixo ou em ondas diferentes. |
| Roteiros e testes, em `e2e/` | A tarefa que cita a jornada, o cenário ou o teste | Um arquivo por jornada J, por cenário S e por teste G. Os dados de teste da seção 13 da spec são compartilhados: a tarefa acrescenta, não reescreve. |
| `doc/decisoes.md` | Todos acrescentam | Só se acrescenta ao fim, com data e motivo. Ninguém edita o que outra tarefa escreveu. |
| Demais arquivos de `doc/` | O responsável | Só mudam por decisão dele. `doc/PROGRESSO.md` é do orquestrador. Quem achar erro avisa o orquestrador. |

**Ordem de integração dentro de uma onda.** Quando duas tarefas da mesma onda ficam aprovadas ao mesmo tempo, o orquestrador integra primeiro a que cria tabela ou mexe em `supabase/`, depois a que só mexe em tela. Entre duas que criam tabela, vale a ordem da tabela de "Visão geral das ondas".

**Pares de tarefas que não rodam juntas**

Todos os pares abaixo já estão em ondas diferentes. A tabela existe para o caso de uma tarefa atrasar e alcançar a onda seguinte: o orquestrador não abre a segunda enquanto a primeira não estiver integrada.

| Tarefa | Não roda junto com | Motivo |
| --- | --- | --- |
| F1-03a | F1-03b | A tela usa as tabelas e as regras da primeira parte. |
| F1-05a | F1-05b | As duas mexem nas telas de histórico e de registro. |
| F1-04 | F1-05b | As duas mexem na tela de registro: uma põe o selo e os anexos, a outra a edição. |
| F1-07a | F1-07b | As telas usam as regras e as tabelas de lembrete. |
| F1-07a | F1-07c | As notificações usam as regras e `reminder_notice`. |
| F1-08a | F1-08b | O mapa elétrico usa a lista de upgrades da primeira parte. |
| F1-08a | F1-08c | O PDF imprime a ficha da primeira parte. |
| F1-08b | F1-08c | O PDF imprime o mapa elétrico. |
| F2-03 | F2-04a | As duas mexem em `launch_parse`. |
| F2-03 | F2-04b | As duas mexem nas telas de lançar e de revisão. |
| F2-03 | F2-05 | As duas mexem em `launch_parse` e na tela de lançar. |
| F2-04a | F2-04b | A tela usa a proposta que o servidor devolve. |
| F2-04a | F2-05 | As duas mexem em `launch_parse`. |
| F2-04b | F2-05 | As duas mexem na tela de lançar. |
| F3-02a | F3-02b | As telas e a página usam as funções da oficina. |
| F3-02a | F3-02c | A remoção de identidade mexe nas tabelas e na evidência da primeira parte. |
| F3-04a | F3-04b | As telas usam as funções de transferência. |
| F3-04a | F3-07 | As duas mexem em `transfer_copy` e nas travas do prazo de desfazer. |
| F3-07 | F3-05a | O relatório mexe em `transfer_copy`; o pedido cego mexe nas funções de transferência. |
| F3-07 | F3-05b | As duas mexem em `transfer_copy` e nas travas do prazo de desfazer. |
| F3-05a | F3-05b | As duas mexem na tabela `transfer` e em `transfer_list`. |
| F3-05a | F3-05c | As telas usam as funções do pedido. |
| F3-05b | F3-05c | As telas usam as funções de liberação e aceite. |

**Outros riscos**

- Uma tarefa reprovada três vezes seguidas segura a onda. O orquestrador avisa o responsável e não adianta tarefas da onda seguinte que dependam dela.
- As tarefas de Cinema contam no limite de 6 painéis. Na onda 2 há seis tarefas; se D1 ainda estiver aberta, uma delas espera vaga.
- C2b pode não caber em um agente. Se for dividida, as partes rodam em sequência.
- Tarefas que pedem o fornecedor real de IA gastam dinheiro. O teto diário de `ai_daily_cost_cap_micros` vale também nos testes.
