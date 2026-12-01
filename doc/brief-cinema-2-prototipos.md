# Pedido à Cinema · Etapa 2 · Protótipos navegáveis do Diário da Bruta

Este pedido só começa depois que o responsável escolher a identidade do pedido 1. A Cinema entrega 5 protótipos navegáveis em HTML, todos com as mesmas telas e os mesmos dados, para o responsável escolher um. Nenhum código do app começa antes dessa escolha.

## O que entregar

**5 protótipos navegáveis**, cada um com uma proposta diferente de organização e de sensação de uso, todos na identidade escolhida.

## Como variar os 5 protótipos

A identidade é a mesma. O que muda é como o app se organiza:

| Protótipo | Ideia de organização |
| --- | --- |
| 1. Painel | A tela inicial é um painel do carro: o que vence primeiro em destaque, como um conjunto de instrumentos. |
| 2. Diário | A tela inicial é a linha do tempo, como páginas de um caderno; lançar é escrever a próxima linha. |
| 3. O carro | A tela inicial é o veículo: toca-se no componente (eixo, motor, caçamba) para ver e lançar. |
| 4. Conversa | A tela inicial é a Bruta falando: cartões com o que ela precisa e uma caixa única para contar o que foi feito. |
| 5. Livre | A proposta que a Cinema julgar melhor, diferente das quatro anteriores. |

## As telas, iguais para todos

| Nº | Tela | O que precisa mostrar |
| --- | --- | --- |
| 1 | Abertura e entrada | Logotipo, entrar com Google ou e-mail. |
| 2 | Cadastro do veículo | Placa, marca, modelo, ano, km e a escolha "A Bruta", "O Bruto" ou apelido. |
| 3 | Primeiro uso | Marcar upgrades que já tem e informar as últimas trocas, com "não lembro". |
| 4 | Tela inicial | Próximos vencimentos, lacunas, atalho de lançar e km atual com a marca de estimado. |
| 5 | Lançar: escolha do item | Campo de texto com sugestões do dicionário, e os atalhos de foto e voz. |
| 6 | Ficha de fluido | Os campos essenciais, um campo faltando e o botão "completar depois". |
| 7 | Ficha de elétrico | A tomada 12V da caçamba, com origem da energia, fusível e fotos. |
| 8 | Revisão do que a IA leu | Nota fiscal com dois itens, dados extraídos em destaque e uma pergunta do que faltou. |
| 9 | Registro salvo | O registro com selo de evidência, autor e a opção de enviar à oficina. |
| 10 | Histórico | Linha do tempo com busca e filtro por componente. |
| 11 | Componente | Diferencial traseiro: último registro, próximo vencimento, intervalo e histórico. |
| 12 | Ficha do carro e upgrades | Estado atual: lift, pneus, acessórios e peso adicionado. |
| 13 | Mapa elétrico | Lista do que foi adicionado, com fusível e local. |
| 14 | Lembrete | A notificação e a tela do lembrete, na voz do carro, com adiar e registrar. |
| 15 | Nova viagem | Distância, dias e terrenos. |
| 16 | Checklist pré-expedição | Os cinco blocos, com itens marcados e não marcados. |
| 17 | Volta da viagem | Pergunta de ocorrências e as revisões criadas. |
| 18 | Transferência | Prévia do que vai e do que fica, e o envio. |
| 19 | Oferta do plano pago | Dentro do checklist, com a saída gratuita visível. |
| 20 | Página da oficina (web) | O serviço a confirmar, confirmar ou não reconhecer. Tom neutro. |
| 21 | Relatório de venda (web) | Capa, ficha do carro, histórico com níveis de evidência e o texto de limite. Tom neutro. |
| 22 | Página inicial do site | O que é o app, para quem é, e a chamada para baixar. |

Cada protótipo mostra também três estados: garagem vazia, sem sinal com itens na fila, e erro de leitura de foto.

## Os dados, iguais para todos

Para os 5 serem comparáveis, todos usam exatamente estes dados.

| Dado | Valor |
| --- | --- |
| Dono | Rafael |
| Veículo | Picape 4x4 cabine dupla, 2019, diesel. Marca e modelo genéricos: "Picape 4x4". |
| Apelido | A Bruta |
| Placa | BRT4X44 |
| Km atual | 84.200 km, estimado |
| Upgrades | Lift de 2"; pneus 265/70 R17 AT; guincho de 9.500 lb; snorkel; tomada 12V na caçamba |
| Último registro | Óleo do diferencial traseiro, 75W-90 GL-5, em 12/08/2026, com 78.600 km |
| Vence em breve | Óleo do motor, em 600 km |
| Vencido | Filtro de ar |
| Sem registro | Óleo da caixa de transferência |
| Tomada 12V | Caçamba, lateral esquerda; direto da bateria; fusível de 15 A ao lado da bateria |
| Nota fiscal | Oficina "Preparadora Serra Azul", 28/11/2026: óleo do motor e filtro de óleo |
| Viagem | 1.800 km, 6 dias, lama e travessia de água |
| Convidada | Bia |
| Comprador | Juliana |

Nomes de oficina, marcas e produtos nos protótipos são inventados ou genéricos. Nenhuma marca real.

## Regras para todos

- **Celular primeiro,** em 360 por 800 px. As telas 20, 21 e 22 também em largura de computador.
- **Uma mão, sol forte, dedo sujo:** ação principal ao alcance do polegar, alvos grandes, contraste alto.
- **Modo claro e modo escuro** nas telas 4, 6 e 16.
- **Lançar um registro em até 4 toques** a partir da tela inicial, no caminho feliz.
- **A voz do carro** nas telas 4, 14 e 16. Tom neutro nas telas 18 a 21.
- **Textos reais** em português do Brasil, sem texto de preenchimento.
- **Navegável de verdade:** os toques levam às telas seguintes do fluxo.
- **Sem marcas, personagens ou imagens de terceiros.** Tudo gerado por código.
- **Funciona sem internet,** aberto direto do arquivo.

## Estrutura da entrega

1. Página inicial com os 5 protótipos lado a lado, sem recomendação.
2. Cada protótipo navegável, com um índice das 22 telas.
3. Uma página de comparação: a mesma tela nos 5, para as telas 4, 6, 16 e 21.
4. A recomendação da Cinema em página separada, no fim.

## Folha de avaliação do responsável

Para cada protótipo, de 1 a 5. Vale testar ao ar livre, com sol.

| Critério | Pergunta |
| --- | --- |
| Primeira impressão | Parece um app feito por quem tem 4x4? |
| Clareza | Em cada tela, fica óbvio o que fazer? |
| Lançar | Registrar um serviço é rápido e gostoso? |
| Lembrete | O aviso chama a atenção na medida certa? |
| Achar | Encontro o fusível da tomada em segundos? |
| Checklist | Eu usaria isso antes de sair para a trilha? |
| Sol e uma mão | Dá para usar na rua, com uma mão? |
| Seriedade | O relatório e a página da oficina passam confiança? |
| A Bruta | A voz do carro está bem aproveitada, sem exagero? |

## Pronto quando

- Os 5 protótipos estão completos, com as 22 telas e os três estados.
- O QA aprovou contra este pedido.
- O responsável escolheu um. A escolha é dele.

Depois da escolha, a Cinema escreve `doc/DESIGN.md` e o desenvolvimento começa.
