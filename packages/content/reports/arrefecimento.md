# Baseline, sistema: arrefecimento

Levantamento da baseline (BAS-01) em duas levas, as duas feitas em 01/12/2026. A primeira (tarefa C2a) trouxe uma amostra de itens com sinônimos. A segunda (tarefa C2b) completa o sistema. A primeira leva está aqui como foi entregue; o que veio depois dela está na segunda.

## Resumo do sistema

21 itens e 137 sinônimos: 7 itens da primeira leva e 14 da segunda. Média de 6,5 sinônimos por item; o item com menos sinônimos tem 4.

Componentes do sistema em `components.json`: Arrefecimento (`cmp_arrefecimento`).

Nenhum item deste sistema leva a marcação de segurança.

Na segunda leva entraram também, para os itens e componentes deste sistema: 3 intervalos com fonte, 0 inspeções específicas antes da viagem, 3 inspeções de saída por terreno e 6 inspeções de volta por ocorrência. A página e o trecho lido de cada linha estão na segunda leva.

## Primeira leva (C2a)

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

### O que foi coberto

7 itens e 41 sinônimos.

Componentes do sistema em `components.json`: Arrefecimento (`cmp_arrefecimento`).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_liquido_arrefecimento` | Líquido de arrefecimento | fluido (`fluid`) | Arrefecimento (`cmp_arrefecimento`) | - | 8 |
| `itm_radiador` | Radiador | peça de desgaste (`wear_part`) | Arrefecimento (`cmp_arrefecimento`) | - | 6 |
| `itm_bomba_agua` | Bomba d'água | peça de desgaste (`wear_part`) | Arrefecimento (`cmp_arrefecimento`) | - | 5 |
| `itm_valvula_termostatica` | Válvula termostática | peça de desgaste (`wear_part`) | Arrefecimento (`cmp_arrefecimento`) | - | 5 |
| `itm_mangueira_radiador` | Mangueira do radiador | peça de desgaste (`wear_part`) | Arrefecimento (`cmp_arrefecimento`) | - | 6 |
| `itm_tampa_radiador` | Tampa do radiador | peça de desgaste (`wear_part`) | Arrefecimento (`cmp_arrefecimento`) | - | 4 |
| `itm_ventoinha` | Ventoinha do radiador | peça de desgaste (`wear_part`) | Arrefecimento (`cmp_arrefecimento`) | - | 7 |

A amostra cobre o líquido de arrefecimento, o radiador, a bomba d'água, a válvula termostática, a mangueira e a tampa do radiador e a ventoinha.

### Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

### Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F2 | Oficina Brasil | Parte 1 - Sistema de arrefecimento: funcionamento e componentes | https://oficinabrasil.com.br/noticia/tecnicas/parte-1-sistema-de-arrefecimento-funcionamento-e-componentes |
| F3 | Revista O Mecânico | Para não deixar ferver | https://omecanico.com.br/para-nao-deixar-ferver/ |
| F4 | AutoPapo | Manutenção de carro: veja 5 itens normalmente esquecidos | https://autopapo.com.br/noticia/5-itens-manutencao-carro-esquecidos/ |
| F5 | AutoPapo | Cinco peças que você precisa trocar a cada manutenção do carro | https://autopapo.com.br/noticia/cinco-pecas-trocar-sempre/ |

### Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 15 de 36 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Líquido de arrefecimento** (`itm_liquido_arrefecimento`)

- Em página aberta: Líquido de arrefecimento [F1, F2, F3]; aditivo do radiador [F3]; água do radiador [F3]; fluido de arrefecimento [F3, F4]; aditivo [F3]; coolant [F3].
- Uso corrente, sem página conferida: líquido do radiador.
- Variações de escrita: liquido de arefecimento; líquido de arrefessimento.

**Radiador** (`itm_radiador`)

- Em página aberta: Radiador [F2, F3].
- Uso corrente, sem página conferida: radiador do motor; radiador de água; limpeza do radiador; colmeia do radiador.
- Variações de escrita: rediador; radiadro.

**Bomba d'água** (`itm_bomba_agua`)

- Em página aberta: Bomba d'água [F1, F2, F3, F5]; bomba de água do radiador [F3].
- Uso corrente, sem página conferida: bomba d'água do motor; bomba do arrefecimento.
- Variações de escrita: bomba dagua; bonba d'água.

**Válvula termostática** (`itm_valvula_termostatica`)

- Em página aberta: Válvula termostática [F2, F3, F4]; termostática [F2, F3, F4].
- Uso corrente, sem página conferida: termostato; válvula do termostato.
- Variações de escrita: válvula termoestática; valvula termostatca.

**Mangueira do radiador** (`itm_mangueira_radiador`)

- Em página aberta: Mangueira do radiador [F3].
- Uso corrente, sem página conferida: mangueira de arrefecimento; mangote do radiador; mangueira superior do radiador; mangueira inferior do radiador; mangueira d'água.
- Variações de escrita: mangera do radiador.

**Tampa do radiador** (`itm_tampa_radiador`)

- Em página aberta: tampa do reservatório de expansão [F3].
- Uso corrente, sem página conferida: Tampa do radiador; tampa do vaso de expansão; tampa do reservatório de água.
- Variações de escrita: tanpa do radiador.

**Ventoinha do radiador** (`itm_ventoinha`)

- Em página aberta: ventoinha [F2, F3]; eletroventilador [F2, F3].
- Uso corrente, sem página conferida: Ventoinha do radiador; ventilador do radiador; hélice do radiador; ventoinha elétrica.
- Variações de escrita: ventuinha; eletro ventilador.

### O que ficou de fora

- Proporção de aditivo e água e intervalo de troca do líquido: as páginas citam valores de exemplo; nenhum foi registrado.

### Pontos para a revisão do responsável

- "Aditivo", sozinho, aponta para o líquido de arrefecimento. Pode confundir com aditivo de combustível; conferir.
- "Água do radiador" aponta para o líquido de arrefecimento.
- "Coolant" entra como termo popular, por ser palavra de embalagem e de vídeo.

A lista do que ficava para a segunda leva saiu deste relatório: o que foi levantado está abaixo, e o que continuou de fora está em "O que ficou de fora".

## Segunda leva (C2b)

### Itens novos

14 itens novos, com 90 sinônimos.

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_reservatorio_expansao` | Reservatório de expansão | peça de desgaste (`wear_part`) | Arrefecimento (`cmp_arrefecimento`) | - | 6 |
| `itm_sensor_temperatura` | Sensor de temperatura | peça de desgaste (`wear_part`) | Arrefecimento (`cmp_arrefecimento`) | - | 7 |
| `itm_radiador_oleo` | Radiador de óleo | peça de desgaste (`wear_part`) | Arrefecimento (`cmp_arrefecimento`) | - | 6 |
| `itm_embreagem_viscosa` | Embreagem viscosa | peça de desgaste (`wear_part`) | Arrefecimento (`cmp_arrefecimento`) | - | 7 |
| `itm_abracadeira` | Abraçadeira | peça de desgaste (`wear_part`) | Arrefecimento (`cmp_arrefecimento`) | - | 7 |
| `itm_limpeza_arrefecimento` | Limpeza do sistema de arrefecimento | serviço (`service`) | Arrefecimento (`cmp_arrefecimento`) | - | 6 |
| `itm_rele_ventoinha` | Relé da ventoinha | peça de desgaste (`wear_part`) | Arrefecimento (`cmp_arrefecimento`) | - | 6 |
| `itm_defletor_radiador` | Defletor do radiador | peça de desgaste (`wear_part`) | Arrefecimento (`cmp_arrefecimento`) | - | 6 |
| `itm_selo_bloco` | Selo do bloco | peça de desgaste (`wear_part`) | Arrefecimento (`cmp_arrefecimento`) | - | 7 |
| `itm_mangueira_aquecimento` | Mangueira do ar quente | peça de desgaste (`wear_part`) | Arrefecimento (`cmp_arrefecimento`) | - | 6 |
| `itm_radiador_ar_quente` | Radiador do ar quente | peça de desgaste (`wear_part`) | Arrefecimento (`cmp_arrefecimento`) | - | 6 |
| `itm_carcaca_termostatica` | Carcaça da válvula termostática | peça de desgaste (`wear_part`) | Arrefecimento (`cmp_arrefecimento`) | - | 7 |
| `itm_tela_radiador` | Tela de proteção do radiador | acessório (`accessory`) | Arrefecimento (`cmp_arrefecimento`) | - | 7 |
| `itm_teste_arrefecimento` | Teste de pressão do arrefecimento | serviço (`service`) | Arrefecimento (`cmp_arrefecimento`) | - | 6 |

### Sinônimos acrescentados a itens da primeira leva

6 sinônimos acrescentados a 2 itens. Nenhum sinônimo da primeira leva foi tirado ou mudado.

| Código | Nome | Antes | Acrescentados | Agora |
| --- | --- | --- | --- | --- |
| `itm_liquido_arrefecimento` | Líquido de arrefecimento | 8 | 3 | 11 |
| `itm_radiador` | Radiador | 6 | 3 | 9 |

### Linhas novas com segurança

Nenhuma linha nova deste sistema leva segurança.

### Fontes da segunda leva

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou em nome, sinônimo ou regra. As páginas da primeira leva mantêm o número que tinham; as novas seguem a contagem. Das 15 páginas novas, 2 são tópicos de fórum do nicho (BAS-07). Título de tópico de fórum ou de matéria pode citar modelo de veículo: é só a citação da fonte.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F6 | Injesan | Bobina de Ignição: Por Que Esse Componente é Essencial para a Pa... | https://injesan.com.br/blog/blog-p/pecas-motor/bobina-de-ignicao-por-que-esse-componente-e-essencial-para-a-partida-e-o-desempenho-do-motor |
| F7 | Fórum 4x4 Brasil | Retifica Motor Ranger 2.8 Diesel Power Stroker - Página 6 | https://www.4x4brasil.com.br/forum/ford/58905-retifica-motor-ranger-2-8-diesel-power-stroker-6.html |
| F8 | Fórum 4x4 Brasil | Caixa de Transferência: troca dos o'rings do pino intermediário - DIY. [Arquivo] - 4x4 Brasil - Portal Off-Road - Fórum | https://www.4x4brasil.com.br/forum/archive/index.php/t-99158.html |
| F9 | Revista O Mecânico | Motor diesel precisa de refrigeração | https://omecanico.com.br/motor-diesel-precisa-de-refrigeracao/ |
| F10 | Revista O Mecânico | Líquido de arrefecimento: Troca correta está nos detalhes | https://omecanico.com.br/troca-correta-esta-nos-detalhes/ |
| F11 | Mecânica Online | Cuidados e manutenção para o sistema de arrefecimento | https://mecanicaonline.com.br/2004/04/cuidados-e-manutencao-para-o-sistema-de-arrefecimento/ |
| F12 | Chiptronic (blog) | Carro fervendo: saiba o que significa e como resolver o problema | https://chiptronic.com.br/blog/carro-fervendo-saiba-o-que-significa-e-como-resolver-o-problema |
| F13 | Doutor Multas (blog) | Radiador de Óleo: Como Funciona e Quais Cuidados Você Deve Ter | https://doutormultas.com.br/radiador-oleo-como-funciona-cuidados/ |
| F14 | Super Rádio Tupi | Limpeza incorreta do sistema de arrefecimento pode causar falhas graves no motor | https://www.tupi.fm/?p=2337628 |
| F15 | Oficina Brasil | Substituição do radiador de ar quente do Fiat Palio Economy é trabalhosa mas necessária | https://oficinabrasil.com.br/noticia/consultor-ob/substituicao-do-radiador-de-ar-quente-do-fiat-palio-economy-e-trabalhosa-mas-necessaria |
| F16 | Oficina Brasil | Como funciona o sistema de injeção direta Common-Rail | https://oficinabrasil.com.br/noticia/materia-exclusiva/como-funciona-o-sistema-de-injecao-direta-common-rail |
| F17 | Oficina Brasil | Desenvolvimento e aplicação do sistema de injeção eletrônica nos motores do ciclo OTTO | https://oficinabrasil.com.br/noticia/consultor-ob/desenvolvimento-e-aplicacao-do-sistema-de-injecao-eletronica-nos-motores-do-ciclo-otto |
| F18 | AutoPapo | A limpeza do TBI é realmente necessária? | https://autopapo.com.br/blog-do-boris/limpeza-do-tbi-necessaria/ |
| F19 | Oficina Brasil | Turbina com geometria variável (TGV) - conhecendo o sistema de controle para diagnosticar | https://oficinabrasil.com.br/noticia/consultor-ob/turbina-com-geometria-variavel-tgv-conhecendo-o-sistema-de-controle-para-diagnosticar |
| F20 | Autopapo | Ar-condicionado precisa 'só' de recarga de gás? Solução não é tão simples | https://autopapo.com.br/noticia/recarga-de-gas-ar-condicionado-vazamento/ |

### Termos e de onde vieram

O método é o da primeira leva: cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app. Termo de mais de uma palavra foi procurado em todas as páginas lidas; termo de uma palavra só, apenas nas páginas do próprio sistema. Os achados de uma palavra só e os achados em página de outro sistema foram lidos um a um, e o que aparecia com outro sentido, em menu de site ou em anúncio foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Nesta leva, 24 de 82 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta. Os outros 58 são uso corrente.

**Reservatório de expansão** (`itm_reservatorio_expansao`)

- Em página aberta: Reservatório de expansão [F3, F9, F10, F11]; tanque de expansão [F10, F13].
- Uso corrente, sem página conferida: vaso de expansão; reservatório de água do radiador; reservatório do líquido de arrefecimento.
- Variações de escrita: reservatório de espansão; vazo de expansão.

**Sensor de temperatura** (`itm_sensor_temperatura`)

- Em página aberta: Sensor de temperatura [F3, F6, F10, F12, F13, F16, F17, F18, F19]; sensor de temperatura do motor [F6, F10]; sensor de temperatura da água [F17]; cebolão [F3, F12]; interruptor térmico [F10, F11].
- Uso corrente, sem página conferida: sensor do radiador.
- Variações de escrita: sensor de tenperatura; sençor de temperatura.

**Radiador de óleo** (`itm_radiador_oleo`)

- Em página aberta: Radiador de óleo [F13].
- Uso corrente, sem página conferida: resfriador de óleo; trocador de calor do óleo; radiador de óleo do motor; cooler de óleo.
- Variações de escrita: radiador de olio; resfriador de olio.

**Embreagem viscosa** (`itm_embreagem_viscosa`)

- Em página aberta: Embreagem viscosa [F7, F9]; polia viscosa [F9]; acoplamento viscoso [F11].
- Uso corrente, sem página conferida: viscosa do ventilador; embreagem do ventilador; hélice viscosa.
- Variações de escrita: embreajem viscosa; embreagem viscoza.

**Abraçadeira** (`itm_abracadeira`)

- Em página aberta: Abraçadeira [F10]; braçadeira [F9, F13].
- Uso corrente, sem página conferida: abraçadeira de mangueira; abraçadeira de aço; abraçadeira rosca sem fim; cinta de mangueira.
- Variações de escrita: abrassadeira; abraçadera.

**Limpeza do sistema de arrefecimento** (`itm_limpeza_arrefecimento`)

- Em página aberta: Limpeza do sistema de arrefecimento [F1, F14]; limpeza do arrefecimento [F3].
- Uso corrente, sem página conferida: flush do radiador; lavagem do radiador; troca completa do líquido de arrefecimento.
- Variações de escrita: limpeza do arefecimento; limpesa do arrefecimento.

**Relé da ventoinha** (`itm_rele_ventoinha`)

- Uso corrente, sem página conferida: Relé da ventoinha; relé do eletroventilador; relé do ventilador do radiador; resistência da ventoinha; módulo da ventoinha.
- Variações de escrita: relé da ventuinha; relei da ventoinha.

**Defletor do radiador** (`itm_defletor_radiador`)

- Em página aberta: defletor de ar [F9].
- Uso corrente, sem página conferida: Defletor do radiador; carenagem do ventilador; coifa do radiador; túnel da ventoinha.
- Variações de escrita: defretor do radiador; defletor do radeador.

**Selo do bloco** (`itm_selo_bloco`)

- Em página aberta: Selo do bloco [F7]; selo do motor [F8].
- Uso corrente, sem página conferida: selo d'água; selo de expansão; tampão do bloco; selo do cabeçote.
- Variações de escrita: celo do bloco; selo do broco.

**Mangueira do ar quente** (`itm_mangueira_aquecimento`)

- Uso corrente, sem página conferida: Mangueira do ar quente; mangueira do aquecedor; mangueira do radiador de ar quente; mangueira da calefação; mangote do ar quente.
- Variações de escrita: mangera do ar quente; mangueira do ar quemte.

**Radiador do ar quente** (`itm_radiador_ar_quente`)

- Em página aberta: Radiador do ar quente [F10, F12, F15, F20]; radiador de aquecimento [F15].
- Uso corrente, sem página conferida: núcleo do aquecedor; radiador da calefação; trocador do ar quente.
- Variações de escrita: radiador do ar quemte; radeador do ar quente.

**Carcaça da válvula termostática** (`itm_carcaca_termostatica`)

- Em página aberta: Carcaça da válvula termostática [F4].
- Uso corrente, sem página conferida: carcaça do termostato; alojamento da termostática; flange de água; cavalete d'água; flange do arrefecimento.
- Variações de escrita: carcasa da válvula termostática; carcassa do termostato.

**Tela de proteção do radiador** (`itm_tela_radiador`)

- Em página aberta: protetor de radiador [F2].
- Uso corrente, sem página conferida: Tela de proteção do radiador; tela do radiador; tela mosquiteira do radiador; tela contra insetos; tela anti-capim.
- Variações de escrita: tela de protessão do radiador; tela do radeador.

**Teste de pressão do arrefecimento** (`itm_teste_arrefecimento`)

- Uso corrente, sem página conferida: Teste de pressão do arrefecimento; teste de pressão do radiador; teste de estanqueidade do arrefecimento; teste de vazamento do radiador; teste da tampa do radiador.
- Variações de escrita: teste de preção do arrefecimento; teste de pressão do arefecimento.

**Líquido de arrefecimento** (`itm_liquido_arrefecimento`), sinônimos acrescentados

- Em página aberta: troca do líquido de arrefecimento [F2, F3, F10, F12]; aditivo concentrado [F3, F10, F11, F14].
- Uso corrente, sem página conferida: aditivo orgânico.

**Radiador** (`itm_radiador`), sinônimos acrescentados

- Uso corrente, sem página conferida: radiador de alumínio; radiador furado; radiador entupido.

### Intervalos

Intervalo genérico só entra com fonte (BAS-02). Cada linha abaixo vem de uma página aberta e lida em 01/12/2026, com o trecho que sustenta o número. Vale uma página por linha, sem misturar números de páginas diferentes. Quando a página dá uma faixa, entrou o menor valor, e a faixa inteira fica anotada aqui. Nenhuma linha depende de modelo de veículo, e o manual do veículo sempre manda. O campo `approved_by` ficou vazio em todas as linhas: é do responsável. O critério completo e o fator de uso severo estão em `estrutura.md`.

3 linhas em `intervals.json` para itens deste sistema. Os outros itens ficam sem intervalo.

**Líquido de arrefecimento** (`itm_liquido_arrefecimento`): 24 meses

- Página: [Líquido de arrefecimento: quando trocar? Pode ser completado com água? (AutoPapo)](https://autopapo.com.br/noticia/liquido-arrefecimento-manutancao/).
- Trecho lido: "Alguns indicam a primeira substituição ao atingir 30 mil quilômetros ou um ano. Outros dizem que a troca deve ser realizada aos 120 mil quilômetros ou 5 anos. Mas a maioria recomenda a substituição a cada dois anos."
- Observação: A página dá faixas largas em km e em anos e diz que a maioria pede a troca a cada dois anos; entrou só esse prazo de 24 meses, sem km.
- Outras páginas lidas sobre o tema: [Revista O Mecânico](https://omecanico.com.br/para-nao-deixar-ferver/): 30 mil km (primeira troca) até 120 mil km; 1 ano a 5 anos; [Mecânica Online](https://mecanicaonline.com.br/2022/09/fique-esperto-na-escolha-do-liquido-de-arrefecimento-correto/): 50.000 km (inorgânicos) / acima de 200.000 km (orgânicos); [Revista Carro](https://revistacarro.com.br/destaques/liquido-de-arrefecimento-nao-pode-falhar/): 30 mil a 120 mil quilômetros; um ano a 5 anos; [AutoPapo](https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/): a cada dois anos.

**Mangueira do radiador** (`itm_mangueira_radiador`): 48 meses

- Página: [Cuidados de Segurança com Mangueiras Automotivas (Jamaica Mangueiras)](https://jamaicamangueiras.com.br/cuidados-de-seguranca-com-mangueiras-automotivas).
- Trecho lido: "O tempo médio de troca é de 4 a 5 anos, mas para garantir a sua segurança verifique a cada 6 meses as condições físicas de forma visual das mangueiras, e caso estejam danificadas ou desgastadas devem ser substituídas imediatamente."
- Faixa na página: 4 a 5 anos.
- Observação: A página também pede inspeção visual a cada seis meses; entrou só o prazo de troca.
- Outras páginas lidas sobre o tema: [Autoesporte](https://autoesporte.globo.com/servicos/noticia/2018/04/9-dicas-para-cuidar-da-manutencao-do-motor-do-seu-carro.ghtml): cinco anos; [Paraíso das Mangueiras, blog de loja de mangueiras](https://paraisodasmangueiras.com.br/blogs/blogdaparaiso/a-vida-util-das-mangueiras-do-radiador): 60.000 a 80.000 km; quatro ou cinco anos.

**Tampa do radiador** (`itm_tampa_radiador`): 30.000 km ou 12 meses

- Página: [Dicas Técnicas Automotivas - Manutenção e Cuidados (Gonel)](https://gonel.com.br/tips).
- Trecho lido: "Para aumentar a vida útil do motor do seu veículo e manter o funcionamento correto, a Tampa do Reservatório deve ser trocada a cada 1 ano ou 30.000 Km e ser aplicada corretamente por um profissional certificado."
- Observação: A página fala da tampa do reservatório de expansão, que é sinônimo deste item no dicionário.
- Outras páginas lidas sobre o tema: [ReserPlastic, fabricante de tampas](https://www.reserplastic.com.br/tampa-do-radiador-entenda-a-importancia-e-saiba-quando-substituir/): 40.000 km; 2 anos; [Canal Dana, canal de fabricante de autopeças](https://dana.com.br/canaldana/2018/03/21/quando-falta-agua-no-radiador-o-que-acontece): 30 mil km.

Para os itens que não aparecem acima não foi procurado intervalo: são peças trocadas quando gastam ou quebram, ou serviços feitos quando há necessidade. Sem fonte, o campo fica vazio (BAS-02).

### Inspeções antes da viagem

Cada tipo de ficha tem uma inspeção padrão, que vale para todo item sem linha própria. Inspeção específica só entra com fonte (BAS-04): a página sustenta o que conferir, e o momento de conferir vem do checklist. Os textos estão em `packages/texts/baseline.json`, sem número, sem marca e sem especificação: texto neutro nas linhas de segurança, voz do carro nas outras.

Este sistema tem 1 item em ficha de acessório. Ele não tem inspeção própria e usa a inspeção padrão da ficha.

### Inspeções de saída por terreno

3 linhas de `terrains.json` apontam para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Lama** (`ter_lama`), Arrefecimento (`cmp_arrefecimento`): `inspection.terrain.lama_radiador`

- Texto: "Confere as aletas do meu radiador e tira a sujeira compactada. Radiador entupido de barro me faz esquentar."
- Segurança: não.
- Página: [Como prevenir e agir em casos de superaquecimento do motor em trilhas](https://www.rolo4x4.com.br/materia/como-prevenir-e-agir-em-casos-de-superaquecimento-do-motor-e), Rolo4x4 (portal de off-road).
- Ressalva sobre a página: fonte limítrofe: portal de off-road com classificados.
- Trechos lidos: "Radiadores obstruídos por lama e detritos reduzem a troca térmica e aparecem com frequência como causa de superaquecimento em saídas off-road." / "Verificar as aletas do radiador e do intercooler, limpar sujeira compactada e conferir as correias do conjunto de acionamento que movem a bomba d’água evitam falhas previsíveis em campo."

**Serra** (`ter_serra`), Arrefecimento (`cmp_arrefecimento`): `inspection.terrain.serra_arrefecimento`

- Texto: "Repara se ando consumindo mais água, se tem mangueira inchada ou poça no chão da garagem. Se tiver, manda checar meu arrefecimento antes de subir."
- Segurança: não.
- Página: [Saiba o que cada tipo de estrada exige do seu carro](https://g1.globo.com/carros/oficina-do-g1/noticia/2013/12/saiba-o-que-cada-tipo-de-estrada-exige-do-seu-carro.html), G1, Oficina do G1 (imprensa).
- Ressalva sobre a página: página de 2013.
- Trechos lidos: "Descer e subir qualquer serra um pouco mais longa exigirá um esforço extra do sistema de arrefecimento, da embreagem e das correias." / "Previna-se: se seu carro já possui alguma anomalia como maior consumo de água, mangueiras inchadas e poça de água na garagem, trate de checar o sistema antes de por o pé na estrada."

**Asfalto longo** (`ter_asfalto_longo`), Arrefecimento (`cmp_arrefecimento`): `inspection.terrain.asfalto_arrefecimento`

- Texto: "Com o motor frio, confere o nível do meu fluido de arrefecimento."
- Segurança: não.
- Página: [Revisão para viagens longas: checklist antes da estrada](https://blog.fras-le.com/revisao-para-viagens-longas), Fras-le (fabricante de materiais de fricção).
- Trecho lido: "nível de óleo do motor e do fluido de arrefecimento (sempre com o motor frio);"

### Inspeções de volta por ocorrência

6 linhas de `occurrences.json` apontam para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Lama pesada** (`occ_lama_pesada`), Arrefecimento (`cmp_arrefecimento`): `inspection.post_trip.lama_radiador`

- Texto: "Passei por lama pesada: confere se meu radiador ficou entupido de barro e limpa as aletas."
- Segurança: não.
- Página: [Como prevenir e agir em casos de superaquecimento do motor em trilhas](https://www.rolo4x4.com.br/materia/como-prevenir-e-agir-em-casos-de-superaquecimento-do-motor-e), Rolo4x4 (portal de off-road).
- Ressalva sobre a página: fonte limítrofe: portal de off-road com classificados.
- Trecho lido: "Radiadores obstruídos por lama e detritos reduzem a troca térmica e aparecem com frequência como causa de superaquecimento em saídas off-road."

**Superaquecimento** (`occ_superaquecimento`), Arrefecimento (`cmp_arrefecimento`): `inspection.post_trip.superaquecimento_nivel`

- Texto: "Esquentei demais: com o motor frio, confere o nível do meu fluido de arrefecimento no reservatório."
- Segurança: não.
- Página: [Diagnóstico do superaquecimento e defeito no sensor de temperatura](https://oficinabrasil.com.br/noticia/diagnostico/sistema-arrefecimento-motor-funcao-componentes-diagnostico-problemas), Oficina Brasil (imprensa do setor de reparação).
- Trecho lido: "Verifique o nível do fluido de arrefecimento no reservatório (com o motor frio)"
- Outras páginas lidas sobre o mesmo ponto: https://moovelub.com/mobil/conteudos/guia-do-oleo/carros/bos-inesperados/motor-do-carro-superaquecendo-o-que-pode-ser ; https://www.rolo4x4.com.br/materia/como-prevenir-e-agir-em-casos-de-superaquecimento-do-motor-e

**Superaquecimento** (`occ_superaquecimento`), Arrefecimento (`cmp_arrefecimento`): `inspection.post_trip.superaquecimento_fluido`

- Texto: "Esquentei demais: repara se o fluido no radiador ou no reservatório está escuro ou com ferrugem."
- Segurança: não.
- Página: [Diagnóstico do superaquecimento e defeito no sensor de temperatura](https://oficinabrasil.com.br/noticia/diagnostico/sistema-arrefecimento-motor-funcao-componentes-diagnostico-problemas), Oficina Brasil (imprensa do setor de reparação).
- Trecho lido: "Procure sinais de ferrugem ou fluido escurecido no radiador ou reservatório"

**Superaquecimento** (`occ_superaquecimento`), Arrefecimento (`cmp_arrefecimento`): `inspection.post_trip.superaquecimento_mangueiras`

- Texto: "Esquentei demais: confere minhas correias e mangueiras, atrás de rachadura e folga."
- Segurança: não.
- Página: [Diagnóstico do superaquecimento e defeito no sensor de temperatura](https://oficinabrasil.com.br/noticia/diagnostico/sistema-arrefecimento-motor-funcao-componentes-diagnostico-problemas), Oficina Brasil (imprensa do setor de reparação).
- Trecho lido: "Inspecione correias e mangueiras: esticamento, rachaduras, folgas."

**Superaquecimento** (`occ_superaquecimento`), Arrefecimento (`cmp_arrefecimento`): `inspection.post_trip.superaquecimento_vazamento`

- Texto: "Esquentei demais: procura mancha ou poça embaixo de mim. É sinal de vazamento na mangueira, na bomba de água ou no radiador."
- Segurança: não.
- Página: [Motor do carro superaquecendo, o que pode ser?](https://moovelub.com/mobil/conteudos/guia-do-oleo/carros/bos-inesperados/motor-do-carro-superaquecendo-o-que-pode-ser), Moove (distribuidor de lubrificantes).
- Ressalva sobre a página: a página cita marca de lubrificante em outras frases, que não foram usadas.
- Trecho lido: "Vazamentos Podem acontecer nas mangueiras, na bomba de água, e até no radiador. Os sintomas mais comuns desse problema são manchas ou pequenas poças debaixo do carro, e o nível constantemente baixo de líquido no reservatório."

**Superaquecimento** (`occ_superaquecimento`), Arrefecimento (`cmp_arrefecimento`): `inspection.post_trip.superaquecimento_ventoinha`

- Texto: "Esquentei demais: confere se minha ventoinha está funcionando."
- Segurança: não.
- Página: [Motor do carro superaquecendo, o que pode ser?](https://moovelub.com/mobil/conteudos/guia-do-oleo/carros/bos-inesperados/motor-do-carro-superaquecendo-o-que-pode-ser), Moove (distribuidor de lubrificantes).
- Ressalva sobre a página: a página cita marca de lubrificante em outras frases, que não foram usadas.
- Trecho lido: "O ventilador, ou ventoinha, ajuda a esfriar o líquido do radiador. Se estiver com problema, a causa do superaquecimento está identificada."
- Outras páginas lidas sobre o mesmo ponto: https://www.rolo4x4.com.br/materia/como-prevenir-e-agir-em-casos-de-superaquecimento-do-motor-e

### Intervalos e inspeções com segurança

Nenhum intervalo e nenhuma inspeção deste sistema trata de tema de segurança.

### O que ficou de fora

- Proporção de aditivo e água, e a cor ou o tipo do aditivo: dependem do veículo e do fabricante do líquido (BAS-03).

### Pontos para a revisão do responsável

- "Cebolão" aponta para o sensor de temperatura; "selo d'água" e "selo do motor", para o selo do bloco.
- "Abraçadeira" ficou neste sistema, embora exista em outros pontos do carro; a do escapamento tem item próprio.
- "Aditivo orgânico" e "aditivo concentrado" entram como sinônimos do líquido de arrefecimento, só para a busca.
- "Tela de proteção do radiador" é acessório; "tela mosquiteira do radiador" aponta para ela, e não para o mosquiteiro do camping.
- A linha da tampa do radiador vem de página que fala da tampa do reservatório de expansão. Vale conferir se serve.
- A mangueira do radiador entrou pelo menor valor da faixa (4 a 5 anos).
