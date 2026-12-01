# Progresso: Diário da Bruta

Estado de cada tarefa de `doc/SPLIT.md`. Só o orquestrador escreve neste arquivo.

Estados: a fazer, em andamento, com o QA, aprovada, integrada, parada. Uma tarefa só conta como concluída quando está "integrada". Tarefas sem ramo contam quando o "Pronto quando" foi cumprido e registrado aqui.

Criado em 01/12/2026, a partir do split, com todas as tarefas como "a fazer".

## Onde estamos

- Onda 1 concluída: as quatro tarefas estão integradas (D1, B2, C1 e C3) e o responsável escolheu a identidade em 01/12/2026: direção 01, "Rastro" (D-041).
- QA ativo (painel pane-864).
- Onda 2: C2a, D2a e B3b integradas. O responsável escolheu o protótipo 3, "O carro", em 01/12/2026 (D-050): ponto de parada 5 liberado. B3a (pane-890) em andamento: a parte local passou. A medição no Cloud Run foi adiada para a B4 por decisão do responsável (D-051), porque as duas contas de cobrança do Google Cloud dele estão fechadas; nada foi criado na nuvem. O agente fecha a prova com a medição local e entrega ao QA. Paradas à espera do responsável: B3c (cinco notas fiscais reais e contas e chaves dos fornecedores de IA) e B3e (dois aparelhos Android de verdade).
- Onda 3: C2b em andamento (pane-903), aberta antes de a onda 2 fechar por decisão do responsável (D-043). D2b em andamento (pane-904, Cinema), sobre o protótipo 3; B3d e B3f esperam as contas e chaves do ponto de parada 4; B4 espera a B3a.
- Painéis de tarefa abertos: 3 (B3a, C2b e D2b); a diretora da Cinema pode abrir até 2 ajudantes, o que dá no máximo 5, dentro do limite de 6.
- Para o responsável decidir, vindo da C2a: onde fica a aprovação dos itens de segurança (a spec pede `approved_by` nas linhas com `safety` verdadeiro e o esquema de `items.json` não tem esse campo; precisa estar resolvido antes da C5); e a revisão por amostragem dos sinônimos sem página conferida (BAS-09).
- O repositório é público, por decisão do responsável, para a proteção do ramo principal funcionar na conta gratuita.

## Tarefas

| Onda | Tarefa | Nome | Ramo | Estado | Observação |
| --- | --- | --- | --- | --- | --- |
| 0 | B1 | Repositório e esteira local | `feature/GIT-08-repositorio` | integrada | Aprovada pelo QA em 01/12/2026, na 2ª entrega. No `main` como `ac8a66e` (pull request 1, entrada por rebase). Agente: Sonnet 5.5, esforço alto. Repositório público por decisão do responsável. |
| 1 | D1 | Pedido 1 da Cinema: 10 direções de identidade | `feature/DSG-03-identidade` | integrada | Aprovada pelo QA em 01/12/2026, na 2ª entrega. No `main` como `b9805e1` (pull request 9, entrada por rebase). Cinema: diretor de design em Opus 5.5, esforço alto, com 2 designers (D-023). Entrega em `doc/identidade/`. O responsável escolheu a direção 01, "Rastro", em 01/12/2026 (D-041). |
| 1 | B2 | Supabase e sincronização locais, com a primeira tabela | `feature/DEF-01-servidor-local` | integrada | Aprovada pelo QA em 01/12/2026, na 1ª entrega. No `main` como `d342f26` (pull request 3, entrada por rebase). Agente: Fable 5.2, esforço alto (servidor e segurança). Decisões D-014 a D-022. O nome vazio no cadastro sem nome foi resolvido pelo responsável na D-028: a tela de cadastro pede o nome (B6). |
| 1 | C1 | Esquemas da baseline, normalização e busca | `feature/BAS-05-esquemas-normalizacao` | integrada | Aprovada pelo QA em 01/12/2026, na 1ª entrega. No `main` como `5a2697e` (pull request 4, entrada por rebase, depois de trazida para cima da B2 sem mudança em `packages/`). Agente: Fable 5.2, esforço alto (regras de cálculo). Decisões D-025 e D-026; os onze padrões da D-026 foram aceitos pelo responsável (D-029). |
| 1 | C3 | Lista de 200 frases de teste da baseline | `feature/BAS-11-frases-de-teste` | integrada | Aprovada pelo QA em 01/12/2026, na 2ª entrega. Revisada pelo responsável em 01/12/2026: lista aprovada como está. No `main` como `2de4e16` (pull request 7, entrada por rebase). Agente: Sonnet 5.5, esforço alto; não faz C2a, C2b nem C4. Os códigos de item esperado são provisórios (D-027), a conciliar com a baseline. |
| 2 | D2a | Pedido 2 da Cinema: 5 protótipos navegáveis | `feature/DSG-12-prototipos` | integrada | Aprovada pelo QA na 1ª entrega e integrada em 01/12/2026 (`6e3a1b4`, pull request 14). Entrada: `doc/prototipos/index.html`. Cinco propostas: Painel, Diário, O carro, Conversa e Trilha. O responsável escolheu a 3, "O carro", em 01/12/2026 (D-050). |
| 2 | C2a | Baseline, primeira parte: estrutura e amostra de itens | `feature/BAS-01-baseline-estrutura` | integrada | Aprovada pelo QA em 01/12/2026, na 1ª entrega. No `main` como `9ed4c58` (pull request 11, entrada por rebase). Agente: Fable 5.2, esforço alto (o split pede o mais alto: conteúdo com fonte); não é o agente da C3. 121 itens, 731 sinônimos e 16 relatórios por sistema em `packages/content/reports/`. As ressalvas para a C2b, a C5 e o responsável estão no Registro. |
| 2 | B3a | Prova: registro sem sinal entre Android e web | `feature/PLT-10-prova-sincronizacao` | em andamento | Delegada em 01/12/2026. Agente: Fable 5.2, esforço alto (sincronização). Decisões D-031 a D-035; vaga 1 do ambiente local (D-030). Parte local pronta. Medição no Cloud Run autorizada e ampliada em 01/12/2026 (D-049) e, no mesmo dia, adiada para a B4 (D-051): a Google Cloud CLI foi instalada e o responsável fez o login, mas as duas contas de cobrança dele estão fechadas. Nada foi criado na nuvem. A prova fecha com a medição local de 66 minutos e a hospedagem fica como medição pendente. |
| 2 | B3b | Prova: mesmo código de tela no Android e na web | `feature/PLT-01-prova-tela-unica` | integrada | Aprovada pelo QA e integrada em 01/12/2026: só as decisões D-036 a D-040 subiram (`ce48d1a`, pull request 13). A prova passou. O código de prova fica guardado no ramo da tarefa no GitHub, sem pull request (D-030). As propostas esperam o responsável no ponto de parada 8. |
| 2 | B3c | Prova: foto de nota vira proposta, com custo medido | `feature/IA-02-prova-nota` | parada | Trava: cinco notas fiscais reais cedidas pelo responsável e contas e chaves dos fornecedores de IA criadas por ele. |
| 2 | B3e | Prova: notificação local com o app fechado | `feature/LEM-08-prova-notificacao` | parada | Trava: dois aparelhos Android de verdade, operados pelo responsável ou pelo QA. |
| 3 | D2b | doc/DESIGN.md | `feature/DSG-12-design-md` | em andamento | Delegada em 01/12/2026, depois da escolha do protótipo 3 (D-050). Cinema: diretora em Opus 5.5, esforço alto, painel pane-904, com até 2 ajudantes. Só `doc/DESIGN.md` muda. O QA confere e o responsável aprova o documento antes de ele entrar no `main` (ponto de parada 7). |
| 3 | C2b | Baseline, segunda parte: levantamento completo | `feature/BAS-01-baseline-completa` | em andamento | Delegada em 01/12/2026, antes de a onda 2 fechar (D-043). Agente: Fable 5.2, esforço alto, como o split pede (conteúdo com fonte); não fez a C3. Painel pane-903. Plano do agente aprovado pelo orquestrador em 01/12/2026. Formato dos textos da baseline decidido na D-044; números D-045 a D-048 reservados. |
| 3 | B3d | Prova: termo fora da baseline passa pelo funil | `feature/DIC-01-prova-funil` | a fazer | |
| 3 | B3f | Prova: página pública por link e e-mail transacional | `feature/DEF-03-prova-link-email` | a fazer | |
| 3 | B4 | Serviço no Cloud Run e arquivo Android instalável | `feature/PLT-02-cloud-run-e-android` | a fazer | Herda da B3a a medição no Cloud Run (D-051): a montagem da medição está pronta no ramo da prova e nunca foi publicada. Antes de começar, o responsável precisa de uma conta de cobrança aberta no Google Cloud. A Google Cloud CLI já está instalada nesta máquina, com o login dele. |
| 4 | C4 | content:check e ajuste da baseline | `feature/BAS-12-content-check` | a fazer | |
| 4 | B5 | Tema, componentes de tela e arquivo de textos | `feature/DSG-14-tema-componentes` | a fazer | |
| 4 | B7 | sync_apply completa, configuração e plano | `feature/REG-20-sync-apply` | a fazer | |
| 4 | B8 | Backup, e-mail em produção e agendador | `feature/DEF-10-backup-email-agendador` | a fazer | |
| 5 | C5 | Revisão por amostragem e aprovação dos itens de segurança | `feature/BAS-08-aprovacao-seguranca` | a fazer | |
| 5 | B6 | Entrada, sessões e consentimento | `feature/GAR-01-entrada-consentimento` | a fazer | |
| 6 | F1-02 | Carga da baseline e busca local de itens | `feature/REG-01-carga-baseline-busca` | a fazer | |
| 7 | F1-01 | Veículo, apelido e componentes | `feature/GAR-02-veiculo` | a fazer | |
| 8 | F1-03a | Registro: dados e regras | `feature/REG-02-registro-regras` | a fazer | |
| 9 | F1-03b | Registro: escolha do item e ficha | `feature/REG-02-registro-telas` | a fazer | |
| 10 | F1-05a | Histórico, busca e visão por componente | `feature/REG-09-historico-busca` | a fazer | |
| 10 | F1-06 | Km, leituras e estimativa | `feature/LEM-05-km` | a fazer | |
| 10 | F1-13 | Visita manual | `feature/REG-15-visita` | a fazer | |
| 11 | F1-04 | Anexos, evidência e nota | `feature/EVD-01-anexos-evidencia` | a fazer | |
| 11 | F1-07a | Lembretes: regras e dados | `feature/LEM-01-lembretes-regras` | a fazer | |
| 12 | F1-05b | Edição, histórico de edições e lixeira | `feature/REG-09-edicao-lixeira` | a fazer | |
| 12 | F1-07b | Lembretes: telas | `feature/LEM-01-lembretes-telas` | a fazer | |
| 12 | F1-07c | Lembretes: notificações locais | `feature/LEM-01-lembretes-notificacoes` | a fazer | |
| 12 | F1-08a | Ficha do carro, upgrades e coerência | `feature/UPG-01-ficha-do-carro` | a fazer | |
| 13 | F1-08b | Mapa elétrico e cartão de calibragem | `feature/UPG-01-mapa-eletrico-calibragem` | a fazer | |
| 13 | F1-10 | Documentos, validade, retorno, garantia, conferência mensal e total gasto | `feature/LEM-15-documentos-conferencia` | a fazer | |
| 13 | F1-12 | E-mail de lembrete, eventos e painel de métricas | `feature/LEM-09-email-eventos-metricas` | a fazer | |
| 13 | F1-14 | Fila de envio e estados sem sinal | `feature/PLT-09-fila-de-envio` | a fazer | |
| 14 | F1-08c | PDF da ficha do carro | `feature/UPG-01-pdf-da-ficha` | a fazer | |
| 14 | F1-11 | Arquivar, reativar, excluir veículo, exportar e excluir conta | `feature/GAR-10-arquivar-exportar-excluir` | a fazer | |
| 15 | F1-09 | Primeiro uso e tela inicial | `feature/GAR-06-primeiro-uso-inicio` | a fazer | |
| 16 | M-0.1.0 | Fechamento da etapa 1 (0.1.0) | sem ramo | a fazer | |
| 17 | F2-01 | Interface única de IA, cota e medição | `feature/IA-16-interface-ia-cota` | a fazer | |
| 17 | F2-08 | Viagem e checklist pré-expedição | `feature/CHK-01-viagem-checklist` | a fazer | |
| 18 | F2-02 | Funil do dicionário e itens privados | `feature/DIC-11-funil` | a fazer | |
| 18 | F2-06 | Pergunta sobre o carro | `feature/IA-08-pergunta` | a fazer | |
| 18 | F2-09 | Volta da viagem, ocorrências e revisões | `feature/CHK-08-volta-da-viagem` | a fazer | |
| 19 | F2-03 | Texto livre para ficha, com revisão | `feature/IA-01-texto-livre` | a fazer | |
| 19 | F2-07 | Promoção, faxina, correção, reverter e painel do dicionário | `feature/DIC-03-promocao-faxina` | a fazer | |
| 20 | F2-04a | Foto de nota, rótulo e hodômetro: servidor | `feature/IA-02-foto-servidor` | a fazer | |
| 21 | F2-04b | Foto de nota, rótulo e hodômetro: aparelho e revisão | `feature/IA-02-foto-aparelho` | a fazer | |
| 22 | F2-05 | Voz e transcrição | `feature/IA-05-voz` | a fazer | |
| 23 | F2-10 | Fila sem sinal para foto, voz e termo novo | `feature/IA-17-fila-sem-sinal-ia` | a fazer | |
| 24 | M-0.2.0 | Fechamento da etapa 2 (0.2.0) | sem ramo | a fazer | |
| 25 | F3-01 | Links públicos | `feature/DEF-03-links-publicos` | a fazer | |
| 26 | F3-02a | Oficina: link e confirmação, no servidor | `feature/OFI-01-oficina-servidor` | a fazer | |
| 26 | F3-03 | Motoristas convidados | `feature/GAR-11-motoristas` | a fazer | |
| 27 | F3-02b | Oficina: telas do app e página pública | `feature/OFI-01-oficina-telas` | a fazer | |
| 27 | F3-02c | Oficina: busca e remoção de identidade pelo administrador | `feature/OFI-01-oficina-administrador` | a fazer | |
| 28 | F3-04a | Transferência enviada pelo dono: servidor | `feature/TRF-01-transferencia-servidor` | a fazer | |
| 28 | F3-08 | Material de apresentação para a oficina | `feature/OFI-10-material-oficina` | a fazer | |
| 29 | F3-04b | Transferência enviada pelo dono: telas | `feature/TRF-01-transferencia-telas` | a fazer | |
| 29 | F3-07 | Relatório de venda | `feature/REL-01-relatorio-de-venda` | a fazer | |
| 30 | F3-05a | Solicitação de histórico: pedido cego e procura diária | `feature/TRF-02-pedido-cego` | a fazer | |
| 31 | F3-05b | Solicitação de histórico: liberação, aceite e recusa | `feature/TRF-02-liberacao-aceite` | a fazer | |
| 32 | F3-05c | Solicitação de histórico: telas | `feature/TRF-02-pedido-telas` | a fazer | |
| 33 | F3-06 | Conciliação de históricos e cadeia de donos | `feature/TRF-06-conciliacao` | a fazer | |
| 34 | M-0.3.0 | Fechamento da etapa 3 (0.3.0) | sem ramo | a fazer | |
| 35 | T-01 | Abrir o teste fechado | `feature/DEF-10-abrir-teste-fechado` | a fazer | |
| 35 | L-02a | Contas de desenvolvedor do Google e da Apple | sem ramo | a fazer | |
| 36 | T-02 | Acompanhar e fechar o teste fechado | `feature/LEM-19-fechar-teste-fechado` | a fazer | |
| 36 | L-01 | iPhone: geração, ajustes e teste em aparelho | `feature/PLT-04-iphone` | a fazer | |
| 36 | L-02b | Fichas das lojas | `feature/DSG-02-fichas-das-lojas` | a fazer | |
| 36 | L-06 | Domínio próprio, site, termos e política | `feature/PLT-16-dominio-site-termos` | a fazer | |
| 37 | L-03 | Planos, teste de 30 dias, limites e ofertas | `feature/PLN-02-planos-limites` | a fazer | |
| 37 | L-05 | Notificações pelos serviços das lojas | `feature/PLT-03-notificacoes-das-lojas` | a fazer | |
| 38 | L-04 | Assinatura pelas lojas e passe de expedição | `feature/PLN-10-assinatura-lojas` | a fazer | |
| 39 | L-07 | Restauração e segurança contra a produção, de novo | `feature/DEF-10-restauracao-final` | a fazer | |
| 40 | M-1.0.0 | Fechamento e publicação da 1.0.0 | sem ramo | a fazer | |

## Pontos de parada

Só o responsável libera. A lista e a ordem são as do split.

| Nº | Ponto de parada | Estado |
| --- | --- | --- |
| 1 | Criação do repositório no GitHub e proteção do ramo principal (B1) | liberado em 01/12/2026: o agente cria o repositório privado `diariodabruta` na conta já logada; se a proteção não puder ser aplicada, para e o responsável decide. A conta gratuita recusou a proteção em repositório privado (erro 403); em 01/12/2026 o responsável decidiu tornar o repositório público |
| 2 | Escolha da identidade entre as 10 direções (fim de D1) | liberado em 01/12/2026: o responsável escolheu a direção 01, "Rastro" (D-041) |
| 3 | Revisão da lista de frases de teste (C3) | liberado em 01/12/2026: o responsável revisou a lista e aprovou como está; os 11 termos que não aparecem escritos na frase ficam mantidos |
| 4 | Cinco notas fiscais reais e contas e chaves dos fornecedores de IA e de e-mail (B3c, B3d, B3f) | aguarda o responsável desde 01/12/2026, quando a onda 2 abriu na trilha técnica. A B3c está parada por isso |
| 5 | Escolha do protótipo entre as 5 opções (fim de D2a) | liberado em 01/12/2026: o responsável escolheu o protótipo 3, "O carro", como está (D-050) |
| 6 | Conta e serviço no Cloud Run (B4) | não chegou. Já se sabe (01/12/2026): as duas contas de cobrança do Google Cloud do responsável estão fechadas; reabrir ou criar uma é dele (D-051) |
| 7 | Aprovação de `doc/DESIGN.md` (D2b) | não chegou |
| 8 | Resultado da prova técnica e escolha dos fornecedores (fim da onda 3) | não chegou |
| 9 | Projeto de produção e fornecedor de e-mail em produção (B8), e login com Google (B6) | não chegou |
| 10 | Aprovação dos itens de segurança da baseline (C5) | não chegou |
| 11 | Fim da etapa 1, versão 0.1.0 (M-0.1.0) | não chegou |
| 12 | Notas fiscais, rótulos, fotos de hodômetro e áudios reais (antes de F2-04a e de F2-05) | não chegou |
| 13 | Fim da etapa 2, versão 0.2.0 (M-0.2.0) | não chegou |
| 14 | Plano de lançamento e testadores do período fechado (antes de F3-01) | não chegou |
| 15 | Aprovação do material da oficina (F3-08) | não chegou |
| 16 | Fim da etapa 3, versão 0.3.0 (M-0.3.0) | não chegou |
| 17 | Início do teste fechado (T-01) | não chegou |
| 18 | Contas de desenvolvedor do Google e da Apple (L-02a) | não chegou |
| 19 | Fim do teste fechado: sinal de hábito e premissas (T-02) | não chegou |
| 20 | Fichas das lojas (L-02b); termos, política e domínio (L-06) | não chegou |
| 21 | Simulação de custo, cota, armazenamento e preço; ligar `plan_enforced` em produção (L-03) | não chegou |
| 22 | Produtos de cobrança e contratos nas lojas (L-04) | não chegou |
| 23 | Publicação da 1.0.0 nas lojas e divulgação (M-1.0.0) | não chegou |

## Registro

- 01/12/2026: arquivo criado. Nenhuma tarefa delegada. A pasta ainda não é um repositório git; isso é entrega de B1.
- 01/12/2026: o responsável liberou o ponto de parada 1 (o agente cria o repositório privado na conta já logada). QA aberto (Opus 5.5, esforço alto). B1 delegada (Fable 5.2, esforço alto), ramo `feature/GIT-08-repositorio`.
- 01/12/2026: o responsável mandou trocar o modelo da B1 para um mais barato. Painel em Fable fechado antes de criar qualquer coisa (pasta sem git, nada no GitHub); B1 delegada de novo em Sonnet 5.5, esforço alto. Regra dada pelo responsável: tarefa simples vai para modelo mais barato.
- 01/12/2026: B1 parou. Repositório privado `diariodabruta` criado, com um commit inicial vazio no `main`; o GitHub recusou a proteção do ramo em repositório privado na conta gratuita (erro 403). O responsável escolheu tornar o repositório público. B1 retomada no painel pane-868 (mesma sessão do agente, Sonnet 5.5).
- 01/12/2026: QA reprovou a B1 pela primeira vez (commit local 6160885). Motivo: `.secretlintrc.json` não é JSON válido e os três padrões próprios de segredo ficam deformados (senha com espaço passa; falso positivo de JWT). O resto do "Pronto quando" passou, inclusive a recusa de envio direto ao `main`. Decisões do orquestrador repassadas ao agente: detectar também chave de API do Google; pasta `scripts/` na raiz aceita só para ferramenta da esteira, com registro em `doc/decisoes.md`, a confirmar com o responsável na integração.
- 01/12/2026: QA aprovou a B1 na 2ª entrega (painel pane-864), depois de uma reprovação: configuração de segredos corrigida, autoteste com 24 casos, chave do Google coberta. Ressalva do QA: a esteira de versão (`versao.yml`) foi conferida só por leitura, porque só roda em marca de versão.
- 01/12/2026: B1 integrada. `pnpm check` passou na pasta principal antes do envio; pull request 1, entrada por rebase; no `main` como `ac8a66e`. Nenhuma esteira do GitHub rodou. Ramo remoto e local apagados, painel pane-868 fechado, sem temporários na pasta. Onda 0 concluída.
- 01/12/2026: decisões do orquestrador registradas em `doc/decisoes.md`: D-012 (uma cópia de trabalho do git por tarefa) e D-013 (este arquivo entra no `main` por pull request próprio do orquestrador).
- 01/12/2026: onda 1 aberta. B2 (Fable 5.2), C1 (Fable 5.2) e C3 (Sonnet 5.5) delegadas, todas com esforço alto. D1 parada: o pedido da Cinema não indica a pasta da entrega, e o split manda perguntar ao responsável; também falta o responsável dizer qual squad é a Cinema (a única instalada com esse nome é a de site e landing). O Docker Desktop estava instalado e desligado; o orquestrador o abriu para a B2.
- 01/12/2026: o responsável respondeu três perguntas: a entrega da identidade fica em `doc/identidade/`; a Cinema é um time montado pelo orquestrador (um diretor de design e até 2 designers); a pasta `scripts/` fica como está. Registrado em `doc/decisoes.md` como D-023 e D-024.
- 01/12/2026: QA aprovou a B2 na 1ª entrega (painel pane-864): G1 e G2 passam, 16 de 16, em duas vagas do ambiente local; uma política aberta posta de propósito foi acusada; clone limpo sobe com um comando e sem segredo versionado. Ressalvas do QA: o nome da pessoa fica vazio quando o cadastro não traz nome (a spec não diz; provisório); o ambiente local publica as portas do banco, da interface e da caixa de e-mail em todas as interfaces de rede, só com dados de teste (D-022); os testes G rodam com `pnpm test:g`, fora do `pnpm check`, porque precisam do Docker; para zerar o banco local usa-se `pnpm local:reset`, nunca `supabase db reset` direto; o `README.md` da raiz ainda não lista os comandos novos.
- 01/12/2026: B2 integrada. Pull request 3, entrada por rebase; no `main` como `d342f26`. Nenhuma esteira do GitHub rodou. Ambiente local desligado e apagado pelo agente, painel pane-872 fechado, cópia de trabalho e ramos apagados.
- 01/12/2026: QA aprovou a C1 na 1ª entrega (painel pane-864): os casos N1 a N64 passam e conferem linha a linha com a spec; os 16 esquemas validam os exemplos e recusam campo fora do formato; 425 testes. Ficaram para o responsável onze pontos em que a spec não fecha (D-026). A biblioteca Ajv entrou como dependência de desenvolvimento (D-025).
- 01/12/2026: C1 integrada. O ramo foi trazido para cima do `main` com a B2 (só o catálogo e o arquivo de travas mudaram; `packages/` igual ao aprovado; `pnpm check` passou de novo). Pull request 4, entrada por rebase; no `main` como `5a2697e`. Nenhuma esteira do GitHub rodou. Painel pane-873 fechado, cópia de trabalho e ramos apagados.
- 01/12/2026: C3 parada antes de escrever. O agente (painel pane-874) pergunta: se o responsável tem frases ou comentários do perfil dele para a lista, como pede o BAS-11; e se o item esperado de cada frase pode ser um código provisório no formato da spec, conciliado depois com a baseline. Perguntas levadas ao responsável.
- 01/12/2026: D1 delegada à Cinema: diretor de design no painel pane-875 (Opus 5.5, esforço alto), com até 2 designers, na cópia de trabalho `C:\diariodabruta-wt\D1`. Opus 5.5 porque a entrega é de criação e o responsável escolhe entre as 10 direções; o QA confere contra o pedido.
- 01/12/2026: lição do orquestrador: enquanto houver tarefa aberta que escreve em `doc/decisoes.md`, o orquestrador não acrescenta decisões ao arquivo; integra a tarefa primeiro e numera as suas depois. Uma renumeração pedida por engano à B2 foi desfeita antes da integração, e o commit integrado é o mesmo que o QA aprovou.
- 01/12/2026: o responsável respondeu quatro perguntas, registradas em `doc/decisoes.md`: D-027 (o agente da C3 escreve as 200 frases e ele troca as dele na revisão; item esperado como código provisório), D-028 (a tela de cadastro por e-mail pede o nome; fica para a B6) e D-029 (os onze padrões da C1 passam a valer). C3 retomada no painel pane-874. A Cinema trabalha com o diretor (pane-875) e 2 designers (pane-877 e pane-878): com o QA à parte, são 4 painéis de tarefa, dentro do limite de 6.
- 01/12/2026: QA reprovou a C3 pela primeira vez: uma frase reservada tinha o mesmo termo, depois de normalizado, que uma frase de ajuste, e um termo não aparecia na frase dele. Corrigido pelo agente.
- 01/12/2026: QA aprovou a C3 na 2ª entrega (painel pane-864): 200 frases, 50 reservadas, 200 termos normalizados distintos, arquivo válido no esquema da C1, sem marca nem dado pessoal. Ressalvas para o responsável: códigos de item provisórios; 11 termos que não aparecem escritos na frase; possível peça repetida entre "pré-filtro de diesel" e "decantador", a resolver na conciliação com a baseline; todas as frases são do agente.
- 01/12/2026: revisão da lista de frases pelo responsável (ponto de parada 3, e parte do "Pronto quando" da C3): lista aprovada como está, com os 11 termos mantidos. As frases dele e dos comentários do perfil podem entrar depois, por tarefa nova, antes da C4.
- 01/12/2026: C3 integrada. Ramo trazido para cima do `main` sem mudança no arquivo; `pnpm check` passou. Pull request 7, entrada por rebase; no `main` como `2de4e16`. Nenhuma esteira do GitHub rodou. Painel pane-874 fechado, cópia de trabalho e ramos apagados. Trilha técnica da onda 1 concluída.
- 01/12/2026: trilha técnica da onda 2 aberta, sem esperar a escolha da identidade (exceção das ondas 1 a 3). C2a, B3a e B3b delegadas, as três em Fable 5.2 com esforço alto, como o split pede. B3c e B3e paradas, à espera de material do responsável. D2a espera a identidade. Decisão D-030 do orquestrador: como as provas sobem e ficam guardadas, faixas de números de decisão, emuladores e vagas.
- 01/12/2026: o responsável respondeu sobre o Cloud Run da B3a: ele já tem conta do Google Cloud e faz o login na máquina quando a prova chegar à medição. O agente segue com a parte local e avisa antes.
- 01/12/2026: resposta do orquestrador à B3a: dependência nova pode mexer no catálogo, no arquivo de travas e num comando `pnpm test:s` da raiz, só no que ela pede; o commit que sobe tem de passar sozinho em `pnpm install --frozen-lockfile` e `pnpm check`.
- 01/12/2026: QA reprovou a D1 pela primeira vez: os ícones "genéricos" do celular simulado copiavam os ícones nativos de um sistema de celular conhecido. Redesenhados do zero. O QA também apontou duas silhuetas próximas de um jipe conhecido; foram alteradas.
- 01/12/2026: QA aprovou a D1 na 2ª entrega (painel pane-864): só `doc/identidade/` mudou; abre sem internet, só HTML, CSS, SVG e fontes livres com licença; nenhuma marca; 10 páginas com IDT-01 a IDT-10, comparação, folha de avaliação e recomendação em página separada. Ressalvas: a recomendação da Cinema fica separada e a escolha é do responsável; pontos fracos declarados pela Cinema (ícone da 03 pequeno em 48 px; ícones escuros da 01 e da 09 perdem a borda no fundo escuro); com o repositório público, as direções ficam visíveis a qualquer pessoa.
- 01/12/2026: D1 integrada. Ramo trazido para cima do `main` sem mudança em `doc/identidade/`; `pnpm check` passou. Pull request 9, entrada por rebase; no `main` como `b9805e1`. Nenhuma esteira do GitHub rodou. Painéis pane-875, pane-877 e pane-878 fechados, cópia de trabalho e ramos apagados. Ponto de parada 2 aberto: o responsável escolhe a identidade.
- 01/12/2026: QA aprovou a C2a na 1ª entrega (painel pane-864): só `packages/content` mudou; os seis arquivos validam nos esquemas da C1; 121 itens, todos com 4 sinônimos ou mais (731 no total); chaves reservadas e `itm_conferencia_mensal` presentes; 16 relatórios por sistema, com fontes; nenhum intervalo, especificação, capacidade nem torque; nenhuma marca; 459 testes. Ressalvas: (1) só 200 de 632 nomes e sinônimos têm página conferida, o resto é uso corrente e fica para a revisão por amostragem do responsável (BAS-09); o vocabulário de fórum não veio de tópico lido, porque o fórum barrou a leitura; (2) o período de 12 meses do IPVA foi conferido só na lei de um estado, e o do licenciamento num portal jurídico, não no site oficial; (3) a spec diz que linha com `safety` verdadeiro tem `approved_by`, e o esquema de `items.json` não tem esse campo: 21 itens estão marcados como de segurança, e falta decidir onde a aprovação fica, antes da C5; (4) as 45 chaves de texto citadas em `sheets.json` ainda não existem em `packages/texts` (entram na C2b), e a spec não dá o formato da chave do rótulo de opção; (5) as opções de `work_done`, `position` e `usage_type` são proposta do agente; (6) a resolução do extintor que o agente leu está revogada, e só os termos entraram; (7) os arquivos foram gerados por scripts que não ficaram no repositório: a C2b edita direto ou refaz o gerador.
- 01/12/2026: C2a integrada. Ramo trazido para cima do `main` sem mudança em `packages/`; `pnpm check` passou (459 testes). Pull request 11, entrada por rebase; no `main` como `9ed4c58`. Nenhuma esteira do GitHub rodou. Painel pane-889 fechado, cópia de trabalho e ramos apagados.
- 01/12/2026: o responsável escolheu a identidade: direção 01, "Rastro" (D-041). Ponto de parada 2 liberado e onda 1 concluída. Ele também decidiu que os protótipos ficam em `doc/prototipos/` (D-042). D2a delegada à Cinema: diretor de design no painel pane-897 (Opus 5.5, esforço alto), com até 2 designers, na cópia de trabalho `C:\diariodabruta-wt\D2a`. Opus 5.5 pelo mesmo motivo da D1: é entrega de criação e o responsável escolhe entre os 5.
- 01/12/2026: respostas do orquestrador a seis perguntas da Cinema na D2a, todas no sentido de não inventar e iguais nos 5 protótipos: (1) tela 11 sem número de intervalo, com "o manual do veículo manda" e a ação de definir o próprio (LEM-02, LEM-03); (2) tela 19 com preços "a definir", a faixa da PLN-03 no plano anual e a saída gratuita visível (PLN-06); (3) tela 16 só com os exemplos do PRD, e o bloco "vence por tempo" vazio; (4) tela 17 com as ocorrências da CHK-08 e uma revisão só, sem prazo em número (CHK-09); (5) tela 21 com o texto de limite tirado da REL-06, marcado como texto de protótipo: a versão final é do responsável; (6) as telas mostram o carro antes de a nota de 28/11/2026 ser lançada, porque os dados do pedido conflitam; a nota aparece só no fluxo da foto e na página da oficina; e-mail fictício em domínio reservado. Os pontos estão listados na página inicial dos protótipos, para o responsável rever.
- 01/12/2026: a B3a chegou à medição no Cloud Run com a parte local pronta (S1 nos dois sentidos e S2 passam entre o app Android no emulador e a web, tudo por `sync_apply`). O responsável autorizou a medição: ele instala a Google Cloud CLI, faz o login e passa o ID do projeto; o agente publica um serviço só, na região de São Paulo, mede por cerca de 2h30, apaga e confirma que sumiu. Custo estimado pelo agente: cerca de 0,45 dólar, a conferir na página de preços. Condições passadas ao agente: nada de instalar, logar, aceitar termo, criar projeto ou outro recurso; teto de 4 horas no ar; apagar é sempre o último passo.
- 01/12/2026: QA aprovou a B3b (painel pane-864), repetindo as medições no Chrome e no emulador. A prova passou: uma tela só lê e grava no banco local cifrado no emulador Android e em quatro navegadores (D-036). Propostas para o responsável no ponto de parada 8: cifra na web com a chave guardada no navegador, sabendo que lá a proteção é menor que no app (D-037); várias abas com uma trava na abertura (D-038); ordem da saída da conta na web (D-039). Não medidos: Safari, navegador de celular e aparelho Android de verdade (D-040).
- 01/12/2026: B3b integrada. Só o commit das decisões subiu: pull request 13, entrada por rebase; no `main` como `ce48d1a`. Na integração, D-036 a D-040 foram postas em ordem numérica, antes de D-041 e D-042, sem mudar o texto. O código de prova está no ramo `feature/PLT-01-prova-tela-unica` no GitHub, em cima do `main`, sem pull request; com ele, `pnpm check` passa (459 testes). Nenhuma esteira do GitHub rodou. Painel pane-891 fechado, cópia de trabalho e ramo local apagados; o emulador e a vaga 2 já tinham sido apagados pelo agente.
- 01/12/2026: QA aprovou a D2a na 1ª entrega (painel pane-864): só `doc/prototipos/` mudou; 5 protótipos com as 22 telas e os três estados; dados iguais aos do pedido; lançar em até 4 toques, conferido com cliques de verdade; claro e escuro nas telas 4, 6 e 16; telas 20 a 22 também em computador; voz do carro só onde o pedido manda; nenhum valor nem nota fiscal no relatório e na página da oficina; sem internet e sem marca de terceiros. O orquestrador pediu uma correção cosmética antes de integrar (uma palavra quebrada na tela inicial do protótipo 5), e o QA conferiu e aprovou a diferença.
- 01/12/2026: D2a integrada. Ramo trazido para cima do `main` sem mudança em `doc/prototipos/`; `pnpm check` passou. Pull request 14, entrada por rebase; no `main` como `6e3a1b4`. Nenhuma esteira do GitHub rodou. Painel pane-897 fechado (os dos designers já tinham fechado), cópia de trabalho e ramos apagados. Ponto de parada 5 aberto: o responsável escolhe o protótipo. A recomendação da Cinema está em página separada (`doc/prototipos/recomendacao.html`).
- 01/12/2026: o responsável autorizou abrir a C2b antes de a onda 2 fechar (D-043): ela só depende da C2a, e a B3c e a B3e estão paradas à espera de material dele. C2b delegada no painel pane-903, em Fable 5.2 com esforço alto, na cópia de trabalho `C:\diariodabruta-wt\C2b`. O agente trabalha bloco por bloco da seção 11 do PRD, com um commit local por bloco, para o orquestrador poder dividir se não couber em um agente.
- 01/12/2026: o responsável ampliou a autorização da medição da B3a (D-049). Perguntado pelo ID do projeto, respondeu que um agente precisa criar o projeto; perguntado até onde o agente vai, escolheu "agente faz tudo menos o login". O agente instala a Google Cloud CLI de fonte oficial, aceitando a licença do instalador em nome dele, cria um projeto só para a prova e liga nele a conta de cobrança que já existe. O login é do responsável. O agente para e avisa se houver mais de uma conta de cobrança ou nenhuma, se aparecer termo novo, cadastro de pagamento ou verificação, ou se o Windows pedir elevação. O resto das condições não mudou: um serviço só, teto de 4 horas, apagar por último. O projeto fica criado e vazio; apagá-lo é decisão do responsável. O ID do projeto, o e-mail da conta e o número da conta de cobrança ficam fora do repositório.
- 01/12/2026: o agente da B3a não aceitou a instrução ampliada na primeira vez, porque ela chegou ao painel dele como texto colado e desfazia uma proibição anterior sobre aceite e cobrança. O orquestrador confirmou pelo canal de resposta, citando as palavras do responsável e repetindo as condições que continuam valendo.
- 01/12/2026: a C2b mandou o plano (itens e sinônimos por sistema, marcas, produtos, intervalos e fator, inspeções, terrenos, ocorrências, coerência, bloqueio, textos, testes e relatórios; um commit local por bloco) e o orquestrador aprovou. A leitura do agente sobre marcas e produtos confere com a spec e com BAS-04. O agente perguntou o formato do arquivo de textos e da chave do rótulo de opção, que a spec não define e que a B5 só estruturaria na onda 4: decisão técnica do orquestrador, D-044. A voz dos textos segue o PRD (DSG-06 a DSG-09, CHK-11, LEM-10); se o `doc/DESIGN.md` mudar o tom depois, a revisão é da C4 ou da B5.
- 01/12/2026: o responsável escolheu o protótipo 3, "O carro", como está, sem ajustes (D-050). A Cinema recomendava o 1, "Painel", com o 3 como segunda opção. Ponto de parada 5 liberado. D2b delegada à Cinema no painel pane-904 (diretora em Opus 5.5, esforço alto, até 2 ajudantes), na cópia de trabalho `C:\diariodabruta-wt\D2b`. Só `doc/DESIGN.md` muda. Passados à Cinema os três pontos de aplicação da D2a (contorno do ícone no modo escuro, botão principal no modo claro por causa do contraste, 4 itens escondidos no checklist do plano gratuito) e a regra de listar em "Pontos para o Rodrigo decidir" o que a identidade e o protótipo não resolvem juntos. QA avisado do que conferir.
- 01/12/2026: o agente da B3a instalou a Google Cloud CLI 594.0.1 do pacote oficial, só para o usuário, sem elevação, sem alterar o PATH e com o envio de estatísticas desligado. O responsável fez o login pela página de autorização do Google, aberta pelo orquestrador a pedido dele; o orquestrador conferiu só que ficou uma conta com credencial, ativa. Avisado antes ao responsável: o serviço da medição ficaria acessível pela internet sem login do Google, sem dado do app, por no máximo 4 horas.
- 01/12/2026: a medição parou antes de criar qualquer coisa: a conta tem duas contas de cobrança, as duas fechadas, e sem cobrança aberta o Cloud Run não publica. Nenhum projeto criado, nenhuma API ativada, custo zero. Perguntado, o responsável decidiu adiar a medição para a B4 (D-051). A B3a fecha com a prova local (S1 nos dois sentidos e S2) e com a medição local de 66 minutos, em que o único corte da conexão longa foi o vencimento da sessão e nenhum avanço se perdeu; a hospedagem entra como "medição no Cloud Run pendente". O login e a ferramenta ficam na máquina para a B4.
