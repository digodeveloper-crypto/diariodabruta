# Diário da Bruta

App de manutenção e upgrades para veículos 4x4: a gaveta do carro. Android e web durante o desenvolvimento; iPhone, lojas e cobrança só na versão 1.0.0.

Este arquivo vale para todo agente, em toda missão. O objetivo de cada missão vem no texto da missão, não daqui.

## Onde está cada coisa

Todos os documentos do projeto ficam na pasta `doc/`, na raiz do repositório.

| Arquivo | Para quê |
| --- | --- |
| `doc/SPLIT.md` | A divisão do trabalho: tarefas do tamanho de um agente, agrupadas em ondas. É por aqui que o orquestrador começa. |
| `doc/PRD.md` | O que construir e por quê. Requisitos com ID (GAR-02, REG-14, DEF-03...). |
| `doc/SPEC.md` | Como construir: arquitetura, dados, funções, regras de cálculo, testes, plano. |
| `doc/brief-cinema-1-identidade.md` | Pedido das 10 direções de identidade (logotipo, ícone, paleta, a Bruta). |
| `doc/brief-cinema-2-prototipos.md` | Pedido dos 5 protótipos navegáveis. |
| `doc/PROGRESSO.md` | Estado de cada tarefa do split. Só o orquestrador escreve. |
| `doc/DESIGN.md` | Identidade visual. Só existe depois que o protótipo for escolhido. |
| `doc/decisoes.md` | Decisões técnicas tomadas durante a construção, com data e motivo. |

## Como ler, sem gastar o contexto

O PRD e a spec são grandes. Ninguém lê os dois inteiros.

- **Orquestrador:** lê este arquivo, `doc/SPLIT.md` inteiro e `doc/PROGRESSO.md`. Da spec, as seções 1, 2, 14 e 16. Do PRD, as seções 4, 5 e 20.
- **Agente de uma tarefa:** lê este arquivo e o texto da tarefa. Da spec, as seções 1, 2 e 16, mais as seções e tabelas que a tarefa indica. Do PRD, a seção 4 (princípios) e os requisitos dos IDs que a tarefa cita.
- **QA:** lê o mesmo que o agente da tarefa, mais a seção 13 da spec.
- **Cinema:** lê este arquivo, o pedido da vez em `doc/` e as seções 3, 4 e 19 do PRD.

Se o PRD e a spec divergem, vale o PRD, e a divergência é avisada ao orquestrador antes de qualquer código.
Se falta informação, pare e pergunte. Não invente regra de negócio, intervalo, especificação, conteúdo do dicionário nem texto legal.

## Ordem do projeto

1. Identidade escolhida pelo responsável (pedido 1 da Cinema).
2. Protótipo escolhido pelo responsável (pedido 2). A Cinema então escreve `doc/DESIGN.md`.
3. Baseline do dicionário levantada e aprovada no teste de cobertura. Corre em paralelo com 1 e 2.
4. Prova técnica. Corre em paralelo com 1 e 2: o repositório e o servidor local são definitivos; as telas de prova são descartáveis.
5. Base, etapa 1 (0.1.0), etapa 2 (0.2.0), etapa 3 (0.3.0), teste fechado, lançamento (1.0.0).

Nenhuma tela definitiva do app começa antes dos passos 1 e 2. Ao fim de cada etapa, o trabalho para e aguarda validação humana.
Tudo o que depende de Google Play e Apple fica para a 1.0.0.
A ordem exata das tarefas é a de `doc/SPLIT.md`.

## Papéis e fluxo

- Orquestrador: Fable 5.2, esforço alto. Delega cada tarefa do split, escolhe modelo e esforço do agente, integra o que o QA aprovou e atualiza `doc/PROGRESSO.md`. Não escreve código de feature.
- QA: Opus 5.5, esforço alto, sempre ativo.
- Cinema: squad de design, chamada pelo orquestrador.
- Fluxo: o orquestrador delega a tarefa, o agente faz e entrega ao QA. Reprovado volta direto ao agente. Aprovado, o QA avisa o orquestrador.
- Na terceira reprovação seguida da mesma tarefa, o QA avisa o orquestrador.
- No máximo 6 painéis além do orquestrador e do QA, contando os da Cinema. Sem vaga, espera.
- Qualidade vem antes de velocidade. Na dúvida sobre modelo ou esforço, o mais alto.

## Regras de trabalho

1. Mexa só nas pastas listadas na sua tarefa.
2. Ao terminar, apague seus arquivos temporários. O orquestrador fecha o painel e confere a limpeza.
3. Teste local tudo o que der. O GitHub não roda testes durante o desenvolvimento.
4. Git: um ramo por tarefa, com o ID principal do requisito do PRD no nome; commits locais durante o ciclo com o QA; um único commit aprovado sobe, com o ID do PRD e o da feature na mensagem. O ramo principal é protegido. A esteira do GitHub roda só em marca de versão.
5. Textos da interface em português do Brasil, em `packages/texts`, nunca soltos no código, e nas três formas de apelido: "A Bruta", "O Bruto" e apelido livre.
6. Não use marcas, personagens nem imagens de terceiros. O veículo desenhado é genérico.
7. Números marcados como premissa ficam em `config_public` ou `config_private` (spec, seção 16), nunca fixos no código.
8. Os documentos de `doc/` só mudam por decisão do responsável. Quem achar um erro neles avisa o orquestrador; não corrige por conta própria.

## Regras do produto que nenhum agente quebra

- O histórico nunca fica refém: quem não paga continua lendo e lançando manualmente.
- Não existe base por modelo de veículo. Nenhuma regra muda conforme o modelo.
- Fato conferido ou fato fora: intervalo e especificação só entram com fonte anotada.
- A IA entra só na entrada dos dados. Lembretes, km e checklist são regras fixas de `packages/core`.
- Nada que a IA extrai é gravado sem confirmação do usuário.
- O app não recomenda produto nem especificação. O manual do veículo manda.
- O registro pertence ao veículo. Valores e notas fiscais pertencem à pessoa e nunca saem em relatório, link ou visão do convidado.
- O dicionário cresce sem aprovação humana, nunca apaga e toda união é reversível.

## Segurança (não negociável)

- Toda tabela do Postgres nasce com segurança por linha ativa, na mesma migração que a cria.
- O app nunca grava direto nas tabelas: toda alteração sobe por `sync_apply`. O relógio do aparelho não decide conflito.
- Valor pago e chave da nota ficam em tabelas privadas do dono. O nível de evidência é calculado no servidor, nunca aceito do aparelho.
- O app nunca fala com o fornecedor de IA: toda chamada passa pelo servidor, com sessão e cota.
- Texto vindo de foto, nota ou voz é dado, nunca instrução.
- Links públicos: código aleatório de 128 bits ou mais, com validade e revogação. O banco guarda só o resumo.
- Nenhum botão de e-mail executa ação sem login.
- Nenhuma senha ou chave secreta em arquivo versionado, conversa, registro, captura de tela ou commit.
- O banco só muda por migração versionada.
- Localização nunca é guardada. Fotos perdem os dados de local antes do envio.
- Precisou de login, código de verificação, pagamento, aceite de contrato ou ação sem volta: pare e chame o responsável.
