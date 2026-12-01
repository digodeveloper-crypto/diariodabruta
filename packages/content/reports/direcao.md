# Baseline, sistema: direção

Levantamento da baseline (BAS-01) em duas levas, as duas feitas em 01/12/2026. A primeira (tarefa C2a) trouxe uma amostra de itens com sinônimos. A segunda (tarefa C2b) completa o sistema. A primeira leva está aqui como foi entregue; o que veio depois dela está na segunda.

## Resumo do sistema

18 itens e 112 sinônimos: 6 itens da primeira leva e 12 da segunda. Média de 6,2 sinônimos por item; o item com menos sinônimos tem 5.

Componentes do sistema em `components.json`: Direção (`cmp_direcao`).

Itens com segurança: 18 de 18 (12 entraram na segunda leva e estão listados mais abaixo, para a aprovação do responsável).

Na segunda leva entraram também, para os itens e componentes deste sistema: 1 intervalo com fonte, 0 inspeções específicas antes da viagem, 1 inspeção de saída por terreno e 1 inspeção de volta por ocorrência. A página e o trecho lido de cada linha estão na segunda leva.

## Primeira leva (C2a)

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

### O que foi coberto

6 itens e 32 sinônimos.

Componentes do sistema em `components.json`: Direção (`cmp_direcao`).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_caixa_direcao` | Caixa de direção | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 5 |
| `itm_terminal_direcao` | Terminal de direção | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 6 |
| `itm_barra_axial` | Barra axial | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 6 |
| `itm_barra_direcao` | Barra de direção | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 5 |
| `itm_fluido_direcao` | Fluido de direção hidráulica | fluido (`fluid`) | Direção (`cmp_direcao`) | segurança | 6 |
| `itm_amortecedor_direcao` | Amortecedor de direção | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 4 |

A amostra cobre a caixa de direção, os terminais, a barra axial, a barra de direção, o fluido da direção hidráulica e o amortecedor de direção. Todos os itens levam a marcação de segurança (BAS-08).

### Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Direção é tema de segurança: intervalo e inspeção só entram com fonte e com aprovação do responsável (BAS-08). A baseline não guarda capacidade, torque nem dado de fábrica de veículo nenhum; o manual do veículo manda.

### Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | Portal do Trânsito | Dicas de revisão do sistema de direção para identificar falhas nos componentes | https://www.portaldotransito.com.br/noticias/dicas-de-revisao-do-sistema-de-direcao-para-identificar-falhas-nos-componentes/ |
| F2 | Oficina Brasil | Sistema de Direção Hidráulica: funcionamento e características importantes para o reparador | https://oficinabrasil.com.br/noticia/tecnicas/sistema-de-direcao-hidraulica-funcionamento-e-caracteristicas-importantes-para-o-reparador |
| F3 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |

### Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 10 de 26 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Caixa de direção** (`itm_caixa_direcao`)

- Em página aberta: Caixa de direção [F1]; caixa de direção hidráulica [F1]; cremalheira [F2].
- Uso corrente, sem página conferida: setor de direção.
- Variações de escrita: caxa de direção; caixa de diressão.

**Terminal de direção** (`itm_terminal_direcao`)

- Em página aberta: Terminal de direção [F1]; terminal [F1, F2].
- Uso corrente, sem página conferida: ponteira de direção; terminal da barra de direção; pivô de direção.
- Variações de escrita: terminau de direção; terminal de diressão.

**Barra axial** (`itm_barra_axial`)

- Em página aberta: terminal axial [F1]; axial [F1, F2].
- Uso corrente, sem página conferida: Barra axial; braço axial; articulação axial.
- Variações de escrita: barra achial; barra acsial.

**Barra de direção** (`itm_barra_direcao`)

- Em página aberta: Barra de direção [F1].
- Uso corrente, sem página conferida: barra longa da direção; barra de ligação; barra curta da direção.
- Variações de escrita: barra de diressão; bara de direção.

**Fluido de direção hidráulica** (`itm_fluido_direcao`)

- Em página aberta: Fluido de direção hidráulica [F3]; fluido da direção [F3].
- Uso corrente, sem página conferida: óleo da direção; óleo de direção hidráulica; óleo do hidráulico.
- Variações de escrita: fluido de direção idráulica; óleo da diressão.

**Amortecedor de direção** (`itm_amortecedor_direcao`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Amortecedor de direção; estabilizador de direção; amortecedor da barra de direção.
- Variações de escrita: amortesedor de direção; amortecedor de diressão.

### O que ficou de fora

- Especificação de fluido de direção: a pessoa preenche; a baseline não sugere.

### Pontos para a revisão do responsável

- "Pivô de direção" aponta para o terminal de direção; "pivô", sozinho, aponta para o pivô de suspensão. Conferir se é assim que o público fala.
- "Cremalheira" e "setor de direção" apontam para a caixa de direção.
- O amortecedor de direção não aparece em página aberta; é uso corrente do nicho.

A lista do que ficava para a segunda leva saiu deste relatório: o que foi levantado está abaixo, e o que continuou de fora está em "O que ficou de fora".

## Segunda leva (C2b)

### Itens novos

12 itens novos, com 75 sinônimos.

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_bomba_direcao` | Bomba da direção hidráulica | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 6 |
| `itm_mangueira_direcao` | Mangueira da direção hidráulica | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 6 |
| `itm_reservatorio_direcao` | Reservatório da direção hidráulica | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 6 |
| `itm_correia_direcao` | Correia da direção hidráulica | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 6 |
| `itm_coluna_direcao` | Coluna de direção | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 6 |
| `itm_cruzeta_direcao` | Cruzeta da coluna de direção | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 6 |
| `itm_braco_pitman` | Braço pitman | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 7 |
| `itm_braco_auxiliar` | Braço auxiliar da direção | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 6 |
| `itm_coifa_caixa_direcao` | Coifa da caixa de direção | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 6 |
| `itm_reparo_caixa_direcao` | Reparo da caixa de direção | serviço (`service`) | Direção (`cmp_direcao`) | segurança | 7 |
| `itm_motor_direcao_eletrica` | Motor da direção elétrica | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 7 |
| `itm_batente_direcao` | Batente de direção | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 6 |

### Sinônimos acrescentados a itens da primeira leva

5 sinônimos acrescentados a 2 itens. Nenhum sinônimo da primeira leva foi tirado ou mudado.

| Código | Nome | Antes | Acrescentados | Agora |
| --- | --- | --- | --- | --- |
| `itm_caixa_direcao` | Caixa de direção | 5 | 3 | 8 |
| `itm_amortecedor_direcao` | Amortecedor de direção | 4 | 2 | 6 |

### Linhas novas com segurança

O esquema de `items.json` não tem o campo `approved_by`, e o agente não aprova nada. Estas são as linhas novas com segurança verdadeiro, para o responsável aprovar na C5 (BAS-08):

- `itm_bomba_direcao`: Bomba da direção hidráulica.
- `itm_mangueira_direcao`: Mangueira da direção hidráulica.
- `itm_reservatorio_direcao`: Reservatório da direção hidráulica.
- `itm_correia_direcao`: Correia da direção hidráulica.
- `itm_coluna_direcao`: Coluna de direção.
- `itm_cruzeta_direcao`: Cruzeta da coluna de direção.
- `itm_braco_pitman`: Braço pitman.
- `itm_braco_auxiliar`: Braço auxiliar da direção.
- `itm_coifa_caixa_direcao`: Coifa da caixa de direção.
- `itm_reparo_caixa_direcao`: Reparo da caixa de direção.
- `itm_motor_direcao_eletrica`: Motor da direção elétrica.
- `itm_batente_direcao`: Batente de direção.

### Fontes da segunda leva

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou em nome, sinônimo ou regra. As páginas da primeira leva mantêm o número que tinham; as novas seguem a contagem. Das 10 páginas novas, 1 é tópico de fórum do nicho (BAS-07). Título de tópico de fórum ou de matéria pode citar modelo de veículo: é só a citação da fonte.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F4 | Fórum 4x4 Brasil | Kit lift p/ Cherokee Sport [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-24642-p-3.html |
| F5 | Revista Reparação Automotiva | Diagnóstico de Falhas no Módulo EPS e Análise da Corrente de Assistência da Direção Elétrica – Revista Reparação Automot | https://reparacaoautomotiva.com.br/2026/06/01/diagnostico-direcao-eletrica-eps |
| F6 | Ampri | Manutenção preventiva: quando trocar os componentes da direção? | https://ampri.com.br/guia-manutencao-preventiva |
| F7 | Autobaze | Caixa de direção com folga: diagnóstico e reparo - Blog — AutoBaze | https://autobaze.com.br/blog/caixa-de-direcao-com-folga-diagnostico-e-reparo |
| F8 | Ampri | Braço Pitman, Braço Auxiliar e Barras de Direção - Ampri - Especialista em Direção | https://ampri.com.br/braco-pitman-braco-auxiliar-e-barras-de-direcao/ |
| F9 | Revista O Mecânico | Saiba como realizar a manutenção da direção hidráulica | https://omecanico.com.br/manutencao-da-direcao-hidraulica |
| F10 | Carros Tech | Como tirar folga da caixa de direção (ou é o terminal?) | https://carrostech.com.br/como-tirar-folga-da-caixa-de-direcao |
| F11 | Consulta de Placa | Direção hidráulica ou elétrica: como funciona cada uma e o que falha (2026) - Guia Completo - Consulta de Placa | https://consultadeplaca.net/blog/direcao-hidraulica-ou-eletrica |
| F12 | Quatro Rodas | Direção elétrica vs hidráulica: entenda as diferenças mecânicas e as vantagens - Quatro Rodas | https://quatrorodas.abril.com.br/auto-servico/diferenca-direcao-eletrica-hidraulica-funcionamento/ |
| F13 | Oficina Brasil | Substituição do radiador de ar quente do Fiat Palio Economy é trabalhosa mas necessária | https://oficinabrasil.com.br/noticia/consultor-ob/substituicao-do-radiador-de-ar-quente-do-fiat-palio-economy-e-trabalhosa-mas-necessaria |

### Termos e de onde vieram

O método é o da primeira leva: cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app. Termo de mais de uma palavra foi procurado em todas as páginas lidas; termo de uma palavra só, apenas nas páginas do próprio sistema. Os achados de uma palavra só e os achados em página de outro sistema foram lidos um a um, e o que aparecia com outro sentido, em menu de site ou em anúncio foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Nesta leva, 18 de 67 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta. Os outros 49 são uso corrente.

**Bomba da direção hidráulica** (`itm_bomba_direcao`)

- Em página aberta: Bomba da direção hidráulica [F6, F8]; bomba de direção [F6, F8, F9].
- Uso corrente, sem página conferida: bomba hidráulica da direção; bomba do hidráulico; reparo da bomba de direção.
- Variações de escrita: bonba da direção hidráulica; bomba da diressão.

**Mangueira da direção hidráulica** (`itm_mangueira_direcao`)

- Uso corrente, sem página conferida: Mangueira da direção hidráulica; mangueira de pressão da direção; mangueira de retorno da direção; mangueira do hidráulico; mangote da direção.
- Variações de escrita: mangera da direção hidráulica; mangueira da diressão.

**Reservatório da direção hidráulica** (`itm_reservatorio_direcao`)

- Uso corrente, sem página conferida: Reservatório da direção hidráulica; reservatório do fluido de direção; reservatório do óleo da direção; copo da direção hidráulica; depósito do fluido da direção.
- Variações de escrita: resevatório da direção hidráulica; reservatório da diressão.

**Correia da direção hidráulica** (`itm_correia_direcao`)

- Uso corrente, sem página conferida: Correia da direção hidráulica; correia da bomba de direção; correia da bomba hidráulica; correia do hidráulico; correia da direção.
- Variações de escrita: correia da diressão hidráulica; corrêa da direção hidráulica.

**Coluna de direção** (`itm_coluna_direcao`)

- Em página aberta: Coluna de direção [F5, F6, F7, F8, F9, F11, F12, F13]; eixo da coluna de direção [F5].
- Uso corrente, sem página conferida: coluna do volante; árvore de direção; coluna de direção regulável.
- Variações de escrita: coluna de diressão; colula de direção.

**Cruzeta da coluna de direção** (`itm_cruzeta_direcao`)

- Em página aberta: junta da coluna de direção [F7].
- Uso corrente, sem página conferida: Cruzeta da coluna de direção; cruzeta da direção; cruzeta do volante; cardan da direção.
- Variações de escrita: cruseta da direção; cruzeta da diressão.

**Braço pitman** (`itm_braco_pitman`)

- Em página aberta: Braço pitman [F4, F6, F8]; pitman [F6, F8].
- Uso corrente, sem página conferida: braço da caixa de direção; braço de comando da direção; braço pitman rebaixado.
- Variações de escrita: braço pitmam; braço pitiman; brasso pitman.

**Braço auxiliar da direção** (`itm_braco_auxiliar`)

- Em página aberta: braço auxiliar [F6, F8].
- Uso corrente, sem página conferida: Braço auxiliar da direção; braço intermediário da direção; braço louco; caixa auxiliar da direção.
- Variações de escrita: braço ausiliar; brasso auxiliar da direção.

**Coifa da caixa de direção** (`itm_coifa_caixa_direcao`)

- Uso corrente, sem página conferida: Coifa da caixa de direção; coifa da cremalheira; guarda-pó da caixa de direção; coifa da barra axial; sanfona da direção.
- Variações de escrita: coifa da caixa de diressão; coiffa da caixa de direção.

**Reparo da caixa de direção** (`itm_reparo_caixa_direcao`)

- Em página aberta: Reparo da caixa de direção [F6]; folga na caixa de direção [F10].
- Uso corrente, sem página conferida: kit de reparo da caixa de direção; caixa de direção recondicionada; vazamento na caixa de direção; regulagem da caixa de direção.
- Variações de escrita: reparo da caixa de diressão; reparo da caxa de direção.

**Motor da direção elétrica** (`itm_motor_direcao_eletrica`)

- Em página aberta: Motor da direção elétrica [F12]; direção elétrica [F5, F7, F10, F11, F12]; módulo da direção elétrica [F5]; coluna de direção elétrica [F11]; EPS (abreviação) [F5, F10].
- Uso corrente, sem página conferida: assistência elétrica da direção.
- Variações de escrita: motor da diressão elétrica; direção elétrika.

**Batente de direção** (`itm_batente_direcao`)

- Em página aberta: Batente de direção [F5].
- Uso corrente, sem página conferida: batente do esterço; limitador de esterço; parafuso de batente da direção; regulagem do batente de direção.
- Variações de escrita: batente de diressão; batemte de direção.

**Caixa de direção** (`itm_caixa_direcao`), sinônimos acrescentados

- Em página aberta: caixa de direção com folga [F7]; troca da caixa de direção [F9].
- Uso corrente, sem página conferida: caixa de direção mecânica.

**Amortecedor de direção** (`itm_amortecedor_direcao`), sinônimos acrescentados

- Uso corrente, sem página conferida: amortecedor de direção reforçado; estabilizador de direção duplo.

### Intervalos

Intervalo genérico só entra com fonte (BAS-02). Cada linha abaixo vem de uma página aberta e lida em 01/12/2026, com o trecho que sustenta o número. Vale uma página por linha, sem misturar números de páginas diferentes. Quando a página dá uma faixa, entrou o menor valor, e a faixa inteira fica anotada aqui. Nenhuma linha depende de modelo de veículo, e o manual do veículo sempre manda. O campo `approved_by` ficou vazio em todas as linhas: é do responsável. O critério completo e o fator de uso severo estão em `estrutura.md`.

1 linha em `intervals.json` para itens deste sistema. Os outros itens ficam sem intervalo.

**Fluido de direção hidráulica** (`itm_fluido_direcao`): 40.000 km

- Página: [Manutenção preventiva: os 5 fluidos que você não pode esquecer (Motul)](https://www.motul.com/pt-BR/dicas-e-tutoriais/manutencao-preventiva-fluidos).
- Trecho lido: "Troca: conforme manual, geralmente a cada 40.000 km"
- Outras páginas lidas sobre o tema: [Blog Bardahl Brasil](https://blog.bardahl.com.br/aprenda-como-cuidar-da-direcao-hidraulica): 30 a 50 mil km; 2 anos; [Campo Grande News (matéria assinada por centro de pesquisa de reparação, de 2014)](https://www.campograndenews.com.br/veiculos/quando-trocar-o-oleo-e-demais-fluidos-do-seu-carro): 35.000 a 50.000 km; dois anos; [Vrum](https://www.vrum.com.br/noticias/saiba-qual-o-momento-certo-de-trocar-os-fluidos-da-direcao-e-transmissao): 50 mil km.
- Segurança: o item é tema de segurança (BAS-08); a linha espera a aprovação do responsável.

#### Temas procurados que ficaram sem linha

- Terminal de direção (`itm_terminal_direcao`): a página lida pede revisão anual ([Revista O Mecânico](https://omecanico.com.br/avaliacao-e-substituicao-de-pivos-e-terminais-exigem-atencao-na-hora-da-manutencao)), que é inspeção e não intervalo de troca.

Para os itens que não aparecem acima não foi procurado intervalo: são peças trocadas quando gastam ou quebram, ou serviços feitos quando há necessidade. Sem fonte, o campo fica vazio (BAS-02).

### Inspeções antes da viagem

Este sistema não tem item em ficha de acessório, de elétrica ou de suspensão, e nenhuma inspeção específica entrou para ele.

### Inspeções de saída por terreno

1 linha de `terrains.json` aponta para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Areia** (`ter_areia`), Direção (`cmp_direcao`): `inspection.terrain.areia_direcao`

- Texto: "Direção: conferir antes de entrar na areia."
- Segurança: sim, por direção (BAS-08).
- Página: [Carro na praia: 8 dicas para evitar danos causados pela maresia](https://viemar.com/blog/voce-motorista/carro-na-praia-8-dicas-para-evitar-danos-causados-pela-maresia), Viemar (fabricante de autopeças).
- Trecho lido: "Antes de sair de férias ou a passeio, faça a verificação regular do seu carro, a fim de garantir que o veículo esteja em boas condições antes de entrar na areia. Verifique os pneus, o sistema de suspensão, direção e freios, motor e parte elétrica."
- Observação: A página só lista os sistemas, sem dizer o que olhar em cada um.

### Inspeções de volta por ocorrência

1 linha de `occurrences.json` aponta para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Impacto por baixo** (`occ_impacto_por_baixo`), Direção (`cmp_direcao`): `inspection.post_trip.impacto_direcao`

- Texto: "Direção: depois de impacto por baixo, procurar dano nos componentes."
- Segurança: sim, por direção (BAS-08).
- Página: [Seu 4x4 está pronto para encarar a para a próxima trilha?](https://militecbrasil.com.br/blog/4x4-encarar-proxima-trilha), Militec Brasil (blog de marca de aditivo).
- Ressalva sobre a página: fonte limítrofe: blog de marca; a página cita o próprio produto em outras frases, que não foram usadas.
- Trecho lido: "Inspeção visual: procure por vazamentos, mangueiras soltas ou danos em componentes da suspensão e direção."
- Observação: A página trata da inspeção depois da trilha em geral, não só depois de impacto.

### Intervalos e inspeções com segurança

Além dos itens novos listados acima, estas linhas tratam de tema de segurança. O agente não aprovou nenhuma: ficam para o responsável aprovar na C5 (BAS-08).

- Intervalo de `itm_fluido_direcao` (Fluido de direção hidráulica): 40.000 km.
- Inspeção de saída, areia (`ter_areia`), Direção: `inspection.terrain.areia_direcao`.
- Inspeção de volta, impacto por baixo (`occ_impacto_por_baixo`), Direção: `inspection.post_trip.impacto_direcao`.

### O que ficou de fora

- Geometria de direção como item: alinhamento e cambagem estão no sistema de rodas.

### Pontos para a revisão do responsável

- Todos os itens deste sistema levam segurança (BAS-08).
- "Braço pitman" é o nome técnico corrente da peça, vindo do inglês; não é marca. "Braço louco" aponta para o braço auxiliar da direção.
- "EPS" entra como abreviação do motor da direção elétrica.
- A linha do fluido de direção é tema de segurança (BAS-08) e espera a aprovação do responsável.
