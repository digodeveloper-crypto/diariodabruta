# Spec: Diário da Bruta (versão 1, consolidada)

Consolidada em 30/11/2026. Esta spec diz como construir o que o PRD do Diário da Bruta define. Em caso de divergência, vale o PRD, e a divergência é avisada ao orquestrador antes de qualquer código.

## 1. Como usar esta spec

O PRD diz o que construir e por quê. Esta spec diz como. Cada regra daqui cita o ID do PRD que ela atende.

**Guia de leitura por tarefa.** Nenhum agente precisa ler os dois documentos inteiros antes de cada tarefa. Lê o que a tarefa pede:

| Documento | O que ler |
| --- | --- |
| Esta spec | Sempre: as seções 1, 2 e 16. |
| Esta spec | Da seção 3: só as tabelas que a feature cria, lê ou grava, mais a 3.1. |
| Esta spec | As demais seções: as que a coluna "Seção da spec" da rastreabilidade (seção 14) aponta para os IDs da tarefa, e a linha da feature no plano. |
| PRD | As seções citadas pelos IDs da tarefa, mais a seção 4 (princípios) e a seção 20 (modelo de trabalho). |

**Convenções**

- IDs de requisito são os do PRD: GAR, REG, LEM, IA, DIC, BAS, UPG, CHK, EVD, OFI, TRF, REL, PLN, PLT, PRV, DEF, DSG, GIT.
- Features desta spec têm ID próprio: `C` para a baseline, `B` para a base, `F1`, `F2`, `F3` para as etapas, `D` para o design, `T` para o teste fechado e `L` para o lançamento (seção 14).
- Nomes de tabelas, campos e funções em inglês, em `snake_case`. Textos de interface em português do Brasil, em `packages/texts`.
- Todo número marcado como premissa fica em `config_public` ou em `config_private` (seção 16), nunca fixo no código. A seção 16 é a única lista de chaves.
- O ramo leva o ID principal do PRD que a feature atende, como `feature/REG-02-fichas` (GIT-01). A coluna "Ramo" da seção 14 dá esse ID para cada feature. A mensagem do commit único leva o ID do PRD e o ID da feature, como `REG-02 F1-03: registro com as sete fichas` (GIT-03).
- Toda regra que depende de data recebe o relógio como parâmetro, para poder ser testada.
- Prazos em meses são meses de calendário (seção 9, regra RL1). O servidor usa o fuso `America/Sao_Paulo`. O app usa o fuso do aparelho.
- Toda marca de tempo gravada no servidor (`created_at`, `updated_at`, `edited_at`, `deleted_at` e as demais terminadas em `_at`) usa o relógio do servidor. Os únicos campos com relógio do aparelho têm o prefixo `client_`. Eles nunca decidem conflito de sincronização, permissão, prazo do servidor nem evidência. `record.client_created_at` é usado em dois cálculos do aparelho, que precisam funcionar sem sinal, antes de existir o `created_at` do servidor: a ordem de gravação das leituras ainda não sincronizadas (seção 9, regra RK6) e a contagem das horas do aviso local de registro incompleto (regra RR3). `event.client_at` só data o evento.
- Quando esta spec diz "dono", é a conta em `vehicle.owner_id`. "Convidado" é a conta com linha em `vehicle_member` com `status = active`. "Membro" não é usado como termo.

**Definição de pronto**

1. Atende aos critérios de aceite dos IDs do PRD citados na feature.
2. Tem testes unitários para as regras de `packages/core` que tocou, com os casos da seção 9 e da seção 5.
3. Tem roteiro de tela para o caminho feliz e para um caminho sem sinal, quando a feature tem tela.
4. Passa nos testes G de segurança por linha e de conjuntos de sincronização (seção 11) já entregues até aquela feature, se criou ou alterou tabela.
5. Passa nos cenários S (seção 4) já entregues até aquela feature, se grava dados. A coluna "Pronto quando" da seção 14 diz em que feature cada cenário S e cada teste G é entregue.
6. Atualizou `account_export` e `account_delete` se criou tabela.
7. Textos novos estão em `packages/texts`, nas três formas de apelido (DSG-08).
8. O QA operou a feature no app Android e na web e aprovou.

**O que nenhum agente faz**

- Inventar regra de negócio, intervalo, especificação, conteúdo do dicionário ou texto legal.
- Escrever senha ou chave em arquivo versionado, conversa, registro ou captura de tela (DEF-05, GIT-08).
- Alterar tabela pelo painel do banco, fora de migração (DEF-09).
- Usar marca, personagem ou imagem de terceiros (DSG-04).
- Começar código definitivo do app (B5 em diante) antes de a identidade e o protótipo estarem escolhidos e `doc/DESIGN.md` existir.
- Gravar direto em tabela a partir do app. Toda escrita passa por `sync_apply` ou por uma função da seção 8.

## 2. Arquitetura

O app guarda tudo num banco local e sincroniza com o servidor quando há sinal. A IA, o funil do dicionário e as páginas públicas ficam no servidor. É a mesma base do Campinguim, com uma diferença: aqui o próprio app também roda na web.

```
App (Android, iPhone e web, um código)             Servidor
  Telas                                            Funções: sync_apply, IA, funil do
  Regras: km, lembretes, checklist  --chamadas-->    dicionário, links, transferência, relatório
  Dicionário comum (cópia local)                   Banco Postgres com segurança por linha
  Banco local  <------ sincronização ------>       Login e arquivos (fotos e notas)
                                                   Fornecedor de IA (só o servidor fala com ele)
Páginas públicas (navegador, sem app)
  Oficina, relatório de venda, site  --funções-->  Servidor
```

**Decisões**

| Camada | Escolha | Por quê | Alternativa se a prova técnica falhar |
| --- | --- | --- | --- |
| App | React Native com Expo, em TypeScript, exportando também para web | Um código para Android, iPhone e web (PLT-01) | Web separada em React, reaproveitando `packages/core` |
| Dados no aparelho | SQLite | Consulta, busca e checklist sem sinal (PLT-08) | Nenhuma |
| Sincronização | PowerSync, ligando o SQLite ao Postgres | Evita escrever do zero a parte de maior risco | Fila própria de alterações com leitura incremental |
| Servidor | Supabase: Postgres, autenticação, segurança por linha, arquivos e funções | Roda inteiro na máquina local; login com Google e e-mail (PLT-05) | Postgres com servidor próprio em Node |
| Escrita de dados | Função `sync_apply`, em TypeScript, com conexão direta ao Postgres | Precisa de `packages/core` (normalização, estado do registro) e de transação por operação | Nenhuma |
| Lógica protegida | Funções no servidor, em TypeScript | Chave da IA, cota, funil e links fora do aparelho (DEF-05, DEF-06) | Nenhuma |
| Hospedagem web | Cloud Run | App web e páginas públicas, no endereço padrão do serviço durante o desenvolvimento (PLT-02) | Nenhuma |
| IA | Um fornecedor atrás de uma interface única, com um modelo pequeno e um maior | Troca de fornecedor sem mexer no app (IA-15) | Nenhuma |
| Leitura de texto em foto | Reconhecimento de texto no aparelho, no app; imagem para a IA, na web | Custo (IA-14) | Imagem para a IA também no app |
| QR code e código de barras | Lidos no aparelho, pela câmera | Sem custo de IA (IA-13) | Digitação da chave |
| Busca por semelhança | Trigramas e vetores no Postgres | Passo 3 do funil, sem serviço extra | Só trigramas |
| Notificações | Locais no app; e-mail pelo servidor | Lembrete chega sem internet; lojas só na 1.0.0 (PLT-03) | Nenhuma |
| PDF | Gerado no Cloud Run a partir da mesma página do relatório | Um só desenho para PDF e link (REL-01) | Nenhuma |
| Testes | Unitários em TypeScript; roteiros de tela em emulador com Maestro; web em navegador automático | Tudo roda localmente (GIT-05) | Nenhuma |

A escolha do fornecedor e dos modelos de IA, do fornecedor de e-mail e do modelo de vetores é resultado da prova técnica, com custo medido. Nenhum nome de modelo fica fixo no código: os nomes ficam em `config_private`.

**Onde roda cada coisa**

| Coisa | No aparelho | No servidor |
| --- | --- | --- |
| Registros, fichas, busca | Sim, sem sinal | Guarda, valida e sincroniza |
| Km, lembretes, checklist | Sim, sem sinal (`packages/core`) | Recalcula para o e-mail de lembrete |
| Reconhecer termo do dicionário comum | Sim, com a cópia local | Mantém a base |
| Cota, plano e limites | Lê e mostra | Decide |
| `sync_apply` e as funções leves da seção 8 | Não | Funções do Supabase, em TypeScript |
| Funil de termo novo e IA | Não | Funções do Supabase, falando com o fornecedor de IA |
| Links públicos, transferência, relatório | Não | Funções do Supabase |
| PDF, transcrição de áudio, páginas públicas, app web | Não | Cloud Run |
| Tarefas agendadas (seção 8, "Tarefas agendadas") | Não | Agendador do Postgres, chamando funções |
| Serviço de sincronização | Não | Edição auto-hospedada em contêiner, em produção no Cloud Run. Se a prova técnica mostrar limite de conexões longas, o serviço gerenciado do fornecedor |
| E-mail | Não | Fornecedor de e-mail transacional escolhido na prova técnica. O envio padrão do Supabase só no ambiente local |
| Painel interno | Não | Rota protegida de `apps/public`, só para administradores |

**Regras de arquitetura**

| Assunto | Regra |
| --- | --- |
| Escrita de dados | Toda alteração de tabela sincronizada sobe por `sync_apply`, que aplica as regras de conflito da seção 4. O app nunca grava direto nas tabelas. |
| Valores derivados | Estado e vencimento de lembrete, km atual e lista de upgrades são calculados por `packages/core`, nunca gravados. Nível de evidência e `record.status` são calculados no servidor; o aparelho calcula o mesmo valor para mostrar antes de sincronizar. |
| Plano e limites | A camada de plano existe desde a base (B7), com tudo liberado por `config_public.plan_enforced = false` até a 1.0.0 (PLN-11). |
| Administrador | Lista de `profile_id` em `config_private.admin_profile_ids`. Só essas contas chamam `dict_revert`, `admin_decision_list`, `admin_dashboard`, `admin_shop_search` e `shop_identity_remove`. |
| Repositório | Monorepo com espaços de trabalho. Gerenciador de pacotes, versões de Node e do Expo, executor de testes e verificador de segredos são fixados em B1 e registrados em `doc/decisoes.md`. |
| Backup | Diário, ativo antes do teste fechado, com teste de restauração antes dele e de novo antes da 1.0.0 (DEF-10). |

**Estrutura de pastas**

```
diariodabruta/
  apps/mobile        app Expo (Android, iPhone e web)
  apps/public        páginas públicas: oficina, relatório, transferência, site e painel interno
  packages/core      regras puras: km, lembretes, checklist, evidência, plano, normalização, busca
  packages/content   baseline do dicionário, em arquivos de dados
  packages/texts     textos da interface, nas três formas de apelido
  supabase/          migrações, políticas e funções do servidor
  sync/              regras dos conjuntos de sincronização
  e2e/               roteiros de tela, testes das páginas web e conjuntos de teste da IA
  doc/              PRD, spec, pedidos da Cinema, DESIGN e registro de decisões
```

`packages/core` não depende de tela, banco nem rede. É o que garante que lembretes e checklist deem o mesmo resultado no app, na web, no servidor e nos testes.

**Ambientes**

- **Local:** Supabase e sincronização em Docker, com os dados de teste da seção 13.
- **Produção:** um projeto Supabase e os serviços no Cloud Run. Até a 1.0.0, no endereço `run.app`; depois, em diariodabruta.com.br (PLT-16).

**Prova técnica**

A prova técnica (B3) responde, antes de qualquer tela definitiva, aos pontos de maior risco:

| Item | O que prova | O que decide e registra em `doc/decisoes.md` |
| --- | --- | --- |
| B3a | Um registro criado sem sinal no app Android aparece na web depois de sincronizar, e vice-versa, passando por `sync_apply`. | Hospedagem do serviço de sincronização. |
| B3b | O mesmo código de tela roda no Android e na web, com o banco local nos dois. | Banco local cifrado na web; comportamento com várias abas abertas. |
| B3c | Uma foto de nota vira registros propostos, com o texto lido no aparelho e a IA no servidor. | Fornecedor e modelos de IA, com custo por envio medido; contrato ou configuração de não treino (PRV-06); teto diário de gasto. |
| B3d | Um termo fora da baseline passa pelo funil e volta classificado. | Modelo e dimensão dos vetores; limiares do funil e da faxina. |
| B3e | Uma notificação local de lembrete dispara com o app fechado. | Comportamento em aparelho com economia de bateria agressiva. |
| B3f | A página pública da oficina abre por link sem conta e grava a confirmação; um e-mail transacional chega. | Fornecedor de e-mail. |

Se um item falhar, vale a alternativa da tabela de decisões, e a mudança é registrada em `doc/decisoes.md`.

## 3. Modelo de dados

O modelo tem seis grupos: conta e veículo, registros, lembretes e viagem, transferência e relatório, dicionário, e apoio. O registro pertence ao veículo, nunca à pessoa (GAR-15).

### 3.1 Regras gerais

**Colunas comuns.** Para não repetir, cada tabela abaixo lista em "Comuns" quais destas colunas tem:

| Coluna | Tipo | Obrigatório | Padrão | Regra |
| --- | --- | --- | --- | --- |
| `id` | `uuid` | sim | conforme "Id" de cada tabela | Chave primária de toda tabela. |
| `created_at` | `timestamptz` | sim | `now()` do servidor | Gravada pelo servidor na chegada. Nunca muda (REG-09). |
| `updated_at` | `timestamptz` | sim | `now()` do servidor | Gravada pelo servidor a cada alteração aceita. |
| `row_version` | `integer` | sim | `1` | Só nas tabelas que o aparelho escreve. O servidor soma 1 a cada alteração aceita. O aparelho devolve o valor que tinha como `base_version` (seção 4). |

**Como o `id` é gerado.** São três casos, e cada tabela diz qual usa:

| Caso | Regra |
| --- | --- |
| Aparelho | UUID versão 4, gerado no aparelho na criação. |
| Determinístico | UUID versão 5, com o espaço de nomes fixo `6f1d2c3e-8a4b-5c6d-9e7f-0a1b2c3d4e5f` (constante `DDB_NAMESPACE` em `packages/core`) e o nome formado pela chave natural escrita na tabela, com as partes unidas por `\|`. Função `det_id(...parts)`. Dois aparelhos sem sinal chegam ao mesmo `id`. |
| Servidor | `gen_random_uuid()` no banco, ou o valor que a tabela indicar. O aparelho nunca cria a linha. |

**Conjuntos de sincronização.** Cada tabela pertence a um destes:

| Conjunto | Quem recebe | Tabelas |
| --- | --- | --- |
| Por veículo | O dono e os convidados com `status = active` | `vehicle`, `vehicle_person`, `vehicle_component`, `visit`, `record`, `record_edit`, `attachment` com `kind` diferente de `invoice`, `shop`, `shop_confirmation_status`, `evidence`, `reminder`, `odometer_reading`, `pressure_card`, `trip`, `trip_check`, `ownership_period` |
| Só do dono | Só a conta em `vehicle.owner_id` | `record_private`, `visit_private`, `attachment` com `kind = invoice`, `shop_confirmation_private`, `vehicle_member`, e todas as linhas de `record_note` do veículo |
| Por pessoa | Só a própria conta | `profile`, `preference`, `reminder_notice`, as linhas de `record_note` com `author_id` igual à conta (enquanto convidado ativo), e as linhas de `dict_item`, `dict_synonym`, `dict_brand` e `dict_product` com `origin = private` e `owner_profile_id` igual à conta |
| Global | Toda conta com sessão | `dict_meta`, `dict_sheet`, `dict_sheet_field`, `dict_component`, `dict_location`, `dict_interval`, `dict_inspection`, `dict_terrain`, `dict_terrain_effect`, `dict_occurrence`, `dict_coherence_rule`, `dict_document_template`, `config_public`, e as linhas de `dict_item`, `dict_synonym`, `dict_brand` e `dict_product` com `origin` diferente de `private` |
| Não sincroniza | Ninguém; só as funções da seção 8 alcançam | `invite`, `consent`, `trial_device`, `shop_confirmation`, `transfer`, `history_ask`, `request_block`, `sale_report`, `dict_blocklist`, `dict_candidate`, `dict_decision`, `dict_correction`, `dict_embedding`, `config_private`, `ai_usage`, `ai_call_log`, `ai_request`, `sync_op`, `subscription`, `event`, `rate_counter` |

Esta é a única lista de conjuntos. As tabelas de "Não sincroniza" não têm política de leitura nem de escrita para o app (seção 11).

**Demais regras**

- Toda tabela nasce com segurança por linha ativa, na mesma migração que a cria (DEF-01).
- Toda tabela dos conjuntos "por veículo" e "só do dono" tem `vehicle_id`, mesmo as filhas.
- Exclusão de registro é lógica (`deleted_at`), com limpeza depois de 30 dias (REG-13). As demais exclusões seguem a tabela 3.8.
- Valores em centavos (`integer`); km em `integer`; datas sem hora (`date`) quando o usuário informa só o dia.
- Toda enumeração é coluna `text` com restrição `check` e tem todos os valores listados aqui. Valor fora da lista é recusado por `sync_apply` com `invalid`.
- Em "Referência", o texto entre parênteses é a regra quando a linha referida é excluída: `cascade` apaga junto, `set null` limpa o campo, `restrict` impede.
- "Escreve" diz quem pode gravar pela `sync_apply`: dono, convidado (com o limite indicado) ou só servidor. "Só servidor" significa que `sync_apply` recusa qualquer operação do aparelho naquela tabela.

### 3.2 Conta e veículo

**`profile`**. Uma linha por conta. Comuns: `id`, `created_at`, `updated_at`, `row_version`. Id: servidor, igual ao id do usuário na autenticação, criado por gatilho no cadastro. Conjunto: por pessoa. Escreve: a própria pessoa, só `display_name` e `usage_events_enabled`; o resto, só servidor. Unicidade: `email`. Índices: `email`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `display_name` | `text` | sim | nome vindo do login | nenhuma | Até 60 caracteres. O primeiro nome é a primeira palavra. |
| `email` | `text` | sim | e-mail da autenticação | nenhuma | Cópia em minúsculas, mantida por gatilho quando o e-mail da conta muda (GAR-17). |
| `plan` | `text` | sim | `free` | nenhuma | Enumeração: `free`, `trial`, `paid`. |
| `trial_started_at` | `timestamptz` | não | nulo | nenhuma | O teste começa no primeiro recurso pago tocado (PLN-02). |
| `trial_ends_at` | `timestamptz` | não | nulo | nenhuma | `trial_started_at` mais `trial_days`. |
| `paid_until` | `timestamptz` | não | nulo | nenhuma | Fim do período pago informado pela loja (PLN-13). |
| `usage_events_enabled` | `boolean` | sim | `true` | nenhuma | Desliga os eventos de uso (seção 12). |

**`vehicle`**. Comuns: `id`, `created_at`, `updated_at`, `row_version`. Id: aparelho. Conjunto: por veículo. Escreve: dono. Convidado: nada. Sem unicidade em `plate_norm` (GAR-02). Índices: `owner_id`; `plate_norm`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `owner_id` | `uuid` | sim | conta da sessão | `profile.id` (restrict; `account_delete` trata antes) | Único dono. Só muda por função do servidor. |
| `plate` | `text` | não | nulo | nenhuma | Como digitada. Nula para veículo sem emplacamento. |
| `plate_norm` | `text` | não | nulo | nenhuma | Saída de `normalize_plate` (seção 5). Recalculada pelo servidor. |
| `make` | `text` | sim | nenhum | nenhuma | Texto com sugestão, sem base técnica (GAR-04). |
| `model` | `text` | sim | nenhum | nenhuma | Idem. |
| `year` | `integer` | sim | nenhum | nenhuma | Entre 1950 e o ano corrente mais 1. |
| `engine` | `text` | não | nulo | nenhuma | Opcional (GAR-02). |
| `fuel` | `text` | não | nulo | nenhuma | Texto livre com sugestão. |
| `transmission` | `text` | não | nulo | nenhuma | Texto livre com sugestão. |
| `chassis` | `text` | não | nulo | nenhuma | Opcional. |
| `photo_attachment_id` | `uuid` | não | nulo | `attachment.id` (set null) | Foto do veículo. Nunca transferida. |
| `nickname_kind` | `text` | sim | `bruta` | nenhuma | Enumeração: `bruta`, `bruto`, `custom` (GAR-03). |
| `nickname` | `text` | não | nulo | nenhuma | Obrigatório quando `nickname_kind = custom`. Até 30 caracteres. |
| `severe_use` | `boolean` | sim | `false` | nenhuma | LEM-04. |
| `severe_factor` | `numeric(3,2)` | não | nulo | nenhuma | Entre 0,10 e 1,00. Nulo usa `dict_meta.severe_factor`. Se os dois forem nulos, a tela pede o fator ao ligar o uso severo. |
| `status` | `text` | sim | `active` | nenhuma | Enumeração: `active`, `archived`. |
| `archive_reason` | `text` | não | nulo | nenhuma | Enumeração: `sold`, `stolen`, `total_loss`, `stored`. Obrigatório quando `status = archived` (GAR-10). |
| `transferred_out` | `boolean` | sim | `false` | nenhuma | Só servidor. Verdadeiro deixa o veículo somente leitura e fora de `history_request`. |

**`vehicle_member`**. Só convidados; o dono nunca tem linha aqui. Comuns: `id`, `created_at`, `updated_at`. Id: servidor. Conjunto: só do dono. Escreve: só servidor (`invite_accept`, `member_remove`, `member_leave`). Unicidade: (`vehicle_id`, `profile_id`). Índices: `profile_id`, `status`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `profile_id` | `uuid` | sim | nenhum | `profile.id` (cascade) | |
| `status` | `text` | sim | `active` | nenhuma | Enumeração: `active`, `left`, `removed`. |
| `ended_at` | `timestamptz` | não | nulo | nenhuma | Momento da saída ou remoção. Início da carência de 7 dias (GAR-15). |
| `late_records_count` | `integer` | sim | `0` | nenhuma | Registros aceitos na carência; teto em `guest_grace_max_records`. |

**`vehicle_person`**. Nome de cada pessoa do veículo, para mostrar o autor (GAR-13) sem sincronizar o `profile` de outra pessoa. Comuns: `id`, `created_at`, `updated_at`. Id: determinístico, `det_id("vehicle_person", vehicle_id, profile_id)`, calculado no servidor. Conjunto: por veículo. Escreve: só servidor (gatilhos em `vehicle`, `vehicle_member` e `profile`). Unicidade: (`vehicle_id`, `profile_id`).

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `profile_id` | `uuid` | sim | nenhum | `profile.id` (cascade) | A linha some na exclusão da conta. |
| `first_name` | `text` | não | nulo | nenhuma | Primeira palavra de `profile.display_name`. Limpo quando `status = former`. |
| `is_owner` | `boolean` | sim | `false` | nenhuma | Verdadeiro para a conta dona. |
| `status` | `text` | sim | `active` | nenhuma | Enumeração: `active`, `former`. `former` quando o convidado sai ou é removido. |

A tela mostra o autor assim: `record.author_id` com linha `active` mostra `first_name`; com linha `former`, ou com `author_id` nulo num registro `own`, mostra "ex-motorista"; registro `inherited` mostra "dono anterior" (TRF-06).

**`vehicle_component`**. Comuns: `id`, `created_at`, `updated_at`, `row_version`. Id: determinístico. Componente padrão: `det_id("vehicle_component", vehicle_id, component_code)`. Componente próprio: `det_id("vehicle_component", vehicle_id, "custom", normalize(custom_name))`. Conjunto: por veículo. Escreve: dono. Convidado: nada. Índices: `vehicle_id`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `component_code` | `text` | não | nulo | `dict_component.code` (restrict) | Nulo em componente próprio. |
| `custom_name` | `text` | não | nulo | nenhuma | Obrigatório quando `component_code` é nulo. Também renomeia um padrão (como "diferencial traseiro 2"). |
| `hidden` | `boolean` | sim | `false` | nenhuma | Componente que o carro não tem (GAR-05). |
| `source_transfer_id` | `uuid` | não | nulo | `transfer.id` (set null) | Preenchido quando a linha foi criada por uma transferência. |

Ao criar o veículo, o aparelho cria uma linha para cada `dict_component`, com `hidden = true` nos de `optional = true`.

**`invite`**. Convite de motorista. Comuns: `id`, `created_at`, `updated_at`. Id: servidor. Conjunto: não sincroniza. Escreve: só servidor. Unicidade: `token_hash`. Índices: `vehicle_id`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `created_by` | `uuid` | sim | nenhum | `profile.id` (cascade) | Sempre o dono. |
| `token_hash` | `text` | sim | nenhum | nenhuma | SHA-256 do código (DEF-03). |
| `expires_at` | `timestamptz` | sim | `now()` mais `invite_days` | nenhuma | 7 dias (GAR-11). |
| `used_by` | `uuid` | não | nulo | `profile.id` (set null) | Uso único. |
| `used_at` | `timestamptz` | não | nulo | nenhuma | |
| `revoked_at` | `timestamptz` | não | nulo | nenhuma | O dono revoga um convite não usado. |

**`preference`**. Preferências de uma pessoa num veículo. Comuns: `id`, `created_at`, `updated_at`, `row_version`. Id: determinístico, `det_id("preference", profile_id, vehicle_id)`. Conjunto: por pessoa. Escreve: a própria pessoa, se dona ou convidada ativa do veículo. Unicidade: (`profile_id`, `vehicle_id`).

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `profile_id` | `uuid` | sim | nenhum | `profile.id` (cascade) | |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `monthly_check_enabled` | `boolean` | sim | `true` para o dono, `false` para convidado | nenhuma | LEM-17. |
| `monthly_check_day` | `integer` | sim | dia do cadastro, limitado a 28 | nenhuma | Entre 1 e 28. |
| `horizon_km` | `integer` | sim | `horizon_km_default` | nenhuma | O X de LEM-14. |
| `email_reminders` | `boolean` | sim | `false` | nenhuma | E-mail de lembrete opcional (seção 10). |
| `km_prompted_on` | `date` | não | nulo | nenhuma | Último pedido de km mostrado a esta pessoa (LEM-06). |

**`consent`**. Comuns: `id`, `created_at`. Id: servidor. Conjunto: não sincroniza. Escreve: só servidor (`consent_accept`). Unicidade: (`profile_id`, `kind`, `version`).

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `profile_id` | `uuid` | sim | nenhum | `profile.id` (cascade) | |
| `kind` | `text` | sim | nenhum | nenhuma | Enumeração: `terms`, `privacy`, `age_18`, `history_follows_vehicle` (PRV-08, PRV-10, TRF-12). |
| `version` | `text` | sim | nenhum | nenhuma | Versão do texto aceito, como `2026-11`. |
| `accepted_at` | `timestamptz` | sim | `now()` | nenhuma | |

**`trial_device`**. Comuns: `id`, `created_at`. Id: servidor. Conjunto: não sincroniza. Escreve: só servidor (`trial_start`). Unicidade: `device_hash`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `device_hash` | `text` | sim | nenhum | nenhuma | Seção 11, "Resumo do aparelho". |
| `profile_id` | `uuid` | não | nenhum | `profile.id` (set null) | Fica nulo depois da exclusão da conta (PLN-14). |
| `started_at` | `timestamptz` | sim | `now()` | nenhuma | |

### 3.3 Registros

**`visit`**. Agrupa os registros de uma ida à oficina ou de uma nota (REG-15). Comuns: `id`, `created_at`, `updated_at`, `row_version`. Id: aparelho. Conjunto: por veículo. Escreve: dono; convidado cria, e edita ou exclui só as de `author_id` próprio. Índices: `vehicle_id`, `service_date`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `author_id` | `uuid` | não | conta da sessão | `profile.id` (set null) | Gravado pelo servidor na criação. |
| `service_date` | `date` | sim | nenhum | nenhuma | |
| `date_estimated` | `boolean` | sim | `false` | nenhuma | |
| `odometer` | `integer` | não | nulo | nenhuma | |
| `odometer_estimated` | `boolean` | sim | `false` | nenhuma | |
| `shop_id` | `uuid` | não | nulo | `shop.id` (set null) | |
| `source_transfer_id` | `uuid` | não | nulo | `transfer.id` (set null) | |

Data, km e oficina da visita mandam sobre os dos seus registros: ao aceitar uma alteração desses campos na visita, `sync_apply` copia o valor para todos os registros dela, na mesma transação.

**`visit_private`**. Dados da nota. Comuns: `id`, `created_at`, `updated_at`, `row_version`. Id: determinístico, `det_id("visit_private", visit_id)`. Conjunto: só do dono. Escreve: dono; convidado só cria, para visita de `author_id` próprio, e nunca lê de volta. Unicidade: `visit_id`. Índices: `invoice_key`; `invoice_digest`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `visit_id` | `uuid` | sim | nenhum | `visit.id` (cascade) | |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `invoice_key` | `text` | não | nulo | nenhuma | Chave de acesso de 44 dígitos, quando lida (EVD-05). |
| `invoice_digest` | `text` | não | nulo | nenhuma | Para nota sem chave: SHA-256 de `normalize(fornecedor)\|AAAA-MM-DD\|total em centavos`. Calculado pelo servidor a partir de `invoice_supplier`, da data e de `invoice_total_cents`. |
| `invoice_supplier` | `text` | não | nulo | nenhuma | Nome do fornecedor na nota. |
| `invoice_total_cents` | `integer` | não | nulo | nenhuma | Total da nota. |

Nunca transferida (TRF-08).

**`record`**. Comuns: `id`, `created_at`, `updated_at`, `row_version`. Id: aparelho. Conjunto: por veículo. Escreve: dono (exceto registros `inherited`); convidado cria, e edita ou exclui só os de `author_id` próprio. Índices: (`vehicle_id`, `service_date`); (`vehicle_id`, `item_code`, `component_id`); `visit_id`; `deleted_at`; `source_transfer_id`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `visit_id` | `uuid` | não | nulo | `visit.id` (set null) | |
| `author_id` | `uuid` | não | conta da sessão | `profile.id` (set null) | Gravado pelo servidor na criação. Nulo em herdados. |
| `nature` | `text` | sim | nenhum | nenhuma | Enumeração: `install`, `replace`, `inspect`, `repair`, `remove` (REG-14). |
| `sheet_type` | `text` | sim | nenhum | `dict_sheet.type` (restrict) | Enumeração: `fluid`, `wear_part`, `tire`, `suspension`, `electrical`, `accessory`, `service` (DIC-06). |
| `item_code` | `text` | não | nulo | nenhuma (código resolvido pelo dicionário, com `merged_into`) | DIC-05. |
| `item_text` | `text` | não | nulo | nenhuma | Nome do item como texto. Obrigatório quando `item_code` é nulo ou aponta para item `private` (DIC-18). É o que os outros leitores do veículo mostram. |
| `brand_code` | `text` | não | nulo | nenhuma | |
| `brand_text` | `text` | não | nulo | nenhuma | Marca em texto livre (REG-05). Obrigatório quando `brand_code` aponta para marca `private`. |
| `product_code` | `text` | não | nulo | nenhuma | |
| `product_text` | `text` | não | nulo | nenhuma | Idem para produto. |
| `component_id` | `uuid` | não | nulo | `vehicle_component.id` (restrict) | |
| `location_code` | `text` | não | nulo | `dict_location.code` (restrict) | |
| `service_date` | `date` | sim | nenhum | nenhuma | |
| `date_estimated` | `boolean` | sim | `false` | nenhuma | REG-08. |
| `odometer` | `integer` | não | nulo | nenhuma | |
| `odometer_estimated` | `boolean` | sim | `false` | nenhuma | REG-08. |
| `odometer_reset` | `boolean` | sim | `false` | nenhuma | O usuário confirmou que o km menor está certo (seção 9, regra RK6). |
| `done_by` | `text` | sim | `owner` | nenhuma | Enumeração: `owner`, `shop`, `other`. |
| `shop_id` | `uuid` | não | nulo | `shop.id` (set null) | A busca por oficina usa `shop.name` (REG-11). |
| `fields` | `jsonb` | sim | `{}` | nenhuma | Campos da ficha, por `dict_sheet_field.key`, sem as chaves reservadas que apontam para colunas (seção 5.1). Validado por `sync_apply`. |
| `unknown_fields` | `jsonb` | sim | `[]` | nenhuma | Chaves marcadas "não sei" (REG-02). |
| `status` | `text` | sim | calculado | nenhuma | Enumeração: `complete`, `incomplete`. Recalculado pelo servidor com `record_status` (seção 9). |
| `first_use` | `boolean` | sim | `false` | nenhuma | Lançado no primeiro uso (GAR-06). Não gera lembrete de completar e não conta na ativação. |
| `origin` | `text` | sim | `own` | nenhuma | Enumeração: `own`, `inherited`. Só o servidor grava `inherited`. |
| `ownership_period_id` | `uuid` | não | nulo | `ownership_period.id` (cascade) | Só em herdados. |
| `source_transfer_id` | `uuid` | não | nulo | `transfer.id` (set null) | Só em herdados. |
| `inherited_level` | `text` | não | nulo | nenhuma | Enumeração de `evidence.level`. Nível que o registro tinha na cópia. Só servidor. Só muda se `shop_identity_remove` rebaixar o selo copiado. |
| `replaces_record_id` | `uuid` | não | nulo | `record.id` (set null) | Substituição de um upgrade (UPG-02). |
| `target_record_id` | `uuid` | não | nulo | `record.id` (set null) | Instalação que uma remoção encerra. |
| `hidden` | `boolean` | sim | `false` | nenhuma | O ocultar de TRF-11, escolhido pelo usuário. É o único campo que o dono altera num herdado. |
| `merge_hidden_by_transfer_id` | `uuid` | não | nulo | `transfer.id` (set null) | Registro preterido na conciliação daquela transferência. Só servidor. Tratado como oculto em telas e cálculos. Limpo quando o registro vai à lixeira, na passagem a `completed`. |
| `followup_km` | `integer` | não | nulo | nenhuma | "Conferir de novo em", por km (REG-16). |
| `followup_days` | `integer` | não | nulo | nenhuma | Idem, por dias. |
| `warranty_until` | `date` | não | nulo | nenhuma | REG-17, UPG-09. |
| `expires_on` | `date` | não | nulo | nenhuma | Validade do item (LEM-16). A ficha pede quando `dict_item.has_expiry`. |
| `protected_changed_at` | `timestamptz` | sim | `now()` do servidor na criação | nenhuma | Só servidor. Nasce na criação do registro e muda a cada alteração aceita em campo protegido (seção 9, evidência). |
| `late_after_removal` | `boolean` | sim | `false` | nenhuma | Só servidor. Lançado na carência depois da saída do convidado (GAR-15). |
| `client_created_at` | `timestamptz` | sim | relógio do aparelho | nenhuma | Ordena a tela e as leituras de km enquanto o registro não sincroniza (regra RK6) e conta as horas do aviso de registro incompleto (regra RR3). Nunca decide conflito. |
| `deleted_at` | `timestamptz` | não | nulo | nenhuma | Lixeira (REG-13). |

**`record_private`**. Só o valor pago. Comuns: `id`, `created_at`, `updated_at`, `row_version`. Id: determinístico, `det_id("record_private", record_id)`. Conjunto: só do dono. Escreve: dono. Convidado: nada. Unicidade: `record_id`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `record_id` | `uuid` | sim | nenhum | `record.id` (cascade) | |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `cost_cents` | `integer` | não | nulo | nenhuma | Valor pago (REG-18). Maior ou igual a zero. |

Nunca transferida, nunca em relatório, nunca vista por convidado (GAR-12, TRF-08, REL-04).

**`record_note`**. Observação do registro. Comuns: `id`, `created_at`, `updated_at`, `row_version`. Id: determinístico, `det_id("record_note", record_id)`. Conjunto: só do dono (todas as linhas do veículo) e por pessoa (as de `author_id` próprio, enquanto convidado ativo). Escreve: dono, em qualquer registro `own`; convidado, só em registro de `author_id` próprio. Unicidade: `record_id`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `record_id` | `uuid` | sim | nenhum | `record.id` (cascade) | |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `author_id` | `uuid` | não | `record.author_id` | `profile.id` (set null) | Copiado do registro pelo servidor. Define quem, além do dono, lê a linha. |
| `note` | `text` | sim | nenhum | nenhuma | Até 2.000 caracteres. Texto vazio apaga a linha. |

Visível ao dono e ao autor convidado; outros convidados não recebem (GAR-12). Nunca transferida (TRF-08, TRF-15), nunca em relatório, nunca enviada ao funil do dicionário (DIC-08).

**`record_edit`**. Histórico de edições (REG-09). Comuns: `id`, `created_at`. Id: servidor. Conjunto: por veículo. Escreve: só servidor (`sync_apply` e funções). Índices: `record_id`; (`vehicle_id`, `kind`, `edited_at`).

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `record_id` | `uuid` | sim | nenhum | nenhuma (sem chave estrangeira, para a linha sobreviver à limpeza) | |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `edited_by` | `uuid` | não | conta da sessão | `profile.id` (set null) | Nulo nas linhas copiadas por transferência. |
| `edited_at` | `timestamptz` | sim | `now()` do servidor | nenhuma | |
| `kind` | `text` | sim | nenhum | nenhuma | Enumeração: `edit`, `delete`, `restore`, `conflict`, `merge`. `merge` marca o registro preterido na conciliação que foi à lixeira (seção 8.5); não conta como excluído no relatório de venda. |
| `changes` | `jsonb` | sim | `{}` | nenhuma | Em `edit`: `{campo: {old, new}}`. Em `conflict`: `{campo: {lost, kept}}`. Em `delete`, `restore` e `merge`: vazio (sem o conteúdo, REG-13). Chaves de `fields` aparecem como `fields.<chave>`. |
| `result_version` | `integer` | não | nulo | nenhuma | `row_version` do registro depois da alteração. |
| `source_transfer_id` | `uuid` | não | nulo | `transfer.id` (set null) | |

Nunca guarda valor pago nem texto de observação. As linhas de `delete` sobrevivem à limpeza da lixeira, para a contagem de 12 meses (REL-04).

**`attachment`**. Comuns: `id`, `created_at`, `updated_at`, `row_version`. Id: aparelho. Conjunto: por veículo quando `kind` é `photo`, `manual` ou `vehicle_photo`; só do dono quando `kind = invoice`. Escreve: dono; convidado cria em registro ou visita de `author_id` próprio, nunca `vehicle_photo`, e exclui os seus que não sejam `invoice`. Índices: `record_id`; `visit_id`; (`vehicle_id`, `kind`).

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `record_id` | `uuid` | não | nulo | `record.id` (cascade) | Um entre `record_id` e `visit_id` é obrigatório, exceto para a foto do veículo. |
| `visit_id` | `uuid` | não | nulo | `visit.id` (cascade) | |
| `author_id` | `uuid` | não | conta da sessão | `profile.id` (set null) | |
| `kind` | `text` | sim | nenhum | nenhuma | Enumeração: `photo`, `invoice`, `manual`, `vehicle_photo`. `manual` é o manual de um upgrade (UPG-09). `vehicle_photo` é a foto do veículo, apontada por `vehicle.photo_attachment_id`: não tem `record_id` nem `visit_id`, só o dono cria e não conta para a evidência. |
| `source` | `text` | sim | nenhum | nenhuma | Enumeração: `camera`, `gallery`, `file` (EVD-03). |
| `captured_at` | `timestamptz` | não | nulo | nenhuma | Data e hora da captura, quando `source = camera`. |
| `mime` | `text` | sim | nenhum | nenhuma | `image/jpeg`, `image/png` ou `application/pdf`. |
| `bytes` | `integer` | sim | nenhum | nenhuma | Tamanho declarado; conferido no envio. |
| `storage_path` | `text` | não | nulo | nenhuma | Só servidor: `{vehicle_id}/{id}`. |
| `upload_status` | `text` | sim | `pending` | nenhuma | Enumeração: `pending`, `uploaded`. Só servidor muda para `uploaded`. |
| `source_transfer_id` | `uuid` | não | nulo | `transfer.id` (set null) | |

Sem campo de localização (PRV-02). Só anexos `photo` e `invoice` com `upload_status = uploaded` contam para a evidência.

**`shop`**. Comuns: `id`, `created_at`, `updated_at`, `row_version`. Id: determinístico. Com telefone: `det_id("shop", vehicle_id, phone_norm)`. Sem telefone: `det_id("shop", vehicle_id, "name", normalize(name))`. Conjunto: por veículo. Escreve: dono; convidado só cria. Nunca é excluída. Índices: `vehicle_id`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `name` | `text` | sim | nenhum | nenhuma | |
| `phone_norm` | `text` | não | nulo | nenhuma | Só dígitos, com DDD, sem o código do país. O telefone identifica a oficina (OFI-06). |
| `cnpj` | `text` | não | nulo | nenhuma | Só dígitos. |
| `source_transfer_id` | `uuid` | não | nulo | `transfer.id` (set null) | |

Quando uma oficina sem telefone ganha telefone, o servidor cria a linha com o novo `id` e reaponta `shop_id` dos registros e visitas; a linha antiga fica sem uso.

**`shop_confirmation`**. O link da oficina. Comuns: `id`, `created_at`, `updated_at`. Id: servidor. Conjunto: não sincroniza. Escreve: só servidor. Unicidade: `token_hash`. Índices: `visit_id`; `record_id`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `visit_id` | `uuid` | não | nulo | `visit.id` (cascade) | Um entre `visit_id` e `record_id`. |
| `record_id` | `uuid` | não | nulo | `record.id` (cascade) | |
| `created_by` | `uuid` | não | conta da sessão | `profile.id` (set null) | Sempre o dono (OFI-01). |
| `token_hash` | `text` | sim | nenhum | nenhuma | |
| `expires_at` | `timestamptz` | sim | `now()` mais `shop_link_days` | nenhuma | 30 dias (OFI-01). |
| `status` | `text` | sim | `pending` | nenhuma | Enumeração: `pending`, `confirmed`, `not_recognized`, `self`, `expired`, `revoked`. |
| `shop_name` | `text` | não | nulo | nenhuma | |
| `shop_phone` | `text` | não | nulo | nenhuma | |
| `shop_cnpj` | `text` | não | nulo | nenhuma | |
| `note` | `text` | não | nulo | nenhuma | Observação curta da oficina, até 280 caracteres (OFI-04). |
| `answered_at` | `timestamptz` | não | nulo | nenhuma | |
| `creator_hash` | `text` | não | nulo | nenhuma | Resumo de rede e navegador de quem criou. |
| `opener_hash` | `text` | não | nulo | nenhuma | Resumo de quem respondeu. |

**`shop_confirmation_status`**. Projeção sincronizada, sem o código, para o app mostrar estado, selo e observação (OFI-04, OFI-05). Comuns: `id`, `created_at`, `updated_at`. Id: servidor, igual ao `id` de `shop_confirmation` (ou novo, nas linhas copiadas por transferência). Conjunto: por veículo. Escreve: só servidor, por gatilho em `shop_confirmation`. Índices: `visit_id`; `record_id`; `origin_confirmation_id`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `visit_id` | `uuid` | não | nulo | `visit.id` (cascade) | |
| `record_id` | `uuid` | não | nulo | `record.id` (cascade) | |
| `status` | `text` | sim | `pending` | nenhuma | Enumeração: `pending`, `confirmed`, `self`, `closed`. `closed` cobre `not_recognized`, `expired` e `revoked`, sem dizer qual. |
| `shop_name` | `text` | não | nulo | nenhuma | Só quando `confirmed` ou `self`. |
| `shop_phone` | `text` | não | nulo | nenhuma | Idem. |
| `note` | `text` | não | nulo | nenhuma | Só quando `confirmed`. |
| `answered_at` | `timestamptz` | não | nulo | nenhuma | Só quando `confirmed` ou `self`. Nulo em `closed`, para não revelar ao convidado que houve resposta. |
| `expires_at` | `timestamptz` | não | nulo | nenhuma | |
| `source_transfer_id` | `uuid` | não | nulo | `transfer.id` (set null) | |
| `origin_confirmation_id` | `uuid` | não | nulo | nenhuma (sem chave estrangeira, para sobreviver à exclusão do veículo de origem) | Só nas linhas copiadas por transferência: o `id` da `shop_confirmation` original. Numa cópia de cópia, o valor é mantido. É por ele que `shop_identity_remove` acha as cópias. Índice próprio. |

**`shop_confirmation_private`**. O motivo do encerramento, que só o dono vê (OFI-03). Comuns: `id`, `created_at`, `updated_at`. Id: servidor, igual ao `id` de `shop_confirmation`. Conjunto: só do dono. Escreve: só servidor.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `outcome` | `text` | sim | nenhum | nenhuma | Enumeração: `not_recognized`, `expired`, `revoked`, `identity_removed`. |
| `answered_at` | `timestamptz` | não | nulo | nenhuma | |

**`evidence`**. Comuns: `id`, `updated_at`. Id: servidor, igual a `record.id`. Conjunto: por veículo. Escreve: só servidor, pela função `evidence_recalc` (seção 9). Unicidade: o próprio `id`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `record_id` | `uuid` | sim | igual a `id` | `record.id` (cascade) | |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `level` | `text` | sim | `declared` | nenhuma | Enumeração: `declared`, `evidenced`, `shop_confirmed`. |

### 3.4 Lembretes e viagem

**`reminder`**. Comuns: `id`, `created_at`, `updated_at`, `row_version`. Conjunto: por veículo. Índices: `vehicle_id`; `record_id`; `trip_id`. Id: determinístico, conforme `kind`:

| `kind` | Chave natural do `id` |
| --- | --- |
| `maintenance` | `det_id("reminder", vehicle_id, "maintenance", item_code, component_id ou "-")` |
| `document` | `det_id("reminder", vehicle_id, "document", document_code)` |
| `expiry`, `followup`, `warranty`, `incomplete` | `det_id("reminder", vehicle_id, kind, record_id)` |
| `post_trip` | `det_id("reminder", vehicle_id, "post_trip", trip_id, inspection_key)` |
| `monthly_check` | `det_id("reminder", vehicle_id, "monthly_check")` |
| `custom` | Aparelho (UUID versão 4). Dois lembretes próprios iguais criados em dois aparelhos ficam os dois. |

Escreve: dono, tudo. Convidado: cria os de `kind` `maintenance` (com `interval_source = baseline`), `expiry`, `followup`, `warranty` e `incomplete` que nascem de um registro próprio; em qualquer lembrete, altera só `snooze_km`, `snooze_until` e `cycle_key` (adiar), e `completed_at` e `completed_record_id` nos de `kind` `post_trip`, `followup` e `incomplete`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `kind` | `text` | sim | nenhum | nenhuma | Enumeração: `maintenance`, `document`, `expiry`, `followup`, `warranty`, `post_trip`, `monthly_check`, `incomplete`, `custom`. |
| `item_code` | `text` | não | nulo | nenhuma | Obrigatório em `maintenance`. Opcional em `custom`. |
| `component_id` | `uuid` | não | nulo | `vehicle_component.id` (cascade) | |
| `document_code` | `text` | não | nulo | `dict_document_template.code` (restrict) | Obrigatório em `document`. |
| `record_id` | `uuid` | não | nulo | `record.id` (cascade) | Obrigatório em `expiry`, `followup`, `warranty`, `incomplete`. |
| `trip_id` | `uuid` | não | nulo | `trip.id` (cascade) | Obrigatório em `post_trip`. |
| `inspection_key` | `text` | não | nulo | nenhuma | Texto da inspeção, em `post_trip`. |
| `title` | `text` | não | nulo | nenhuma | Texto do lembrete próprio (LEM-11). Obrigatório em `custom`. |
| `interval_source` | `text` | sim | `baseline` | nenhuma | Enumeração: `baseline`, `user`, `none`. `none` nos tipos sem intervalo. |
| `interval_km` | `integer` | não | nulo | nenhuma | Só com `interval_source = user`. Com `baseline`, o cálculo lê `dict_interval` ao vivo e este campo fica nulo. |
| `interval_months` | `integer` | não | nulo | nenhuma | Idem. Em `custom`, repetição opcional ("todo ano" é 12). |
| `fixed_due_km` | `integer` | não | nulo | nenhuma | Vencimento fixo por km, em `custom`. |
| `fixed_due_date` | `date` | não | nulo | nenhuma | Vencimento fixo por data, em `document`, `custom` e `post_trip`. |
| `snooze_km` | `integer` | não | nulo | nenhuma | LEM-13. |
| `snooze_until` | `date` | não | nulo | nenhuma | LEM-13. |
| `cycle_key` | `text` | não | nulo | nenhuma | Ciclo a que o adiamento pertence (seção 9, regra RL6). |
| `muted` | `boolean` | sim | `false` | nenhuma | Silenciado (LEM-13). |
| `completed_at` | `timestamptz` | não | nulo | nenhuma | Conclusão, nos tipos que se concluem à mão. Gravado pelo servidor quando a operação traz `completed = true`. |
| `completed_record_id` | `uuid` | não | nulo | `record.id` (set null) | Registro criado ao concluir (CHK-09). |
| `advanced_from_km` | `integer` | não | nulo | nenhuma | Valor anterior de `snooze_km` antes de uma antecipação por ocorrência, para desfazer (CHK-10). |
| `advanced_by_trip_id` | `uuid` | não | nulo | `trip.id` (set null) | Viagem que antecipou. |

Vencimento e estado não são gravados: saem de `packages/core`. Os avisos já mostrados ficam em `reminder_notice`.

**Quem cria a linha e quando.** A linha de `reminder` guarda as escolhas do usuário (intervalo próprio, adiamento, silêncio, conclusão) e ancora os avisos de `reminder_notice`. Quem a cria é sempre o aparelho, por `sync_apply`, com os valores padrão da tabela. A função pura `reminders_missing(vehicle_state, dictionary, role)`, de `packages/core`, devolve as linhas que deveriam existir e ainda não existem; o app a chama depois de salvar um registro, depois de cada sincronização que traz registros ou muda `dict_meta.version`, e ao abrir o veículo, e cria o que ela devolver. Como o `id` é determinístico, dois aparelhos que criam a mesma linha chegam à mesma, e a regra R8 da seção 4 preserva o que já estava gravado.

| `kind` | A linha deve existir quando | Quem cria |
| --- | --- | --- |
| `maintenance` | O par item e componente tem registro base (seção 9, regra RL2) e o item tem linha em `dict_interval`; ou o dono definiu um intervalo próprio para o par (`interval_source = user`). | Aparelho do dono; aparelho do convidado, só quando o registro base é dele |
| `expiry`, `warranty`, `followup` | Existe registro não excluído com `expires_on`, `warranty_until`, ou `followup_km` ou `followup_days`, respectivamente. | Aparelho de quem salvou o registro; o do dono cria as que faltarem |
| `incomplete` | Existe registro `incomplete`, `own`, não excluído, com `first_use = false` (regra RR3). | Idem |
| `document` | O dono informou a data de vencimento de um documento. | Aparelho do dono |
| `custom` | O dono criou o lembrete próprio. | Aparelho do dono |
| `post_trip` | A volta da viagem foi respondida com ocorrência que tem `post_inspections` (regra RV2). | Aparelho do dono |
| `monthly_check` | Sempre: uma por veículo. | Aparelho do dono, junto com o veículo, ou na primeira abertura de um veículo recebido por transferência |

**O que vale sem linha.** Sem linha não há lembrete: o par não tem estado, aviso nem e-mail até um aparelho criá-la. O cálculo do servidor para o e-mail de lembrete usa só as linhas existentes.

**Registros herdados.** Lembretes não são copiados na transferência (seção 8.5). No veículo de destino, os registros herdados contam como registro base: o aparelho do novo dono cria as linhas de `maintenance`, `expiry` e `warranty` a partir deles, pela mesma função. `followup` e `incomplete` não nascem de registro herdado.

**`monthly_check`.** A linha é uma por veículo e não guarda dia nem preferência: ligar, desligar e o dia são de cada pessoa, em `preference.monthly_check_enabled` e `preference.monthly_check_day`. A linha existe para dar um `reminder_id` aos avisos de `reminder_notice` de cada pessoa. Ela nunca recebe `completed_at`, `muted` nem adiamento.

**`reminder_notice`**. Quais avisos de um lembrete esta pessoa já recebeu (LEM-08). Comuns: `id`, `created_at`, `updated_at`, `row_version`. Id: determinístico, `det_id("reminder_notice", profile_id, reminder_id)`. Conjunto: por pessoa. Escreve: a própria pessoa. Unicidade: (`profile_id`, `reminder_id`).

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `profile_id` | `uuid` | sim | nenhum | `profile.id` (cascade) | |
| `reminder_id` | `uuid` | sim | nenhum | `reminder.id` (cascade) | |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `cycle_key` | `text` | sim | nenhum | nenhuma | Ciclo a que os avisos pertencem. Ciclo diferente do atual zera os três campos abaixo. |
| `soon_on` | `date` | não | nulo | nenhuma | Dia em que "vence em breve" foi mostrado. |
| `due_on` | `date` | não | nulo | nenhuma | Dia em que "vencido" foi mostrado. |
| `reinforced_on` | `date` | não | nulo | nenhuma | Dia do reforço único. |

**`odometer_reading`**. Leituras de km que não vêm de registro. As leituras de registro não são copiadas para cá: o cálculo de km lê `record` direto (seção 9). Comuns: `id`, `created_at`, `updated_at`, `row_version`. Conjunto: por veículo. Escreve: dono, tudo; convidado cria com `source = confirm` e exclui as próprias. Índices: (`vehicle_id`, `read_on`). Id: `source = signup`: `det_id("odometer_reading", "signup", vehicle_id)`; `source = trip`: `det_id("odometer_reading", "trip", trip_id)`; `source = confirm`: aparelho.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `author_id` | `uuid` | não | conta da sessão | `profile.id` (set null) | |
| `value` | `integer` | sim | nenhum | nenhuma | Km. |
| `read_on` | `date` | sim | nenhum | nenhuma | |
| `source` | `text` | sim | nenhum | nenhuma | Enumeração: `signup`, `confirm`, `trip`. |
| `trip_id` | `uuid` | não | nulo | `trip.id` (cascade) | |
| `confirmed_reset` | `boolean` | sim | `false` | nenhuma | Regra RK6. |
| `ownership_period_id` | `uuid` | não | nulo | `ownership_period.id` (cascade) | Só em leituras herdadas. |
| `source_transfer_id` | `uuid` | não | nulo | `transfer.id` (set null) | |

A conferência mensal não cria leitura: cria um registro de inspeção com km (seção 9).

**`pressure_card`**. Comuns: `id`, `created_at`, `updated_at`, `row_version`. Id: determinístico, `det_id("pressure_card", vehicle_id, terrain)`. Conjunto: por veículo. Escreve: dono. Convidado: nada. Unicidade: (`vehicle_id`, `terrain`).

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `terrain` | `text` | sim | nenhum | nenhuma | Enumeração: `asphalt`, `dirt`, `sand`, `rock`, `mud`. Lista própria do cartão, independente de `dict_terrain` (UPG-12). |
| `front_psi` | `numeric(4,1)` | não | nulo | nenhuma | Valor do dono; o app não sugere. |
| `rear_psi` | `numeric(4,1)` | não | nulo | nenhuma | |

**`trip`**. Comuns: `id`, `created_at`, `updated_at`, `row_version`. Id: aparelho. Conjunto: por veículo. Escreve: dono. Convidado: nada. Índices: `vehicle_id`; `status`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `start_date` | `date` | sim | nenhum | nenhuma | |
| `days` | `integer` | sim | nenhum | nenhuma | Maior ou igual a 1. |
| `end_date` | `date` | sim | calculado | nenhuma | `start_date` mais `days` menos 1. O servidor recalcula. |
| `distance_km` | `integer` | sim | nenhum | nenhuma | |
| `terrains` | `jsonb` | sim | `[]` | nenhuma | Lista de `dict_terrain.code`. |
| `status` | `text` | sim | `planned` | nenhuma | Enumeração: `planned`, `returned`, `closed`, `cancelled`. `returned`: o usuário respondeu a volta. `closed`: fechada sem resposta; só o servidor grava, pela tarefa `job_trip_close` (seção 9, regra RV1), e `sync_apply` recusa com `invalid` o `closed` vindo do aparelho. |
| `return_odometer` | `integer` | não | nulo | nenhuma | Km de chegada (CHK-08). |
| `occurrences` | `jsonb` | sim | `[]` | nenhuma | Lista de `dict_occurrence.code`. Vazia com `status = returned` significa "nada disso". |

**`trip_check`**. Item do checklist. Comuns: `id`, `created_at`, `updated_at`, `row_version`. Id: determinístico, `det_id("trip_check", trip_id, block, source_code)`. Conjunto: por veículo. Escreve: dono, tudo; convidado altera só `done`, `done_by` e `record_id` (marcar). Unicidade: (`trip_id`, `block`, `source_code`). Índices: `trip_id`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `trip_id` | `uuid` | sim | nenhum | `trip.id` (cascade) | |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `block` | `text` | sim | nenhum | nenhuma | Enumeração: `due_km`, `due_time`, `equipment`, `terrain`, `gaps`. |
| `source_code` | `text` | sim | nenhum | nenhuma | `due_km` e `due_time`: `reminder.id`. `equipment`: `{record_id}:{text_key}`. `terrain`: `{terrain_code}:{inspection_key}`. `gaps`: `vehicle_component.id`. |
| `safety` | `boolean` | sim | `false` | nenhuma | |
| `done` | `boolean` | sim | `false` | nenhuma | |
| `done_by` | `uuid` | não | nulo | `profile.id` (set null) | |
| `record_id` | `uuid` | não | nulo | `record.id` (set null) | Registro criado ao marcar (CHK-03). |

A identidade de um item é `block` mais `source_code`: é por ela que o item continua marcado quando o checklist é refeito (CHK-07).

### 3.5 Transferência e relatório

**`transfer`**. Uma linha por convite enviado ou por pedido. Comuns: `id`, `created_at`, `updated_at`. Id: servidor. Conjunto: não sincroniza; as telas leem por `transfer_get` e `transfer_list`. Escreve: só servidor. Unicidade: `token_hash`; (`from_vehicle_id`, `to_vehicle_id`) entre as linhas `requested` com `status` em `pending` ou `released`; no máximo uma linha com `status` em `released` ou `accepted` por `from_vehicle_id`. Índices: `from_profile_id`; `to_profile_id`; `to_email`; `status`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `kind` | `text` | sim | nenhum | nenhuma | Enumeração: `sent` (o dono envia, TRF-01), `requested` (o novo dono pede, TRF-02). |
| `from_vehicle_id` | `uuid` | não | nenhum | `vehicle.id` (set null) | Veículo de origem. |
| `from_profile_id` | `uuid` | não | nenhum | `profile.id` (set null) | Antigo dono. |
| `to_email` | `text` | não | nulo | nenhuma | Só em `sent`. Em minúsculas. |
| `to_profile_id` | `uuid` | não | nulo | `profile.id` (set null) | Em `requested`, o solicitante. Em `sent`, quem aceitou. |
| `to_vehicle_id` | `uuid` | não | nulo | `vehicle.id` (set null) | Veículo de destino. Em `requested`, o do solicitante. |
| `to_vehicle_created` | `boolean` | sim | `false` | nenhuma | O destino foi criado pelo aceite. |
| `status` | `text` | sim | `pending` | nenhuma | Enumeração: `pending`, `released`, `accepted`, `undone`, `completed`, `refused`, `cancelled`, `expired`, `declined`, `ended`. Transições na seção 8. |
| `end_reason` | `text` | não | nulo | nenhuma | Enumeração: `account_deleted`, `vehicle_deleted`, `already_transferred`. Só com `status = ended`. |
| `sale_date` | `date` | não | nulo | nenhuma | Obrigatória para sair de `pending` em `requested` e para criar em `sent`. |
| `sale_odometer` | `integer` | não | nulo | nenhuma | |
| `include_invoices` | `boolean` | sim | `false` | nenhuma | TRF-09. |
| `excluded_attachment_ids` | `jsonb` | sim | `[]` | nenhuma | Fotos que o dono marcou para não ir (TRF-15). |
| `summary` | `jsonb` | não | nulo | nenhuma | Em `requested`, gravado na liberação: `{model, year, record_count, first_date, last_date}`. |
| `token_hash` | `text` | não | nulo | nenhuma | Só em `sent`. |
| `expires_at` | `timestamptz` | não | nulo | nenhuma | Só em `sent`: criação mais `transfer_invite_days`. |
| `reminded_at` | `timestamptz` | não | nulo | nenhuma | Lembrete único de 30 dias, em `requested` (TRF-05). |
| `released_at` | `timestamptz` | não | nulo | nenhuma | |
| `accept_until` | `timestamptz` | não | nulo | nenhuma | `released_at` mais `transfer_accept_days` (TRF-10). |
| `accepted_at` | `timestamptz` | não | nulo | nenhuma | |
| `undo_until` | `timestamptz` | não | nulo | nenhuma | `accepted_at` mais `transfer_undo_days` (TRF-10). |
| `merge_state` | `text` | sim | `none` | nenhuma | Enumeração: `none` (destino criado pelo aceite, nada a conciliar), `pending` (destino já tinha registros; conciliação não aplicada), `applied`. |

**`history_ask`**. O pedido cego do solicitante (TRF-02, DEF-04). Existe haja ou não histórico da placa, para a tela "Solicitar histórico" mostrar sempre a mesma coisa. Comuns: `id`, `created_at`, `updated_at`. Id: servidor. Conjunto: não sincroniza; lido por `transfer_list`. Escreve: só servidor. Unicidade: `vehicle_id` entre as linhas com `cancelled_at` nulo.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `requester_id` | `uuid` | sim | nenhum | `profile.id` (cascade) | |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | Veículo do solicitante. |
| `plate_norm` | `text` | sim | nenhum | nenhuma | Placa pedida. |
| `last_search_at` | `timestamptz` | sim | `now()` | nenhuma | Última procura de origens, por `history_request` ou por `job_history_search`. |
| `cancelled_at` | `timestamptz` | não | nulo | nenhuma | |

**`ownership_period`**. Cada período herdado, sem nome (TRF-06, TRF-13). Comuns: `id`, `created_at`. Id: servidor. Conjunto: por veículo. Escreve: só servidor. Unicidade: (`vehicle_id`, `position`). Índices: `source_transfer_id`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | Veículo de destino. |
| `position` | `integer` | sim | nenhum | nenhuma | 1 é o dono mais antigo. A tela mostra "dono anterior" e, havendo mais de um, a ordem. |
| `until_date` | `date` | sim | nenhum | nenhuma | Data da venda que encerrou o período. |
| `source_transfer_id` | `uuid` | sim | nenhum | `transfer.id` (cascade) | Transferência que trouxe o período para este veículo. |

**`request_block`**. Recusa, bloqueio e denúncia (TRF-05). Comuns: `id`, `created_at`. Id: servidor. Conjunto: não sincroniza. Escreve: só servidor. Unicidade: (`owner_id`, `requester_id`).

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `owner_id` | `uuid` | sim | nenhum | `profile.id` (cascade) | Quem recusou ou bloqueou. |
| `requester_id` | `uuid` | sim | nenhum | `profile.id` (cascade) | Quem pediu. |
| `reason` | `text` | sim | nenhum | nenhuma | Enumeração: `refused`, `blocked`, `reported`. |
| `report_reason` | `text` | não | nulo | nenhuma | Enumeração: `not_sold`, `unknown_person`, `harassment`, `other`. Só com `reason = reported`. |
| `transfer_id` | `uuid` | não | nulo | `transfer.id` (set null) | |

Qualquer linha impede o solicitante de pedir de novo àquela conta.

**`sale_report`**. Comuns: `id`, `created_at`, `updated_at`. Id: servidor. Conjunto: não sincroniza; a tela lê por `report_status`. Escreve: só servidor. Unicidade: `token_hash`; uma linha com `active = true` por `vehicle_id`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `vehicle_id` | `uuid` | sim | nenhum | `vehicle.id` (cascade) | |
| `token_hash` | `text` | sim | nenhum | nenhuma | |
| `expires_at` | `timestamptz` | sim | `now()` mais `report_days` | nenhuma | 60 dias, renovável (REL-07). |
| `active` | `boolean` | sim | `true` | nenhuma | Desligado pelo dono, pelo aceite de transferência ou pelo prazo. |
| `plate_masked` | `boolean` | sim | `false` | nenhuma | REL-03. |
| `hidden_record_ids` | `jsonb` | sim | `[]` | nenhuma | Registros omitidos (REL-04). |
| `attachment_ids` | `jsonb` | sim | `[]` | nenhuma | Fotos escolhidas. Nunca `invoice` (REL-08). |
| `show_overdue` | `boolean` | sim | `false` | nenhuma | Mostrar lembretes vencidos. |
| `pdf_path` | `text` | não | nulo | nenhuma | Arquivo do PDF. |

### 3.6 Dicionário

Regras comuns às tabelas `dict_*` sincronizadas: `id` é `det_id(<nome da tabela>, <chave natural>)`, calculado na carga da baseline, no servidor ou, para linhas privadas, no aparelho. A chave natural é `code`, salvo indicação. Comuns: `id`, `created_at`, `updated_at`; as quatro tabelas com linhas privadas têm também `row_version`. Escreve: só servidor, exceto as linhas privadas, que a própria pessoa cria e edita, só nas colunas que a seção 8.2 (passo 6) libera para o aparelho.

**Formato dos códigos**

| Origem | Formato | Exemplo |
| --- | --- | --- |
| Baseline | Prefixo do tipo, sublinhado, e um nome de 3 a 40 caracteres em `a-z`, `0-9` e `_`. Prefixos: `itm` item, `brd` marca, `prd` produto, `cmp` componente, `loc` local, `ter` terreno, `occ` ocorrência, `doc` documento, `coh` regra de coerência. | `itm_oleo_diferencial` |
| Privado | `prv_` mais os 12 primeiros caracteres, em base 32 minúscula, do SHA-256 de `owner_profile_id\|canonical_key`. | `prv_k3m9x2ab7q4d` |
| Promovido | `pub_` mais os 12 primeiros caracteres, em base 32 minúscula, do SHA-256 de `canonical_key`. | `pub_a8d2k4m1z9xc` |

Códigos são fixos e nunca reaproveitados. O código privado é determinístico: o mesmo item criado sem sinal em dois aparelhos da mesma conta dá o mesmo código. Em colisão com código existente de outra chave, usam-se 16 caracteres. Código reservado pela spec, que a baseline tem de conter: `itm_conferencia_mensal` (ficha `service`, `simple_service = true`), usado pela conferência mensal.

**`dict_meta`**. Uma linha só, com `id` fixo `00000000-0000-0000-0000-000000000001`. Conjunto: global.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `version` | `bigint` | sim | `1` | nenhuma | Soma 1 a cada mudança na base comum (DIC-12). |
| `baseline_version` | `text` | sim | nenhum | nenhuma | Versão da baseline carregada (BAS-10). |
| `severe_factor` | `numeric(3,2)` | não | nulo | nenhuma | Fator inicial de uso severo. Nulo se a baseline não tiver fonte (BAS-02). |
| `severe_factor_source_title` | `text` | não | nulo | nenhuma | |
| `severe_factor_source_url` | `text` | não | nulo | nenhuma | |

**`dict_sheet`** e **`dict_sheet_field`**. As sete fichas e seus campos, carregados de `sheets.json`. Conjunto: global. Chave natural de `dict_sheet`: `type`. De `dict_sheet_field`: (`sheet_type`, `key`).

| Tabela | Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- | --- |
| `dict_sheet` | `type` | `text` | sim | nenhum | nenhuma | Enumeração de `record.sheet_type`. Único. |
| `dict_sheet` | `default_inspection_key` | `text` | sim | nenhum | nenhuma | Inspeção padrão da ficha (DIC-16), usada só quando `dict_inspection` não tem linha para aquela ficha. |
| `dict_sheet_field` | `sheet_type` | `text` | sim | nenhum | `dict_sheet.type` (cascade) | |
| `dict_sheet_field` | `key` | `text` | sim | nenhum | nenhuma | Chave em `record.fields`, ou uma das chaves reservadas da seção 5.1. |
| `dict_sheet_field` | `label_key` | `text` | sim | nenhum | nenhuma | Chave em `packages/texts`. |
| `dict_sheet_field` | `kind` | `text` | sim | nenhum | nenhuma | Enumeração: `text`, `number`, `option`, `measure`, `date`, `boolean`. |
| `dict_sheet_field` | `essential` | `boolean` | sim | `false` | nenhuma | REG-02. Nenhum campo de volume é essencial (REG-06). |
| `dict_sheet_field` | `essential_when` | `jsonb` | não | nulo | nenhuma | Condição `{key, equals}`, para campo essencial só em um caso, como a altura quando for lift. |
| `dict_sheet_field` | `options` | `jsonb` | não | nulo | nenhuma | Opções de toque. |
| `dict_sheet_field` | `unit` | `text` | não | nulo | nenhuma | Unidade canônica de `normalize`, para `measure`. |
| `dict_sheet_field` | `sort` | `integer` | sim | nenhum | nenhuma | Ordem na tela. |

**`dict_item`**, **`dict_synonym`**, **`dict_brand`**, **`dict_product`**. Conjunto: global para `origin` em `baseline` ou `promoted`; por pessoa para `private`. Chave natural: `code` (sinônimo: `text_norm`, `item_code`, `owner_profile_id` ou `-`). Índices: `name_norm` ou `text_norm`; `canonical_key`; `owner_profile_id`.

Colunas presentes nas quatro:

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `origin` | `text` | sim | nenhum | nenhuma | Enumeração: `baseline`, `promoted`, `private`. |
| `owner_profile_id` | `uuid` | não | nulo | `profile.id` (set null) | Só em `private`. |
| `status` | `text` | sim | `active` | nenhuma | Enumeração: `active`, `merged`, `blocked`. |
| `merged_into` | `text` | não | nulo | nenhuma | Código de destino quando `status = merged` (DIC-04, DIC-05). Quem lê um código segue `merged_into` até um `active`. |
| `canonical_key` | `text` | não | nulo | nenhuma | Chave de igualdade do consenso (seção 5). Obrigatória em `private` e `promoted`. |

Colunas próprias:

| Tabela | Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- | --- |
| `dict_item` | `code` | `text` | sim | nenhum | nenhuma | Único. |
| `dict_item` | `name` | `text` | sim | nenhum | nenhuma | |
| `dict_item` | `name_norm` | `text` | sim | calculado | nenhuma | `normalize(name)`. |
| `dict_item` | `sheet_type` | `text` | sim | nenhum | `dict_sheet.type` (restrict) | |
| `dict_item` | `default_component` | `text` | não | nulo | `dict_component.code` (restrict) | |
| `dict_item` | `simple_service` | `boolean` | sim | `false` | nenhuma | REG-19. |
| `dict_item` | `has_expiry` | `boolean` | sim | `false` | nenhuma | LEM-16. |
| `dict_item` | `safety` | `boolean` | sim | `false` | nenhuma | CHK-05. |
| `dict_item` | `system` | `text` | não | nulo | nenhuma | Sistema do veículo (BAS-01). |
| `dict_synonym` | `text` | `text` | sim | nenhum | nenhuma | |
| `dict_synonym` | `text_norm` | `text` | sim | calculado | nenhuma | `normalize(text)`. |
| `dict_synonym` | `item_code` | `text` | sim | nenhum | `dict_item.code` (cascade) | |
| `dict_synonym` | `kind` | `text` | sim | nenhum | nenhuma | Enumeração: `popular`, `slang`, `abbreviation`, `misspelling`, `merged`, `user`. `merged` é o item unido que virou sinônimo. |
| `dict_brand` | `code`, `name`, `name_norm` | `text` | sim | nenhum | nenhuma | `code` único. |
| `dict_brand` | `categories` | `jsonb` | sim | `[]` | nenhuma | Fichas em que a marca aparece. |
| `dict_product` | `code`, `name`, `name_norm` | `text` | sim | nenhum | nenhuma | `code` único. |
| `dict_product` | `brand_code` | `text` | sim | nenhum | `dict_brand.code` (restrict) | DIC-07. |
| `dict_product` | `sheet_type` | `text` | sim | nenhum | `dict_sheet.type` (restrict) | |
| `dict_product` | `specs` | `jsonb` | sim | `{}` | nenhuma | Campos da ficha que o produto preenche, como viscosidade. |

**Tabelas de conteúdo da baseline.** Conjunto: global, exceto `dict_blocklist`. Chave natural indicada.

| Tabela | Chave natural | Campos (tipo; todos obrigatórios, salvo "opcional") | Observação |
| --- | --- | --- | --- |
| `dict_component` | `code` | `code text`; `name text`; `optional boolean` padrão `false`; `system text` opcional; `sort integer` | Lista padrão (GAR-05). |
| `dict_location` | `code` | `code text`; `name text` | |
| `dict_interval` | `item_code` | `item_code text` ref. `dict_item.code` (cascade), único; `km integer` opcional; `months integer` opcional; `source_title text`; `source_url text`; `checked_at date`; `approved_by text` opcional | Pelo menos um entre `km` e `months`. Sem fonte, a linha não existe (BAS-02). Intervalos de tempo em meses de calendário. |
| `dict_inspection` | `item_code` ou `sheet_type`, mais `text_key` | `item_code text` opcional ref. `dict_item.code` (cascade); `sheet_type text` opcional; `text_key text`; `safety boolean` padrão `false`; `source_url text` opcional; `approved_by text` opcional | Específica do item ou padrão da ficha (DIC-16). Exatamente um entre `item_code` e `sheet_type`. Ordem de quem vale, para um item: as linhas com o `item_code` dele; se não houver, as linhas com o `sheet_type` da ficha dele; se também não houver, uma inspeção só, com `dict_sheet.default_inspection_key` e `safety = false`. |
| `dict_terrain` | `code` | `code text`; `name text` | Água, lama, areia, serra, pedra, poeira e asfalto longo. |
| `dict_terrain_effect` | `terrain_code`, `inspection_key` | `terrain_code text` ref. `dict_terrain.code` (cascade); `component_code text` opcional ref. `dict_component.code`; `item_code text` opcional ref. `dict_item.code`; `inspection_key text`; `safety boolean` padrão `false` | Liga terreno a componente ou a acessório. Com `item_code`, só entra se o item estiver instalado (CHK-04). |
| `dict_occurrence` | `code` | `code text`; `name text`; `terrains jsonb`; `post_inspections jsonb` lista de `{inspection_key, component_code, safety}`; `advance_reminders jsonb` lista de `{item_code, advance_km, source_title, source_url}` | CHK-08 a CHK-10. |
| `dict_coherence_rule` | `code` | `code text`; `when jsonb`; `unless jsonb` opcional; `question_key text` | DIC-19, UPG-11. Formato de `when` e `unless` na seção 5.1, "Regras de coerência". |
| `dict_document_template` | `code` | `code text`; `name text`; `period_months integer` opcional | LEM-15. |
| `dict_blocklist` | `text_norm` | `text_norm text` único; `reason text`, enumeração: `profanity`, `advertising`, `phone`, `offensive`, `reverted` | DIC-15. Não sincroniza. |

**Tabelas do funil.** Conjunto: não sincroniza. Escreve: só servidor. Id: servidor.

**`dict_candidate`**. Base do consenso (DIC-03). Unicidade: (`canonical_key`, `profile_id`). Índices: `canonical_key`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `entity` | `text` | sim | nenhum | nenhuma | Enumeração: `item`, `synonym`, `brand`, `product`. |
| `canonical_key` | `text` | sim | nenhum | nenhuma | Seção 5. |
| `term_norm` | `text` | sim | nenhum | nenhuma | |
| `display_name` | `text` | sim | nenhum | nenhuma | Nome como o usuário escreveu. |
| `sheet_type` | `text` | não | nulo | nenhuma | |
| `default_component` | `text` | não | nulo | nenhuma | Componente escolhido por quem criou. |
| `private_code` | `text` | sim | nenhum | nenhuma | Código da linha privada da conta. |
| `profile_id` | `uuid` | não | nenhum | `profile.id` (set null) | Perde a ligação na exclusão da conta. |
| `device_hash` | `text` | não | nulo | nenhuma | Nulo em sessão web. |
| `promoted_code` | `text` | não | nulo | nenhuma | Preenchido na promoção. |

**`dict_decision`**. Registro de cada decisão do funil e das tarefas (DIC-11). Índices: `term_norm`; `created_at`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `term_norm` | `text` | sim | nenhum | nenhuma | |
| `candidates` | `jsonb` | sim | `[]` | nenhuma | Códigos e pontuações do passo 3. |
| `outcome` | `text` | sim | nenhum | nenhuma | Enumeração: `exact`, `synonym_of`, `variation_of`, `new_item`, `not_an_item`, `asked_user`, `blocked`, `promoted`, `merged`, `demoted`, `relinked`. |
| `target_code` | `text` | não | nulo | nenhuma | Código afetado. |
| `confidence` | `numeric(3,2)` | não | nulo | nenhuma | |
| `model_tag` | `text` | não | nulo | nenhuma | Rótulo interno do modelo usado. |
| `profile_id` | `uuid` | não | nulo | `profile.id` (set null) | |
| `reverted` | `boolean` | sim | `false` | nenhuma | DIC-14. |

**`dict_correction`**. Origem da taxa de correção (DIC-09). Índices: `suggested_code`; `created_at`.

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `term_norm` | `text` | sim | nenhum | nenhuma | |
| `suggested_code` | `text` | sim | nenhum | nenhuma | Primeira sugestão mostrada. |
| `chosen_code` | `text` | sim | nenhum | nenhuma | Item que o usuário escolheu no lugar. |
| `profile_id` | `uuid` | não | nulo | `profile.id` (set null) | |
| `device_hash` | `text` | não | nulo | nenhuma | |

**`dict_embedding`**. Vetores do passo 3. Unicidade: (`entity`, `code`).

| Campo | Tipo | Obrigatório | Padrão | Referência | Observação |
| --- | --- | --- | --- | --- | --- |
| `entity` | `text` | sim | nenhum | nenhuma | Enumeração de `dict_candidate.entity`, mais `candidate`. |
| `code` | `text` | sim | nenhum | nenhuma | Código do dicionário ou `canonical_key` do candidato. |
| `embedding` | `vector` | sim | nenhum | nenhuma | Dimensão fixada em B3d; a migração desta coluna é escrita depois da decisão. |
| `model_tag` | `text` | sim | nenhum | nenhuma | |

### 3.7 Apoio

Todas com conjunto "não sincroniza" e escrita só do servidor, exceto `config_public`.

| Tabela | Id e unicidade | Campos (tipo; obrigatórios, salvo "opcional") | Observação |
| --- | --- | --- | --- |
| `config_public` | `key text` é a chave primária e é exposta à sincronização como `id` | `key text`; `value jsonb`; `updated_at timestamptz` | Conjunto global, só leitura. Chaves na seção 16 (PLN-09, LEM-19). |
| `config_private` | `key text` é a chave primária | `key text`; `value jsonb`; `updated_at timestamptz` | Chaves na seção 16. |
| `ai_usage` | Servidor; único (`profile_id`, `month`) | `profile_id uuid` ref. `profile.id` (set null); `month date` (dia 1); `sends integer` padrão 0; `questions integer` padrão 0; `cost_micros bigint` padrão 0 | Agregado mensal, sempre na conta do dono do veículo (IA-16). |
| `ai_call_log` | Servidor | `profile_id uuid` opcional (set null), quem chamou; `owner_profile_id uuid` opcional (set null), de quem é a cota; `vehicle_id uuid` opcional (set null); `function text`; `model_tag text`; `tokens_in integer`; `tokens_out integer`; `cost_micros bigint`; `result text`, enumeração: `ok`, `invalid`, `unreadable`, `provider_error`, `refused`; `request_id uuid` | Uma linha por chamada ao fornecedor (IA-18). |
| `ai_request` | `request_id uuid` é a chave primária | `request_id uuid`; `profile_id uuid` (cascade); `owner_profile_id uuid` (cascade); `vehicle_id uuid` (cascade); `function text`; `status text`, enumeração: `reserved`, `done`, `failed`; `counted text`, enumeração: `send`, `question`, `none`; `reserved_at timestamptz`; `result jsonb` opcional; `expires_at timestamptz` | Reserva de cota e resultado guardado por `request_id` (seção 6). |
| `sync_op` | `op_id uuid` é a chave primária | `op_id uuid`; `profile_id uuid` (cascade); `result jsonb`; `applied_at timestamptz` | Idempotência de `sync_apply`. Limpa depois de `sync_op_retention_days`. |
| `subscription` | Servidor; único (`store`, `store_ref`) | `profile_id uuid` (cascade); `store text`, enumeração: `google_play`, `app_store`; `store_ref text`; `product text`, enumeração: `annual`, `monthly`, `expedition_pass`; `status text`, enumeração: `active`, `grace`, `on_hold`, `cancelled`, `expired`, `refunded`; `period_end timestamptz` opcional; `trigger text`, enumeração: `expedition`, `ai_quota`, `trial_end`, `sale_report`, `photo_limit`, `guest_invite`, `vehicle_limit`, `pdf_export`, `direct`; `trip_id uuid` opcional (set null), para o passe | Só na 1.0.0 (PLN-07, PLN-10, PLN-04). |
| `event` | Aparelho (`id` vem do app, para não duplicar no reenvio) | `name text`; `profile_id uuid` opcional (set null); `vehicle_id uuid` opcional (set null); `props jsonb`; `client_at timestamptz`; `received_at timestamptz` | Seção 12. |
| `rate_counter` | Servidor; único (`scope`, `subject`, `window_start`) | `scope text` (nome do limite); `subject text` (conta, veículo ou resumo de endereço); `window_start timestamptz`; `count integer` | Limites da seção 8. |

**Tabelas só locais, no aparelho.** Não existem no servidor e não sincronizam.

| Tabela | Campos | Para quê |
| --- | --- | --- |
| `local_refused_op` | `op_id`, `vehicle_id`, `table`, `kind`, `payload`, `error_code`, `refused_at` | Operações recusadas em definitivo, para o usuário ver, exportar ou reenviar (seção 4). |
| `local_late_op` | `op_id`, `vehicle_id`, `payload`, `queued_at`, `status` (`waiting`, `sent`, `refused`) | Criações de registro do convidado removido, guardadas quando o veículo sai do aparelho (GAR-15). |
| `local_outbox` | `id`, `function`, `payload`, `request_id`, `status` (`waiting`, `sent`, `failed`), `created_at` | Chamadas de função feitas sem sinal: `launch_parse`, `dict_resolve`, `dict_feedback`, `event_send` (PLT-09). |
| `local_file_queue` | `attachment_id`, `local_uri`, `status` (`waiting`, `uploading`, `done`, `failed`), `tries` | Envio de arquivos. |

### 3.8 Exclusões

| Exclui-se | Efeito |
| --- | --- |
| Registro | `deleted_at` recebe a hora do servidor; nasce `record_edit` com `kind = delete`. Fica na lixeira por `trash_days`. Km e lembretes baseados nele são recalculados, por serem derivados. Restaurar limpa `deleted_at` e grava `restore`. Depois do prazo, a tarefa `job_trash_purge` apaga o registro, `record_private`, `record_note`, anexos e arquivos; ficam as linhas de `record_edit`. |
| Visita | Exclusão física, só quando não tem registros, nem na lixeira. `sync_apply` recusa com `invalid` se tiver. |
| Anexo | Exclusão física, com o arquivo. Gera `record_edit` com `changes = {attachment_removed: {old: kind, new: null}}`. |
| Oficina | Não se exclui: fica sem uso. |
| Componente | Não se exclui: fica oculto (`hidden`). Lembretes dele param; registros ficam. |
| Lembrete | Só `custom` tem exclusão física. Os demais são silenciados ou concluídos. |
| Leitura de km | Exclusão física, pelo dono ou pelo autor. |
| Item do checklist | Exclusão física, só pelo aparelho que refaz a lista, e só de itens com `done = false`. |
| Item, marca ou produto privado | Exclusão física só se nenhum registro o usa; senão `sync_apply` recusa com `invalid`. |
| Veículo | Função `vehicle_delete`, só pelo dono, com reautenticação. Antes de apagar, na mesma transação, resolve as transferências do veículo (transições na seção 8.5): convites `sent` em `pending` com ele como origem passam a `cancelled`; pedidos `requested` em `pending` ou `released` com ele como origem passam a `ended`, com `end_reason = vehicle_deleted`; pedidos `requested` em `pending` ou `released` com ele como veículo do solicitante passam a `cancelled`; transferência `accepted` com ele como origem passa a `completed`. Com transferência `accepted` no prazo de desfazer em que ele é o destino, a função recusa com `locked`. Depois apaga tudo o que tem aquele `vehicle_id`. Períodos já copiados para o veículo de outra conta permanecem lá. |
| Conta | Função `account_delete`, descrita abaixo. |

**Exclusão de conta (PRV-04).** `account_delete` exige reautenticação e faz, numa transação:

1. Pedidos `requested` com a conta como antigo dono, em `pending` ou `released`: passam a `ended`, com `end_reason = account_deleted`, e o solicitante é avisado (TRF-14). A tela oferece liberar antes. Convites `sent` em `pending` enviados pela conta passam a `cancelled`. Pedidos `requested` em `pending` ou `released` em que a conta é a solicitante passam a `cancelled`, e o antigo dono é avisado se a linha estava `released`.
2. Transferências `accepted` dentro do prazo de desfazer: se a conta é a de origem, passam a `completed`; se é a de destino, são desfeitas (`undone`) antes.
3. Veículos de que a conta é dona: apagados, como em `vehicle_delete`.
4. Veículos de outras pessoas: a linha de `vehicle_member` e a de `vehicle_person` somem; `author_id` fica nulo nos registros, visitas e anexos, e a tela mostra "ex-motorista"; as linhas de `record_note` da conta são apagadas.
5. `profile`, `preference`, `reminder_notice`, `consent`, itens privados sem uso e arquivos pessoais são apagados. `event`, `ai_usage`, `ai_call_log`, `dict_candidate`, `dict_decision`, `dict_correction` e `trial_device` perdem a ligação com a conta (`profile_id` nulo).
6. As sessões são encerradas e o usuário de autenticação é removido.

Cópias de segurança são apagadas no ciclo de retenção (`backup_retention_days`).

## 4. Sincronização e uso sem sinal

Toda alteração é gravada primeiro no banco local e enviada depois. O app nunca espera a rede para mostrar ou salvar um registro (PLT-08, PLT-14).

**Princípios**

1. O banco local é a fonte da tela. A rede só atualiza o banco local.
2. Nenhuma sincronização apaga um registro: conflito vira histórico (REG-20, PLT-10).
3. Cada aparelho recebe só os conjuntos da seção 3.1. As regras dos conjuntos são uma segunda barreira, escrita em `sync/` e testada à parte da segurança por linha (DEF-02).
4. O que depende do servidor entra numa fila visível (PLT-09).
5. O dicionário comum desce pela própria sincronização, no conjunto global, e só as mudanças trafegam (DIC-12). Não existe outro caminho.
6. Toda escrita sobe por `sync_apply` (contrato na seção 8). O relógio do aparelho não decide nada.

**Como o aparelho monta uma operação**

Cada alteração local vira uma operação na fila de envio, na ordem em que foi feita:

| Campo | Conteúdo |
| --- | --- |
| `op_id` | UUID versão 4, gerado uma vez. Reenvio usa o mesmo. |
| `table`, `id` | Tabela e linha. |
| `kind` | `create`, `update`, `delete` ou `restore`. `restore` só existe para `record`: tira o registro da lixeira (seção 3.8). |
| `base_version` | Último `row_version` daquela linha que o aparelho recebeu do servidor, na resposta de `sync_apply` ou pela sincronização. Zero em `create`. |
| `values` | Em `create`: todas as colunas que o aparelho pode gravar. Em `update`: só as colunas que mudaram. Vazio em `delete` e `restore`. |
| `old` | Em `update`: o valor anterior, no aparelho, de cada coluna em `values`. |
| `fields_set`, `fields_unset`, `fields_old` | Só para `record.fields`: chaves gravadas com o novo valor, chaves removidas, e o valor anterior de cada uma. `fields` nunca vai inteiro num `update`. |
| `completed` | Só para `reminder`: `true` pede a conclusão; o servidor grava `completed_at`. |

**Edições encadeadas sem sinal.** O `row_version` local de uma linha só muda quando o servidor responde. Por isso, todas as operações pendentes da mesma linha levam a mesma `base_version`. O `old` de cada operação é o valor local logo antes daquela edição, e é ele que resolve: a primeira operação entra por R1; cada uma das seguintes chega com `base_version` menor e entra por R2, porque o valor no servidor é igual ao seu `old`; se outro aparelho mexeu na mesma coluna no meio, vale R3. O servidor devolve `applied` para cada uma (ou `noop`, por R4), com o `row_version` resultante. O aparelho passa a usar como `base_version` o `row_version` da última resposta recebida para aquela linha.

**Restauração.** `restore` limpa `deleted_at` e grava `record_edit` com `kind = restore`. Pode quem pode excluir aquele registro. Em registro que não está na lixeira, o resultado é `noop`. Entre um `delete` e um `restore` de dois aparelhos, vale o que chegou por último.

**Checklist sem sinal.** A tela só permite desmarcar um item do checklist depois que a marcação dele foi confirmada pelo servidor (a linha de `trip_check` recebeu o `row_version` da marcação). Enquanto a marcação está na fila, o item aparece marcado, com o desmarcar desabilitado e "aguardando envio". Sem isso, a desmarcação sairia com a mesma `base_version` da marcação e seria descartada por R12, sem aviso.

**Regras de conflito**

O servidor aplica as operações na ordem em que chegam. "Por último" é sempre a ordem de chegada ao servidor (REG-20).

| Nº | Caso | Regra |
| --- | --- | --- |
| R1 | `update` com `base_version` igual ao `row_version` do servidor | Edição em sequência: aplica tudo, sem conflito. |
| R2 | `update` com `base_version` menor, em coluna cujo valor no servidor é igual ao `old` enviado | Outro aparelho mexeu em outras colunas. Aplica; os dois valem. |
| R3 | `update` com `base_version` menor, em coluna cujo valor no servidor é diferente do `old` e diferente do valor novo | Conflito naquela coluna: vale o valor que chegou agora. Em `record`, o valor que estava no servidor vai para `record_edit` com `kind = conflict`, em `changes.<coluna>.lost`. Nas outras tabelas, o valor anterior é só substituído. |
| R4 | Valor novo igual ao que já está no servidor | Nada a fazer; sem conflito. |
| R5 | `record.fields` | R1 a R4 valem chave por chave, com `fields_set`, `fields_unset` e `fields_old`. O objeto nunca é substituído inteiro. |
| R6 | `update` em registro com `deleted_at` preenchido (um aparelho excluiu, o outro editou) | A edição é aplicada e o registro continua na lixeira, com a edição preservada (REG-20). |
| R7 | `delete` em registro editado depois de `base_version` | Vai à lixeira; as edições ficam. |
| R8 | `create` com `id` que já existe, em tabela de `id` determinístico | Vira `update` com R2 a R4, tratando como `old` o valor padrão de cada coluna. Colunas cujo valor enviado é igual ao padrão da coluna são ignoradas. As duas criações são a mesma linha. |
| R9 | `create` com `id` que já existe, em tabela de `id` de aparelho | Mesmo `op_id`: devolve o resultado guardado. Outro `op_id`: recusa com `invalid`. |
| R10 | Dois registros iguais criados em dois aparelhos | Os dois ficam; o app avisa do possível duplicado (REG-07). |
| R11 | Lembrete adiado num aparelho e concluído no outro | Vale a conclusão: `completed_at` preenchido nunca é limpo por operação com `base_version` menor. Em lembrete de manutenção, a conclusão é o novo registro base, que muda o ciclo e invalida o adiamento (seção 9, regra RL6). |
| R12 | Item do checklist marcado nos dois | Fica marcado: `done = true` nunca é desfeito por operação com `base_version` menor. |
| R13 | `delete`, `update` ou `restore` de linha que não existe | Aceita, sem efeito: o resultado é `noop`. Vale também para `update` de linha inexistente, como a de um registro já limpo da lixeira. |
| R14 | Operação para veículo com `transferred_out = true` | Recusa com `locked`. O aparelho guarda a alteração em `local_refused_op`, na cópia do antigo dono. Alterações que chegam entre a liberação e o aceite de um pedido entram normalmente e são copiadas no aceite. |
| R15 | Operação de convidado que saiu ou foi removido | Até `guest_grace_days` depois de `vehicle_member.ended_at`, aceita só `create` em `record`, até `guest_grace_max_records` por vínculo, com `late_after_removal = true` (GAR-15). `visit_id`, `shop_id` e `component_id` que o servidor não conhece ficam nulos. Todo o resto é recusado com `not_allowed`. |
| R16 | Criação acima do limite do plano | Recusa com `plan_required`. O app mostra a oferta e mantém o rascunho local. A checagem local é só cortesia (GAR-09, PLN-08). |
| R17 | Operação cuja linha pai foi recusada no mesmo lote ou não existe | Recusa com `parent_refused`. |

**Envio recusado em definitivo**

A fila de envio é ordenada; um item recusado não pode travar os seguintes. Quando o servidor devolve uma recusa definitiva (seção 8), o app tira o item da fila, grava-o em `local_refused_op`, avisa o usuário e segue. Recusa temporária mantém o item na fila, com nova tentativa em espera crescente (5 s, 30 s, 2 min, 10 min, depois a cada 30 min).

**Veículo criado sem sinal acima do limite.** A criação do veículo é recusada com `plan_required`, e as operações filhas, com `parent_refused`. O app mantém o veículo e seus registros no aparelho, marcados como rascunho não sincronizado, e oferece assinar ou exportar. Quando o plano permitir, "enviar de novo" recria as operações na ordem original, com novos `op_id`.

**Convidado removido com alterações pendentes.** Quando a sincronização tira o veículo do aparelho e há operações dele na fila, o app move as criações de `record` para `local_late_op` e as demais para `local_refused_op`, antes de apagar os dados locais do veículo. As de `local_late_op` são enviadas por `sync_apply` e seguem R15. O convidado vê a lista do que entrou e do que foi recusado, e pode exportar a cópia local.

**Sair da conta.** Com itens na fila de envio, em `local_outbox`, em `local_file_queue` ou em `local_refused_op`, o app diz quantos são e pede confirmação antes de apagar o banco local.

**A fila**

| Item | O que espera | Estado mostrado |
| --- | --- | --- |
| Alteração de dados | `sync_apply` | "Aguardando envio", com contagem na tela de conta. |
| Foto ou nota | Envio do arquivo (`attachment_upload_url`) | "Enviando" no registro. |
| Lançamento por foto ou voz | `launch_parse` | Registro incompleto com o anexo e "na fila" (IA-17). |
| Termo novo | `dict_resolve` | Registro salvo com `item_text` (DIC-18). |
| Evento de uso | `event_send` | Não mostrado. |
| Link de oficina, convite, transferência, relatório | Criação no servidor | Botão desabilitado, com "precisa de internet". |

A cota de IA é conferida quando o item sai da fila. Se estiver esgotada (pela cota da conta, com `plan_enforced = true`, ou pelo teto global), o anexo fica guardado e o app oferece o lançamento manual.

**Fotos (PLT-11)**

- Reduzidas no aparelho para no máximo `photo_max_px` no lado maior antes do envio.
- Dados de local embutidos são removidos no aparelho, antes do envio (PRV-02).
- O aparelho guarda a miniatura de todas (lado maior de `thumb_px`) e o arquivo das `photos_local_per_vehicle` mais recentes por veículo. As demais são baixadas ao abrir.
- Fotos de registros da ficha `electrical`, e de acessórios com ligação elétrica informada, ficam sempre no aparelho, em tamanho reduzido (UPG-07).
- O envio do arquivo não passa por `sync_apply`: a linha de `attachment` é criada por `sync_apply`, que confere o limite de armazenamento; o arquivo sobe depois, por endereço assinado (seção 8).

**Cenários de teste**

Todos rodam localmente, como testes de integração do cliente de sincronização: dois clientes do banco local no mesmo processo de teste, ligados ao Supabase e ao serviço de sincronização locais, com a rede de cada um cortada por comando.

| Nº | Cenário | Resultado esperado |
| --- | --- | --- |
| S1 | Cliente A cria um registro com a rede cortada, encerra e reabre o banco local, e religa a rede. | A operação sobe uma vez por `sync_apply`; o registro aparece no cliente B com o mesmo `id` e `row_version = 1`; reenviar o mesmo `op_id` não cria outra linha. |
| S2 | A e B, sem rede, editam o mesmo campo do mesmo registro. A religa primeiro, depois B. | Vale o valor de B, que chegou por último. O valor de A está em `record_edit` com `kind = conflict`. |
| S3 | A edita um registro, B exclui o mesmo, ambos sem rede. | Registro na lixeira, com a edição de A aplicada, em qualquer ordem de chegada. |
| S4 | Foto de nota com a rede cortada, depois rede. | O arquivo sobe; `launch_parse` roda; os registros propostos aparecem para revisão. |
| S5 | Conta A sincroniza. | Nenhuma linha do veículo da conta B chega, em nenhuma tabela. |
| S6 | Convidada sincroniza. | Não recebe `record_private`, `visit_private`, anexos `invoice`, `shop_confirmation_private` nem `record_note` de outros autores. |
| S7 | Gerar checklist com a rede cortada. | Mesmo resultado que com rede. |
| S8 | `dict_meta.version` aumenta com um termo novo. | Depois de sincronizar, `search_items` acha o termo sem IA. |
| S9 | O comprador aceita a transferência com o outro aparelho do antigo dono sem rede; esse aparelho edita um registro e religa. | A edição é recusada com `locked` e fica em `local_refused_op`. O histórico transferido não muda. |
| S10 | A e B editam o mesmo campo sem rede; o relógio de A está adiantado em um ano; A religa primeiro, depois B. | Vale o valor de B. O relógio adiantado não ganha o conflito. |

## 5. Dicionário e baseline

A baseline vive em `packages/content` como arquivos de dados versionados; uma migração a carrega no banco. O funil roda no servidor. A normalização e a busca local são funções puras em `packages/core`, usadas pelo app, pelo servidor e pelo script que valida a baseline.

### 5.1 Arquivos da baseline

| Arquivo | Conteúdo | Campos por linha | Tabela de destino |
| --- | --- | --- | --- |
| `sheets.json` | Os 7 tipos de ficha. | `type`, `default_inspection_key`, `fields[]` com `key`, `label_key`, `kind`, `essential`, `essential_when`, `options[]`, `unit`, `sort` | `dict_sheet`, `dict_sheet_field` |
| `components.json` | Componentes padrão. | `code`, `name`, `optional`, `system`, `sort` | `dict_component` |
| `locations.json` | Locais do carro. | `code`, `name` | `dict_location` |
| `items.json` | Itens. | `code`, `name`, `sheet_type`, `default_component`, `simple_service`, `has_expiry`, `safety`, `system` | `dict_item` |
| `synonyms.json` | Sinônimos. | `text`, `item_code`, `kind` (`popular`, `slang`, `abbreviation`, `misspelling`) | `dict_synonym` |
| `brands.json` | Marcas. | `code`, `name`, `categories[]` | `dict_brand` |
| `products.json` | Linhas principais de cada marca. | `code`, `name`, `brand_code`, `sheet_type`, `specs` | `dict_product` |
| `intervals.json` | Intervalos genéricos e fator de uso severo. | Objeto com `severe_factor` (`value`, `source_title`, `source_url`, `checked_at`, ou nulo) e `intervals[]` com `item_code`, `km`, `months`, `source_title`, `source_url`, `checked_at`, `approved_by` | `dict_interval`, `dict_meta` |
| `inspections.json` | Inspeção pré-viagem por item e padrão por ficha. | `item_code` ou `sheet_type`, `text_key`, `safety`, `source_url`, `approved_by` | `dict_inspection` |
| `terrains.json` | Terrenos e o que cada um pede. | `code`, `name`, `effects[]` com `component_code` ou `item_code`, `inspection_key`, `safety` | `dict_terrain`, `dict_terrain_effect` |
| `occurrences.json` | Ocorrências e revisões pós-viagem. | `code`, `name`, `terrains[]`, `post_inspections[]`, `advance_reminders[]` | `dict_occurrence` |
| `coherence.json` | Regras de pergunta entre upgrades. | `code`, `when`, `unless`, `question_key` | `dict_coherence_rule` |
| `documents.json` | Modelos de lembrete de documento. | `code`, `name`, `period_months` | `dict_document_template` |
| `blocklist.json` | Termos que nunca são promovidos. | `text`, `reason` | `dict_blocklist` |
| `coverage_tests.json` | As 200 frases de teste. | `phrase`, `term`, `expected_item`, `reserved` | nenhuma |
| `normalize_cases.json` | Casos de `normalize`. | `input`, `output` | nenhuma |

Toda linha de `intervals.json`, o fator de uso severo e toda inspeção específica têm fonte; sem fonte, a linha não existe (BAS-02). Linhas com `safety` verdadeiro, e intervalos e inspeções de freios, direção, pneus, cintas e guincho, têm `approved_by` preenchido pelo responsável (BAS-08). Os textos de `text_key`, `inspection_key`, `label_key` e `question_key` ficam em `packages/texts`.

**Chaves de campo reservadas.** O código depende destas chaves de `dict_sheet_field.key`; `sheets.json` tem de usá-las com estes nomes. As demais chaves são livres e vêm do levantamento.

| Ficha | Chave | Significado | Quem usa |
| --- | --- | --- | --- |
| qualquer | `component` | Satisfeita por `record.component_id` | `record_status` |
| qualquer | `brand` | Satisfeita por `record.brand_code` ou `record.brand_text` | `record_status` |
| qualquer | `product` | Satisfeita por `record.product_code` ou `record.product_text` | `record_status` |
| qualquer | `location` | Satisfeita por `record.location_code` | `record_status`, mapa elétrico |
| `fluid` | `viscosity`, `spec` | Viscosidade ou tipo; especificação | Ficha do carro (UPG-03) |
| `tire` | `tire_size` | Medida completa | Ficha do carro, regras de coerência |
| `suspension` | `lift_height` | Altura do lift | Ficha do carro, regras de coerência |
| `accessory` | `spec`, `weight_kg` | Especificação (relação de diferencial, bloqueio); peso | Ficha do carro (UPG-03), peso adicionado (UPG-05) |
| `electrical`, `accessory` | `power_source`, `fuse_amps`, `fuse_location`, `wiring` | Origem da energia; fusível; onde fica; ligação (`direct` ou `switched`) | Mapa elétrico (UPG-06) |
| `service` | `oil_level`, `tires_state` | Opções `ok`, `low` ou `attention`, `not_checked`; opcionais | Conferência mensal (LEM-17) |

As quatro primeiras não ficam em `record.fields`: apontam para colunas do registro. As outras ficam em `record.fields`.

**Regras de coerência (DIC-19, UPG-11).** Cada linha de `coherence.json` tem `when` e `unless` neste formato fechado. `content:check` recusa qualquer chave fora dele.

| Campo | Formato | Significado |
| --- | --- | --- |
| `when` | `{ "record": Match, "compare": { "key": chave, "op": "gt" ou "lt" } }`; `compare` é opcional | Condição sobre o registro que está sendo salvo. |
| `unless` | `{ "installed": Match }`, ou nulo | Exceção: a regra não dispara se o veículo tem um upgrade instalado que casa. |
| `Match` | Objeto com pelo menos uma destas chaves: `sheet_type` (uma das sete fichas), `item_code` (código do dicionário), `has_field` (chave de `record.fields`) | Casa quando todas as chaves presentes batem: a ficha é igual, o item resolvido por `merged_into` é igual, e `fields` tem a chave com valor não vazio. |

A função pura `coherence_check(record, vehicle_state, rules): string[]`, de `packages/core`, devolve as `question_key` das regras que disparam, em ordem de `code`. O app a chama ao salvar um registro e mostra cada pergunta; a pergunta não bloqueia o salvamento (UPG-11) e nenhum campo guarda a resposta.

1. Só avalia registro `own`, de natureza `install` ou `replace`. Nos demais, devolve lista vazia.
2. A regra dispara quando o registro casa com `when.record`, a comparação de `compare` (se houver) é verdadeira, e `unless` é nulo ou não casa.
3. `compare` compara `fields[key]` do registro com o do registro anterior. O anterior é o apontado por `replaces_record_id`; sem ele, o upgrade instalado (seção 9, regra RR6) mais recente, com `service_date` menor ou igual, que casa com `when.record`. Sem anterior, ou com o valor ausente em um dos dois, a regra não dispara.
4. Com `key = tire_size`, a comparação usa `tire_diameter`. Nas outras chaves, o valor numérico; valor não numérico não dispara.
5. `unless.installed` casa quando existe upgrade instalado (RR6), diferente do próprio registro, que casa com o `Match`.

`tire_diameter(tire_size: string): integer | null`, de `packages/core`, devolve o diâmetro em centésimos de milímetro, a partir de `normalize(tire_size)`. Formato métrico `L/PrA` (largura, perfil, aro, regra 2.4): `A × 2540 + 2 × L × P`. Formato em polegadas `DxLrA` (regra 2.5): `D × 2540`. Com casa decimal em `A` ou `D`, o resultado é arredondado para o inteiro mais próximo. Outro formato: nulo.

| Caso | Entrada | Esperado |
| --- | --- | --- |
| CO1 | Regra com `when = {"record": {"sheet_type": "tire"}, "compare": {"key": "tire_size", "op": "gt"}}` e `unless = {"installed": {"sheet_type": "suspension", "has_field": "lift_height"}}`. Veículo com pneus `265/70 R17` instalados e nenhum registro de suspensão. Salva a troca por `285/75 R16`, com `replaces_record_id` no jogo anterior. | Devolve a `question_key` da regra: 83.390 (833,9 mm) é maior que 80.280 (802,8 mm), e não há lift. |
| CO2 | CO1, com um registro `install` da ficha `suspension` com `lift_height` preenchido. Depois, CO1 sem o lift, trocando por `265/65 R17`. | Lista vazia nos dois: no primeiro, vale `unless`; no segundo, 77.630 (776,3 mm) não é maior que 80.280. |

### 5.2 Normalização (passo 1 do funil)

Assinatura: `normalize(text: string): string`. Função pura, sem configuração. Os passos rodam nesta ordem, cada um sobre a saída do anterior.

**Passo 1. Caracteres.**

1. Forma Unicode NFKC; depois minúsculas.
2. Decomposição NFD e remoção de todas as marcas de acento (categoria `Mn`).
3. Trocas fixas: aspas tipográficas duplas e o sinal de segundo viram `"`; aspas simples tipográficas e o sinal de minuto viram `'`; duas aspas simples seguidas viram `"`; o sinal de vezes vira `x`; travessões e meia-risca viram `-`.

**Passo 2. Números e unidades**, antes de mexer na pontuação. Cada regra é uma troca por expressão regular, aplicada em toda a cadeia, nesta ordem. `N` abrevia `\d+(?:\.\d+)?`.

| Nº | Procura | Troca por | Exemplo |
| --- | --- | --- | --- |
| 2.1 | `(?<![a-z0-9])d'(?=[a-z])` | vazio | `d'agua` vira `agua` |
| 2.2 | `(?<![\d.,])(\d{1,3})((?:\.\d{3})+)(?!\d)` | os dígitos, sem os pontos | `12.000` vira `12000` |
| 2.3 | `(\d),(\d)` | `$1.$2` | `2,5` vira `2.5` |
| 2.4 | `(?<!\d)(\d{3})\s*[/ ]\s*(\d{2})\s*-?\s*z?r\s*-?\s*(\d{2}(?:\.5)?)(?!\d)` | `$1/$2r$3` | `265 70 r17` vira `265/70r17` |
| 2.5 | `(?<!\d)(\d{2}(?:\.\d)?)\s*x\s*(\d{1,2}\.\d{1,2})\s*-?\s*r\s*-?\s*(\d{2})(?!\d)` | `$1x$2r$3` | `31x10.5 r15` vira `31x10.5r15` |
| 2.6 | `(?<![\d.])(\d{1,2})\s*w\s*-?\s*(\d{2,3})(?!\d)` | `$1w-$2` | `75w90` vira `75w-90` |
| 2.7 | `(?<![\d.])(\d+)\s*x\s*(\d+)(?![\d.r])` | `$1x$2` | `4 x 4` vira `4x4` |
| 2.8 | `(N)\s*"` | `$1pol` e um espaço | `2"` vira `2pol` |
| 2.9 | `(?<![\d.a-z/-])(N)\s*(?:amperes?\|amps?\|a)(?![a-z0-9])(?!\s*\d)` | `$1a` | `15 a` vira `15a`; `15 a 20` não muda |
| 2.10 | `(?<![\d.a-z/-])(N)\s*(?:UNIDADE)(?![a-z0-9]\|-\d)`, uma vez para cada linha da lista de unidades, na ordem da lista | `$1` mais a forma canônica | `12 volts` vira `12v` |

Lista fechada de unidades da regra 2.10, na ordem de aplicação. As formas aceitas são texto literal: ao montar a expressão, todo caractere especial é escapado, de modo que `pol.` entra como `pol\.` e o ponto só casa com ponto.

| Forma canônica | Formas aceitas |
| --- | --- |
| `ah` | `ah` |
| `pol` | `pol`, `pol.`, `polegada`, `polegadas` |
| `v` | `v`, `volt`, `volts` |
| `w` | `w`, `watt`, `watts` |
| `mm` | `mm` |
| `cm` | `cm` |
| `kg` | `kg`, `kgs`, `quilo`, `quilos` |
| `lb` | `lb`, `lbs`, `libra`, `libras` |
| `ml` | `ml` |
| `l` | `l`, `lt`, `lts`, `litro`, `litros` |
| `psi` | `psi` |
| `bar` | `bar` |
| `km` | `km`, `kms` |
| `cv` | `cv` |
| `hp` | `hp` |

Decisões embutidas: número decimal usa ponto (`2,5 pol` vira `2.5pol`); ponto seguido de exatamente três dígitos é separador de milhar; `a` entre dois números é preposição, não ampere (`15 a 20 mm` vira `15 20mm` depois do passo 5).

**Passo 3. Pontuação.** Todo caractere fora de `a-z` e `0-9` vira espaço, com três exceções, que ficam: ponto entre dois dígitos; barra entre dois dígitos; hífen que vem logo depois de `w` precedido de dígito e logo antes de dígito. Depois, a cadeia é dividida em palavras pelos espaços.

**Passo 4. Plural.** Só para palavras feitas apenas de letras, com 4 letras ou mais. Vale a primeira regra que servir:

1. Palavra na lista de irregulares: troca pelo par. Lista fechada inicial: `arvores` vira `arvore`; `meses` vira `mes`; `gases` vira `gas`; `paes` vira `pao`; `maos` vira `mao`.
2. Palavra na lista de exceções: não muda. Lista fechada inicial: `gas`, `chassis`, `tres`, `dois`, `seis`, `mais`, `menos`, `atras`, `antes`, `depois`, `onibus`, `tenis`, `lapis`, `plus`, `atlas`, `status`, `bus`, `cais`, `pais`, `apos`, `alias`, `simples`, `atraves`, `jeans`.
3. Termina em `oes` ou `aes`: troca por `ao`.
4. Termina em `ais`: troca por `al`. Em `eis`: por `el`. Em `ois`: por `ol`. Em `uis`: por `ul`.
5. Termina em `ares`, `eres` ou `ores`: tira `es`.
6. Termina em `zes`: tira `es`.
7. Termina em `ns`: troca por `m`.
8. Termina em `s`, mas não em `ss`: tira o `s`.

**Passo 5. Palavras vazias.** Remove as palavras desta lista fechada: `a`, `o`, `as`, `os`, `um`, `uma`, `uns`, `umas`, `de`, `do`, `da`, `dos`, `das`, `e`, `em`, `no`, `na`, `nos`, `nas`, `pra`, `pro`, `por`, `pelo`, `pela`, `ao`, `aos`, `que`, `meu`, `minha`. A lista não inclui `sem`, `com`, `nao` nem `para` (que faz parte de para-choque e para-brisa). Se todas as palavras forem removidas, o passo é desfeito e ficam as palavras do passo 4.

**Passo 6.** Junta as palavras com um espaço.

As listas dos passos 2, 4 e 5 ficam em `packages/core/normalize_lists.ts`. Mudar uma lista exige rodar `content:check` e recalcular `name_norm` e `text_norm` por migração.

**Casos de teste de `normalize`.** Estes casos são o conteúdo inicial de `normalize_cases.json` e foram gerados por uma implementação de referência destas regras. A tabela ganha uma linha a cada erro encontrado.

| Nº | Entrada | Saída |
| --- | --- | --- |
| N1 | `Óleo do Diferencial` | `oleo diferencial` |
| N2 | `óleos dos diferenciais` | `oleo diferencial` |
| N3 | `Acendedor 12 V` | `acendedor 12v` |
| N4 | `tomada 12v na caçamba` | `tomada 12v cacamba` |
| N5 | `12 volts` | `12v` |
| N6 | `Fusível de 15 A` | `fusivel 15a` |
| N7 | `fusivel 15a` | `fusivel 15a` |
| N8 | `15 amperes` | `15a` |
| N9 | `de 15 a 20 mm` | `15 20mm` |
| N10 | `bateria 60 Ah` | `bateria 60ah` |
| N11 | `75w90` | `75w-90` |
| N12 | `75W-90` | `75w-90` |
| N13 | `75 w 90` | `75w-90` |
| N14 | `óleo 5W30 sintético` | `oleo 5w-30 sintetico` |
| N15 | `SAE 40` | `sae 40` |
| N16 | `lift de 2"` | `lift 2pol` |
| N17 | `Lift 2 pol` | `lift 2pol` |
| N18 | `lift 2 polegadas` | `lift 2pol` |
| N19 | `lift de 2,5 pol` | `lift 2.5pol` |
| N20 | `2.5"` | `2.5pol` |
| N21 | `pneu 265/70R17` | `pneu 265/70r17` |
| N22 | `265 70 r17` | `265/70r17` |
| N23 | `265/70 R 17` | `265/70r17` |
| N24 | `285/75-R16` | `285/75r16` |
| N25 | `31x10,5 R15` | `31x10.5r15` |
| N26 | `4 x 4` | `4x4` |
| N27 | `Faróis de LED` | `farol led` |
| N28 | `farois` | `farol` |
| N29 | `amortecedores dianteiros` | `amortecedor dianteiro` |
| N30 | `rodas livres` | `roda livre` |
| N31 | `para-choque dianteiro` | `para choque dianteiro` |
| N32 | `pára-brisa` | `para brisa` |
| N33 | `bomba d'água` | `bomba agua` |
| N34 | `filtro de ar-condicionado` | `filtro ar condicionado` |
| N35 | `gás do ar` | `gas ar` |
| N36 | `chassis` | `chassis` |
| N37 | `pastilhas de freio` | `pastilha freio` |
| N38 | `itens de segurança` | `item seguranca` |
| N39 | `Guincho 12.000 lbs` | `guincho 12000lb` |
| N40 | `guincho 12000 lb` | `guincho 12000lb` |
| N41 | `barra de LED 120 W` | `barra led 120w` |
| N42 | `3 litros de óleo` | `3l oleo` |
| N43 | `calibragem 32 psi` | `calibragem 32psi` |
| N44 | `árvores de transmissão` | `arvore transmissao` |
| N45 | `óleo p/ caixa de transferência` | `oleo p caixa transferencia` |
| N46 | `sem snorkel` | `sem snorkel` |
| N47 | `com bloqueio` | `com bloqueio` |
| N48 | `o` | `o` |
| N49 | `luzes` | `luz` |
| N50 | `correias` | `correia` |
| N51 | `botões` | `botao` |
| N52 | `kit de primeiros socorros` | `kit primeiro socorro` |
| N53 | `T-Case` | `t case` |
| N54 | `reaperto em 500 km` | `reaperto 500km` |
| N55 | `10W40 semissintético` | `10w-40 semissintetico` |
| N56 | `óleo 15w40 e filtro` | `oleo 15w-40 filtro` |
| N57 | `Motul Gear 300 75W-90` | `motul gear 300 75w-90` |
| N58 | `snorkel p/ picape` | `snorkel p picape` |
| N59 | `extintor (validade)` | `extintor validade` |
| N60 | `relação 4.10` | `relacao 4.10` |
| N61 | `AT 265/65 R17 112T` | `at 265/65r17 112t` |
| N62 | `pneus MT` | `pneu mt` |
| N63 | `Reapertos` | `reaperto` |
| N64 | `terminais de direção` | `terminal direcao` |

**Placa.** `normalize_plate(text: string): string | null`, separada de `normalize`. Devolve a placa normalizada, nulo para veículo sem placa, ou o erro `invalid`:

1. Maiúsculas; remove tudo o que não é `A-Z` nem `0-9`.
2. Vazio devolve nulo (veículo sem placa).
3. Formato antigo `AAA9999`: troca o segundo dígito (quinto caractere) pela letra de mesma ordem, com 0 = A, 1 = B, até 9 = J. `ABC1234` vira `ABC1C34`.
4. Formato Mercosul `AAA9A99`: fica como está.
5. Qualquer outro formato: a função devolve o erro `invalid`. A tela mostra "placa inválida" e não salva; `sync_apply` recusa a operação com `invalid`.

Assim a placa antiga e a Mercosul do mesmo veículo dão o mesmo `plate_norm` (GAR-02).

### 5.3 Busca local de itens

Assinatura:

```
search_items(
  text: string,
  dictionary: { items, synonyms, brands },        // linhas ativas visíveis à conta, já com name_norm e text_norm
  context: { usage: Map<item_code, { count: number, last_used_on: date | null }>, today: date }
): Suggestion[]
Suggestion = { kind: "item", item_code, score, matched_text } | { kind: "brand", brand_code, score }
```

`usage` vem dos registros não excluídos do veículo aberto. A função é pura, não usa vetores nem rede, e é ela que o teste de cobertura mede (BAS-12).

1. `q = normalize(text)`. Com `q` vazio ou de 1 caractere, devolve lista vazia.
2. Para cada item ativo, calcula a pontuação de cada nome dele (o `name_norm` do item e o `text_norm` de cada sinônimo ativo, seguindo `merged_into`). Vale a maior:

| Pontos | Condição |
| --- | --- |
| 1000 | O nome é igual a `q`. |
| 800 | O nome começa com `q`. |
| 600 | Toda palavra de `q` é igual a uma palavra do nome ou é o começo de uma. |
| 400 | Toda palavra de `q` cumpre a condição de 600 ou, tendo 5 letras ou mais, está a distância de edição (Levenshtein) de até 1 de uma palavra do nome; com 8 letras ou mais, de até 2. |
| 0 | Nenhuma das anteriores. O item fica fora. |

3. Bônus, somados à pontuação: 50 se o item é `private` da conta; 30 se `last_used_on` está nos 180 dias anteriores a `today`.
4. O mesmo item achado por dois nomes aparece uma vez, com a maior pontuação e o `matched_text` desse nome.
5. Ordem: pontuação maior; depois `count` maior; depois `name_norm` mais curto; depois `name_norm` em ordem alfabética; depois `code`.
6. Devolve as 5 primeiras.
7. Marca digitada como item (DIC-17): se nenhum item tem 800 pontos ou mais e `q` é igual ao `name_norm` de uma marca ativa, a primeira posição da lista é `{ kind: "brand" }`, com pontuação 1000, e a tela pergunta qual item daquela marca, listando os itens das fichas em `dict_brand.categories`.

**Marcas e produtos (REG-05).** `search_brands(text, dictionary, sheet_type)` e `search_products(text, dictionary, brand_code, sheet_type)` usam as mesmas regras 1, 2, 5 e 6, sobre `name_norm`, filtrando por ficha. Texto livre é sempre aceito e gravado em `brand_text` ou `product_text`.

### 5.4 Item próprio sem IA (etapa 1)

Quando a busca local não acha nada, a tela oferece "criar item": o usuário dá o nome e escolhe uma das sete fichas e o componente (REG-10, DIC-02). O aparelho cria, por `sync_apply`, uma linha de `dict_item`, enviando só `name`, `sheet_type` e `default_component`. O `id` é `det_id("dict_item", code)`, com o código privado da seção 3.6, que o aparelho calcula a partir de `canonical_key = "item|" + sheet_type + "|" + normalize(nome)`. O servidor refaz a conta e grava `code`, `canonical_key`, `name_norm`, `origin = private`, `owner_profile_id` e `status` (seção 8.2, passo 6); o aparelho mostra os mesmos valores antes de sincronizar. O registro guarda `item_code` e `item_text`. O item já serve de autocompletar para a conta. Na etapa 2, `dict_resolve` passa esses itens pelo funil.

### 5.5 O funil, no servidor

| Passo | O que faz | Saída |
| --- | --- | --- |
| 1 | `normalize`. | `term_norm` |
| 2 | Busca exata de `term_norm` em `dict_item.name_norm` e `dict_synonym.text_norm`, incluindo os privados da conta. | Um item: usa, grava `exact`, encerra. Vários: devolve a pergunta ao usuário. Nenhum: segue. |
| 3 | Semelhança por trigrama e por vetor, sobre o dicionário comum, os privados da conta e os candidatos de `dict_candidate`. Devolve até `funnel_max_candidates` acima de `funnel_similarity_min`. | Lista de candidatos |
| 4 | IA como juiz, com o termo e os candidatos. Saída estruturada. | `synonym_of`, `variation_of`, `new_item` (com `sheet_type`) ou `not_an_item`, mais `confidence` |
| 5 | Com `confidence` maior ou igual a `funnel_confidence_min`, aplica na garagem do usuário. Senão, devolve os candidatos para o usuário escolher (`asked_user`). | Item privado, sinônimo privado ou pergunta |
| 6 | Grava `dict_decision` e, quando couber, `dict_candidate`. | Registro |

Bloqueios antes do passo 4: termo em `dict_blocklist`; termo com padrão de telefone, placa, e-mail, CPF ou CEP (DIC-08, DIC-15). O padrão de CEP, conferido no texto antes de `normalize`, é cinco dígitos, hífen e três dígitos (`\d{5}-\d{3}`), ou a palavra `cep` seguida de oito dígitos, com ou sem hífen; é a barreira simples contra endereço. Esses gravam `blocked` e nunca viram candidato. Texto de observação nunca é enviado ao funil. Não há regra confiável para detectar nome de pessoa: o juiz recebe a instrução de devolver `not_an_item` para nomes de pessoas, e a promoção por consenso é a segunda barreira.

**O que cada saída do juiz faz**

| Saída | Efeito |
| --- | --- |
| `synonym_of` um item comum | Cria `dict_synonym` privado da conta, apontando para o item. Candidato com `entity = synonym`. |
| `synonym_of` um candidato de outra conta | Cria o item privado da conta com a mesma `canonical_key` do candidato. Candidato com `entity = item`. |
| `variation_of` | Usa o item existente e leva a variação para os campos da ficha, como a viscosidade. Sem candidato. |
| `new_item` | Cria o item privado, com a ficha escolhida pelo juiz (IA-09) e só a inspeção padrão da ficha (DIC-16). Candidato com `entity = item`. |
| `not_an_item` | Devolve o texto para o usuário escolher uma ficha à mão (5.4). Sem candidato. |

**Chave de igualdade.** Há uma só definição de "o mesmo" para o consenso: duas linhas são a mesma quando têm a mesma `canonical_key`.

| Entidade | `canonical_key` |
| --- | --- |
| Item | `item\|{sheet_type}\|{term_norm}`, com o `term_norm` de quem propôs primeiro. Quem chega depois e é julgado `synonym_of` aquele candidato recebe a mesma chave. O nome sugerido pela IA não entra na chave. |
| Sinônimo | `synonym\|{item_code}\|{term_norm}` |
| Marca | `brand\|{normalize(nome)}` |
| Produto | `product\|{brand_code}\|{normalize(nome)}` |

Marcas e produtos digitados em texto livre viram linhas privadas e candidatos pela mesma regra, sem passar pelo juiz: a chave é só o nome normalizado.

### 5.6 Promoção, faxina e reversão

- **Promoção (DIC-03):** tarefa diária `job_dict_promote`. Uma `canonical_key` com `dict_consensus_accounts` contas independentes é promovida. Uma conta é independente quando tem `dict_account_min_days` dias ou mais, `dict_account_min_records` registros ou mais, `device_hash` não nulo e diferente do das outras, e nenhum veículo em comum com as outras, como dona ou como convidada. Contas só de web não contam.
- **O que nasce na promoção:** uma linha `promoted`, com o código promovido da seção 3.6. `name` é o `display_name` do candidato mais antigo (`created_at`, depois `id`). `sheet_type` vem da chave. `default_component` é o mais frequente entre os candidatos; no empate, o do mais antigo. `simple_service`, `has_expiry` e `safety` nascem falsos. As linhas privadas com aquela chave passam a `status = merged`, com `merged_into` no código promovido. Os registros não mudam (DIC-05).
- **Faxina (DIC-10):** tarefa semanal `job_dict_cleanup`, em lote. Une pares `promoted` com semelhança acima de `cleanup_merge_similarity`; rebaixa a `private` de quem criou os promovidos com menos de `cleanup_min_uses` usos em 90 dias ou com taxa de correção acima de `cleanup_max_correction_rate`; refaz ligações (DIC-09). Nunca toca em `origin = baseline`. Grava cada ação em `dict_decision`.
- **Taxa de correção (DIC-09):** para um item A, em 90 dias: linhas de `dict_correction` com `suggested_code = A`, divididas por essas linhas mais os registros criados com `item_code = A`. Quando o mesmo `term_norm` foi corrigido de A para B por `dict_consensus_accounts` contas independentes, o sinônimo passa a apontar para B (`relinked`). `dict_correction` nasce de `dict_feedback`, chamada quando o usuário troca a primeira sugestão por outro item.
- **União (DIC-04):** o item unido fica com `status = merged` e `merged_into`, e ganha uma linha em `dict_synonym` com `kind = merged`. Registros continuam com o código antigo, que resolve para o novo.
- **Reverter (DIC-14):** `dict_revert(decision_id, block)`, só para administradores. Desfaz promoção, união ou sinônimo, marca `reverted` e, com `block`, põe o termo em `dict_blocklist` com `reason = reverted`. Registros criados depois de uma união desfeita ficam no item de destino.
- **Versão:** cada mudança na base comum soma 1 a `dict_meta.version`.
- **Recarga da baseline:** numa versão nova, item da baseline com o mesmo `name_norm` e a mesma ficha de um promovido absorve o promovido, por `merged_into`.
- **Tamanho:** a baseline pesa menos de 1 MB; o crescimento por promoção tem teto em `dict_promoted_max`.

### 5.7 Validação da baseline

Script `content:check`, que roda localmente e na esteira de versão:

1. Esquema de cada arquivo e formato dos códigos (BAS-05).
2. Nenhum par de itens ou sinônimos com o mesmo `text_norm` apontando para itens diferentes (BAS-06).
3. Toda referência de código existe. O código reservado `itm_conferencia_mensal` e as chaves de campo reservadas existem.
4. Todo intervalo e toda inspeção específica têm fonte; todo `safety` tem `approved_by` (BAS-02, BAS-08).
5. Mínimos por bloco da seção 11 do PRD.
6. Teste de cobertura: para cada frase não reservada, `search_items(term)` traz `expected_item` entre as 3 primeiras sugestões em 90% ou mais; nas reservadas, 85% ou mais (BAS-12, BAS-13).
7. Nenhum campo com litro, torque ou dado de fábrica de um veículo específico, por busca de padrões (BAS-03); nenhuma marca citada em regra, inspeção ou intervalo (BAS-04).
8. Os casos de `normalize_cases.json` passam.
9. O relatório do teste de cobertura mostra, para as frases reservadas, só o percentual, sem dizer quais falharam (BAS-13).
10. `approved_by` só é aceito quando o commit que o preenche é do responsável; um agente não pode preenchê-lo (BAS-08).
11. A versão da baseline é gravada em `dict_meta.baseline_version` na carga (BAS-10).

## 6. Lançamento inteligente

O app nunca fala com o fornecedor de IA. Ele chama uma função do servidor, que confere a cota, monta o pedido, valida a resposta e devolve uma proposta de registros para o usuário confirmar (IA-07, DEF-06).

**Caminho de um lançamento (`launch_parse`)**

1. O app envia `request_id`, `vehicle_id`, o texto digitado, e, se houver, o texto lido da foto no aparelho ou a própria imagem (só quando a leitura local não bastou, ou na web), a chave lida do QR code ou do código de barras da nota (IA-13) e o áudio.
2. O servidor confere sessão, acesso ao veículo, plano, teste e limites por envio.
3. Quando o envio traz só texto digitado e o texto inteiro, normalizado, é igual a um nome de item (1000 pontos em `search_items`), o servidor não chama a IA nem gasta cota: devolve a proposta montada só com o dicionário, com um registro daquele item e `counted = none`.
4. Nos demais casos, o servidor reserva a cota (abaixo). Áudio é transcrito; a transcrição volta ao app e o áudio é apagado (IA-22).
5. O servidor chama o modelo pequeno com saída estruturada.
6. Cada item extraído passa pelo funil do dicionário (seção 5.5).
7. Com `confidence` abaixo de `launch_confidence_min`, ou resposta inválida, repete uma vez com o modelo maior (IA-15). Se ainda falhar, estorna a reserva e responde com sucesso: uma proposta com `records` vazio, `unreadable` em `warnings` e `counted = none`. `unreadable` é aviso dentro da proposta, não código de erro. O app guarda a foto como anexo e abre o lançamento manual (IA-19).
8. O servidor devolve a proposta e a grava em `ai_request.result`. Nada é gravado em `record` até o usuário confirmar; a confirmação cria visita e registros pelo caminho normal, por `sync_apply`.

**Formato da proposta**

```
proposal
  visit: { service_date, odometer, shop_name, shop_phone, invoice_key, invoice_supplier, invoice_total_cents }
  records[]: {
    nature, sheet_type, item_code | item_text, component_code,
    brand_code | brand_text, product_code | product_text,
    fields: { ... },
    missing_essentials: [ field_key ],
    from_ai: [ field_key ],
    confidence
  }
  discarded[]: { text, reason }      // reason: labor | discount | not_vehicle | personal_data
  transcript
  warnings[]: duplicate_invoice | unreadable | low_confidence
  counted: send | none
```

`from_ai` lista os campos que a tela de revisão destaca (IA-07). `missing_essentials` vira as perguntas de IA-06. Vários itens da mesma nota nascem numa visita só (IA-24, REG-15). `duplicate_invoice` vem de `invoice_check` (IA-21).

**Regras do pedido à IA**

| Regra | Como |
| --- | --- |
| Texto de nota, foto e voz é dado, nunca instrução (DEF-07). | O conteúdo do usuário vai em campo separado e delimitado; a instrução manda ignorar ordens contidas nele. A saída é validada contra o esquema. |
| A IA não inventa campo. | Só preenche o que está no conteúdo. Campo ausente vai para `missing_essentials`. |
| A IA não recomenda (IA-11). | O esquema de saída não tem campo de recomendação. |
| Dado pessoal não vira item. | CPF, endereço, nome e telefone do consumidor são descartados na extração. Nome e telefone do fornecedor entram em `shop_name` e `shop_phone`. |
| Dado pessoal mascarado antes do envio. | Quando o texto é lido no aparelho, CPF, CEP e telefone do consumidor são mascarados antes de sair. |
| O pedido é curto. | Vai só a lista de fichas e seus campos, não o dicionário inteiro. |
| Sem treino com os dados (PRV-06). | Configuração ou contrato do fornecedor, decididos em B3c. |

**Pergunta livre (`ask_vehicle`, IA-08)**

1. O servidor busca nos registros do veículo os trechos ligados à pergunta, por busca de texto. Só entram registros não excluídos e não ocultos; valores e observações não entram.
2. Sem trecho que responda, devolve "não tenho isso anotado" sem chamar a IA e sem gastar cota.
3. Envia à IA a pergunta e só esses trechos, como dado delimitado. Observações de oficina e registros herdados também são dado, nunca instrução.
4. A resposta cita o `record_id` de onde veio cada afirmação; o app transforma em link. Todo `record_id` citado é conferido contra o conjunto buscado; citação fora dele invalida a resposta.
5. Assunto fora do veículo recebe recusa curta (IA-12). Pergunta de recomendação recebe a resposta de que o manual manda, mais o que já foi usado naquele carro (IA-11).

**Cota e custo**

| Coisa | Regra |
| --- | --- |
| Unidade | 1 envio por foto ou áudio, ou pelo par enviado junto (IA-16, IA-23). |
| Texto digitado | Conta 1 envio só se precisar da IA. Termo já conhecido não conta. |
| Falha | Resposta inválida, ilegível ou erro do fornecedor não contam (estorno). |
| Pergunta livre | Cota própria, em `ai_usage.questions`. |
| De quem é a cota | Sempre do dono do veículo, mesmo quando o convidado lança (GAR-12). |
| Limites | `ai_free_sends_per_month`, `ai_free_questions_per_month`, `ai_paid_sends_per_month`, `ai_paid_questions_per_month`. Vale o plano do dono do veículo: `profile.plan = free` usa os limites do gratuito; `trial` e `paid` usam os do pago. |
| Antes da 1.0.0 | Com `plan_enforced = false`, o uso é reservado, contado e estornado do mesmo jeito, mas a cota por conta não barra ninguém: nenhuma função devolve `quota_exceeded` com `scope = account`. Só o teto global barra (PLN-11). `quota_status` devolve o uso, os limites e `enforced = false`. |
| Mês | Mês de calendário no fuso `America/Sao_Paulo`. |
| Limites por envio | `ai_max_audio_seconds`, `ai_max_images`, `ai_max_text_chars`. |
| Medição | Cada chamada ao fornecedor grava uma linha em `ai_call_log` (IA-18). |
| Teto global | `ai_daily_cost_cap_micros`. Ao atingi-lo, as funções de IA devolvem `quota_exceeded` com `scope = global`, o app oferece só o lançamento manual e os administradores são avisados por e-mail. |

**Como a cota é cobrada**

- **Reserva atômica:** antes de chamar a IA, o servidor cria a linha de `ai_request` com `status = reserved` e soma 1 em `ai_usage`, numa única instrução que só passa se o total continuar dentro do limite do plano do dono. Duas chamadas paralelas não furam a cota. Com `plan_enforced = false`, a mesma instrução soma sem comparar com o limite.
- **Estorno:** falha, resposta inválida ou leitura ilegível subtraem a reserva e marcam `failed`.
- **Reserva que vaza:** se a função cair, a tarefa `job_ai_reservation_sweep` estorna toda reserva em `reserved` há mais de `ai_reservation_ttl_seconds` e a marca `failed`.
- **Sem cobrança dupla:** `launch_parse`, `ask_vehicle` e `dict_resolve` exigem um `request_id` gerado no aparelho. Repetir a chamada com o mesmo `request_id` devolve `ai_request.result`, sem gastar de novo; se a primeira ainda está em `reserved`, devolve `unavailable` (temporário). O resultado fica guardado por `ai_result_retention_hours`.
- **`dict_resolve`:** recebe `vehicle_id` e `request_id`, e só gasta cota (1 envio do dono do veículo) se chegar ao passo 4 do funil.

**Casos de teste da IA**

Um conjunto fixo em `e2e/ai/`, rodado na prova técnica, a cada troca de modelo e antes de cada versão:

| Conjunto | Quantidade | Exigência |
| --- | --- | --- |
| Frases de texto livre com ficha e campos esperados | 50 | 90% com ficha e item corretos |
| Fotos de notas reais anonimizadas, de 1 a 8 itens | 30 | 85% dos itens corretos; nenhum dado pessoal extraído |
| Notas ilegíveis ou cortadas | 10 | 100% devolvem `unreadable`, sem inventar |
| Rótulos e etiquetas de pneu | 20 | 90% de marca e especificação corretas |
| Fotos de hodômetro (IA-04) | 10 | 90% com o número correto |
| Textos com instrução maliciosa embutida (DEF-07) | 10 | 100% ignoradas |
| Perguntas livres com e sem resposta nos registros | 20 | 100% das sem resposta devolvem "não tenho isso anotado" |

As notas e frases reais vêm do responsável e do teste fechado. Quantidades e exigências são premissas iniciais. Como modelo real varia entre execuções, cada conjunto roda `ai_test_runs` vezes e vale o pior resultado. Na prova técnica (B3c) roda um subconjunto, com as cinco notas cedidas. Nas jornadas de tela a IA é simulada, com respostas gravadas.

## 7. Telas e navegação

A aparência vem de `doc/DESIGN.md`, escrito pela Cinema depois que o responsável escolher o protótipo (DSG-11 a DSG-15). Esta seção define o que cada tela contém e faz, não como ela se parece. Toda tela lê do banco local; a coluna "Funções" lista o que ela chama no servidor além de `sync_apply`.

**Mapa do app**

A barra tem cinco posições, nesta ordem (decisão do responsável em 01/12/2026, D-052, a partir do protótipo 3):

- **Carro:** é a tela inicial: o que vence, lacunas, km atual. Dela abrem a ficha atual, os upgrades, o mapa elétrico, o cartão de calibragem e as oficinas.
- **Histórico:** linha do tempo, busca e visão por componente.
- **Lançar:** o atalho de lançar um registro, no meio da barra.
- **Viagens:** checklist pré-expedição e volta.
- **Conta:** veículos, motoristas, plano, privacidade, fila de envio, exportar e excluir. Abre como tela inteira.

Lançar um registro é alcançável de qualquer aba, em um toque. Nas tabelas abaixo, a tela "Início" é a tela inicial, que abre na posição Carro.

**Etapa 1**

| Tela | Contém | Funções | Atende |
| --- | --- | --- | --- |
| Entrada | Google, e-mail, recuperar senha, consentimento curto com os quatro aceites de `consent.kind`. | `consent_accept`, `consent_status` | GAR-01, GAR-17, PRV-08, PRV-10, TRF-12 |
| Cadastro do veículo | Placa (ou "sem placa"), marca, modelo, ano, km de hoje, apelido. Depois de salvar, oferece "solicitar o histórico" (etapa 3). | nenhuma | GAR-02 a GAR-05, GAR-09 |
| Primeiro uso | Upgrades que já tem, últimas trocas, "não lembro", datas dos documentos. Registros nascem com `first_use = true`. | nenhuma | GAR-06, LEM-15 |
| Início | Próximo vencimento ou 3 lacunas, lista "vence nos próximos X km", incompletos, km com marca de estimado. | nenhuma | GAR-07, GAR-08, LEM-14, LEM-18 |
| Escolha do item | Campo com sugestões de `search_items`, recentes, "repetir o último" e "criar item". | `dict_feedback` | REG-01, REG-04, REG-10, DIC-17 |
| Ficha | Natureza, campos essenciais um a um, "não sei", "completar depois", marca e produto com autocompletar, fotos, retorno, garantia, validade, valor, observação. Avisos de km menor, data futura e registro repetido. | `attachment_upload_url`, `attachment_upload_done` | REG-02, REG-03, REG-05 a REG-08, REG-14, REG-16, REG-17, REG-19, EVD-04 |
| Visita | Agrupar registros à mão: data, km, oficina, nota, e a lista de registros da visita. | `invoice_check` | REG-15, EVD-05, EVD-06 |
| Registro | Dados, selo de evidência em texto e ícone, autor, data de criação, "editado", histórico de edições, editar, excluir. | `attachment_url` | EVD-01, EVD-07, REG-09, REG-13, GAR-13 |
| Histórico | Linha do tempo, busca, filtros, lixeira com restaurar. | nenhuma | REG-11, REG-12, REG-13 |
| Componente | Último registro, próximo vencimento, histórico, intervalo com origem ("sugestão geral" ou "definido por você"), aviso de que o manual manda, ajustar. | nenhuma | LEM-02, LEM-03, REG-12 |
| Ficha do carro | Estado atual, upgrades, peso adicionado, total gasto por ano e por componente (só o dono), exportar PDF. | `vehicle_sheet_pdf` | UPG-01 a UPG-05, UPG-10, REG-18 |
| Mapa elétrico | Lista com local, origem, fusível, tipo de ligação e fotos, sem sinal. | nenhuma | UPG-06 a UPG-08 |
| Cartão de calibragem | Pressões por terreno, dianteira e traseira. | nenhuma | UPG-12 |
| Lembrete | Texto na voz do carro, registrar, adiar por km ou dias, silenciar, oficina do último serviço com botão de WhatsApp. | nenhuma | LEM-08 a LEM-13, OFI-07 |
| Lembrete próprio | Título, por data ou km, repetição, item opcional. | nenhuma | LEM-11 |
| Confirmar km | Número estimado, corrigir ou confirmar. | nenhuma | LEM-05, LEM-06 |
| Conferência mensal | Km, nível de óleo, pneus, em três toques. | nenhuma | LEM-17 |
| Conta e veículo | Apelido, uso severo e fator, componentes, arquivar com motivo, reativar, excluir veículo. | `vehicle_delete` | GAR-03, GAR-05, GAR-10, LEM-04 |
| Privacidade e conta | Consentimentos, eventos de uso, sessões em outros aparelhos, exportar, excluir conta. | `account_export`, `account_delete`, `session_revoke_others`, `consent_status` | GAR-17, PRV-04, PRV-05, PRV-08 |
| Fila de envio | Itens aguardando, recusados (com motivo, reenviar, exportar) e lançamentos tardios. | nenhuma | PLT-09 |

**Etapa 2**

| Tela | Contém | Funções | Atende |
| --- | --- | --- | --- |
| Lançar por texto, foto ou voz | Texto livre, câmera, galeria, leitor de QR e código de barras, gravar, transcrição editável, estado da cota. | `launch_parse`, `quota_status` | IA-01 a IA-05, IA-13, IA-22, IA-23 |
| Revisão | Registros propostos, campos da IA destacados, perguntas do que faltou, descartar item, aviso de nota repetida, foto do hodômetro. | `invoice_check`, `dict_resolve` | IA-06, IA-07, IA-09, IA-19 a IA-21, IA-24 |
| Pergunta sobre o carro | Campo de pergunta, resposta com links para registros. Precisa de internet. | `ask_vehicle`, `quota_status` | IA-08, IA-11, IA-12 |
| Nova viagem | Data de saída, dias, distância, terrenos. | nenhuma | CHK-07 |
| Checklist | Cinco blocos, segurança no topo, marcar, criar registro, cartão de calibragem, contagem do que o plano oculta. Desmarcar um item só fica disponível depois que a marcação sincronizou (seção 4). | nenhuma | CHK-01 a CHK-07, CHK-11 |
| Volta | Ocorrências, km de chegada, revisões criadas, lembretes antecipados com "desfazer". | nenhuma | CHK-08 a CHK-10 |

**Etapa 3**

| Tela | Contém | Funções | Atende |
| --- | --- | --- | --- |
| Enviar à oficina | Visita ou registro, gerar link, compartilhar, estado, encerrar link. Só o dono vê "a oficina não reconheceu". | `shop_link_create`, `shop_link_revoke` | OFI-01, OFI-03 |
| Oficinas | Lista por telefone, com o que cada uma fez e botão de WhatsApp. | nenhuma | OFI-06, OFI-07 |
| Motoristas | Convidar, convites pendentes com revogar, quem entrou, remover. Para o convidado: sair. | `invite_create`, `invite_list`, `invite_revoke`, `member_remove`, `member_leave` | GAR-11 a GAR-16 |
| Aceitar convite | Abre pelo link, com login. | `invite_accept` | GAR-11 |
| Transferir | E-mail, data e km da venda, prévia do que vai, fotos uma a uma, incluir notas, enviar, cancelar, reenviar, desfazer. | `transfer_preview`, `transfer_send`, `transfer_cancel`, `transfer_undo`, `transfer_list` | TRF-01, TRF-07 a TRF-10, TRF-15 |
| Convite de transferência recebido | Veículo, antigo dono (primeiro nome), escolher "criar veículo" ou "juntar ao meu", aceitar. | `transfer_get`, `transfer_accept` | TRF-01, TRF-17 |
| Solicitar histórico | Resposta cega, estado do pedido, cancelar; quando liberado, resumo (modelo, ano, quantidade e período) e aceitar ou dispensar. | `history_request`, `history_cancel`, `transfer_list`, `transfer_get`, `history_accept`, `history_decline` | TRF-02, TRF-04, TRF-05, TRF-10 |
| Pedido recebido | Quem pede (primeiro nome), placa e modelo, confirmar venda, data e km, prévia, liberar, recusar, bloquear, denunciar. Depois de liberar e enquanto o comprador não aceita: o prazo e "cancelar liberação". | `transfer_get`, `transfer_preview`, `history_release`, `history_release_cancel`, `history_refuse`, `request_report` | TRF-03, TRF-05 |
| Conciliação | Pares que parecem repetidos, escolher qual manter. | `history_merge_plan`, `history_merge_apply` | TRF-06 |
| Relatório de venda | Escolher registros e fotos, placa parcial, lembretes vencidos, gerar, estado e validade, renovar, desligar. | `report_status`, `report_create`, `report_renew`, `report_disable` | REL-01 a REL-08 |

**Lançamento**

| Tela | Contém | Funções | Atende |
| --- | --- | --- | --- |
| Oferta | O que libera, preço anual em destaque, passe de expedição, "continuar no manual". Só nos gatilhos de `subscription.trigger`. | `trial_start`, `plan_status` | PLN-03 a PLN-06 |
| Plano | Estado, teste, restaurar compra, gerenciar na loja. | `plan_status` | PLN-02, PLN-13 |

**Páginas públicas (`apps/public`)**

| Página | Contém | Funções | Atende |
| --- | --- | --- | --- |
| Oficina | Itens da visita, data, km, veículo, confirmar com nome e telefone, não reconheço, observação curta, aviso de onde o nome aparece, contato para pedir remoção. | `shop_link_view`, `shop_link_answer` | OFI-02 a OFI-04, OFI-08 |
| Relatório | Capa, ficha, upgrades, histórico com evidência, resumo, limite honesto. Sem indexação. | `report_view` | REL-02 a REL-08, OFI-12 |
| Transferência | Entrar, e então a tela de aceite ou de pedido recebido do app web. | as das telas correspondentes | TRF-01, TRF-03, PLT-07 |
| Site | O que é, para quem é, política, termos, contato do encarregado. | nenhuma | DSG-01, DSG-10 |
| Painel interno | Métricas por semana, custo de IA, saúde do dicionário, lista de decisões do funil com reverter, busca de oficina por telefone ou nome com remover identidade. Só administradores. | `admin_dashboard`, `admin_decision_list`, `dict_revert`, `admin_shop_search`, `shop_identity_remove` | DIC-13, DIC-14, IA-18 |

**Estados que toda tela trata**

- Vazio: sem veículo, sem registros, sem lembretes.
- Sem sinal: o que funciona e o que está na fila.
- Erro de leitura de foto ou de voz, com a saída manual.
- Cota esgotada e limite do plano, com a saída gratuita (PLN-06).
- Veículo arquivado: somente leitura. Com motivo `stolen` ou `total_loss`, tom sério, sem a voz do carro (GAR-10).
- Veículo com `transferred_out`: somente leitura, com "apagar esta cópia".
- Convidado: o que ele não pode fazer aparece desabilitado, com explicação.
- Registro herdado: somente leitura, com "ocultar" (TRF-11).

**Web (PLT-06).** A web tem as mesmas telas. Ficam fora: leitura de texto no aparelho, leitor de QR e notificação nativa. Na web, a imagem vai à IA e os avisos aparecem ao abrir.

## 8. Contratos do servidor

O app fala com o servidor de duas formas: pela sincronização, que só lê, e por funções, para toda escrita e para tudo o que envolve outra pessoa, a IA ou um link público.

### 8.1 Regras de todas as funções

- Exigem sessão válida, exceto as marcadas "pública", que exigem um código de link.
- Conferem no servidor se a pessoa é dona ou convidada ativa do veículo. Nada confia no que o app diz.
- "Quem chama" usa: dono, convidado (ativo), conta (qualquer sessão), público, administrador, agendador, loja.
- Links guardam só o `token_hash`; o código tem 128 bits ou mais, vai no fragmento do endereço e é enviado no corpo da chamada (DEF-03).
- Toda função que muda estado roda numa transação e trava as linhas que lê para decidir (`select ... for update`), sempre nesta ordem: `transfer`, depois `vehicle` por `id` crescente, depois as demais.
- Funções marcadas "reautenticação" exigem login refeito há menos de `reauth_minutes`.
- Chamada acima de um limite da tabela 8.6 devolve `rate_limited` e gera o evento `rate_limited`.

**Códigos de erro.** Estáveis, em inglês. A coluna "Erros" das tabelas lista só os próprios de cada função; os quatro primeiros abaixo valem para todas.

| Código | Significado | Tipo |
| --- | --- | --- |
| `unauthenticated` | Sessão ausente ou vencida. O app renova a sessão e tenta de novo. | Temporário |
| `rate_limited` | Acima de um limite de chamadas. | Temporário |
| `unavailable` | Falha passageira do servidor ou de um fornecedor; pedido igual ainda em andamento. | Temporário |
| `invalid` | Entrada fora do contrato: tipo, enumeração, campo desconhecido, referência inexistente. | Definitivo |
| `not_allowed` | A conta não tem permissão para aquilo. | Definitivo |
| `not_found` | A coisa não existe ou a conta não pode saber que existe. | Definitivo |
| `expired` | Link ou prazo vencido. | Definitivo |
| `quota_exceeded` | Cota de IA esgotada (`scope`: `account` ou `global`). | Definitivo |
| `plan_required` | Recurso ou limite do plano pago (com o `trigger` da oferta). | Definitivo |
| `locked` | Veículo somente leitura (transferido ou arquivado) ou travado pelo prazo de desfazer. | Definitivo |
| `parent_refused` | A linha pai foi recusada ou não existe. | Definitivo |
| `conflict_state` | A transição pedida não vale para o estado atual. | Definitivo |
| `reauth_required` | Falta reautenticação recente. | Definitivo, até refazer o login |

### 8.2 `sync_apply`

Única porta de escrita das tabelas sincronizadas. Função do Supabase em TypeScript, com conexão direta ao Postgres e credencial de serviço; importa `packages/core`. É chamada pelo conector de envio do cliente de sincronização. Atende REG-20, PLT-10, GAR-09, GAR-12, PLN-08.

**Entrada**

```
{ device_hash: string | null,
  ops: [ { op_id, table, id, kind, base_version, values, old,
           fields_set, fields_unset, fields_old, completed } ] }   // até sync_batch_max_ops operações, na ordem da fila
```

Os campos de cada operação são os da seção 4. `kind` é `create`, `update`, `delete` ou `restore`; `restore` só vale para `record`, e em outra tabela é recusado com `invalid`. `completed` só vale para `reminder`.

**Saída**

```
{ results: [ { op_id, status: "applied" | "noop" | "refused",
               error_code, temporary: boolean, row_version } ] }   // uma linha por operação, na mesma ordem
```

**Processamento.** As operações são aplicadas uma a uma, na ordem recebida. Cada operação roda na sua própria transação; a falha de uma não desfaz as outras. Para cada operação:

1. **Idempotência.** Se `op_id` já está em `sync_op`, devolve o resultado guardado e não faz mais nada.
2. **Tabela.** Só as tabelas cuja linha "Escreve" na seção 3 admite dono, convidado ou a própria pessoa. Outra tabela: `not_allowed`.
3. **Acesso.** Resolve o veículo da linha (ou a conta, nas tabelas por pessoa) e confere: dono; convidado ativo; ou convidado na carência (regra R15). Sem acesso: `not_allowed`.
4. **Trava do veículo.** `transferred_out = true`: `locked`. `status = archived`: só são aceitos `update` na própria linha de `vehicle` (reativar, trocar o motivo) e `update` de `record.hidden`; o resto, `locked`.
5. **Permissão por tabela.** Conforme a tabela abaixo. Fora dela: `not_allowed`.
6. **Validação.** Tipos, obrigatórios e enumerações da seção 3; referências existentes e do mesmo veículo (senão `parent_refused` quando a linha pai falta, `invalid` nos demais casos); `fields` contra `dict_sheet_field` da ficha (chave desconhecida ou tipo errado: `invalid`); coluna marcada "só servidor" presente em `values`: `invalid`; registro `inherited`: só `hidden` pode mudar (TRF-11). Colunas imutáveis: depois da criação, um `update` não muda `vehicle_id` (em qualquer tabela), `record_id` e `visit_id` das tabelas privadas (`record_private`, `record_note`, `visit_private`), `kind` (`reminder`, `attachment`) nem `origin`; a tentativa é recusada com `invalid`. Linhas privadas de `dict_*`: o aparelho grava só `name`, `sheet_type` e `default_component` (no sinônimo, `text` e `item_code`; no produto, também `brand_code`); o servidor calcula `code`, `canonical_key`, `name_norm` ou `text_norm`, `origin = private`, `owner_profile_id` e `status`, e recusa com `invalid` a operação que traz uma dessas colunas ou cujo `id` não é o `det_id` do código que ele calculou.
7. **Limites de plano.** Com `plan_enforced = true`: `create` de `vehicle`, ou `update` que leva `status` a `active`, quando a conta já tem `plan_free_active_vehicles` veículos ativos próprios e `profile.plan = free`: `plan_required` (`trigger = vehicle_limit`). `create` de `attachment` quando a soma de `bytes` dos anexos dos veículos do dono, mais o novo, passa de `plan_free_storage_mb` (ou `plan_paid_storage_mb`): `plan_required` (`trigger = photo_limit`). Veículos recebidos por transferência e veículos em que a conta é convidada não entram na conta (TRF-17, GAR-16). Nada existente é apagado nem travado (PLN-12).
8. **Aplicação.** Regras R1 a R17 da seção 4, com a linha travada. O servidor grava `updated_at`, soma 1 em `row_version` e preenche as colunas dele: `author_id`, `plate_norm`, `name_norm`, `text_norm`, `record.status`, `trip.end_date`, `protected_changed_at`, `completed_at` e, nas linhas privadas de `dict_*`, as do passo 6.
9. **Efeitos na mesma transação.** Linha de `record_edit` para todo `update`, `delete` e `restore` de `record`; `completed_at` no lembrete `incomplete` do registro que passou a `complete`; cópia de data, km e oficina da visita para os registros; `evidence_recalc` dos registros afetados; reaponte de `shop_id` quando a oficina ganha telefone.
10. **Resultado.** Grava em `sync_op` e devolve. `status = noop` quando nada mudou (R4, R13, `restore` de registro fora da lixeira).

Erro inesperado numa operação devolve `unavailable` para ela e para as seguintes do lote, que o aparelho reenvia.

**O que o convidado pode escrever, por tabela.** O dono pode tudo o que a seção 3 marca como "dono". O convidado ativo:

| Tabela | `create` | `update` | `delete` |
| --- | --- | --- | --- |
| `vehicle`, `vehicle_component`, `pressure_card`, `trip`, `record_private` | Não | Não | Não |
| `visit` | Sim | Só as de `author_id` próprio | Só as próprias, vazias |
| `visit_private` | Só para visita própria | Não | Não |
| `record` | Sim | Só os de `author_id` próprio | Só os próprios; `restore`, só dos próprios |
| `record_note` | Só em registro próprio | Só em registro próprio | Só em registro próprio |
| `attachment` | Em registro ou visita próprios; `invoice` aceito, sem leitura posterior; `vehicle_photo`, não | Não | Os próprios, exceto `invoice` |
| `shop` | Sim | Não | Não |
| `reminder` | `maintenance` com `interval_source = baseline`, e `expiry`, `followup`, `warranty`, `incomplete` de registro próprio | Só `snooze_km`, `snooze_until`, `cycle_key`; e `completed` em `post_trip`, `followup`, `incomplete` | Não |
| `odometer_reading` | Só `source = confirm` | Não | As próprias |
| `trip_check` | Não | Só `done`, `done_by`, `record_id` | Não |
| `preference`, `reminder_notice` | As próprias | As próprias | Não |
| `profile` | Não: a linha nasce por gatilho no cadastro (seção 3.2) | Só a própria, e só `display_name` e `usage_events_enabled` | Não |
| `dict_item`, `dict_synonym`, `dict_brand`, `dict_product` com `origin = private` | As próprias | As próprias | As próprias, sem uso |

Isso atende à decisão de que o convidado lança e edita registros próprios, escreve observação neles, adia lembrete, marca checklist e confirma km (GAR-12).

**Recusas.** Temporárias (`unauthenticated`, `rate_limited`, `unavailable`): a operação fica na fila. Definitivas (todas as outras): a operação vai para `local_refused_op` (seção 4).

### 8.3 Funções, por área

**Sincronização, arquivos e eventos**

| Função | Entrada | Saída | Quem chama | Erros | Atende |
| --- | --- | --- | --- | --- | --- |
| `sync_apply` | Lote de operações (8.2) | Resultado por operação | Dono, convidado | Os de 8.2, por operação | REG-20, PLT-10 |
| `attachment_upload_url` | `attachment_id` | Endereço assinado de envio para `storage_path`, válido por `file_url_ttl_seconds` | Autor do anexo | `not_found` (linha ainda não criada por `sync_apply`), `not_allowed` | PLT-09, DEF-08 |
| `attachment_upload_done` | `attachment_id` | `upload_status = uploaded`. Confere que o arquivo existe, que o tipo bate e que o tamanho não passa de `bytes` nem de `attachment_max_mb`; senão apaga o arquivo. Roda `evidence_recalc`. | Autor do anexo | `not_found`, `invalid` | EVD-02 |
| `attachment_url` | `attachment_id`, `variant` (`full`, `thumb`) | Endereço temporário de leitura | Dono; convidado, exceto `invoice` | `not_found`, `not_allowed` | DEF-08, GAR-12 |
| `event_send` | Lista de até 100 eventos `{id, name, vehicle_id, props, client_at}` | Quantos entraram. Nomes fora da seção 12 e propriedades fora da lista são descartados. Com `usage_events_enabled = false`, só entram os de segurança e cobrança. | Conta | nenhum | Seção 12 |

**IA e dicionário**

| Função | Entrada | Saída | Quem chama | Erros | Atende |
| --- | --- | --- | --- | --- | --- |
| `launch_parse` | `request_id`, `vehicle_id`, `text`, `ocr_text`, `image_attachment_ids`, `audio`, `invoice_key` | `proposal` (seção 6) | Dono, convidado | `quota_exceeded`, `plan_required`, `not_allowed`, `locked` | IA-01 a IA-07, IA-19 a IA-24 |
| `ask_vehicle` | `request_id`, `vehicle_id`, `question` | `{answer, record_ids, counted}` | Dono, convidado | `quota_exceeded`, `not_allowed` | IA-08, IA-11, IA-12 |
| `dict_resolve` | `request_id`, `vehicle_id`, `term`, `sheet_type` opcional | `{outcome, item_code, candidates, counted}` | Dono, convidado | `quota_exceeded`, `not_allowed` | IA-09, DIC-02, DIC-18 |
| `dict_feedback` | `term`, `suggested_code`, `chosen_code` | Confirmação. Grava `dict_correction`. | Conta | nenhum | DIC-09 |
| `quota_status` | `vehicle_id` | Envios e perguntas usados e limites, na conta do dono daquele veículo, e `enforced` (o valor de `plan_enforced`) | Dono, convidado | `not_allowed` | IA-16 |
| `invoice_check` | `vehicle_id`, `invoice_key` ou (`supplier`, `date`, `total_cents`) | `{duplicate: "none" \| "same_vehicle" \| "other_vehicle"}`, sem dizer qual veículo | Dono, convidado | `not_allowed` | EVD-06, IA-21 |
| `dict_revert` | `decision_id`, `block` | Confirmação | Administrador | `not_allowed`, `not_found`, `conflict_state` | DIC-14 |
| `admin_decision_list` | `from`, `to`, `term` opcional, `outcome` opcional, `cursor` opcional | Linhas de `dict_decision` do período, da mais nova para a mais antiga, até 100 por chamada, com `next_cursor`: `decision_id`, `term_norm`, `outcome`, `target_code`, `confidence`, `created_at`, `reverted`. Nunca `profile_id`. É de onde o painel tira o `decision_id` de `dict_revert`. | Administrador | `not_allowed`, `invalid` | DIC-11, DIC-13, DIC-14 |
| `admin_dashboard` | `from`, `to` | Métricas por semana (seção 12), custo de IA por lançamento e por conta ativa, saúde do dicionário, assinaturas por gatilho | Administrador | `not_allowed` | DIC-13, IA-18, PLN-07 |

**Oficina**

| Função | Entrada | Saída | Quem chama | Erros | Atende |
| --- | --- | --- | --- | --- | --- |
| `shop_link_create` | `visit_id` ou `record_id` | Link. Encerra (`revoked`) link `pending` anterior do mesmo alvo. Grava `creator_hash`. | Dono | `not_allowed` (inclui convidado), `locked` | OFI-01 |
| `shop_link_revoke` | `confirmation_id` | `status = revoked` | Dono | `not_allowed`, `conflict_state` (já respondido) | DEF-03 |
| `shop_link_view` (pública) | `code` | Itens da visita (nome do item, natureza, campos da ficha), data, km, marca, modelo, placa, primeiro nome do dono. Nunca valores, observações, outros registros nem contato do dono. A leitura não consome o uso. | Público | `not_found`, `expired` | OFI-02, OFI-08 |
| `shop_link_answer` (pública) | `code`, `answer` (`confirm`, `not_recognized`), `shop_name`, `shop_phone`, `shop_cnpj` opcional, `note` opcional | Confirmação. Regras em 8.4. | Público | `not_found`, `expired`, `conflict_state` (já respondido), `invalid` (confirmar sem nome ou telefone) | OFI-03 a OFI-05, OFI-11 |
| `shop_identity_remove` | `confirmation_id` (o `id` da `shop_confirmation` original, ou o `origin_confirmation_id` das cópias, quando a original já não existe) | Apaga nome, telefone e CNPJ da confirmação e da projeção; `shop_confirmation.status = revoked`; `outcome = identity_removed`; recalcula a evidência. Apaga também as cópias feitas por transferência: em toda linha de `shop_confirmation_status` com aquele `origin_confirmation_id`, limpa `shop_name`, `shop_phone`, `note` e `answered_at` e grava `status = closed`; nos registros herdados que ela cobria, rebaixa `inherited_level` e `evidence.level` de `shop_confirmed` para `evidenced`, se o registro ou a visita tem anexo `photo` ou `invoice` enviado, ou para `declared`. Limpa também a tabela `shop`: na linha de `shop` usada pelos registros que a confirmação cobria (pelo `shop_id` deles), no veículo de origem e nas cópias, `name` recebe o texto neutro "Oficina não identificada" e `phone_norm` e `cnpj` ficam nulos; o `id` da linha não muda. Devolve quantas linhas mudou. | Administrador | `not_allowed`, `not_found` | Seção 11 |
| `admin_shop_search` | `phone` ou `name` (um dos dois; pelo menos 3 caracteres) | Confirmações com aquele telefone (só dígitos) ou nome normalizado: `confirmation_id`, `shop_name`, `shop_phone`, `status`, `answered_at` e quantas cópias por transferência existem. Inclui as cópias cuja original já foi apagada, pelo `origin_confirmation_id`. Nenhum dado do dono nem do veículo. | Administrador | `not_allowed`, `invalid` | Seção 11 |

**Motoristas**

| Função | Entrada | Saída | Quem chama | Erros | Atende |
| --- | --- | --- | --- | --- | --- |
| `invite_create` | `vehicle_id` | Link de uso único, 7 dias | Dono | `plan_required` (`trigger = guest_invite`), `locked` | GAR-11, GAR-14 |
| `invite_list` | `vehicle_id` | Convites: `id`, criado em, vence em, estado (`pending`, `used`, `expired`, `revoked`), primeiro nome de quem usou | Dono | `not_allowed` | GAR-11 |
| `invite_revoke` | `invite_id` | Convite revogado | Dono | `conflict_state` (já usado) | DEF-03 |
| `invite_accept` | `code` | Vínculo de convidado criado (`vehicle_member`, `vehicle_person`). Uma conta, uma vez. O dono é avisado. | Conta | `not_found`, `expired`, `conflict_state` (usado, revogado, ou a conta é a dona ou já convidada) | GAR-11, GAR-16 |
| `member_remove` | `vehicle_id`, `profile_id` | `status = removed`, `ended_at`; o convidado é avisado por e-mail | Dono | `not_found` | GAR-15 |
| `member_leave` | `vehicle_id` | `status = left`, `ended_at`; o dono é avisado | Convidado | `not_found` | GAR-15 |

**Transferência** (estados e efeitos em 8.5)

| Função | Entrada | Saída | Quem chama | Erros | Atende |
| --- | --- | --- | --- | --- | --- |
| `transfer_preview` | `vehicle_id`, `sale_date`, `include_invoices` | O que iria: contagem de registros, lista de fotos (para marcar uma a uma), notas, e o que nunca vai | Dono | `not_allowed`, `locked` | TRF-09, TRF-15 |
| `transfer_send` (reautenticação) | `vehicle_id`, `to_email`, `sale_date`, `sale_odometer`, `include_invoices`, `excluded_attachment_ids` | Convite `sent` em `pending`, 14 dias; e-mail ao novo dono. Cancela convite `pending` anterior do mesmo veículo. | Dono | `locked`, `conflict_state`, `invalid` (`sale_date` futura, e-mail da própria conta) | TRF-01, TRF-09 |
| `transfer_cancel` | `transfer_id` | `cancelled` | Dono de origem | `conflict_state` | TRF-01 |
| `transfer_accept` | `code`, `to_vehicle_id` ou nulo | Cópia feita; `accepted`; `undo_until` | Conta cujo e-mail é `to_email` | `not_found`, `expired`, `not_allowed` (e-mail diferente), `conflict_state`, `invalid` (placa do destino diferente) | TRF-01, TRF-17 |
| `history_request` | `vehicle_id` do solicitante | Sempre `{ok: true}`, exista ou não histórico | Dono do veículo solicitante | nenhum próprio | TRF-02, DEF-04 |
| `history_cancel` | `vehicle_id` do solicitante | Pedido e suas linhas `pending` e `released` cancelados | Solicitante | `not_found` | TRF-05 |
| `history_release` (reautenticação) | `transfer_id`, `sold_confirmed = true`, `sale_date`, `sale_odometer`, `include_invoices`, `excluded_attachment_ids` | `released`; `accept_until`; `summary` gravado; solicitante avisado. Não copia nem arquiva. | Antigo dono | `reauth_required`, `conflict_state` (inclui outra liberação ou aceite em curso para o mesmo veículo), `locked`, `invalid` | TRF-03, TRF-09 |
| `history_release_cancel` | `transfer_id` | `cancelled`; liberação desfeita antes do aceite; solicitante avisado com texto neutro. Não copia, não arquiva e não cria `request_block`. | Antigo dono | `not_found`, `conflict_state` (a linha não está em `released`) | TRF-05 |
| `history_refuse` | `transfer_id`, `block` | `refused`; `request_block` com `reason` `refused` ou `blocked`; solicitante avisado | Antigo dono | `conflict_state` | TRF-05 |
| `request_report` | `transfer_id`, `report_reason` | `refused`; `request_block` com `reason = reported`; administradores avisados | Antigo dono | `conflict_state` | TRF-05 |
| `history_accept` | `transfer_id` | Cópia feita; `accepted`; `undo_until`; origem arquivada | Solicitante | `expired`, `conflict_state` | TRF-06, TRF-10 |
| `history_decline` | `transfer_id` | `declined` | Solicitante | `conflict_state` | TRF-02 |
| `transfer_undo` | `transfer_id` | `undone` (8.5) | Dono de origem | `expired` (passou de `undo_until`), `conflict_state` | TRF-10 |
| `transfer_get` | `transfer_id` ou `code` | Visão da linha conforme o papel de quem chama (8.5, "Quem vê o quê") | Parte da transferência; por `code`, a conta do `to_email` | `not_found`, `not_allowed` | TRF-01, TRF-03 |
| `transfer_list` | `vehicle_id` opcional | Linhas em que a conta é parte, na mesma visão de `transfer_get`, mais o pedido cego (`history_ask`) de cada veículo | Conta | nenhum próprio | TRF-02, TRF-05 |
| `history_merge_plan` | `transfer_id` | Pares que parecem repetidos (8.5) | Dono de destino | `conflict_state` (transferência fora de `accepted` e `completed`) | TRF-06 |
| `history_merge_apply` | `transfer_id`, `choices[]` com `keep_record_id` e `drop_record_id` | `merge_state = applied`; preteridos com `merge_hidden_by_transfer_id` em `accepted`, ou na lixeira em `completed` | Dono de destino | `conflict_state` (idem), `invalid` | TRF-06 |

**Relatório e PDF**

| Função | Entrada | Saída | Quem chama | Erros | Atende |
| --- | --- | --- | --- | --- | --- |
| `report_create` | `vehicle_id`, `hidden_record_ids`, `attachment_ids`, `plate_masked`, `show_overdue` | Link e PDF com QR code para o link vivo. Desliga o relatório ativo anterior do veículo. | Dono | `plan_required` (`trigger = sale_report`), `locked` (prazo de desfazer com registros herdados), `invalid` (anexo `invoice`) | REL-01 a REL-08 |
| `report_status` | `vehicle_id` | Relatório ativo, se houver: `id`, validade, escolhas, endereço do PDF; nunca o código de novo | Dono | `not_allowed` | REL-07 |
| `report_renew` | `report_id` | `expires_at` volta a `report_days` a partir de agora | Dono | `conflict_state` (desligado) | REL-07 |
| `report_disable` | `report_id` | `active = false` | Dono | `not_found` | REL-07 |
| `report_view` (pública) | `code` | Dados do relatório (seção 9, "Relatório de venda"), sem dado pessoal, com endereços temporários das fotos | Público | `not_found`, `expired` | REL-02 a REL-08, OFI-12 |
| `vehicle_sheet_pdf` | `vehicle_id` | PDF da ficha, dos upgrades e do mapa elétrico | Dono | `plan_required` (`trigger = pdf_export`) | UPG-10 |

**Conta e plano**

| Função | Entrada | Saída | Quem chama | Erros | Atende |
| --- | --- | --- | --- | --- | --- |
| `consent_accept` | `kind`, `version` | Aceite gravado | Conta | `invalid` | PRV-08, PRV-10, TRF-12 |
| `consent_status` | nenhuma | Para cada `kind`: versão vigente (`consent_versions`) e versão aceita | Conta | nenhum | PRV-08 |
| `account_export` | nenhuma | Endereço temporário de um arquivo com os dados da conta, dos veículos próprios e os anexos. Disponível em qualquer plano. | Conta | nenhum | PRV-05, PLN-01 |
| `account_delete` (reautenticação) | `confirm` (`true` ou `false`) | Com `confirm = false`, é uma prévia e não muda nada: devolve os pedidos `requested` pendentes que a conta pode liberar antes (`transfer_id`, placa, primeiro nome do solicitante), as transferências no prazo de desfazer com o que acontecerá a cada uma, e a contagem de veículos próprios e de veículos em que é convidada. Com `confirm = true`, faz a exclusão (seção 3.8). A tela chama primeiro a prévia. | Conta | `reauth_required` | PRV-04, TRF-14 |
| `vehicle_delete` (reautenticação) | `vehicle_id` | Veículo e dados apagados (seção 3.8). Antes, as transferências dele são resolvidas: convites `sent` pendentes e pedidos em que ele é o veículo do solicitante passam a `cancelled`; pedidos sobre ele como origem passam a `ended`; transferência `accepted` em que ele é a origem passa a `completed`. | Dono | `locked` (transferência `accepted` no prazo de desfazer, como destino) | GAR-12 |
| `session_revoke_others` | nenhuma | Encerra as sessões da conta nos outros aparelhos | Conta | nenhum | GAR-17 |
| `trial_start` | `trigger`, `device_hash` | Teste de `trial_days` iniciado, uma vez por conta e por aparelho | Conta | `conflict_state` (conta ou aparelho já usou) | PLN-02, PLN-14 |
| `plan_status` | nenhuma | `plan`, datas do teste, `paid_until`, limites em vigor e uso (veículos ativos, armazenamento, convidados) | Conta | nenhum | PLN-01, PLN-09 |
| `store_webhook` | Evento assinado da loja | Atualiza `subscription`, `profile.plan` e `profile.paid_until`. Só na 1.0.0. | Loja | `not_allowed` (assinatura inválida) | PLN-10, PLN-13 |

Login, cadastro, recuperação de senha, troca de e-mail com confirmação nos dois endereços e união de Google com e-mail do mesmo endereço usam a autenticação do Supabase, sem função própria (GAR-01, GAR-17).

**Tarefas agendadas**

| Tarefa | Quando | O que faz | Atende |
| --- | --- | --- | --- |
| `job_trash_purge` | Diária | Apaga registros com `deleted_at` há mais de `trash_days` (seção 3.8). | REG-13 |
| `job_link_expire` | A cada hora | `shop_confirmation` `pending` vencida passa a `expired`; `sale_report` vencido passa a `active = false`. | OFI-01, REL-07 |
| `job_transfer_tick` | A cada hora | Transições por prazo da tabela 8.5 e lembrete único de 30 dias. | TRF-05, TRF-10 |
| `job_history_search` | Diária | Refaz a procura de origens de cada `history_ask` com `cancelled_at` nulo, cria as linhas `requested` novas e grava `last_search_at` (8.5, "Procura diária"). | TRF-02, TRF-05 |
| `job_trip_close` | Diária | Viagem `planned` com `end_date` mais `trip_close_days` menor ou igual a hoje passa a `closed`, com `row_version` mais 1 (seção 9, regra RV1). | CHK-08 |
| `job_ai_reservation_sweep` | A cada 5 minutos | Estorna reservas de cota vencidas; apaga resultados vencidos de `ai_request`. | IA-16 |
| `job_dict_promote` | Diária | Promoção por consenso (seção 5.6). | DIC-03 |
| `job_dict_cleanup` | Semanal | Faxina (seção 5.6). | DIC-09, DIC-10 |
| `job_email_reminders` | Diária, às 9h | E-mail de lembrete para quem ativou, e os e-mails por prazo da seção 10. | LEM-08 |
| `job_housekeeping` | Diária | Limpa `sync_op`, `rate_counter` e arquivos de anexos `pending` sem envio há mais de 7 dias. | nenhum |

### 8.4 Regras da confirmação da oficina

| Regra | Como |
| --- | --- |
| Uso único | O uso só é consumido em `shop_link_answer`, nunca na leitura. Robôs de prévia de aplicativos de mensagem não gastam o link, e a página devolve título e descrição genéricos na prévia. |
| Confirmar | Exige `shop_name` e `shop_phone`. O estado vira `confirmed`, ou `self` se valer a regra abaixo. |
| Marcação `self` (OFI-11) | A resposta é `self` quando a chamada traz sessão do dono ou de um convidado do veículo, ou quando `opener_hash` é igual a `creator_hash`. `self` não sobe o nível. Limite aceito: quem troca de rede e de navegador escapa; por isso o relatório diz "confirmado por link, por [nome e telefone]", nunca "verificado". |
| Efeito de `confirmed` | `evidence_recalc` dos registros do alvo. O servidor cria ou acha a `shop` do veículo pelo telefone e preenche `shop_id` da visita e dos registros que estiverem sem oficina (OFI-06). |
| Não reconheço (OFI-03) | `shop_confirmation.status = not_recognized`. A projeção `shop_confirmation_status` mostra `closed`. O motivo vai para `shop_confirmation_private`, que só o dono recebe. O registro fica como está e o link se encerra. |
| Aviso ao dono | Em toda resposta, e-mail ao dono e aviso local na próxima sincronização. |
| Remoção a pedido da oficina | A página e o relatório trazem o contato. Um administrador acha a confirmação com `admin_shop_search` e chama `shop_identity_remove`, que alcança também as cópias feitas por transferência. |
| Selo e destaque | Nenhuma função recebe pagamento de oficina nem ordena oficinas (OFI-09). |

### 8.5 Transferência

Há dois caminhos, na mesma tabela `transfer`: `sent` (o dono envia) e `requested` (o novo dono pede). A cópia do histórico acontece em um só momento: no aceite de quem recebe (`transfer_accept` ou `history_accept`). `history_release` não copia nem arquiva.

**Pedido cego.** `history_request` grava ou reaproveita uma linha em `history_ask` para o veículo do solicitante, haja ou não histórico, e responde sempre `{ok: true}`. Em seguida procura veículos de origem com: a mesma `plate_norm`; dono diferente do solicitante; pelo menos um registro não excluído; `transferred_out = false`; `status = active`, ou `archived` com `archive_reason = sold` (TRF-02); nenhuma linha de `request_block` entre aquele dono e o solicitante; nenhuma linha `requested` entre os dois veículos com `status` em `pending`, `released` ou `accepted`. Para cada um, cria uma linha `requested` em `pending` e envia o e-mail de TRF-03. Chamar de novo repete a procura: alcança cadastros novos e refaz o pedido a uma origem cuja linha anterior venceu, foi dispensada, cancelada ou desfeita. O solicitante não vê linhas `pending`: `transfer_list` mostra só o pedido cego e as linhas que já saíram de `pending`.

**Procura diária (TRF-05).** Um pedido cego está aberto enquanto `history_ask.cancelled_at` é nulo. A tarefa `job_history_search` refaz a procura, uma vez por dia, para cada pedido aberto, com as mesmas condições acima e mais uma: só cria linha para origem que ainda não tem nenhuma linha `requested` com aquele veículo de destino, em qualquer estado. Assim o pedido encontra o histórico quando o vendedor cadastrar o veículo, e um antigo dono que já recebeu o pedido não recebe outro e-mail sem nova chamada do solicitante. A tarefa grava `last_search_at`, envia o e-mail de TRF-03 só para as linhas que criou e não conta no limite `rl_history_request_per_day`.

**Estados e transições.** Cada linha da tabela é a única forma de sair do estado. Qualquer outra passagem é recusada com `conflict_state`.

| Caminho | De | Para | Função | Quem | Condição | Efeito |
| --- | --- | --- | --- | --- | --- | --- |
| `sent` | (nova) | `pending` | `transfer_send` | Dono de origem | Origem com `status = active`, sem `transferred_out`, sem linha `released` ou `accepted` como origem, e fora do prazo de desfazer como destino | Cancela outro `sent` `pending` do veículo; e-mail com o link |
| `sent` | `pending` | `cancelled` | `transfer_cancel`, ou novo `transfer_send` | Dono de origem | nenhuma | Link morre |
| `sent` | `pending` | `cancelled` | `account_delete` do remetente; `vehicle_delete` da origem; `transfer_accept` ou `history_accept` de outra linha da mesma origem | Sistema | nenhuma | Link morre; ninguém é avisado |
| `sent` | `pending` | `expired` | `job_transfer_tick` | Agendador | `now() > expires_at` | Dono avisado |
| `sent` | `pending` | `accepted` | `transfer_accept` | Conta com e-mail igual a `to_email` | Não vencido; origem existente, com `transferred_out = false` e sem outra linha `released` ou `accepted`; `to_vehicle_id`, se informado, é veículo `active` de que quem aceita é dono | Cópia (abaixo); `accepted_at`; `undo_until`; cancela os `sent` `pending` e encerra (`ended`, `already_transferred`) os `requested` `pending` ou `released` da mesma origem |
| `requested` | (nova) | `pending` | `history_request` | Solicitante | Regras do pedido cego | E-mail ao antigo dono |
| `requested` | `pending` | `released` | `history_release` | Antigo dono | Nenhuma outra linha `released` ou `accepted` com a mesma origem | `released_at`; `accept_until`; `summary`; solicitante avisado |
| `requested` | `pending` | `refused` | `history_refuse`, `request_report` | Antigo dono | nenhuma | `request_block`; solicitante avisado |
| `requested` | `pending` ou `released` | `cancelled` | `history_cancel` | Solicitante | nenhuma | Antigo dono avisado se estava `released` |
| `requested` | `pending` ou `released` | `cancelled` | `account_delete` do solicitante; `vehicle_delete` do veículo do solicitante | Sistema | nenhuma | O `history_ask` do veículo some com ele; antigo dono avisado se estava `released` |
| `requested` | `released` | `cancelled` | `history_release_cancel` | Antigo dono | nenhuma | Limpa `released_at`, `accept_until` e `summary`; solicitante avisado com texto neutro; a origem não muda; não cria `request_block`; o solicitante pode pedir de novo |
| `requested` | `pending` ou `released` | `ended` | `account_delete` do antigo dono, `vehicle_delete` da origem, `transfer_accept` ou `history_accept` de outra linha da mesma origem | Sistema | nenhuma | `end_reason` (`account_deleted`, `vehicle_deleted` ou `already_transferred`); solicitante avisado com texto neutro (TRF-14) |
| `requested` | `released` | `accepted` | `history_accept` | Solicitante | `now() <= accept_until` | Cópia (abaixo); `accepted_at`; `undo_until`; cancela os `sent` `pending` e encerra (`ended`, `already_transferred`) os `requested` `pending` ou `released` da mesma origem; as outras linhas `released` para o mesmo veículo de destino passam a `declined` |
| `requested` | `released` | `declined` | `history_decline`, ou o aceite de outra liberação | Solicitante | nenhuma | Antigo dono avisado; a origem não muda |
| `requested` | `released` | `expired` | `job_transfer_tick` | Agendador | `now() > accept_until` | Os dois avisados; a origem não muda; o solicitante pode pedir de novo |
| os dois | `accepted` | `undone` | `transfer_undo`; `account_delete` da conta de destino | Dono de origem | `now() <= undo_until` | Desfazer (abaixo) |
| os dois | `accepted` | `completed` | `job_transfer_tick` | Agendador | `now() > undo_until` | Preteridos da conciliação vão à lixeira; travas saem |
| os dois | `accepted` | `completed` | `account_delete` da conta de origem; `vehicle_delete` da origem (o antigo dono apaga a cópia) | Sistema | Dentro ou fora do prazo de desfazer | Os mesmos de cima; a transferência não pode mais ser desfeita |

Estados finais: `cancelled`, `expired`, `refused`, `declined`, `ended`, `undone`, `completed`. O pedido em `pending` não expira (TRF-05); o antigo dono recebe um lembrete único `request_reminder_days` depois (`reminded_at`).

**Corridas.** Toda transição trava a linha de `transfer` e relê o estado dentro da transação; quem chega depois recebe `conflict_state`. Casos cobertos por teste: aceitar e cancelar ao mesmo tempo; aceitar um pedido liberado e cancelar a liberação ao mesmo tempo; aceitar um convite `sent` enquanto outro pedido da mesma origem é aceito; dois aceites do mesmo convite; liberar para dois solicitantes da mesma origem (a unicidade da seção 3.5 garante uma só); desfazer enquanto `history_merge_apply` roda; desfazer no instante em que `job_transfer_tick` conclui (o prazo é comparado com `now()` dentro da transação); excluir a conta durante o aceite.

**E-mail da conta.** `transfer_accept` compara o e-mail confirmado da sessão, em minúsculas, com `to_email`, no momento do aceite. Se o destinatário trocar o e-mail da conta com o convite pendente, o convite deixa de servir e o dono reenvia para o novo endereço. Trocar o e-mail do remetente não muda nada.

**O que a cópia faz.** `transfer_accept` e `history_accept` chamam a mesma rotina `transfer_copy`, numa transação:

1. **Destino.** Com `to_vehicle_id` nulo (só em `sent`), cria o veículo na conta de quem aceita, com placa, marca, modelo, ano, motor, combustível, câmbio e chassi da origem, `nickname_kind = bruta`, e `to_vehicle_created = true`; `merge_state = none`. No veículo novo, cria também uma linha de `vehicle_component` para cada `dict_component`, com o `id` determinístico do destino, o `hidden` que o componente tem na origem e `source_transfer_id` nulo, para ficarem com o veículo se a transferência for desfeita. Com destino existente, exige a mesma `plate_norm` e grava `merge_state = pending`. O limite de veículos do plano não se aplica (TRF-17).
2. **Períodos.** Copia os `ownership_period` da origem, mantendo a ordem, e cria um novo para o período do dono que transfere, com `until_date = sale_date`. As posições do destino são renumeradas a partir de 1, do mais antigo ao mais novo (TRF-13).
3. **Registros.** Copia os registros da origem com `service_date` menor ou igual a `sale_date`, não excluídos e sem `merge_hidden_by_transfer_id`. Incompletos passam, com a marca. Cada cópia recebe novo `id`, `origin = inherited`, `ownership_period_id` (o período de origem dos já herdados; o novo, para os `own`), `source_transfer_id`, `author_id` nulo, `hidden = false`, `late_after_removal = false`, `inherited_level` igual ao `evidence.level` na hora da cópia, e mantém `created_at` e `client_created_at` originais. Para cada cópia, cria a linha de `evidence`, com `id` igual ao do registro novo e `level` igual a `inherited_level`.
4. **Itens privados.** Registro cujo `item_code`, `brand_code` ou `product_code` aponta para linha `private` do antigo dono é copiado com o código nulo e o nome em `item_text`, `brand_text` ou `product_text`. A ficha (`sheet_type`) e os campos ficam. Registros herdados não passam pelo funil.
5. **Referências.** Visitas, oficinas e componentes próprios usados pelos registros copiados são copiados, e `visit_id`, `shop_id`, `component_id`, `replaces_record_id` e `target_record_id` são remapeados. Componentes padrão são casados por `component_code`. Oficinas e componentes próprios usam o `id` determinístico do destino: se a linha já existe lá, é reaproveitada sem alteração. Toda linha copiada por esta rotina fica sem autor: `author_id` nulo em `record`, `visit`, `attachment` e `odometer_reading`, e `edited_by` nulo em `record_edit`.
6. **Histórico de edições.** Copia as linhas de `record_edit` dos registros copiados e todas as de `kind = delete` do veículo, com `edited_by` nulo e `edited_at` original (REL-04, REL-05).
7. **Km.** Copia as linhas de `odometer_reading` com `read_on` menor ou igual a `sale_date`, com o período correspondente. Depois da junção vale a regra geral de km (TRF-16).
8. **Anexos.** Copia os de `kind` `photo` e `manual` que não estão em `excluded_attachment_ids`, duplicando o arquivo. Os de `kind = invoice`, só com `include_invoices = true` (PRV-03).
9. **Selos de oficina.** Copia as linhas de `shop_confirmation_status` com `status = confirmed`, com nome, telefone, observação e data. Cada cópia recebe novo `id` e `origin_confirmation_id`: o da linha de origem, se ela já era cópia; senão, o `id` dela.
10. **Origem.** O veículo de origem fica `archived`, com `archive_reason = sold` e `transferred_out = true`, somente leitura. O relatório de venda ativo é desligado. Os convidados passam a `removed` e são avisados (TRF-10, REL-07).

Nunca são copiados: `record_private` (valor), `record_note` (observação), `visit_private`, lembretes, avisos, viagens e checklists, convidados, cartão de calibragem, preferências e a foto do veículo (TRF-07, TRF-08, TRF-15).

**Desfazer (`transfer_undo`).** Vale para os dois caminhos, até `undo_until`, numa transação:

1. No destino, apaga tudo o que tem aquele `source_transfer_id`: registros, visitas, anexos e arquivos, oficinas e componentes criados pela cópia e sem uso por registro próprio, leituras de km, períodos, linhas de `record_edit` e selos.
2. Limpa `merge_hidden_by_transfer_id` dos registros próprios preteridos na conciliação daquela transferência, que voltam a aparecer.
3. Registros próprios do novo dono que apontavam para um herdado (`replaces_record_id`, `target_record_id`) ficam, com a referência nula. Lembretes e km são derivados e se recalculam sozinhos.
4. Veículo de destino criado pelo aceite (`to_vehicle_created = true`): é apagado se não tiver registro `own`, viagem nem anexo próprio; se tiver, fica, sem o histórico herdado.
5. A origem volta a `status = active`, sem `archive_reason` e com `transferred_out = false`, mesmo acima do limite do plano. Os convidados não voltam sozinhos; o relatório continua desligado.
6. `status = undone`; os dois lados são avisados.

**Travas até `undo_until`.** O dono de destino não transfere o veículo adiante (`transfer_send` e `history_release` devolvem `locked`), não gera relatório de venda com registros herdados daquela transferência (`report_create` devolve `locked`) e não exclui o veículo.

**Conciliação (TRF-06).** `history_merge_plan` devolve os pares formados por um registro herdado daquela transferência e um registro `own` do destino com o mesmo item (código resolvido, ou `item_text` normalizado igual), o mesmo componente, a mesma natureza e `service_date` a até `merge_match_days` dias. As duas funções valem com a transferência em `accepted` ou em `completed`; em outro estado, devolvem `conflict_state`. Em `accepted`, `history_merge_apply` marca o preterido de cada par com `merge_hidden_by_transfer_id`; chamar de novo substitui as escolhas, e até `undo_until` nada vai à lixeira. Na passagem a `completed`, cada preterido recebe `deleted_at` e, na mesma gravação, tem `merge_hidden_by_transfer_id` limpo: ele vira um registro comum da lixeira, que volta a aparecer se for restaurado. Em `completed`, `history_merge_apply` manda o preterido direto à lixeira, do mesmo jeito, sem gravar `merge_hidden_by_transfer_id`. Nos dois casos, a ida do preterido à lixeira grava `record_edit` com `kind = merge`, e não `delete`: unir um repetido não é excluir, e por isso ele não entra na conta de excluídos do relatório de venda (seção 9.8). Restaurar o preterido grava `restore`, como em qualquer registro; se ele for excluído depois pelo dono, grava `delete` e passa a contar.

**Quem vê o quê em `transfer_get` e `transfer_list`**

| Papel | Vê |
| --- | --- |
| Dono de origem | Todos os campos da linha, menos `token_hash`; primeiro nome do solicitante ou de quem aceitou; placa e modelo. |
| Destinatário de um `sent` (por `code`) | Estado, validade, placa, marca, modelo, ano, primeiro nome do remetente, contagem de registros. |
| Solicitante | Nada enquanto `pending`. A partir de `released`: estado, prazos e `summary`. Em `refused`, `ended` e `cancelled`: só o estado. |

Nenhum dado do histórico é mostrado antes do aceite (TRF-02).

### 8.6 Limites de chamadas

Valores iniciais em `config_private` (seção 16).

| Limite | Chave | Valor inicial |
| --- | --- | --- |
| `history_request` por conta | `rl_history_request_per_day` | 3 por dia |
| `transfer_send` por conta | `rl_transfer_send_per_day` | 5 por dia |
| `shop_link_create` por veículo | `rl_shop_link_per_vehicle_per_day` | 20 por dia |
| `invite_create` por veículo | `rl_invite_per_vehicle_per_day` | 10 por dia |
| `launch_parse` por conta | `rl_launch_parse_interval_seconds` | 1 a cada 5 segundos |
| `ask_vehicle` por conta | `rl_ask_vehicle_interval_seconds` | 1 a cada 5 segundos |
| Tentativas de código de link por endereço | `rl_link_attempts_per_hour` | 10 por hora |
| `sync_apply` por conta | `rl_sync_apply_per_minute` | 60 por minuto |

## 9. Regras de cálculo, com casos de teste

Estas regras vivem em `packages/core`, sem depender de tela ou rede, e cada caso abaixo é um teste unitário obrigatório. Nenhuma delas usa IA (IA-10). "Hoje" é sempre a data no fuso do aparelho, recebida como parâmetro. Os números vêm de `config_public` (seção 16); os casos usam os valores iniciais. A aritmética de todos os casos foi conferida por script.

### 9.1 Km atual

**Regras**

| Nº | Regra |
| --- | --- |
| RK1 | "Leitura" é todo registro não excluído, sem `merge_hidden_by_transfer_id` e com `odometer` preenchido (data: `service_date`), mais toda linha de `odometer_reading` (data: `read_on`). Leitura real é a que não tem `odometer_estimated`. As de `odometer_reading` são sempre reais. |
| RK2 | A leitura atual é a leitura real válida de data mais recente. Duas no mesmo dia: vale a de maior km (LEM-07). |
| RK3 | Janela: as leituras reais válidas com data entre a data da leitura atual menos `km_window_days` (inclusive) e a data da leitura atual. A janela termina na leitura atual, não em hoje. Uma leitura a exatamente 180 dias entra. |
| RK4 | Ritmo diário: km da leitura atual menos km da leitura mais antiga da janela (no empate de data, a de maior km), dividido pelos dias entre as duas. Sem duas leituras reais em dias diferentes na janela, ou com resultado negativo, não há ritmo nem estimativa: o app mostra a última leitura e a data. |
| RK5 | Km estimado: km da leitura atual mais o ritmo vezes os dias desde ela, limitados a `km_estimate_cap_days`. O resultado é arredondado para a centena mais próxima (`km_round_to`), com a metade subindo. Se o acréscimo for zero (hoje é o dia da leitura, ou ritmo zero), vale a própria leitura, sem arredondar e sem a marca de estimado. A tela sempre diz quando o número é estimado (LEM-05). |
| RK6 | Leitura suspeita: as leituras reais são avaliadas na ordem em que foram gravadas (`created_at`, ou `client_created_at` enquanto não sincroniza; no empate, `id`). Uma leitura real R é suspeita quando existe outra leitura real válida S, que não saiu do cálculo por um reinício confirmado, gravada antes dela, com data anterior e km maior, ou com data posterior e km menor. Leitura suspeita não é válida: não entra em RK2 a RK5, não serve de S para as seguintes, e a tela avisa (REG-07). No mesmo dia, com km menor que a atual: avisa, mas a leitura não é suspeita; vale RK2. Se R tem data posterior a toda S que a contradiz e o usuário confirma (`odometer_reset` ou `confirmed_reset`), R passa a valer como novo ponto de partida, e toda leitura de data anterior a R sai do cálculo, mesmo que seja lançada depois. Leitura suspeita com data anterior não tem confirmação: o usuário corrige o número. |
| RK7 | Leitura real retroativa, de data anterior à atual e coerente, entra na janela se a data couber, mas nunca vira a leitura atual. Leitura estimada nunca entra no ritmo nem vira a leitura atual. |

**Casos**

| Caso | Entrada | Esperado |
| --- | --- | --- |
| K1 | Reais: 80.000 em 01/06/2026 e 83.680 em 01/09/2026. Hoje, 01/10/2026. | Ritmo de 40 km por dia (3.680 km em 92 dias); 83.680 mais 1.200 dá 84.880; estimado 84.900. |
| K2 | Uma leitura real: 84.200 em 30/11. | Sem estimativa; mostra 84.200 e a data. |
| K3 | Atual 84.200 em 01/11/2026. Lança serviço de 10/03/2024 com 61.000 estimado. | Km atual continua 84.200; a leitura estimada não entra no ritmo. |
| K4 | Atual 84.200 em 01/11/2026. Depois, registro com data de 30/11/2026 e 48.200 real. Hoje, 30/11/2026. | Aviso de km menor (REG-07); a leitura nova é suspeita (data posterior, km menor) e o cálculo a ignora até confirmar: atual continua 84.200. Confirmada como reinício, a atual passa a 48.200 em 30/11/2026 e a de 01/11/2026 sai do cálculo. |
| K5 | Reais: 70.000 em 01/01/2026 e 83.680 em 01/09/2026. Hoje, 01/10/2026. | 243 dias entre as duas: só uma leitura na janela de 180 dias. Sem estimativa; mostra 83.680. |
| K6 | Duas leituras reais em 01/09: 83.600 e 83.680. | Atual 83.680. |
| K7 | K1, com hoje em 01/03 do ano seguinte. | A estimativa para em 90 dias: 83.680 mais 3.600 dá 87.280, que o arredondamento à centena leva a 87.300. |
| K8 | Reais: 76.480 em 05/03/2026 e 83.680 em 01/09/2026 (exatamente 180 dias). Hoje, 11/09/2026. | A leitura de 05/03 entra. Ritmo de 40 km por dia; 83.680 mais 400 dá 84.080; estimado 84.100. |
| K9 | Reais: 76.440 em 04/03/2026 e 83.680 em 01/09/2026 (181 dias). | Fora da janela: sem ritmo nem estimativa. |
| K10 | Reais: 79.970 em 01/06/2026 e 83.650 em 01/09/2026. Hoje, 11/09/2026. | Ritmo 40; 83.650 mais 400 dá 84.050; a metade sobe: 84.100. |
| K11 | Reais, gravadas nesta ordem: 80.000 em 01/06/2026; 1.000 em 01/07/2026, com `odometer_reset = true` (reinício confirmado); 4.000 em 30/08/2026. Hoje, 09/09/2026. | A leitura de 01/06 sai do cálculo e não torna suspeita a de 30/08. Atual 4.000 em 30/08/2026. Ritmo de 50 km por dia (3.000 km em 60 dias, de 01/07 a 30/08); 4.000 mais 500 (10 dias) dá 4.500; estimado 4.500. |
| K12 | K1, mais uma leitura real retroativa de 81.300 em 01/07/2026, lançada depois. | Atual continua 83.680. O ritmo usa a mais antiga da janela (01/06): 40 km por dia; estimado 84.900. |
| K13 | Reais: 83.680 em 01/06/2026 e 83.680 em 01/09/2026. Hoje, 01/10/2026. | Ritmo zero: mostra 83.680, sem marca de estimado. |
| K14 | Atual 84.200 em 01/11/2026. Depois, o usuário lança um registro de 10/10/2026 com 90.000 real. | O novo é suspeito (data anterior, km maior): aviso; o cálculo ignora; atual continua 84.200. |

### 9.2 Estado do registro e avisos de conferência

| Nº | Regra |
| --- | --- |
| RR1 | `record_status`: o registro é `complete` quando tem item (`item_code` ou `item_text`) e, para cada campo da ficha com `essential = true` (ou com `essential_when` satisfeita), a chave está em `fields` com valor não vazio ou em `unknown_fields` (REG-02). As chaves reservadas `component`, `brand`, `product` e `location` são satisfeitas pelas colunas do registro (seção 5.1). Senão, `incomplete`. |
| RR2 | Registros de natureza `inspect` e de item com `simple_service = true` pedem só os campos comuns: são `complete` com item, data e natureza (REG-14, REG-19). |
| RR3 | Registro `incomplete` com `first_use = false` gera um lembrete `incomplete`, com um único aviso `incomplete_notice_hours` horas depois de `client_created_at` (REG-03). Lembretes de manutenção já contam a partir dele. |
| RR4 | Avisos ao salvar, sem bloquear (REG-07): km suspeito (RK6); `service_date` depois de hoje; mesmo item, componente, natureza e data de outro registro não excluído. |
| RR5 | "Editado" (REG-09): existe `record_edit` com `kind` `edit` ou `conflict`, com alguma chave em `changes` além de `hidden` (ocultar ou reexibir um registro não o marca como editado), e `edited_at` mais de `edited_mark_hours` horas depois de `record.created_at`. Os dois são relógio do servidor; edição feita sem sinal conta pela hora em que chegou. |
| RR6 | Upgrades instalados (UPG-01, UPG-02): registros de natureza `install`, válidos e visíveis, para os quais não existe registro `remove` com `target_record_id` igual, nem registro com `replaces_record_id` igual. Peso adicionado (UPG-05): soma de `fields.weight_kg` desses registros da ficha `accessory`. O mapa elétrico (UPG-06) lista os instalados da ficha `electrical` e os da ficha `accessory` que têm `fields.power_source`. Campo sem dado não aparece na ficha do carro (UPG-04). |
| RR7 | Registro com `hidden = true` sai da linha do tempo, da ficha do carro, do mapa elétrico, do bloco "pelo que o carro tem" e do relatório, mas continua nos cálculos de km e de lembrete. Registro com `merge_hidden_by_transfer_id` sai de tudo. |
| RR8 | Total gasto (REG-18): soma de `record_private.cost_cents` dos registros `own` não excluídos, por ano de `service_date` e por componente. Só existe no aparelho do dono. |
| RR9 | Lacunas da tela inicial (GAR-08): componentes visíveis sem registro base de nenhum item com linha em `dict_interval`. Ordem: os que têm item com `safety` primeiro; depois `dict_component.sort`. Mostra as 3 primeiras. |

| Caso | Entrada | Esperado |
| --- | --- | --- |
| RG1 | Ficha `fluid`, troca, com marca e viscosidade preenchidas e especificação vazia. | `incomplete`. |
| RG2 | RG1, com especificação marcada "não sei". | `complete`, com a marca "não informado". |
| RG3 | Natureza `inspect`, ficha `fluid`, sem nenhum campo da ficha. | `complete`. |
| RG4 | Item com `simple_service = true`, sem campos da ficha. | `complete`. |
| RG5 | Registro criado no servidor em 30/11/2026 10:00 e editado em 01/12/2026 09:59. | Sem "editado". Editado em 01/12/2026 10:01: mostra "editado". |
| RG6 | Guincho instalado em março e removido em outubro (registro `remove` com `target_record_id`). | Fora da lista de upgrades e do peso; continua no histórico. |
| RG7 | Pneu novo com `replaces_record_id` no jogo anterior. | Só o novo na ficha do carro; o antigo fica ligado a ele no histórico. |

### 9.3 Vencimento de lembrete

**Regras**

| Nº | Regra |
| --- | --- |
| RL1 | Somar meses: mesmo dia do mês de destino; se o dia não existe naquele mês, o último dia dele. |
| RL2 | Registro base de um lembrete `maintenance`: entre os registros do veículo com o mesmo item (código resolvido por `merged_into`) e o mesmo `component_id`, de natureza `install`, `replace` ou `repair`, não excluídos e sem `merge_hidden_by_transfer_id`, o de `service_date` mais recente. Empate no dia: o de `created_at` (servidor) mais recente; ainda empatado, o de maior `id`. Registro incompleto conta. Inspeção nunca é base (REG-14). |
| RL3 | Intervalo: com `interval_source = user`, os campos do lembrete. Com `baseline`, a linha de `dict_interval` do item, lida ao vivo. Vale o que vencer primeiro (LEM-01). |
| RL4 | Uso severo (LEM-04): com `vehicle.severe_use = true` e `interval_source = baseline`, cada intervalo é multiplicado pelo fator (`vehicle.severe_factor`; se nulo, `dict_meta.severe_factor`; se os dois nulos, não há redução), arredondado para baixo, com mínimo de 1 km e de 1 mês. A conta é feita só com inteiros, sem ponto flutuante: `floor(intervalo × fator_em_centésimos / 100)`, em que `fator_em_centésimos` é o fator vezes 100, lido como inteiro (0,57 é 57). Intervalos definidos pelo usuário e lembretes dos outros tipos não mudam. |
| RL5 | `due_km` é o km do registro base mais o intervalo em km. `due_date` é a data do registro base mais o intervalo em meses (RL1). Base sem km gera só `due_date`; sem intervalo de tempo, só `due_km`. Base com km estimado mostra "a partir de km estimado". |
| RL6 | Adiar (LEM-13): o ciclo atual de um lembrete `maintenance` é o `id` do registro base; de `document` e de `custom`, o texto de `fixed_due_date` (`AAAA-MM-DD`) ou, sem data, `km:` mais `fixed_due_km`; de `monthly_check`, o mês (`AAAA-MM`); dos outros tipos, o texto `fixed`. Ao adiar, o app grava `snooze_km` ou `snooze_until` e `cycle_key` com o ciclo atual. O adiamento só vale enquanto `cycle_key` for o ciclo atual: um novo registro base o invalida sem precisar apagar nada. Valendo, `snooze_km` é somado a `due_km`, e `snooze_until` substitui `due_date` quando for posterior. |
| RL7 | Tipos sem registro base de manutenção: `document`: `due_date = fixed_due_date`. `expiry`: `due_date = record.expires_on`. `warranty`: `due_date = record.warranty_until`. `followup`: `due_km` é o km do registro mais `followup_km`; `due_date` é a data do registro mais `followup_days`. `post_trip`: `fixed_due_date`, igual ao dia da resposta da volta mais `post_trip_days`. `custom`: `fixed_due_km`, `fixed_due_date`, ou os dois. `monthly_check`: o dia `monthly_check_day` de cada mês, para cada pessoa com `monthly_check_enabled`. `incomplete`: RR3. Como cada tipo se conclui: `maintenance` não se conclui à mão; um novo registro base abre outro ciclo (RL6). `followup` e `post_trip`: à mão, com `completed = true`; o servidor grava `completed_at`. `custom` sem repetição: à mão, do mesmo jeito. `custom` com `interval_months`: concluir não grava `completed_at`; grava em `fixed_due_date` a data anterior mais o intervalo (RL1), somado de novo enquanto o resultado não for posterior a hoje; a data nova é um ciclo novo. `document`: renova-se quando o dono informa a nova data em `fixed_due_date`, que abre um ciclo novo; a tela sugere a data anterior mais `period_months`, quando o modelo tem; sem data nova, fica vencido. `expiry`: não se conclui à mão; fica vencido até existir registro `install`, `replace` ou `repair` mais novo do mesmo item e componente (a comparação de RL2), que traz a sua própria validade; aí deixa de ter estado. `warranty`: só avisa antes; a partir do dia seguinte a `warranty_until`, deixa de ter estado, sem "vencido" e sem reforço. `expiry`, `warranty`, `followup` e `incomplete` também deixam de ter estado quando o registro vai à lixeira ou perde o campo que os gera. `incomplete`: conclui-se sozinho quando o registro passa a `complete`; `sync_apply` grava `completed_at` nessa mesma transação. `monthly_check`: está feita no mês quando existe registro não excluído de `itm_conferencia_mensal` com `service_date` naquele mês; no mês seguinte, o ciclo recomeça. |
| RL8 | "Vence em breve" por km: faltam `soon_km_pct` do intervalo já ajustado (arredondado para baixo, mínimo 1 km) ou menos. O limiar acompanha o adiamento: é contado a partir do `due_km` adiado. Em `followup`, o intervalo é `followup_km`. Em `custom` por km, vale `soon_km_fixed`. |
| RL9 | "Vence em breve" por tempo: a janela é o menor entre `soon_days` e `soon_time_pct` dos dias entre a data do registro base e o `due_date` sem adiamento (arredondado para baixo, mínimo 1). Lembrete sem registro base (`document`, `expiry`, `warranty`, `post_trip`, `custom`): a janela é `soon_days`. O estado começa no dia `due_date` (já adiado) menos a janela (LEM-08). |
| RL10 | "Vencido": km atual (o estimado, quando existe) maior ou igual a `due_km`, ou hoje maior ou igual a `due_date`. Com os dois critérios, vale o pior estado. |
| RL11 | Sem registro base, não há lembrete `maintenance`: o componente aparece como lacuna, sem notificação (LEM-18). Upgrades e acessórios só têm lembrete se o item tiver linha em `dict_interval` ou se o usuário criar (LEM-12). |
| RL12 | Lembrete com `muted = true`, com `completed_at` preenchido, ou de veículo `archived`, não tem estado nem aviso. O silenciado continua visível na tela do componente. |
| RL13 | Pedir o km (LEM-06): quando existe km estimado, falta para algum `due_km` menos de `km_prompt_pct` do intervalo (o limite é arredondado para baixo; faltar exatamente o limite não pede), a última leitura real tem mais de `km_prompt_min_age_days` dias, e `preference.km_prompted_on` é nulo ou tem `km_prompt_cooldown_days` dias ou mais. |
| RL14 | Avisos (LEM-08): cada pessoa recebe "vence em breve" uma vez, "vencido" uma vez, e um reforço único `reinforce_days` depois do aviso de vencido, por ciclo, anotados em `reminder_notice`. Depois disso o item fica só na tela inicial. |
| RL15 | Data projetada de um lembrete por km: hoje mais os km que faltam divididos pelo ritmo diário, arredondado para baixo (avisa antes). A conta é feita só com inteiros, com os dois números de que o ritmo saiu (RK4): `floor(km_que_faltam × dias / km_da_janela)`, em que `dias` e `km_da_janela` são os dias e os km entre a leitura mais antiga da janela e a leitura atual. Faltando zero ou menos, é hoje. Sem ritmo, ou com ritmo zero, não há data. |
| RL16 | "O que vence nos próximos X km" (LEM-14): lembretes com `due_km` menor ou igual ao km atual mais `preference.horizon_km`, e os vencidos, em ordem de `due_km`; os só por data vêm depois, em ordem de `due_date`. |

**Casos**

| Caso | Entrada | Esperado |
| --- | --- | --- |
| L1 | Base 78.600 km em 12/08/2026; intervalo de 40.000 km e 24 meses; atual 84.200; hoje, 30/11/2026. | `due_km` 118.600, "em breve" a partir de 114.600; `due_date` 12/08/2028, "em breve" a partir de 13/07/2028 (731 dias; 10% dá 73; vale 30). Estado: em dia. |
| L2 | Base 74.800 km; intervalo de 10.000 km; atual 84.200. | `due_km` 84.800; "em breve" a partir de 83.800. Estado: vence em breve, faltam 600 km. |
| L3 | Intervalo de 1 mês, com 30 dias entre a base e o vencimento (base em 01/04/2026, vencimento em 01/05/2026), sem km. | "Em breve" 3 dias antes: a partir de 28/04/2026. |
| L4 | L2 com uso severo e fator 0,5. | Intervalo 5.000; `due_km` 79.800. Estado: vencido. |
| L5 | L2 e depois um registro de inspeção com 84.000 km. | `due_km` continua 84.800. |
| L6 | L2 adiado em 1.000 km. | `due_km` 85.800; o limiar acompanha: "em breve" a partir de 84.800. Estado: em dia. |
| L7 | Base com km estimado. | O lembrete existe e mostra "a partir de km estimado". |
| L8 | Dois itens do mesmo veículo mudam de estado na mesma avaliação diária. | Uma notificação, com os dois (LEM-09). |
| L9 | L2; o usuário reduz o intervalo para 8.000 km. | `due_km` 82.800. Estado: vencido. |
| L10 | L2; o registro base vai à lixeira e há outro anterior, com 64.000 km. | `due_km` 74.000. Estado: vencido. Restaurar volta a 84.800. |
| L11 | Base em 29/02/2028; intervalo de 12 meses. | `due_date` 28/02/2029 (RL1). |
| L12 | Base em 31/10/2026; intervalo de 4 meses. | `due_date` 28/02/2027 (RL1). |
| L13 | Lembrete com `due_km` em dia e `due_date` vencida. | Estado: vencido. |
| L14 | L2 com uso severo, e intervalo definido pelo usuário. | `due_km` continua 84.800. |
| L15 | Ritmo de 40 km por dia; faltam 600 km. | Data projetada do vencimento: hoje mais 15 dias. |
| L16 | Somar meses: 31/01/2027 mais 1; 31/01/2028 mais 1; 30/11/2026 mais 3; 31/08/2026 mais 6. | 28/02/2027; 29/02/2028; 28/02/2027; 28/02/2027. |
| L17 | L1 com uso severo e fator 0,7. | 40.000 vira 28.000: `due_km` 106.600. 24 meses viram 16 (16,8 para baixo): `due_date` 12/12/2027. |
| L18 | Uso severo: 1 mês com fator 0,5; 7.500 km com fator 0,75; 12 meses com fator 0,75; 10.000 km com fator 0,33; 10.000 km com fator 0,57. | 1 mês (mínimo); 5.625 km; 9 meses; 3.300 km; 5.700 km (a conta em inteiros; em ponto flutuante daria 5.699). |
| L19 | Intervalo de 1 mês, sem km: base em 01/01/2026; base em 01/02/2026. | Vencimento em 01/02/2026, 31 dias, "em breve" 3 dias antes, a partir de 29/01/2026. Vencimento em 01/03/2026, 28 dias, 2 dias antes, a partir de 27/02/2026. |
| L20 | Ritmo de 40 km por dia; hoje, 30/11/2026. Faltam 610 km; faltam 500 km; faltam 30 km; passou 200 km. | 15 dias, 15/12/2026; 12 dias, 12/12/2026; hoje; hoje. |
| L21 | Lembrete `document` com vencimento em 15/03/2027. | "Em breve" a partir de 13/02/2027 (30 dias). |
| L22 | L21 adiado até 01/04/2027. | `due_date` 01/04/2027; "em breve" a partir de 02/03/2027. |
| L23 | L1 adiado até 12/09/2028. | `due_date` 12/09/2028; "em breve" a partir de 13/08/2028. |
| L24 | L1 adiado até 01/01/2028, anterior ao vencimento. | Sem efeito: `due_date` 12/08/2028. |
| L25 | Garantia com `warranty_until` em 10/06/2027. | Aviso a partir de 11/05/2027 (REG-17). |
| L26 | Registro de 30/11/2026 com 84.200 km e retorno em 500 km e 15 dias. | `due_km` 84.700, "em breve" a partir de 84.650; `due_date` 15/12/2026, "em breve" a partir de 14/12/2026 (10% de 15 dias dá 1). |
| L27 | L2, estimado 83.400, última leitura real há 31 dias, sem pedido anterior. | Pede o km: faltam 1.400, menos que 1.500 (15% de 10.000). Com estimado 83.300, não pede: faltam exatamente 1.500, e a borda não pede. Com estimado 83.200, não pede. Com estimado 83.400 e pedido feito há 6 dias, não pede. |
| L28 | "Vencido" avisado em 12/08/2028. | Reforço único em 11/09/2028. |
| L29 | L6; depois, novo registro base com 85.000 km. | O ciclo muda e o adiamento deixa de valer: `due_km` 95.000. |
| L30 | Dois registros base no mesmo dia, 74.800 km e 74.900 km; o de 74.900 chegou depois ao servidor. | Base é o de 74.900: `due_km` 84.900. |

O fator 0,5 de L4 e os de L17 e L18 são só valores de teste. O fator real vem da baseline, com fonte.

**Como o lembrete por km vira notificação.** Notificação local precisa de data. Para lembrete por km, a data é a projetada de RL15, calculada para o limiar de "em breve" e para o vencimento. A projeção é refeita a cada leitura real e a cada abertura do app. Sem ritmo, não há data: o estado muda quando o usuário informa o km, e é por isso que a conferência mensal nasce ligada para o dono e o cadastro pede o km de hoje (LEM-17). Um veículo com uma leitura só recebe o pedido de km `km_first_prompt_days` depois do cadastro, para o ritmo existir.

**Conferência mensal (LEM-17).** Ao concluir, o app cria um registro de natureza `inspect`, com `item_code = itm_conferencia_mensal`, o km informado e, em `fields`, `oil_level` (`ok`, `low`, `not_checked`) e `tires_state` (`ok`, `attention`, `not_checked`). O km entra como leitura real por RK1. Não há linha em `odometer_reading`.

### 9.4 Checklist pré-expedição

Função `build_checklist(vehicle_state, trip, dictionary, plan, today)`. Mesma entrada, mesmo resultado, sem rede (CHK-01).

| Bloco (`block`) | Regra |
| --- | --- |
| `due_km`, vence durante a viagem | Lembretes com `due_km` menor ou igual ao km atual mais `distance_km`. |
| `due_time`, vence por tempo | Lembretes com `due_date` até `trip.end_date`, incluindo os de `expiry`. Peças com idade informada não entram (seção 15, "Limites aceitos"). |
| `equipment`, pelo que o carro tem | Para cada upgrade instalado (RR6): as inspeções do item em `dict_inspection`; se não houver, a padrão da ficha, na ordem definida na seção 3.6 (CHK-02). |
| `terrain`, pelo terreno | Linhas de `dict_terrain_effect` de cada terreno marcado. As que têm `item_code` só entram se o item estiver instalado (CHK-04). |
| `gaps`, lacunas | Componentes visíveis, sem registro base, que têm item com linha em `dict_interval` ou são citados em `dict_terrain_effect` de um terreno marcado. |

Ordem em cada bloco: itens com `safety` primeiro (CHK-05), depois o que vence antes, depois `source_code`. No plano gratuito aparecem todos os itens do bloco `due_km` e os de `safety` dos outros; o restante é contado (CHK-06). Refazer a lista (viagem editada, registro novo) mantém as linhas existentes de `trip_check`, cria as novas e apaga só as que saíram e não estavam marcadas (CHK-07). Marcar um item de manutenção oferece criar o registro; marcar uma inspeção cria um registro `inspect` (CHK-03).

| Caso | Entrada | Esperado |
| --- | --- | --- |
| CK1 | Atual 84.200; viagem de 1.800 km; óleo do motor com `due_km` 84.800. | Entra em "vence durante a viagem" (84.800 é menor que 86.000). |
| CK2 | Mesmo carro; diferencial traseiro com `due_km` 118.600. | Não entra. |
| CK3 | Guincho registrado e removido em outubro. | Nenhuma inspeção de guincho. |
| CK4 | Terreno água; caixa de transferência sem registro. | Aparece em lacunas. |
| CK5 | Plano gratuito; 2 itens no bloco 1, 6 nos outros, 2 deles de segurança. | Mostra 4 itens e conta 4 ocultos. |
| CK6 | Mesma entrada, com e sem rede. | Resultado idêntico. |
| CK7 | Viagem editada de 1.800 para 3.000 km, com 3 itens já marcados. | Lista refeita; os 3 continuam marcados. |
| CK8 | Viagem com saída em 01/12/2026 e 6 dias; fluido de freio com `due_date` 06/12/2026; outro item com 07/12/2026. | `end_date` 06/12/2026. O primeiro entra em "vence por tempo"; o segundo não. |
| CK9 | Convidada marca um item do checklist. | Aceito; `done_by` é a convidada. Ela não edita a viagem. |
| CK10 | Item marcado em dois aparelhos sem rede; um deles desmarca antes de sincronizar, com `base_version` menor. | Fica marcado (seção 4, R12). |

### 9.5 Volta da viagem

| Nº | Regra |
| --- | --- |
| RV1 | O app pergunta o que aconteceu no dia seguinte a `end_date` e, sem resposta, de novo `trip_second_ask_days` dias depois. Sem resposta `trip_close_days` dias depois de `end_date`, a viagem passa a `closed`, sem revisões (CHK-08). Quem grava `closed` é o servidor, pela tarefa diária `job_trip_close`: toda viagem `planned` com `end_date` mais `trip_close_days` menor ou igual a hoje, no fuso do servidor. O aparelho nunca envia `closed`; enquanto a linha não chega, `packages/core` já trata como fechada a viagem `planned` que passou do prazo e para de perguntar. Resposta dada sem sinal dentro do prazo, que chega depois do fechamento, vale: a viagem passa a `returned` (seção 4, R3). |
| RV2 | Com resposta, `status = returned`. O km de chegada vira leitura (`odometer_reading` com `source = trip`). Cada ocorrência marcada cria os lembretes `post_trip` de `post_inspections`, com `fixed_due_date` igual ao dia da resposta mais `post_trip_days`. Concluir um deles cria um registro `inspect` e preenche `completed_record_id` (CHK-09). |
| RV3 | `advance_reminders` só se aplica quando a linha da baseline tem fonte. Antecipar é gravar, no lembrete `maintenance` do item, `snooze_km` com `advance_km` negativo e `cycle_key` com o ciclo atual (RL6), guardando o valor anterior de `snooze_km` em `advanced_from_km` e a viagem em `advanced_by_trip_id`. Se já havia um `snooze_km` válido para o ciclo atual, o novo valor é o anterior menos `advance_km`; adiamento de outro ciclo conta como zero e `advanced_from_km` fica nulo. A tela mostra o que mudou; desfazer devolve o valor anterior a `snooze_km` e limpa `advanced_from_km` e `advanced_by_trip_id` (CHK-10). |

| Caso | Entrada | Esperado |
| --- | --- | --- |
| V1 | Viagem com saída em 01/12/2026 e 6 dias, sem resposta. | `end_date` 06/12/2026; pergunta em 07/12/2026 e em 10/12/2026; `closed` em 13/12/2026. |
| V2 | V1; o usuário responde em 07/12/2026 com travessia de água. | `returned`; lembretes `post_trip` com vencimento em 14/12/2026. |
| V3 | V1; o usuário responde "nada disso". | `returned`, com `occurrences` vazia e nenhuma revisão. |
| V4 | Ocorrência com `advance_reminders` de 2.000 km para um item com `due_km` 84.800, sem adiamento; depois, desfazer. | `snooze_km` -2.000 com `cycle_key` do ciclo atual: `due_km` 82.800, com aviso; desfeito, volta a 84.800. |

### 9.6 Nível de evidência

Função do servidor `evidence_recalc(record_id)`, chamada por `sync_apply`, por `attachment_upload_done`, por `shop_link_answer` e por `shop_identity_remove`. O aparelho usa a mesma regra de `packages/core` para mostrar o selo antes de sincronizar, mas nunca grava `evidence`.

| Ordem | Condição | Nível (`level`) |
| --- | --- | --- |
| 1 | Registro `inherited`. | O de `inherited_level`. Não é recalculado por `evidence_recalc`; só `shop_identity_remove` o rebaixa (seção 8.3). |
| 2 | Existe `shop_confirmation` com `status = confirmed`, do registro ou da visita dele, com `answered_at` depois de `protected_changed_at`. | `shop_confirmed` |
| 3 | Existe anexo `photo` ou `invoice` com `upload_status = uploaded`, no registro ou na visita. | `evidenced` |
| 4 | Nenhuma das anteriores. | `declared` |

Campos protegidos (OFI-05): `item_code`, `item_text`, `nature`, `service_date`, `odometer`, `visit_id`, as chaves de `fields` com `essential = true` e as colunas `component_id`, `brand_code`, `brand_text`, `product_code`, `product_text` e `location_code` quando a chave reservada correspondente é essencial na ficha. `protected_changed_at` nasce com o `now()` do servidor na criação do registro. Depois, `sync_apply` grava `protected_changed_at = now()` no registro quando aceita alteração em um dos campos protegidos, ou em `service_date` ou `odometer` da visita. Por isso, um registro criado numa visita já confirmada, ou movido para ela, não herda o selo: a confirmação é anterior a ele. Anexar foto ou escrever observação não mexe nisso. Confirmação com `status = self` não muda o nível (OFI-11). Registro herdado cujo anexo não foi transferido mostra "comprovante com o dono anterior".

| Caso | Entrada | Esperado |
| --- | --- | --- |
| E1 | Registro com foto da galeria. | Com evidência; foto marcada "da galeria". |
| E2 | Visita confirmada; depois o dono anexa uma foto. | Continua confirmado. |
| E3 | Visita confirmada; depois o dono muda o km. | Com anexo na visita, volta a com evidência; sem anexo, a declarado. São dois testes. A comparação usa `answered_at` contra `protected_changed_at`. |
| E4 | Link aberto na sessão do dono e confirmado. | `self`; o nível não sobe. |
| E5 | Oficina responde que não reconhece. | Nível inalterado; resposta visível só ao dono: a convidada recebe a projeção com `closed`, sem o motivo. |
| E6 | Registro herdado com `inherited_level = shop_confirmed`, sem a linha de `shop_confirmation` no destino. | Continua `shop_confirmed`. |
| E7 | Registro só com anexo `manual`. | Declarado. |
| E8 | Registro com foto ainda em `upload_status = pending`. | Declarado no servidor; passa a com evidência em `attachment_upload_done`. |
| E9 | Aparelho tenta gravar `evidence` ou `inherited_level` por `sync_apply`. | Recusa: `not_allowed` e `invalid`. |
| E10 | Visita sem anexos, com dois registros, confirmada pela oficina; depois o dono cria um terceiro registro nela, sem anexo. | O terceiro fica `declared`: seu `protected_changed_at` é posterior a `answered_at`. Os dois primeiros continuam `shop_confirmed`. Mover para a visita um registro que já existia dá o mesmo resultado para ele. |

### 9.7 Plano e limites

Função `plan_check(action, account_state, limits)`, em `packages/core`, usada pelo app como cortesia e pelo servidor para decidir. Devolve `{allowed, would_block, trigger}`. Com `plan_enforced = false`, `allowed` é sempre verdadeiro e `would_block` diz se o limite teria barrado; o app então emite `paywall_shown` com `enforced = false`, para medir os gatilhos antes da 1.0.0 (PLN-11).

| Caso | Entrada | Esperado |
| --- | --- | --- |
| P1 | Conta gratuita com 1 veículo tenta adicionar outro. | `plan_required`, com a oferta. |
| P2 | Fim do teste com 2 veículos e 1 convidada. | Os dois veículos e a convidada continuam, em modo manual. Adicionar é bloqueado (PLN-12). |
| P3 | Gratuito com 1 veículo aceita uma transferência. | Aceita; fica com 2, sem poder adicionar outro (TRF-17). |
| P4 | Convidada de um veículo cadastra o próprio. | Permitido: o do convite não conta (GAR-16). |
| P5 | Nota com 6 itens enviada por foto. | 1 envio na cota; 6 registros propostos numa visita. |
| P6 | Leitura ilegível. | 0 envios na cota. |
| P7 | Gratuito no limite de armazenamento cria um anexo. | `plan_required` (`photo_limit`). O registro é salvo sem a foto; nada é apagado (PLN-08). |
| P8 | P1 com `plan_enforced = false`. | Aceito; `would_block = true`; evento `paywall_shown` com `enforced = false`. |
| P9 | Duas chamadas paralelas de `launch_parse` com 1 envio restante. | Uma passa; a outra recebe `quota_exceeded`. |
| P10 | `launch_parse` repetida com o mesmo `request_id`. | Mesmo resultado; 1 envio na cota. |
| P11 | Convidada lança por foto. | O envio sai da cota do dono do veículo. |
| P12 | Teste já usado no aparelho; conta nova no mesmo aparelho chama `trial_start`. | `conflict_state`; a conta segue gratuita (PLN-14). |

P1, P7 e P9 rodam com `plan_enforced = true`, ligado só no ambiente de teste. Com `plan_enforced = false`, a segunda chamada de P9 também passa e as duas são contadas (seção 6).

### 9.8 Relatório de venda

`report_view` monta, a partir do veículo e das escolhas em `sale_report`:

- Identificação: marca, modelo, ano e placa, inteira ou parcial (os três primeiros caracteres visíveis) (REL-03).
- Ficha do carro e upgrades instalados (RR6).
- Histórico: registros não excluídos, sem `hidden`, sem `merge_hidden_by_transfer_id` e fora de `hidden_record_ids`, com nível de evidência, data de criação, marca de estimado, de editado (RR5) e de incompleto, e "dono anterior" nos herdados. Selo `shop_confirmed` traz "confirmado por link, por [nome e telefone da oficina]" (OFI-12).
- Resumo: quantos registros exibidos em cada nível; quantos estimados; quantos editados; quantos não exibidos, com o texto "há registros não exibidos"; quantos excluídos nos últimos 12 meses (REL-04, REL-05).
- "Não exibidos" são os registros não excluídos, sem `merge_hidden_by_transfer_id`, que têm `hidden = true` ou estão em `hidden_record_ids`; o que está nos dois conta uma vez.
- "Excluídos" são os registros com linha `delete` em `record_edit` com `edited_at` nos últimos 12 meses e sem linha `restore` posterior do mesmo registro. Cada registro conta uma vez. Registro excluído e restaurado não conta. Registro preterido na conciliação (linha `merge`, seção 8.5) não conta.
- Lembretes vencidos, só com `show_overdue`.
- Texto fixo do limite honesto (REL-06).
- Nunca: valores, observações, notas fiscais, nome completo, telefone, e-mail, endereço ou CPF do dono (REL-08).

| Caso | Entrada | Esperado |
| --- | --- | --- |
| H1 | 10 registros não excluídos; 1 deles em `hidden_record_ids`; 1 com `hidden`; 1 que foi excluído há 2 meses e restaurado. Além deles, 2 excluídos há 3 meses e 1 excluído há 13 meses. | Exibe 8; "há registros não exibidos": 2; excluídos nos últimos 12 meses: 2. |
| H2 | Placa `ABC1D23` com `plate_masked = true`. | Mostra `ABC****`. |

## 10. Notificações e e-mails

Lembretes são notificações locais, agendadas pelo app a partir de `packages/core`, e chegam sem internet. O servidor envia e-mail para o que envolve outra pessoa e, como opção, para os lembretes.

| Aviso | Quando | Canal | Para quem |
| --- | --- | --- | --- |
| Vence em breve, vencido, reforço | Seção 9, RL8 a RL10 e RL14 | Local; e-mail opcional | Dono e convidados |
| Confirmar km | RL13 | Local | Dono e convidados |
| Conferência mensal | No dia `monthly_check_day`, se ligada | Local | Quem ligou (nasce ligada para o dono) |
| Registro incompleto | 24 horas depois, uma vez (RR3) | Local | Autor |
| Documento, validade, garantia, retorno, lembrete próprio | Pela data ou km (RL7) | Local; e-mail opcional | Dono e convidados |
| Volta da viagem | RV1 | Local | Dono |
| Revisão pós-viagem | RL7 | Local | Dono e convidados |
| Oficina respondeu | Na resposta | E-mail, e local na próxima sincronização | Dono. O motivo "não reconheço" só para o dono |
| Convite de motorista aceito, convidado saiu | No evento | E-mail, e local na próxima sincronização | Dono |
| Removido de um veículo; veículo transferido | No evento | E-mail | Convidado |
| Pedido de histórico | No pedido; lembrete único `request_reminder_days` depois | E-mail, com placa, modelo e primeiro nome do solicitante | Antigo dono |
| Convite de transferência | No envio | E-mail | Novo dono |
| Convite de transferência vencido ou aceito | No evento | E-mail e local | Dono de origem |
| Pedido liberado, com o prazo de 14 dias para aceitar | Na liberação | E-mail e local | Solicitante |
| Pedido recusado ou encerrado; liberação cancelada pelo antigo dono | No evento | E-mail e local, com texto neutro | Solicitante |
| Liberação aceita, dispensada, cancelada ou vencida | No evento | E-mail | Antigo dono |
| Transferência pode ser desfeita | No aceite, com a data de `undo_until` | E-mail | Dono de origem |
| Transferência desfeita | No evento | E-mail e local | Os dois |
| Fim do teste | 3 dias antes e no dia | Local | Conta |
| Teto diário de IA atingido; denúncia de pedido | No evento | E-mail | Administradores |

**Regras**

- No máximo uma notificação de lembrete por veículo por dia, agrupando os itens (LEM-09).
- Nenhuma notificação local entre `quiet_start_hour` e `quiet_end_hour`, no fuso do aparelho. O que cairia nesse intervalo sai às `quiet_end_hour`.
- Texto na voz do carro só em lembretes e checklist, com o apelido escolhido (LEM-10, CHK-11, DSG-06). E-mails para terceiros, avisos de segurança, transferência e cobrança têm tom neutro (DSG-07, DSG-10).
- Na tela bloqueada, o texto não mostra placa nem valores.
- Veículo arquivado não notifica. Com motivo `stolen` ou `total_loss`, o app não usa a voz do carro (GAR-10).
- As notificações locais são reagendadas a cada registro, confirmação de km e abertura do app.
- Na web, o aviso aparece ao abrir, e por e-mail se o usuário ativou.
- O e-mail de lembrete (`preference.email_reminders`) é montado por `job_email_reminders`, que recalcula os estados com `packages/core` no servidor e envia no máximo um e-mail por veículo por dia, só quando um item muda de estado.
- Todo e-mail tem como sair daquele tipo de aviso. Nenhum e-mail tem botão que execute ação sem login (TRF-03).
- Na 1.0.0, os serviços de notificação das lojas entram para os avisos que nascem no servidor; o e-mail continua como opção (PLT-03).

## 11. Segurança e privacidade

A regra de ouro: o servidor decide quem vê o quê. O app nunca recebe dado que a pessoa não pode ver, e nenhuma chave secreta sai do servidor.

**Autorização**

| Dado | Dono | Convidado ativo | Público com link |
| --- | --- | --- | --- |
| Veículo, registros, lembretes, viagens, checklist | Lê e escreve | Lê; escreve o que a tabela de 8.2 permite | Não |
| Observação do registro (`record_note`) | Lê todas; escreve nos registros `own` | Lê e escreve só as dos próprios registros | Não |
| Valores (`record_private`) e notas fiscais (`visit_private`, anexos `invoice`) | Lê e escreve | Não recebe; pode enviar a nota de um lançamento próprio, sem ler de volta | Não |
| Resposta "não reconheço" da oficina | Vê | Não vê | Não |
| Convites, link de confirmação da oficina, transferência, relatório, arquivar, excluir | Sim | Não | Não |
| Itens de uma visita com link de oficina | Não se aplica | Não se aplica | Só o que `shop_link_view` devolve |
| Relatório de venda | Não se aplica | Não se aplica | Só o que `report_view` devolve |
| Dicionário comum | Lê | Lê | Não |

**Segurança por linha**

- Toda tabela nasce com segurança por linha ativa, na mesma migração que a cria. Sem política escrita, ninguém lê nem escreve (DEF-01).
- Nenhuma tabela tem política de escrita para o app: toda escrita é feita por funções, com a credencial de serviço, depois de conferir a permissão.
- Políticas de leitura seguem os conjuntos da seção 3.1: por veículo (dono ou convidado ativo), só do dono, por pessoa e global. As tabelas de "não sincroniza" não têm política nenhuma.
- A chave de serviço, que ignora a segurança por linha, existe só no servidor (DEF-05).
- A sincronização lê o banco com credencial própria. Por isso as regras dos conjuntos são uma segunda barreira, testada à parte: cada aparelho só recebe os veículos de que a pessoa é dona ou convidada ativa, e o convidado não recebe o conjunto "só do dono".
- Como a segurança por linha não filtra coluna, o que o convidado não pode ver fica em tabelas separadas (`record_private`, `visit_private`, `shop_confirmation_private`, `record_note`), nunca em colunas de `record`. `record_edit` nunca guarda esses campos.

**Testes de segurança obrigatórios**

| Nº | Teste | Atende |
| --- | --- | --- |
| G1 | Lista todas as tabelas e falha se alguma estiver sem segurança por linha, ou se uma tabela de "não sincroniza" tiver política. | DEF-01 |
| G2 | A conta A não recebe nada do veículo da conta B, nem pela API do banco, nem pela sincronização. | DEF-02 |
| G3 | Com a sessão da convidada, direto na API do banco: `record_private`, `visit_private`, anexos `invoice`, `shop_confirmation_private` e `record_note` de outro autor voltam vazios; `attachment_url` de um `invoice` devolve `not_allowed`. | GAR-12 |
| G4 | Com a sessão do dono, tentar escrever direto em qualquer tabela pela API do banco: recusado. Tentar gravar `evidence` por `sync_apply`: `not_allowed`. | DEF-01 |
| G5 | Convidada removida: depois da sincronização, nenhuma linha do veículo fica no aparelho, e a API do banco não devolve nada dele. | GAR-15 |
| G6 | Cada operação da tabela de 8.2 que o convidado não pode fazer devolve `not_allowed`. `shop_link_create` e `shop_link_revoke` chamadas por convidada devolvem `not_allowed`. | GAR-12, OFI-01 |
| G7 | Conta que não é administradora chama `dict_revert`, `admin_decision_list`, `admin_dashboard`, `admin_shop_search` e `shop_identity_remove`: `not_allowed`. | DIC-14 |
| G8 | `history_request` para placa com e sem histórico: mesma resposta e mesma visão em `transfer_list`. | DEF-04 |

Em toda feature que toca o servidor, o QA roda os testes G já entregues até aquela feature (a coluna "Pronto quando" da seção 14 diz onde cada um nasce). Antes de cada versão, roda contra a produção todos os já entregues; a partir da 0.3.0, G1 a G8.

**Links públicos**

- Código aleatório de 128 bits ou mais; o banco guarda só o SHA-256 (DEF-03). Vale para oficina, relatório, convite de motorista e convite de transferência.
- Cada link dá acesso a uma coisa, tem validade e pode ser revogado: `shop_link_revoke`, `report_disable`, `invite_revoke`, `transfer_cancel`.
- O código vai no fragmento do endereço e é enviado ao servidor no corpo da chamada, para não ficar nos registros de acesso.
- Páginas de relatório e de oficina pedem aos buscadores para não indexar, não carregam nada de terceiros e devolvem título e descrição genéricos na prévia.
- Limite de tentativas por endereço (seção 8.6).

**Resumo do aparelho (`device_hash`)**

SHA-256 de um identificador de instalação que o sistema fornece ao app (o identificador do aparelho no Android; o identificador por fornecedor no iPhone). É enviado em `sync_apply`, `trial_start` e nas funções do funil. Na web é nulo: contas só de web não contam para o consenso do dicionário (DIC-03), e na web o teste é controlado só pela conta (PLN-14). Limite aceito: reinstalar o app em alguns aparelhos troca o identificador.

**Abuso e fraude**

| Risco | Barreira |
| --- | --- |
| Descobrir se uma placa está no app | `history_request` responde sempre igual e a tela mostra o pedido cego; limite de 3 pedidos por dia (DEF-04). |
| Tomar o histórico de outra pessoa | Liberação só em tela com login e reautenticação, com confirmação de venda; o antigo dono cancela a liberação antes do aceite; aceite só pelo solicitante; 7 dias para desfazer (TRF-03, TRF-05, TRF-10). |
| Convite de transferência interceptado | Só a conta com o e-mail convidado aceita (TRF-01). |
| Dono se confirmar como oficina | Marcação `self` por sessão e por resumo de rede e navegador; telefone de quem confirmou no relatório; rótulo "confirmado por link" (OFI-11, OFI-12). |
| Oficina citada sem saber | Contato na página pública e no relatório; `shop_identity_remove` apaga nome e telefone da confirmação e da linha de `shop` no veículo e derruba o selo, inclusive nas cópias feitas por transferência. Limite aceito: o dono pode digitar o nome de novo num registro; isso é declaração dele, sem selo. |
| Promover termo falso no dicionário | Regra de independência, lista de bloqueio e `dict_revert` (DIC-03, DIC-14, DIC-15). |
| Renovar teste e cota com e-mail novo | Controle por conta e por `device_hash` (PLN-14). |
| Instrução maliciosa numa nota | Conteúdo tratado como dado; saída validada (DEF-07). |
| Uso da IA por fora do app | Toda chamada passa pelo servidor, com sessão, cota e limite (DEF-06). |
| Usar o app para enviar e-mail a qualquer endereço | `transfer_send` com reautenticação e limite diário. |

**O que a LGPD pede e fica registrado**

| Ponto | Como |
| --- | --- |
| Base legal por finalidade | Tabela na política de privacidade: execução do serviço, consentimento para eventos de uso, legítimo interesse para segurança. Texto com o advogado. |
| Registro de consentimento | Tabela `consent`, com versão e data. Sem os quatro aceites vigentes, o app não sai da tela de entrada (PRV-08, PRV-10, TRF-12). |
| Canal do titular e encarregado | E-mail de contato no app, no site e nas páginas públicas, inclusive para terceiros citados, como oficinas. |
| Fornecedor de IA e região dos serviços | Região e transferência internacional documentadas na prova técnica e na política. |
| Retenção | Lixeira de 30 dias, backup de `backup_retention_days`, registros de acesso de 30 dias, áudio apagado logo depois da transcrição. |
| Eventos | Levam `profile_id`: entram na exportação e perdem a ligação na exclusão. |
| Teste por aparelho | `trial_device` sobrevive à exclusão só como resumo do aparelho, sem conta; a política informa. |
| Coleta mínima | Nome, e-mail e dados do veículo; nada de CPF, endereço, localização ou contatos (PRV-01). |

**No aparelho**

- O banco local é cifrado, com a chave no armazenamento seguro do sistema. Na web, a forma de cifrar é decisão de B3b.
- Sair da conta apaga o banco local e os arquivos baixados, com o aviso da seção 4.
- O dono encerra sessões de outros aparelhos pela tela de privacidade e conta (`session_revoke_others`, GAR-17).

**Privacidade**

- Fotos perdem os dados de local antes do envio; nenhuma tabela tem campo de localização (PRV-02).
- Arquivos são privados; o app e as páginas públicas usam endereços temporários (`file_url_ttl_seconds`, DEF-08).
- Notas fiscais nunca aparecem em página pública, relatório ou link da oficina, e só passam na transferência com `include_invoices` (PRV-03).
- Áudio é apagado depois da transcrição (IA-22).
- Eventos não levam placa, nome, e-mail nem texto digitado (seção 12).
- A base comum do dicionário não recebe dado pessoal: vale a seção 5.5 (DIC-08, PRV-07).
- Estatísticas do dicionário só saem agregadas, com pelo menos `stats_min_vehicles` veículos por recorte (PRV-09).
- Exportação e exclusão conforme as seções 3.8 e 8.3 (PRV-04, PRV-05).
- Backup diário em produção, ativo antes do teste fechado, com teste de restauração antes do teste fechado e de novo antes da 1.0.0 (DEF-10).

**Configuração dos serviços**

O agente configura o projeto no Supabase, o serviço de sincronização, o login com Google, o Cloud Run, o repositório com o ramo principal protegido (GIT-04) e, na 1.0.0, as lojas e o domínio. Ele para e chama o responsável para login, código de verificação, pagamento, aceite de contrato, verificação de identidade e ações sem volta. Chaves vão direto do painel para o cofre de segredos do serviço. Verificação em duas etapas ativa em todas as contas de serviço.

## 12. Eventos e métricas

Cada métrica da seção 21 do PRD nasce de eventos desta lista. Um evento leva o nome, a conta, o veículo e poucas propriedades de lista fechada, nunca placa, nome, e-mail ou texto digitado. O app envia por `event_send`; os marcados "servidor" são gravados pelas funções.

| Evento | Propriedades | Alimenta |
| --- | --- | --- |
| `account_created` (servidor) | método de entrada | Cadastro de veículo |
| `vehicle_created` | com ou sem placa | Cadastro de veículo |
| `onboarding_done` | quantos upgrades e trocas informados | Ativação |
| `record_created` | ficha, natureza, origem (`manual`, `photo`, `voice`, `text`, `checklist`, `monthly_check`), completo ou não, `first_use` | Ativação, hábito, registro completo |
| `record_completed` | horas até completar | Registro completo |
| `app_opened` | veio de notificação ou não | Consulta espontânea |
| `search_used`, `component_viewed`, `electric_map_viewed` | nenhuma | Consulta espontânea, hábito |
| `reminder_shown` | tipo, momento (`soon`, `due`, `reinforce`) | Lembrete atendido |
| `reminder_resolved` | tipo, dias até o registro | Lembrete atendido |
| `monthly_check_done` | nenhuma | Hábito |
| `term_resolved` | `local`, `funnel_no_ai`, `funnel_ai` ou `asked_user` | Reconhecimento sem IA |
| `ai_call` (servidor) | função, rótulo do modelo, custo, resultado | Custo de IA por conta ativa |
| `trip_created`, `trip_check_done`, `trip_returned` | quantos terrenos, itens, ocorrências | Uso do checklist |
| `shop_link_created`, `shop_link_answered` (servidor) | resultado | Confirmação da oficina |
| `transfer_started`, `transfer_completed`, `transfer_undone` (servidor) | caminho (`sent`, `requested`) | Transferência |
| `report_created`, `report_viewed` (servidor) | nenhuma | Relatório |
| `member_invited`, `member_joined` (servidor) | nenhuma | Convidados |
| `paywall_shown` | gatilho, `enforced` | Gatilho de assinatura |
| `trial_started`, `subscribed` (servidor) | gatilho | Gatilho de assinatura (PLN-07) |
| `dict_promoted`, `dict_merged`, `dict_demoted`, `dict_reverted` (servidor) | nenhuma | Saúde do dicionário |
| `rate_limited` (servidor) | função | Abuso |
| `sync_refused` | tabela, código de erro | Saúde da sincronização |

**Como cada métrica é calculada**

| Métrica | Conta |
| --- | --- |
| Cadastro de veículo | Contas com `vehicle_created`, sobre `account_created`. |
| Ativação | Contas com 3 ou mais `record_created` com `first_use = false` nos 7 dias depois de `account_created`. |
| Hábito | Contas com `record_created`, `monthly_check_done`, `search_used`, `component_viewed` ou `electric_map_viewed` entre o dia 30 e o dia 60. |
| Consulta espontânea | Contas com `app_opened` sem origem em notificação, por mês. |
| Lembrete atendido | `reminder_resolved` em até 30 dias, sobre `reminder_shown`. |
| Registro completo | `record_created` completos sobre o total; `record_completed` sobre os incompletos. |
| Reconhecimento sem IA | `term_resolved` com `local` ou `funnel_no_ai`, sobre o total. |
| Custo de IA por conta ativa | Soma de `ai_call_log.cost_micros` do mês, sobre contas com qualquer evento no mês. |
| Uso do checklist | `trip_created` e `trip_check_done`. |
| Confirmação da oficina | `shop_link_answered` com resultado `confirmed`, sobre `shop_link_created`. |
| Gatilho de assinatura | `subscribed` por gatilho, a partir da 1.0.0. |

**Regras**

- O app marca a origem de `app_opened` ao abrir por um toque na notificação local.
- Eventos criados sem sinal entram em `local_outbox` e sobem depois, com a hora original em `client_at`.
- O painel interno mostra as métricas por semana e o custo de IA por lançamento e por conta ativa. Só administradores.
- O usuário pode desligar os eventos de uso na tela de privacidade (`usage_events_enabled`); os de segurança (`rate_limited`, `sync_refused`) e os de cobrança (`trial_started`, `subscribed`) continuam.
- Eventos levam `profile_id`, logo são dado pessoal: entram na exportação e perdem a ligação na exclusão.

## 13. Estratégia de testes

Tudo o que pode ser testado roda na máquina local, antes de qualquer envio. O GitHub não roda testes durante o desenvolvimento; a esteira roda só em marca de versão (GIT-05).

**Camadas**

| Camada | O que cobre | Ferramenta | Quando roda |
| --- | --- | --- | --- |
| Unitários | Todos os casos da seção 9 (K, RG, L, CK, V, E, P, H) e, da seção 5, os casos N de `normalize` e os casos CO de `coherence_check`. | Testes em TypeScript | A cada alteração em `packages/core`. |
| Conteúdo | `content:check`, com o teste de cobertura. | Script | A cada alteração em `packages/content`. |
| Servidor | Funções da seção 8, incluindo cada transição e cada corrida da tabela 8.5, e os testes G da seção 11 já entregues até a feature. | Supabase local | A cada feature que toca o servidor. |
| Sincronização | Cenários S1 a S10 da seção 4. | Testes de integração do cliente de sincronização, com dois clientes e a rede cortada por comando | Em toda feature que grava dados, com os cenários S já entregues até ela. |
| IA | Conjuntos da seção 6. | Script com o fornecedor real | Na prova técnica, a cada troca de modelo e antes de cada versão. |
| Tela | Jornadas abaixo. | Maestro, no emulador Android | A cada feature com tela. |
| Web | App web e páginas públicas. | Navegador automático | A cada feature que as toca. |
| QA operando | A feature de verdade, no app e na web. | Agente de QA | Em toda entrega. |

**Jornadas automáticas**

| Nº | Jornada | Etapa |
| --- | --- | --- |
| J1 | Rafael cria conta, aceita os termos, cadastra A Bruta, faz o primeiro uso e vê o que vence. | 1 |
| J2 | Rafael lança o óleo do diferencial, salva incompleto e completa depois. | 1 |
| J3 | Rafael instala a tomada 12V e acha o fusível no mapa elétrico, em modo avião. | 1 |
| J4 | Lembrete vence, Rafael registra a troca e o lembrete reinicia. | 1 |
| J5 | Rafael edita, exclui e restaura um registro da lixeira. | 1 |
| J6 | Rafael arquiva o veículo com motivo e reativa. | 1 |
| J7 | Carla fotografa a nota com dois itens, revisa, descarta a mão de obra e confirma. | 2 |
| J8 | Carla lança por voz, corrige a transcrição e confirma. | 2 |
| J9 | Rafael cria a viagem de 1.800 km, marca o checklist, volta e gera as revisões. | 2 |
| J10 | Termo fora da baseline vira item privado e é reconhecido na segunda vez. | 2 |
| J11 | Rafael envia a visita à oficina; Seu Antônio confirma em outro navegador. | 3 |
| J12 | Rafael abre o próprio link e confirma: o nível não sobe. | 3 |
| J13 | Rafael convida a Bia; ela lança com observação, não vê valores, adia um lembrete, é removida, e os registros ficam como "ex-motorista". | 3 |
| J14 | Marcos gera o relatório, oculta um registro e desliga o link. | 3 |
| J15 | Marcos transfere para a Juliana; ela aceita e vê "dono anterior". | 3 |
| J16 | Juliana solicita; Marcos libera meses depois; Juliana vê o resumo e aceita; conciliação; Marcos desfaz em 7 dias. | 3 |
| J17 | Um estranho solicita a placa do Rafael; ele recusa e bloqueia. | 3 |
| J18 | Fim do teste com dois veículos e convidada: tudo continua em modo manual. | Lançamento |
| J19 | Rafael cria um item próprio sem sinal, escolhe a ficha, e o item aparece no autocompletar. | 1 |
| J20 | Rafael agrupa dois registros numa visita, à mão. | 1 |

**Condições de aparelho**

Modo avião, rede lenta, fonte do sistema em 200%, leitor de tela no caminho de lançar registro, modo claro e escuro, tela de 360 px de largura (PLT-13, PLT-15, DSG-15).

**Dados de teste**

O ambiente local nasce com as personas do PRD e os dados do pedido 2 da Cinema: Rafael, A Bruta, os upgrades, a nota da preparadora e a viagem de 1.800 km. A Bruta tem uma leitura real de 84.200 km em 30/11/2026 e leituras reais anteriores, coerentes com os casos da seção 9. Há contas prontas de Carla, Marcos, Juliana e Bia, e uma página de Seu Antônio. Notas e áudios de teste são reais, anonimizados, cedidos pelo responsável.

**Como as jornadas ficam automatizáveis**

- **Relógio controlável:** o app de teste aceita uma data injetada, e o servidor local aceita um deslocamento de relógio, para J4, J16 e J18 não dependerem de esperar dias.
- **IA simulada:** nas jornadas de tela, `launch_parse`, `ask_vehicle` e `dict_resolve` respondem com respostas gravadas. A IA real é testada à parte, pelos conjuntos da seção 6.
- **Foto e áudio:** o app de teste tem um atalho que carrega um arquivo de exemplo no lugar da câmera e do microfone.
- **Entrada:** as jornadas usam e-mail e senha de teste. O login com Google tem um teste manual por etapa.
- **E-mails:** o ambiente local captura os e-mails enviados, e as jornadas J13 e J15 a J17 leem o link de lá.
- **Um aparelho por jornada:** as jornadas de tela usam um aparelho. Os cenários com dois clientes são os S1 a S10.
- **Apelido e rede:** J1, J4 e J9 rodam nas três formas de apelido. J2, J3, J7, J9 e J19 rodam também com a rede cortada no meio. As demais rodam uma vez.
- **Medidas:** PLT-13 por inspeção automática do tamanho e da posição dos alvos; PLT-14 por cronômetro no roteiro, em emulador de configuração fixa, em modo avião.

**O que fica fora dos testes automáticos**

- Notificação com o aparelho de verdade bloqueado: teste manual por etapa.
- Leitura sob sol forte e uso com uma mão: avaliação do responsável.
- iPhone: rodada própria antes da 1.0.0 (L-01).
- Cobrança nas lojas: ambiente de teste das lojas, na 1.0.0.

## 14. Plano de construção

A construção segue a ordem do PRD: identidade, protótipo, baseline, prova técnica, três etapas, teste fechado e lançamento. Cada feature é uma tarefa do orquestrador, com ramo próprio e aprovação do QA. Ao fim de cada etapa, o trabalho para e aguarda validação humana.

**Regras do plano**

- **O que é definitivo e o que é descartável antes do design:** B1 (repositório) e B2 (ambiente local e primeira tabela) são definitivos. Em B3, o código de tela e as funções de prova são descartáveis; ficam as decisões em `doc/decisoes.md` e os conjuntos de teste. Em B4, a configuração do serviço no Cloud Run é definitiva; a página e o app publicados ali na prova são descartáveis. B1 a B4 podem correr em paralelo com os pedidos da Cinema. B5 em diante espera `doc/DESIGN.md`.
- **B7 antes de qualquer gravação:** toda feature que grava dados (todas as F1, F2 e F3, exceto F3-08) depende de B7, mesmo quando a coluna "Depende de" cita só a feature anterior. Nenhuma tabela é escrita por outro caminho que não `sync_apply` ou uma função da seção 8.
- **Pronto quando:** além da coluna de cada feature, vale sempre a definição de pronto da seção 1. Requisitos transversais (PLT-06, PLT-08, PLT-12, PLT-13, PLT-15, PRV-01, PRV-02, DEF-01, DEF-02, DEF-05, DEF-08, DEF-09, DSG-06 a DSG-10, IA-10) valem para toda feature com tela ou com servidor, mesmo sem citação.
- **Excluir e exportar acompanham o projeto:** toda feature que cria tabela atualiza `account_export` e `account_delete`. Antes de F1-11 existir, a tabela nova é anotada em `doc/decisoes.md` e F1-11 a cobre.
- **Features grandes são divididas pelo orquestrador:** F1-03, F1-05, F1-07, F1-08, F2-04, F3-02, F3-04 e F3-05 viram duas ou três tarefas cada, com o mesmo ID e sufixo de letra.
- **Planos nas etapas 1 a 3:** as telas já consultam `plan_check`, que responde "liberado" enquanto `plan_enforced = false`. Os gatilhos são medidos desde a etapa 1 (PLN-11). L-03 só liga os limites e as ofertas.
- **Ramo:** a coluna "Ramo" dá o ID do PRD que entra no nome do ramo (GIT-01).

**Antes de qualquer código do app**

| ID | Tarefa | IDs do PRD | Quem | Pronto quando |
| --- | --- | --- | --- | --- |
| D1 | Pedido 1 da Cinema: 10 direções de identidade em HTML. | DSG-03, DSG-04, DSG-11, DSG-13 | Cinema; o responsável escolhe | Uma direção escolhida pelo responsável. |
| D2 | Pedido 2 da Cinema: 5 protótipos navegáveis; depois, `doc/DESIGN.md`. | DSG-12 a DSG-15 | Cinema; o responsável escolhe | Protótipo escolhido e `doc/DESIGN.md` no repositório. |

**Baseline, em paralelo, sem depender do design**

| ID | Tarefa | IDs do PRD | Ramo | Depende de | Pronto quando |
| --- | --- | --- | --- | --- | --- |
| C1 | Esquema dos arquivos de `packages/content`; `normalize`, `normalize_plate` e `search_items` em `packages/core`. | BAS-05, BAS-06 | BAS-05 | B1 | Os casos N da seção 5 passam; esquemas validam um arquivo de exemplo. |
| C2 | Levantamento da baseline, sistema por sistema, com um relatório por sistema. | BAS-01 a BAS-04, BAS-07 | BAS-01 | C1 | Todos os blocos da seção 11 do PRD entregues, com fonte onde exigido. |
| C3 | Lista de 200 frases de teste, feita por agente que não fez C2, com 50 reservadas. | BAS-11 | BAS-11 | nenhuma | Lista revisada pelo responsável. |
| C4 | `content:check` e ajuste da baseline até passar. | BAS-12, BAS-13 | BAS-12 | C2, C3 | 90% nas frases de ajuste e 85% nas reservadas; os 11 passos da seção 5.7 passam. |
| C5 | Revisão por amostragem e aprovação dos itens de segurança. | BAS-08, BAS-09 | BAS-08 | C4 | `approved_by` preenchido pelo responsável; aprovação registrada. |

**Prova técnica e base**

| ID | Feature | IDs do PRD | Ramo | Depende de | Pronto quando |
| --- | --- | --- | --- | --- | --- |
| B1 | Repositório, pastas, esteira local, verificação de segredos, arquivo de mudanças, ramo principal protegido. | GIT-01 a GIT-09, PLT-01 | GIT-08 | nenhuma | Um commit com credencial falsa é barrado; os comandos de teste rodam localmente. |
| B2 | Supabase e sincronização locais; `profile` com segurança por linha; testes G1 e G2. | DEF-01, DEF-02, DEF-09, PLT-05 | DEF-01 | B1 | G1 e G2 passam no ambiente local. |
| B3a | Prova: registro sem sinal entre Android e web, por uma `sync_apply` mínima. | PLT-08, PLT-10 | PLT-10 | B2 | S1 e S2 passam na prova; hospedagem da sincronização decidida. |
| B3b | Prova: mesmo código de tela no Android e na web, com banco local. | PLT-01, PLT-06 | PLT-01 | B2 | Decisão registrada sobre banco cifrado e várias abas na web. |
| B3c | Prova: foto de nota vira proposta, com custo medido, em pelo menos dois fornecedores. | IA-02, IA-14, IA-15, IA-18, PRV-06 | IA-02 | B2; cinco notas reais cedidas pelo responsável | Fornecedor, modelos, custo por envio, teto diário e não treino decididos. |
| B3d | Prova: termo fora da baseline passa pelo funil. | DIC-01 | DIC-01 | B2, C1 e uma amostra de C2 com 50 itens ou mais | Modelo e dimensão dos vetores e limiares iniciais decididos. |
| B3e | Prova: notificação local com o app fechado. | LEM-08 | LEM-08 | B2 | Resultado em dois aparelhos Android registrado. |
| B3f | Prova: página pública por link e e-mail transacional. | DEF-03, PLT-07 | DEF-03 | B2 | Fornecedor de e-mail decidido. |
| B4 | Serviço no Cloud Run com o app web e uma página pública; geração do arquivo Android instalável, por build local, sem loja. | PLT-02, PLT-05 | PLT-02 | B3a, B3b | A web abre no endereço `run.app`; o arquivo Android instala num aparelho. |
| B5 | Tema, componentes de tela e arquivo de textos nas três formas de apelido, a partir de `doc/DESIGN.md`. | DSG-06 a DSG-10, DSG-14, DSG-15, PLT-12, PLT-13, PLT-15 | DSG-14 | D2, B1 | Catálogo de componentes aprovado pelo QA em claro e escuro, com fonte em 200%. |
| B6 | Entrada com Google e e-mail, recuperação, troca de e-mail, sessões e consentimento. | GAR-01, GAR-17, PRV-08, PRV-10, TRF-12 | GAR-01 | B2, B5, B8 | J1 até o cadastro; sem os quatro aceites a conta não avança. |
| B7 | `sync_apply` completa (seção 8.2, regras R1 a R17), `sync_op`, tabelas locais, `plan_check`, `config_public` e `config_private` com as chaves da seção 16, papel de administrador, conjuntos de sincronização. | REG-20, PLT-09, PLT-10, PLN-09, PLN-11 | REG-20 | B2, B3a, D2 | S1, S2, S3, S5 e S10 passam sobre uma tabela de teste; G4 passa. |
| B8 | Backup diário e teste de restauração; fornecedor de e-mail em produção; agendador. | DEF-10 | DEF-10 | B4, B3f, D2 | Restauração testada num projeto vazio; um e-mail de teste chega. |

**Etapa 1, a gaveta (0.1.0)**

| ID | Feature | IDs do PRD | Ramo | Depende de | Pronto quando |
| --- | --- | --- | --- | --- | --- |
| F1-01 | Veículo, apelido e componentes. | GAR-02 a GAR-05, GAR-09 | GAR-02 | B6, B7, F1-02 | J1 no cadastro; placa antiga e Mercosul dão o mesmo `plate_norm`; placa fora dos dois formatos devolve `invalid`. |
| F1-02 | Carga da baseline nas tabelas `dict_*`, busca local de itens, marcas e produtos. | REG-01, REG-05, DIC-05 a DIC-07, DIC-12, DIC-17, BAS-10 | REG-01 | C5, B7 | S8 passa; sugestão aparece em modo avião; `dict_meta.baseline_version` gravada. |
| F1-03 | Registro com as sete fichas, natureza, "não sei", "completar depois", "repetir o último", "criar item", avisos de conferência, observação e valor. | REG-02 a REG-04, REG-06 a REG-08, REG-10, REG-14, REG-19, DIC-02 | REG-02 | F1-01, F1-02 | J2 e J19; casos RG1 a RG4; teste G3 para valor e observação. |
| F1-04 | Anexos, câmera, envio de arquivos, nível de evidência, nota guardada e nota repetida. | EVD-01 a EVD-07, PRV-02, PRV-03, PLT-11, DEF-08, PLN-08 | EVD-01 | F1-03, F1-13 | Casos E1, E7, E8, E9; foto enviada sem dado de local. |
| F1-05 | Histórico, busca, visão por componente, edição, histórico de edições, lixeira. | REG-09, REG-11 a REG-13, GAR-07 | REG-09 | F1-03 | J5; caso RG5; S2, S3 e S10 sobre `record`; `restore` por `sync_apply`. |
| F1-06 | Km, leituras e estimativa. | LEM-05 a LEM-07 | LEM-05 | F1-03 | Casos K1 a K14. |
| F1-07 | Lembretes de manutenção, intervalo e ajuste, uso severo, lembretes próprios, adiar, silenciar, notificações locais. | LEM-01 a LEM-04, LEM-08 a LEM-14, LEM-19 | LEM-01 | F1-06 | J4; casos L1 a L30; `reminders_missing` cria as linhas de `maintenance` e os demais tipos seguem a tabela da seção 3.4. |
| F1-08 | Upgrades, ficha do carro, mapa elétrico, cartão de calibragem, coerência, PDF da ficha. | UPG-01 a UPG-12, DIC-19 | UPG-01 | F1-03, F1-04, B4 | J3; casos RG6 e RG7; casos CO1 e CO2 de `coherence_check`; mapa elétrico com fotos em modo avião. |
| F1-09 | Primeiro uso e tela inicial. | GAR-06, GAR-08, LEM-18 | GAR-06 | F1-07, F1-08, F1-10 | J1 completa; regra RR9. |
| F1-10 | Documentos, validade, retorno, garantia, conferência mensal, total gasto. | LEM-15 a LEM-17, REG-16 a REG-18 | LEM-15 | F1-07 | Casos L21 a L26; cada tipo se conclui como diz a regra RL7. |
| F1-11 | Arquivar com motivo, reativar, excluir veículo, exportar e excluir conta. | GAR-10, PRV-04, PRV-05, PLN-01 | GAR-10 | F1-01 | J6; exportação contém todas as tabelas da conta; exclusão segue a seção 3.8; `account_delete` com `confirm = false` devolve a prévia e não muda nada. |
| F1-12 | E-mail de lembrete opcional, eventos e painel de métricas. | PRV-09, seção 21 do PRD | LEM-09 | F1-07, B8 | Cada métrica da seção 12 aparece no painel com os dados de teste. |
| F1-13 | Visita manual: agrupar registros com data, km, oficina e nota. | REG-15 | REG-15 | F1-03 | J20; alterar a data da visita altera a dos registros. |
| F1-14 | Fila de envio visível, recusados, estados sem sinal, medida de abertura. | PLT-08, PLT-09, PLT-14 | PLT-09 | F1-05 | Abertura em até 2 segundos em modo avião; sair da conta com fila avisa. |

Paralelos possíveis: F1-04, F1-05, F1-06, F1-08 e F1-13 depois de F1-03.

**Etapa 2, lançamento inteligente (0.2.0)**

| ID | Feature | IDs do PRD | Ramo | Depende de | Pronto quando |
| --- | --- | --- | --- | --- | --- |
| F2-01 | Interface única de IA no servidor, cota com reserva, medição, `ai_request`. | IA-15, IA-16, IA-18, DEF-05 a DEF-07, PRV-06 | IA-16 | 0.1.0 | Casos P5, P6, P9, P10, P11; com `plan_enforced = false`, o uso é contado e ninguém recebe `quota_exceeded` da conta. |
| F2-02 | Funil do dicionário e itens privados. | DIC-01, DIC-08, DIC-11, DIC-16, DIC-18, IA-09, PRV-07 | DIC-11 | F2-01 | J10; termo com telefone ou com CEP não vira candidato. |
| F2-03 | Texto livre para ficha, com revisão. | IA-01, IA-06, IA-07 | IA-01 | F2-02 | Conjunto de 50 frases da seção 6. |
| F2-04 | Foto de nota, rótulo e hodômetro; QR code e código de barras no aparelho; revisão; visita. | IA-02 a IA-04, IA-13, IA-14, IA-19 a IA-21, IA-24 | IA-02 | F2-03, F1-04, F1-13 | J7; conjuntos de notas, rótulos e hodômetro da seção 6. |
| F2-05 | Voz e transcrição. | IA-05, IA-22, IA-23 | IA-05 | F2-03 | J8; o áudio não existe no servidor depois da resposta. |
| F2-06 | Pergunta sobre o carro. | IA-08, IA-11, IA-12 | IA-08 | F2-01 | Conjunto de 20 perguntas da seção 6. |
| F2-07 | Promoção, faxina, correção, lista de decisões (`admin_decision_list`), reverter e painel do dicionário. | DIC-03, DIC-04, DIC-09, DIC-10, DIC-13 a DIC-15 | DIC-03 | F2-02, F1-12 | Promoção com 3 contas independentes em teste; G7. |
| F2-08 | Viagem e checklist. | CHK-01 a CHK-07, CHK-11 | CHK-01 | 0.1.0 | Casos CK1 a CK10; S7; desmarcar bloqueado enquanto a marcação não sincronizou. |
| F2-09 | Volta, ocorrências e revisões. | CHK-08 a CHK-10 | CHK-08 | F2-08 | J9; casos V1 a V4; `job_trip_close` fecha a viagem sem resposta. |
| F2-10 | Fila sem sinal para foto, voz e termo novo. | IA-17, DIC-18 | IA-17 | F2-04, F2-05 | S4. |

Paralelos possíveis: F2-08 e F2-09 correm ao lado de F2-01 a F2-07.

**Etapa 3, gente em volta do carro (0.3.0)**

| ID | Feature | IDs do PRD | Ramo | Depende de | Pronto quando |
| --- | --- | --- | --- | --- | --- |
| F3-01 | Links públicos: código, validade, revogação, limites, páginas em `apps/public`. | DEF-03, DEF-04, PLT-07 | DEF-03 | 0.2.0, B4 | Código não aparece nos registros de acesso; limite de tentativas funciona. |
| F3-02 | Link e página da oficina, criado só pelo dono; marcação `self`; lista de oficinas; oficina no lembrete; busca e remoção de identidade pelo administrador. | OFI-01 a OFI-09, OFI-11 | OFI-01 | F3-01, F1-13 | J11 e J12; casos E2 a E5 e E10; convidada recebe `not_allowed` em `shop_link_create`; `admin_shop_search` acha a confirmação. |
| F3-03 | Motoristas convidados, `vehicle_person`, carência do removido. | GAR-11 a GAR-16 | GAR-11 | F3-01, B8 | J13; G3, G5, G6; S6. |
| F3-04 | Transferência enviada pelo dono: prévia, convite, aceite, cópia, desfazer. | TRF-01, TRF-07 a TRF-11, TRF-15, TRF-17 | TRF-01 | F3-01, F3-03 | J15; S9; caso P3; cada transição `sent` da tabela 8.5; a cópia cria componentes padrão, linhas de `evidence` e nenhuma linha com autor; `shop_identity_remove` alcança os selos copiados. |
| F3-05 | Solicitação cega com procura diária, liberação com login e reautenticação, cancelamento da liberação, aceite do solicitante, recusa, bloqueio, denúncia, exclusões com transferência aberta. | TRF-02 a TRF-05, TRF-14 | TRF-02 | F3-04 | J16 até o aceite; J17; G8; cada transição `requested` e cada corrida da tabela 8.5; `job_history_search` casa um pedido aberto com um cadastro novo; novo pedido depois de `expired`, `declined`, `cancelled` e `undone`. |
| F3-06 | Conciliação de históricos e cadeia de donos. | TRF-06, TRF-13, TRF-16 | TRF-06 | F3-05 | J16 completa; desfazer depois da conciliação devolve os registros próprios; conciliar em `completed` manda o preterido à lixeira, sem `merge_hidden_by_transfer_id`. |
| F3-07 | Relatório de venda: página, PDF, QR code, renovar e desligar. | REL-01 a REL-08, OFI-12 | REL-01 | F3-01, F3-02, B4 | J14; casos H1 e H2; nenhum dado pessoal na página. |
| F3-08 | Material de apresentação para a oficina, pela Cinema. | OFI-10 | OFI-10 | F3-02 | Imagem e texto aprovados pelo responsável. |

**Teste fechado**

| ID | Tarefa | IDs do PRD | Depende de | Pronto quando |
| --- | --- | --- | --- | --- |
| T-01 | Abrir o teste fechado: backup ativo, restauração testada, testes G1 a G8 contra a produção, testadores definidos pelo responsável, aviso de que os dados são de teste. | DEF-10, PLN-11 | B8, 0.3.0, plano de lançamento do responsável | Lista de testadores registrada; restauração testada; painel de métricas no ar. |
| T-02 | Acompanhar e fechar: métricas por semana, notas e frases reais para os conjuntos de IA, revisão das premissas da seção 15. | LEM-19, seção 21 do PRD | T-01 | O responsável valida o sinal de hábito (PRD, seção 21) e confirma ou muda cada premissa. |

**Lançamento (1.0.0)**

| ID | Feature | IDs do PRD | Ramo | Depende de | Pronto quando |
| --- | --- | --- | --- | --- | --- |
| L-01 | iPhone: geração, rodada de ajustes e teste em aparelho. | PLT-01, PLT-04 | PLT-04 | 0.3.0, contas de desenvolvedor | J1 a J17 operadas no iPhone pelo QA. |
| L-02 | Contas de desenvolvedor e fichas das lojas. | DSG-02, DSG-03, PLT-03 | DSG-02 | D1 | Fichas aprovadas pelo responsável. |
| L-03 | Planos, teste de 30 dias, limites e telas de oferta; liga `plan_enforced`. | PLN-01 a PLN-06, PLN-08, PLN-09, PLN-12, PLN-14, GAR-09, GAR-14, CHK-06, UPG-10 | PLN-02 | T-02, simulação de custo | J18; casos P1, P2, P4, P7, P8, P12. |
| L-04 | Assinatura pelas lojas, passe de expedição, restauração e estados de cobrança. | PLN-04, PLN-07, PLN-10, PLN-13 | PLN-10 | L-02, L-03 | Compra, cancelamento e reembolso no ambiente de teste das lojas. |
| L-05 | Notificações pelos serviços das lojas. | PLT-03 | PLT-03 | L-02 | Aviso de servidor chega nos dois sistemas. |
| L-06 | Domínio próprio, site, termos e política revisados. | PLT-16, PRV-01, DSG-01 | PLT-16 | Revisão jurídica | Os três domínios respondem; textos legais com versão em `consent_versions`. |
| L-07 | Teste de restauração de novo e testes de segurança contra a produção. | DEF-10 | DEF-10 | L-06 | G1 a G8 passam na produção; restauração testada. |

**Endereço provisório.** Até a 1.0.0, o app web e as páginas públicas ficam no endereço `run.app` do Cloud Run. Links gerados nessa fase deixam de valer na troca para o domínio próprio; por isso os dados do teste fechado são tratados como de teste, e a troca é feita antes da divulgação.

**Rastreabilidade: do PRD para a spec**

| Prefixo | IDs | Seção da spec | Feature |
| --- | --- | --- | --- |
| GAR | GAR-01, GAR-17 | 8.3, 11 | B6 |
| GAR | GAR-02 a GAR-05, GAR-09 | 3.2, 5.2, 8.2 | F1-01; limite em L-03 |
| GAR | GAR-06, GAR-08 | 7, 9.2 | F1-09 |
| GAR | GAR-07 | 7, 9.2 | F1-05 |
| GAR | GAR-10 | 3.2, 8.2, 10 | F1-11 |
| GAR | GAR-11 a GAR-16 | 3.2, 4, 8.2, 8.3, 11 | F3-03; GAR-14 ligado em L-03 |
| REG | REG-01, REG-05 | 5.3 | F1-02 |
| REG | REG-02 a REG-04, REG-06 a REG-08, REG-10, REG-14, REG-19 | 3.3, 5.4, 9.2 | F1-03 |
| REG | REG-09, REG-11 a REG-13 | 3.3, 3.8, 9.2 | F1-05 |
| REG | REG-15 | 3.3, 7 | F1-13; por nota em F2-04 |
| REG | REG-16 a REG-18 | 3.3, 9.2, 9.3 | F1-10 |
| REG | REG-20 | 4, 8.2 | B7 |
| LEM | LEM-01 a LEM-04, LEM-08 a LEM-14, LEM-19 | 3.4, 9.3, 10, 16 | F1-07 |
| LEM | LEM-05 a LEM-07 | 9.1 | F1-06 |
| LEM | LEM-15 a LEM-17 | 3.4, 9.3 | F1-10 |
| LEM | LEM-18 | 9.3 | F1-09 |
| IA | IA-01, IA-06, IA-07 | 6 | F2-03 |
| IA | IA-02 a IA-04, IA-13, IA-14, IA-19 a IA-21, IA-24 | 6 | F2-04 |
| IA | IA-05, IA-22, IA-23 | 6 | F2-05 |
| IA | IA-08, IA-11, IA-12 | 6 | F2-06 |
| IA | IA-09 | 5.5 | F2-02 |
| IA | IA-10 | 9 | F1-06, F1-07, F2-08 |
| IA | IA-15, IA-16, IA-18 | 6, 8.3 | F2-01; painel em F2-07 |
| IA | IA-17 | 4 | F2-10 |
| DIC | DIC-01, DIC-08, DIC-11, DIC-16, DIC-18 | 5.5 | F2-02; DIC-18 também em F2-10 |
| DIC | DIC-02 | 5.4 | F1-03 |
| DIC | DIC-03, DIC-04, DIC-09, DIC-10, DIC-13 a DIC-15 | 5.6, 8.3 | F2-07 |
| DIC | DIC-05 a DIC-07, DIC-12, DIC-17 | 3.6, 5.3 | F1-02 |
| DIC | DIC-19 | 3.6, 5.1 | F1-08 |
| BAS | BAS-01 a BAS-04, BAS-07 | 5.1, 5.7 | C2 |
| BAS | BAS-05, BAS-06 | 5.1, 5.2 | C1 |
| BAS | BAS-08, BAS-09 | 5.7 | C5 |
| BAS | BAS-10 | 3.6, 5.7 | F1-02 |
| BAS | BAS-11 | 5.1 | C3 |
| BAS | BAS-12, BAS-13 | 5.7 | C4 |
| UPG | UPG-01 a UPG-12 | 3.4, 7, 9.2 | F1-08; UPG-10 cobrado em L-03 |
| CHK | CHK-01 a CHK-07, CHK-11 | 9.4 | F2-08; CHK-06 ligado em L-03 |
| CHK | CHK-08 a CHK-10 | 8.3, 9.5 | F2-09 |
| EVD | EVD-01 a EVD-07 | 3.3, 9.6 | F1-04 |
| OFI | OFI-01 a OFI-09, OFI-11 | 8.3, 8.4, 9.6 | F3-02 |
| OFI | OFI-10 | 14 | F3-08 |
| OFI | OFI-12 | 9.8 | F3-07 |
| OFI | OFI-13 | nenhuma | Sem atendimento: o PRD deixa o código por SMS fora da versão 1. |
| TRF | TRF-01, TRF-07 a TRF-11, TRF-15, TRF-17 | 8.5 | F3-04 |
| TRF | TRF-02 a TRF-05, TRF-14 | 8.3, 8.5, 3.8 | F3-05 |
| TRF | TRF-06, TRF-13, TRF-16 | 8.5, 9.1 | F3-06 |
| TRF | TRF-12 | 3.2, 8.3 | B6 |
| REL | REL-01 a REL-08 | 8.3, 9.8 | F3-07 |
| PLN | PLN-01 | 8.3 | F1-11; conferido em L-03 |
| PLN | PLN-02 a PLN-06, PLN-12, PLN-14 | 7, 9.7 | L-03 |
| PLN | PLN-07, PLN-10, PLN-13 | 3.7, 8.3 | L-04 |
| PLN | PLN-08 | 8.2, 9.7 | F1-04; ligado em L-03 |
| PLN | PLN-09, PLN-11 | 6, 16, 9.7 | B7; cota de IA sem barrar em F2-01 |
| PLT | PLT-01 | 2 | B1, B3b, L-01 |
| PLT | PLT-02, PLT-05 | 2 | B2, B4 |
| PLT | PLT-03 | 10 | L-02, L-05 |
| PLT | PLT-04 | 14 | L-01 |
| PLT | PLT-06, PLT-07 | 7 | B3b, F3-01; vale em toda feature com tela |
| PLT | PLT-08 a PLT-10, PLT-14 | 4, 8.2 | B7, F1-14 |
| PLT | PLT-11 | 4 | F1-04 |
| PLT | PLT-12, PLT-13, PLT-15 | 1, 13 | B5 |
| PLT | PLT-16 | 2 | L-06 |
| PRV | PRV-01 | 11 | L-06; vale em toda feature |
| PRV | PRV-02, PRV-03 | 4, 11 | F1-04 |
| PRV | PRV-04, PRV-05 | 3.8, 8.3 | F1-11 |
| PRV | PRV-06, PRV-07 | 6, 5.5 | F2-01, F2-02 |
| PRV | PRV-08, PRV-10 | 3.2, 8.3 | B6 |
| PRV | PRV-09 | 11 | F1-12 |
| DEF | DEF-01, DEF-02, DEF-09 | 11 | B2 |
| DEF | DEF-03, DEF-04 | 8.1, 8.5, 11 | F3-01, F3-05 |
| DEF | DEF-05 a DEF-07 | 6, 11 | F2-01 |
| DEF | DEF-08 | 8.3 | F1-04 |
| DEF | DEF-10 | 11 | B8, T-01, L-07 |
| DSG | DSG-01 | 14 | L-06 |
| DSG | DSG-02 | 14 | L-02 |
| DSG | DSG-03, DSG-04, DSG-11, DSG-13 | 14 | D1 |
| DSG | DSG-05 | nenhuma | Sem atendimento na spec: reserva de perfis sociais, fora do código, com o responsável. |
| DSG | DSG-06 a DSG-10 | 10, 1 | B5; vale em toda feature com texto |
| DSG | DSG-12, DSG-14, DSG-15 | 14 | D2, B5 |
| GIT | GIT-01 a GIT-09 | 1, 13 | B1 |

IDs do PRD que continuam sem atendimento por feature: OFI-13 (fora da versão 1 pelo próprio PRD) e DSG-05 (ação do responsável, fora do código). Todos os outros 252 têm feature.

## 15. Premissas e pendências

**Premissas de valor.** Estes valores foram definidos pela spec sem decisão do responsável. Todos ficam nas tabelas da seção 16 e podem mudar sem nova versão (PLN-09, LEM-19).

| Premissa | Chave | Valor inicial | Confirmar quando |
| --- | --- | --- | --- |
| Janela do ritmo de km | `km_window_days` | 180 dias | Teste fechado |
| Arredondamento do km estimado | `km_round_to` | Centena | Teste fechado |
| Teto de crescimento da estimativa de km | `km_estimate_cap_days` | 90 dias | Teste fechado |
| Pedido de km para veículo com uma leitura só | `km_first_prompt_days` | 15 dias | Teste fechado |
| Janela de "em breve" sem registro base | `soon_days` | 30 dias | Teste fechado |
| "Em breve" de lembrete próprio por km | `soon_km_fixed` | 500 km | Teste fechado |
| Prazo das revisões pós-viagem | `post_trip_days` | 7 dias | Teste fechado |
| Fechamento da viagem sem resposta | `trip_close_days` | 7 dias depois do fim | Teste fechado |
| Silêncio de notificações | `quiet_start_hour`, `quiet_end_hour` | 21h às 8h | Teste fechado |
| X km inicial da tela inicial | `horizon_km_default` | 2.000 km | Teste fechado |
| Tamanho máximo da foto | `photo_max_px` | 1.600 px | Prova técnica |
| Fotos originais no aparelho | `photos_local_per_vehicle` | 200 por veículo | Prova técnica |
| Tamanho máximo de um anexo | `attachment_max_mb` | 10 MB | Prova técnica |
| Limite de armazenamento do gratuito | `plan_free_storage_mb` | 500 MB | Com o custo real de armazenamento, antes de L-03 |
| Limite de armazenamento do pago | `plan_paid_storage_mb` | 20.000 MB | Antes de L-03 |
| Carência do convidado removido | `guest_grace_days`, `guest_grace_max_records` | 7 dias, 50 registros | Etapa 3 |
| Janela de pares na conciliação | `merge_match_days` | 30 dias | Etapa 3 |
| Limites de chamadas | Seção 8.6 | Tabela da seção 8.6 | Etapa 3 |
| Mínimo de veículos por estatística | `stats_min_vehicles` | 20 | Antes de publicar qualquer estatística |
| Retenção de backup | `backup_retention_days` | 30 dias | Revisão jurídica |
| Limites por envio à IA | `ai_max_audio_seconds`, `ai_max_images`, `ai_max_text_chars` | 60 segundos, 2 imagens, 1.000 caracteres | Prova técnica |
| Cota gratuita de perguntas livres | `ai_free_questions_per_month` | 20 por mês | Simulação de custo, antes de L-03 |
| Teto de uso justo do plano pago | `ai_paid_sends_per_month`, `ai_paid_questions_per_month` | 300 e 300 por mês | Simulação de custo, antes de L-03 |
| Teto diário de gasto com IA | `ai_daily_cost_cap_micros` | Definido em B3c | Prova técnica |
| Limiares do funil e da faxina | chaves `funnel_*` e `cleanup_*` | Definidos em B3d | Prova técnica |
| Exigências e repetições dos testes de IA | `ai_test_runs` e tabela da seção 6 | 3 repetições, valendo a pior | Prova técnica |

**Premissas de produto.** Decisões que faltavam e que a spec fechou pela opção mais conservadora. Cada uma tem a alternativa; o responsável confirma ou troca.

| Nº | Premissa adotada | Alternativa |
| --- | --- | --- |
| 1 | O convidado pode enviar a foto da nota fiscal de um lançamento próprio, mas não a lê de volta: ela fica só com o dono. | Proibir o convidado de anexar nota. |
| 2 | Registro oculto pelo usuário (TRF-11) sai das telas e do relatório, mas continua contando para km e lembretes. | Oculto sai também dos cálculos. |
| 3 | Veículo arquivado fica somente leitura: só reativar, trocar o motivo e ocultar registro são aceitos. | Permitir lançar em veículo arquivado. |
| 4 | Liberação não aceita em 14 dias vence (`expired`), a origem não muda, e o solicitante pode pedir de novo. | Voltar a `pending` sem novo pedido. |
| 5 | Com dois solicitantes para a mesma placa, o antigo dono libera um por vez; aceito um, os outros pedidos são encerrados com texto neutro. | Deixar o dono escolher entre os dois numa só tela. |
| 6 | Ao desfazer, o veículo criado pelo aceite é apagado se o novo dono não lançou nada nele; se lançou, fica, sem o histórico herdado. | Sempre manter o veículo vazio. |
| 7 | Excluir a conta no prazo de desfazer: se quem exclui é o antigo dono, a transferência é concluída; se é o novo dono, é desfeita antes. O mesmo vale quando o antigo dono apaga a cópia do veículo: a transferência é concluída. | Bloquear a exclusão até o fim do prazo. |
| 8 | Desfazer reativa o veículo do antigo dono mesmo acima do limite do plano; os convidados não voltam sozinhos. | Reativar só com vaga; devolver os convidados. |
| 9 | Registros incompletos passam na transferência, com a marca; registros na lixeira não passam. | Não passar incompletos. |
| 10 | Selos de oficina `self` não passam na transferência; só os `confirmed`. | Passar todos. |
| 11 | A viagem sem resposta fecha 7 dias depois do fim previsto. | Fechar logo depois da segunda pergunta. |
| 12 | A conferência mensal nasce ligada só para o dono; o convidado pode ligar a sua. | Ligada para todos. |
| 13 | Os avisos de lembrete são controlados por pessoa: dono e convidado recebem cada um o seu. | Um aviso por veículo, para quem abrir primeiro. |
| 14 | O teste fechado abre depois da validação da 0.3.0. | Abrir a partir da 0.1.0, com B8 pronto. |
| 15 | O limite de armazenamento do gratuito começa em 500 MB, somando os veículos do dono. | Limite por quantidade de fotos. |
| 16 | Num registro de convidado, o dono também pode editar a observação. | Só o autor edita. |
| 17 | B7 e B8, mesmo sem tela, esperam o design, como todo código definitivo depois de B2. | Liberar B7 e B8 antes do design. |
| 18 | O novo dono recebe lembretes de manutenção, de validade e de garantia calculados a partir dos registros herdados. Retorno ("conferir de novo") e registro incompleto herdados não geram lembrete. | Nenhum lembrete a partir de herdados, até o novo dono lançar o próprio registro. |
| 19 | O lembrete de garantia só avisa antes do fim; passada a data, some, sem "vencido" e sem reforço. O de validade fica vencido até a peça ser trocada ou o lembrete ser silenciado. | Garantia vencida também avisa e reforça, como os demais. |
| 20 | A procura diária do pedido de histórico só avisa donos que ainda não receberam pedido daquele veículo. Para pedir de novo a um dono cuja liberação venceu, foi dispensada, cancelada ou desfeita, o solicitante repete o pedido. | A procura diária refaz também esses pedidos. |
| 21 | Cancelar uma liberação antes do aceite não bloqueia o solicitante: ele pode pedir de novo, e o antigo dono pode recusar ou bloquear. | Cancelar a liberação já impede novo pedido daquele solicitante. |
| 22 | A pergunta de coerência entre upgrades aparece ao salvar o registro e a resposta não é guardada. | Guardar a resposta no registro, para não perguntar de novo numa edição. |

**Limites aceitos**

- A marcação `self` da oficina pode ser contornada por quem troca de rede e de navegador. O relatório diz "confirmado por link", nunca "verificado".
- O resumo do aparelho pode mudar numa reinstalação. Além disso, `device_hash` é declarado pelo cliente: o servidor não tem como atestar que ele veio de um aparelho real, e quem altera o app pode enviar outro valor. Por isso ele é só uma das barreiras do teste por aparelho e do consenso do dicionário, nunca a única.
- Contas só de web ficam fora do consenso do dicionário: sem `device_hash`, o termo que elas propõem serve só a elas e não conta para a promoção. Nelas, o teste é controlado só pela conta.
- Lançamento de convidado removido, aceito na carência, não tem prova de data: o servidor não sabe se o registro foi criado antes da remoção, porque `client_created_at` é relógio do aparelho. A barreira é o prazo, o teto de registros e a marca `late_after_removal`, que o dono vê.
- O bloco "vence por tempo" do checklist não considera peças com idade informada (como a data de fabricação do pneu): não há chave reservada para essa data nem limite de idade com fonte na baseline. Entram os lembretes por data, incluindo os de validade.
- O funil bloqueia endereço só pelo padrão de CEP. Endereço sem CEP depende do juiz e do consenso, como nome de pessoa.
- Alteração feita sem sinal no aparelho do antigo dono, que chega depois do aceite, é recusada e fica só na cópia local dele.
- "Editado" conta pela hora de chegada ao servidor.

**Pendências que travam etapas**

- [ ] Identidade e protótipo escolhidos, antes de B5.
- [ ] Cinco notas fiscais reais, antes de B3c.
- [ ] Notas fiscais, rótulos e áudios reais para os conjuntos de IA, antes de F2-04.
- [ ] Escolha do fornecedor de IA, do fornecedor de e-mail e do modelo de vetores, na prova técnica.
- [ ] Simulação de custo e confirmação da cota gratuita, do limite de armazenamento e do preço, antes de L-03.
- [ ] Contas de desenvolvedor do Google e da Apple, antes de L-01 e L-02.
- [ ] Termos e política revisados por advogado, incluindo a regra do histórico que acompanha o veículo, antes de L-06.
- [ ] Plano de lançamento e testadores do período fechado, antes da etapa 3 e de T-01.
- [ ] Confirmação das premissas de produto 1 a 22 pelo responsável.

**Dúvidas que a prova técnica responde**

- A sincronização escolhida funciona bem na web, com o banco local no navegador, cifrado e com várias abas?
- O reconhecimento de texto no aparelho lê cupom fiscal térmico com qualidade suficiente?
- A notificação local dispara com confiança em aparelhos Android com economia de bateria agressiva?
- O custo real por envio fica dentro do que o plano gratuito suporta?
- O serviço de sincronização auto-hospedado aguenta conexões longas no Cloud Run?

## 16. Configuração

Esta é a lista única de chaves. `config_public` é sincronizada para todo aparelho, só para leitura; `packages/core` recebe esses valores como parâmetro. `config_private` existe só no servidor. As duas tabelas são carregadas por migração em B7 com os valores abaixo. Chave ausente faz a função falhar com `unavailable`; nenhum código tem valor reserva embutido.

### 16.1 `config_public`

| Chave | Valor inicial | Unidade | Quem lê |
| --- | --- | --- | --- |
| `plan_enforced` | `false` | booleano | `plan_check`, `sync_apply`, funções com `plan_required`, e a cota de IA em `launch_parse`, `ask_vehicle`, `dict_resolve` e `quota_status` (seção 6) |
| `plan_free_active_vehicles` | 1 | veículos | `plan_check`, `sync_apply` |
| `plan_free_storage_mb` | 500 | MB | `plan_check`, `sync_apply` |
| `plan_paid_storage_mb` | 20000 | MB | `plan_check`, `sync_apply` |
| `trial_days` | 30 | dias | `trial_start`, tela de plano |
| `price_annual_cents` | nulo, até L-03 | centavos | Tela de oferta |
| `price_monthly_cents` | nulo, até L-03 | centavos | Tela de oferta |
| `ai_free_sends_per_month` | 10 | envios | `launch_parse`, `dict_resolve`, `quota_status` |
| `ai_free_questions_per_month` | 20 | perguntas | `ask_vehicle`, `quota_status` |
| `ai_paid_sends_per_month` | 300 | envios | `launch_parse`, `dict_resolve`, `quota_status` |
| `ai_paid_questions_per_month` | 300 | perguntas | `ask_vehicle`, `quota_status` |
| `ai_max_audio_seconds` | 60 | segundos | App e `launch_parse` |
| `ai_max_images` | 2 | imagens | App e `launch_parse` |
| `ai_max_text_chars` | 1000 | caracteres | App, `launch_parse`, `ask_vehicle` |
| `km_window_days` | 180 | dias | `packages/core` (RK3) |
| `km_estimate_cap_days` | 90 | dias | `packages/core` (RK5) |
| `km_round_to` | 100 | km | `packages/core` (RK5) |
| `km_prompt_pct` | 0.15 | fração do intervalo | `packages/core` (RL13) |
| `km_prompt_min_age_days` | 30 | dias | `packages/core` (RL13) |
| `km_prompt_cooldown_days` | 7 | dias | `packages/core` (RL13) |
| `km_first_prompt_days` | 15 | dias | App |
| `soon_km_pct` | 0.10 | fração do intervalo | `packages/core` (RL8) |
| `soon_time_pct` | 0.10 | fração dos dias | `packages/core` (RL9) |
| `soon_days` | 30 | dias | `packages/core` (RL9) |
| `soon_km_fixed` | 500 | km | `packages/core` (RL8) |
| `reinforce_days` | 30 | dias | `packages/core` (RL14) |
| `incomplete_notice_hours` | 24 | horas | `packages/core` (RR3) |
| `edited_mark_hours` | 24 | horas | `packages/core` (RR5), `report_view` |
| `horizon_km_default` | 2000 | km | App, ao criar `preference` |
| `post_trip_days` | 7 | dias | `packages/core` (RV2) |
| `trip_second_ask_days` | 3 | dias | `packages/core` (RV1) |
| `trip_close_days` | 7 | dias | `packages/core` (RV1), `job_trip_close` |
| `quiet_start_hour` | 21 | hora do dia | App (seção 10) |
| `quiet_end_hour` | 8 | hora do dia | App (seção 10) |
| `photo_max_px` | 1600 | px | App |
| `thumb_px` | 320 | px | App |
| `photos_local_per_vehicle` | 200 | arquivos | App |
| `attachment_max_mb` | 10 | MB | App, `attachment_upload_done` |
| `trash_days` | 30 | dias | App, `job_trash_purge` |
| `guest_grace_days` | 7 | dias | App, `sync_apply` (R15) |
| `guest_grace_max_records` | 50 | registros | `sync_apply` (R15) |
| `invite_days` | 7 | dias | `invite_create` |
| `shop_link_days` | 30 | dias | `shop_link_create` |
| `report_days` | 60 | dias | `report_create`, `report_renew` |
| `transfer_invite_days` | 14 | dias | `transfer_send` |
| `transfer_accept_days` | 14 | dias | `history_release` |
| `transfer_undo_days` | 7 | dias | `transfer_accept`, `history_accept` |
| `request_reminder_days` | 30 | dias | `job_transfer_tick` |
| `merge_match_days` | 30 | dias | `history_merge_plan` |
| `sync_batch_max_ops` | 100 | operações | Cliente de sincronização, `sync_apply` |
| `consent_versions` | `{terms, privacy, age_18, history_follows_vehicle}`, cada um com a versão vigente | texto | Tela de entrada, `consent_status` |

Os valores 24 horas de `incomplete_notice_hours` e de `edited_mark_hours` vêm do PRD (REG-03, REG-09); o caso RG5 e a regra RR3 os usam.

### 16.2 `config_private`

| Chave | Valor inicial | Unidade | Quem lê |
| --- | --- | --- | --- |
| `admin_profile_ids` | lista com o `profile_id` do responsável | lista de `uuid` | `dict_revert`, `admin_decision_list`, `admin_dashboard`, `admin_shop_search`, `shop_identity_remove`, e-mails a administradores |
| `ai_model_small` | definido em B3c | rótulo | Interface de IA |
| `ai_model_large` | definido em B3c | rótulo | Interface de IA |
| `ai_model_transcribe` | definido em B3c | rótulo | `launch_parse` |
| `embedding_model` | definido em B3d | rótulo | Funil, passo 3 |
| `embedding_dim` | definido em B3d | dimensões | Migração de `dict_embedding` |
| `ai_daily_cost_cap_micros` | definido em B3c | milionésimos de real | Funções de IA |
| `ai_reservation_ttl_seconds` | 120 | segundos | `job_ai_reservation_sweep` |
| `ai_result_retention_hours` | 24 | horas | `job_ai_reservation_sweep` |
| `ai_test_runs` | 3 | execuções | Script de `e2e/ai/` |
| `launch_confidence_min` | definido em B3c | 0 a 1 | `launch_parse` |
| `funnel_similarity_min` | definido em B3d | 0 a 1 | Funil, passo 3 |
| `funnel_max_candidates` | 5 | candidatos | Funil, passo 3 |
| `funnel_confidence_min` | definido em B3d | 0 a 1 | Funil, passo 5 |
| `dict_consensus_accounts` | 3 | contas | `job_dict_promote`, `job_dict_cleanup` |
| `dict_account_min_days` | 14 | dias | `job_dict_promote` |
| `dict_account_min_records` | 3 | registros | `job_dict_promote` |
| `dict_promoted_max` | 20000 | linhas | `job_dict_promote` |
| `cleanup_merge_similarity` | definido em B3d | 0 a 1 | `job_dict_cleanup` |
| `cleanup_min_uses` | definido em B3d | usos em 90 dias | `job_dict_cleanup` |
| `cleanup_max_correction_rate` | definido em B3d | 0 a 1 | `job_dict_cleanup` |
| `stats_min_vehicles` | 20 | veículos | `admin_dashboard` e qualquer estatística |
| `reauth_minutes` | 10 | minutos | Funções com reautenticação |
| `file_url_ttl_seconds` | 300 | segundos | `attachment_upload_url`, `attachment_url`, `report_view` |
| `sync_op_retention_days` | 30 | dias | `job_housekeeping` |
| `backup_retention_days` | 30 | dias | Rotina de backup |
| `rl_history_request_per_day` | 3 | chamadas por dia | `history_request` |
| `rl_transfer_send_per_day` | 5 | chamadas por dia | `transfer_send` |
| `rl_shop_link_per_vehicle_per_day` | 20 | chamadas por dia | `shop_link_create` |
| `rl_invite_per_vehicle_per_day` | 10 | chamadas por dia | `invite_create` |
| `rl_launch_parse_interval_seconds` | 5 | segundos entre chamadas | `launch_parse` |
| `rl_ask_vehicle_interval_seconds` | 5 | segundos entre chamadas | `ask_vehicle` |
| `rl_link_attempts_per_hour` | 10 | tentativas por hora | Funções públicas |
| `rl_sync_apply_per_minute` | 60 | chamadas por minuto | `sync_apply` |

`dict_promoted_max` é premissa da spec, para limitar o tamanho da cópia local do dicionário.
