# Baseline, sistema: transmissão

Levantamento da baseline (BAS-01) em duas levas, as duas feitas em 01/12/2026. A primeira (tarefa C2a) trouxe uma amostra de itens com sinônimos. A segunda (tarefa C2b) completa o sistema. A primeira leva está aqui como foi entregue; o que veio depois dela está na segunda.

## Resumo do sistema

29 itens e 185 sinônimos: 6 itens da primeira leva e 23 da segunda. Média de 6,4 sinônimos por item; o item com menos sinônimos tem 5.

Componentes do sistema em `components.json`: Embreagem (`cmp_embreagem`), Câmbio (`cmp_cambio`), Caixa de transferência (`cmp_caixa_transferencia`), Cardans (`cmp_cardans`).

Nenhum item deste sistema leva a marcação de segurança.

Na segunda leva entraram também, para os itens e componentes deste sistema: 2 intervalos com fonte, 0 inspeções específicas antes da viagem, 1 inspeção de saída por terreno e 3 inspeções de volta por ocorrência. A página e o trecho lido de cada linha estão na segunda leva.

## Primeira leva (C2a)

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

### O que foi coberto

6 itens e 34 sinônimos.

Componentes do sistema em `components.json`: Embreagem (`cmp_embreagem`, opcional); Câmbio (`cmp_cambio`); Caixa de transferência (`cmp_caixa_transferencia`); Cardans (`cmp_cardans`).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_oleo_cambio` | Óleo do câmbio | fluido (`fluid`) | Câmbio (`cmp_cambio`) | - | 6 |
| `itm_oleo_caixa_transferencia` | Óleo da caixa de transferência | fluido (`fluid`) | Caixa de transferência (`cmp_caixa_transferencia`) | - | 5 |
| `itm_kit_embreagem` | Kit de embreagem | peça de desgaste (`wear_part`) | Embreagem (`cmp_embreagem`) | - | 6 |
| `itm_cardan` | Eixo cardan | peça de desgaste (`wear_part`) | Cardans (`cmp_cardans`) | - | 6 |
| `itm_cruzeta_cardan` | Cruzeta do cardan | peça de desgaste (`wear_part`) | Cardans (`cmp_cardans`) | - | 5 |
| `itm_graxa_cardan` | Graxa do cardan | fluido (`fluid`) | Cardans (`cmp_cardans`) | - | 6 |

A amostra cobre os óleos do câmbio e da caixa de transferência, a embreagem e o cardan (eixo, cruzeta e graxa). A embreagem é componente opcional, porque veículo de câmbio automático não tem.

### Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

### Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Manutenção de carro: veja 5 itens normalmente esquecidos | https://autopapo.com.br/noticia/5-itens-manutencao-carro-esquecidos/ |
| F2 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F3 | Revista O Mecânico | Embreagem na medida | https://omecanico.com.br/embreagem-na-medida/ |
| F4 | Dana Brasil | Quais são as falhas mais comuns nos veículos Diesel? | https://dana.com.br/dana-informa/quais-sao-as-falhas-mais-comuns-em-veiculos-diesel |
| F5 | Dana Brasil | Cuidados na lubrificação de cardans: acompanhe o procedimento | https://dana.com.br/dana-informa/cuidados-na-lubrificacao-de-cardans |
| F6 | Oficina Brasil | Lubrificação das cruzetas garante bom funcionamento do eixo cardan do caminhão, ônibus e picape | https://oficinabrasil.com.br/noticia/pitstop/lubrificacao-das-cruzetas-garante-bom-funcionamento-do-eixo-cardan-do-caminhao-onibus-e-picape |

### Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 10 de 31 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Óleo do câmbio** (`itm_oleo_cambio`)

- Em página aberta: óleo de transmissão [F1].
- Uso corrente, sem página conferida: Óleo do câmbio; óleo da caixa de câmbio; óleo da caixa de marcha; fluido do câmbio automático; ATF (abreviação).
- Variações de escrita: oleo do canbio.

**Óleo da caixa de transferência** (`itm_oleo_caixa_transferencia`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Óleo da caixa de transferência; óleo da reduzida; óleo da caixa de redução; óleo da transfer; óleo da caixa de tração.
- Variações de escrita: óleo da caixa de tranferência.

**Kit de embreagem** (`itm_kit_embreagem`)

- Em página aberta: Kit de embreagem [F2, F3]; embreagem [F2, F3, F4]; disco de embreagem [F3]; platô e disco [F3]; platô [F3].
- Variações de escrita: embreajem; kit embreagen.

**Eixo cardan** (`itm_cardan`)

- Em página aberta: Eixo cardan [F5, F6]; cardan [F5, F6].
- Uso corrente, sem página conferida: cardã; árvore de transmissão; eixo cardã.
- Variações de escrita: cardam; eixo kardan.

**Cruzeta do cardan** (`itm_cruzeta_cardan`)

- Em página aberta: cruzeta [F5, F6].
- Uso corrente, sem página conferida: Cruzeta do cardan; cruzeta do cardã; junta universal.
- Variações de escrita: cruseta; cruzeta do cardam.

**Graxa do cardan** (`itm_graxa_cardan`)

- Em página aberta: graxa nas cruzetas [F5].
- Uso corrente, sem página conferida: Graxa do cardan; engraxar o cardan; lubrificação do cardan; engraxamento; graxa do cardã.
- Variações de escrita: gracha do cardan.

### O que ficou de fora

- Um apelido da caixa de transferência que não foi conferido em página nenhuma ("caixinha") ficou fora.
- Capacidade de óleo e intervalo de troca: sem fonte geral, ficam vazios.

### Pontos para a revisão do responsável

- "ATF" entra como abreviação de fluido de câmbio automático. É sigla genérica, não marca.
- A graxa do cardan está na ficha de fluido, que pede viscosidade e especificação como essenciais. Conferir se isso serve para graxa ou se o item deve ir para serviço.
- Os termos do óleo da caixa de transferência ("reduzida", "transfer", "caixa de tração") não aparecem em página aberta; são uso corrente do nicho.

A lista do que ficava para a segunda leva saiu deste relatório: o que foi levantado está abaixo, e o que continuou de fora está em "O que ficou de fora".

## Segunda leva (C2b)

### Itens novos

23 itens novos, com 146 sinônimos.

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_atuador_embreagem` | Atuador da embreagem | peça de desgaste (`wear_part`) | Embreagem (`cmp_embreagem`) | - | 6 |
| `itm_cilindro_mestre_embreagem` | Cilindro mestre da embreagem | peça de desgaste (`wear_part`) | Embreagem (`cmp_embreagem`) | - | 6 |
| `itm_rolamento_embreagem` | Rolamento da embreagem | peça de desgaste (`wear_part`) | Embreagem (`cmp_embreagem`) | - | 6 |
| `itm_volante_motor` | Volante do motor | peça de desgaste (`wear_part`) | Embreagem (`cmp_embreagem`) | - | 7 |
| `itm_fluido_embreagem` | Fluido da embreagem | fluido (`fluid`) | Embreagem (`cmp_embreagem`) | - | 6 |
| `itm_cabo_embreagem` | Cabo da embreagem | peça de desgaste (`wear_part`) | Embreagem (`cmp_embreagem`) | - | 6 |
| `itm_garfo_embreagem` | Garfo da embreagem | peça de desgaste (`wear_part`) | Embreagem (`cmp_embreagem`) | - | 6 |
| `itm_retentor_cambio` | Retentor do câmbio | peça de desgaste (`wear_part`) | Câmbio (`cmp_cambio`) | - | 7 |
| `itm_retentor_caixa_transferencia` | Retentor da caixa de transferência | peça de desgaste (`wear_part`) | Caixa de transferência (`cmp_caixa_transferencia`) | - | 6 |
| `itm_coxim_cambio` | Coxim do câmbio | peça de desgaste (`wear_part`) | Câmbio (`cmp_cambio`) | - | 6 |
| `itm_trambulador` | Trambulador | peça de desgaste (`wear_part`) | Câmbio (`cmp_cambio`) | - | 7 |
| `itm_radiador_oleo_cambio` | Radiador de óleo do câmbio | peça de desgaste (`wear_part`) | Câmbio (`cmp_cambio`) | - | 7 |
| `itm_filtro_cambio` | Filtro do câmbio automático | peça de desgaste (`wear_part`) | Câmbio (`cmp_cambio`) | - | 6 |
| `itm_conversor_torque` | Conversor de torque | peça de desgaste (`wear_part`) | Câmbio (`cmp_cambio`) | - | 6 |
| `itm_anel_sincronizador` | Anel sincronizador | peça de desgaste (`wear_part`) | Câmbio (`cmp_cambio`) | - | 6 |
| `itm_revisao_cambio` | Revisão do câmbio | serviço (`service`) | Câmbio (`cmp_cambio`) | - | 7 |
| `itm_alavanca_reduzida` | Alavanca da reduzida | peça de desgaste (`wear_part`) | Caixa de transferência (`cmp_caixa_transferencia`) | - | 7 |
| `itm_atuador_tracao` | Atuador da tração 4x4 | peça de desgaste (`wear_part`) | Caixa de transferência (`cmp_caixa_transferencia`) | - | 7 |
| `itm_corrente_caixa_transferencia` | Corrente da caixa de transferência | peça de desgaste (`wear_part`) | Caixa de transferência (`cmp_caixa_transferencia`) | - | 6 |
| `itm_rolamento_central_cardan` | Rolamento central do cardan | peça de desgaste (`wear_part`) | Cardans (`cmp_cardans`) | - | 7 |
| `itm_luva_cardan` | Luva do cardan | peça de desgaste (`wear_part`) | Cardans (`cmp_cardans`) | - | 6 |
| `itm_flange_cardan` | Flange do cardan | peça de desgaste (`wear_part`) | Cardans (`cmp_cardans`) | - | 6 |
| `itm_pino_graxeiro` | Pino graxeiro | peça de desgaste (`wear_part`) | Cardans (`cmp_cardans`) | - | 6 |

### Sinônimos acrescentados a itens da primeira leva

5 sinônimos acrescentados a 2 itens. Nenhum sinônimo da primeira leva foi tirado ou mudado.

| Código | Nome | Antes | Acrescentados | Agora |
| --- | --- | --- | --- | --- |
| `itm_oleo_caixa_transferencia` | Óleo da caixa de transferência | 5 | 1 | 6 |
| `itm_kit_embreagem` | Kit de embreagem | 6 | 4 | 10 |

### Linhas novas com segurança

Nenhuma linha nova deste sistema leva segurança.

### Fontes da segunda leva

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou em nome, sinônimo ou regra. As páginas da primeira leva mantêm o número que tinham; as novas seguem a contagem. Das 14 páginas novas, 4 são tópicos de fórum do nicho (BAS-07). Título de tópico de fórum ou de matéria pode citar modelo de veículo: é só a citação da fonte.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F7 | I Love Car | Transmissão Do Carro Guia Prático Para Identificar Marchas Arranhando E Trancos - I Love Car | https://ilovecar.com.br/transmissao-do-carro-guia-pratico-para-identificar-marchas-arranhando-e-trancos |
| F8 | Mecanie | Embreagem - O que é, para que serve, onde fica e sintomas | https://artigos.mecanie.com.br/embreagem |
| F9 | Dana Brasil | Acompanhe a troca do mancal central nos Toyota Hilux e SW4 - Dana Brasil | https://dana.com.br/dana-informa/acompanhe-a-troca-do-mancal-central-nos-toyota-hilux-e-sw4 |
| F10 | Lisboa Car | Troca de Embreagem Porto Alegre - Garantia de 90 Dias | https://lisboacar.com.br/post/troca-de-embreagem-porto-alegre |
| F11 | Fórum 4x4 Brasil | Caixa de Transferência: troca dos o'rings do pino intermediário - DIY. [Arquivo] - 4x4 Brasil - Portal Off-Road - Fórum | https://www.4x4brasil.com.br/forum/archive/index.php/t-99158.html |
| F12 | Grupo AB | Atuador de embreagem: para que serve, como identificar problemas e quando trocar - Blog Grupo AB | https://grupoab.com.br/blog/manutencao/atuador-de-embreagem |
| F13 | Fórum 4x4 Brasil | Manutenção no Cardan [Arquivo] - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-6698.html |
| F14 | Fórum 4x4 Brasil | Ponto fraco Dana44 willys dianteiro-CRUZETAS E SEMI EIXOS [Arquivo] - Página 2 - 4x4 Brasil - Portal Off-Road - Fórum 4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-6007-p-2.html |
| F15 | Blogaragem | O que é semieixo e como ele funciona? Tudo sobre a peça | https://blogaragem.com.br/o-que-e-como-funciona-o-semieixo/ |
| F16 | Fórum 4x4 Brasil | "Body Lift"/Calço na Pajero TR4 [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-35498-p-3.html |
| F17 | Revista Reparação Automotiva | Diagnóstico de Falhas no Módulo EPS e Análise da Corrente de Assistência da Direção Elétrica – Revista Reparação Automot | https://reparacaoautomotiva.com.br/2026/06/01/diagnostico-direcao-eletrica-eps |
| F18 | Revista Reparação Automotiva | Diagnóstico e manutenção do sistema de freios do Fiat Argo | https://reparacaoautomotiva.com.br/2021/07/21/diagnostico-e-manutencao-do-sistema-de-freios-do-fiat-argo |
| F19 | Oficina Brasil | Substituição do radiador de ar quente do Fiat Palio Economy é trabalhosa mas necessária | https://oficinabrasil.com.br/noticia/consultor-ob/substituicao-do-radiador-de-ar-quente-do-fiat-palio-economy-e-trabalhosa-mas-necessaria |
| F20 | Comprecar | Como fazer higienização do carro passo a passo | https://www.comprecar.com.br/blog/2020/04/23/como-higienizar-o-carro-para-evitar-a-covid-19 |

### Termos e de onde vieram

O método é o da primeira leva: cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app. Termo de mais de uma palavra foi procurado em todas as páginas lidas; termo de uma palavra só, apenas nas páginas do próprio sistema. Os achados de uma palavra só e os achados em página de outro sistema foram lidos um a um, e o que aparecia com outro sentido, em menu de site ou em anúncio foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Nesta leva, 41 de 128 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta. Os outros 87 são uso corrente.

**Atuador da embreagem** (`itm_atuador_embreagem`)

- Em página aberta: Atuador da embreagem [F8, F12, F15]; cilindro escravo da embreagem [F8]; atuador hidráulico da embreagem [F12].
- Uso corrente, sem página conferida: cilindro auxiliar da embreagem; burrinho da embreagem.
- Variações de escrita: atuador da embreajem; atuador da embreagen.

**Cilindro mestre da embreagem** (`itm_cilindro_mestre_embreagem`)

- Em página aberta: Cilindro mestre da embreagem [F8].
- Uso corrente, sem página conferida: cilindro pedal da embreagem; cilindro superior da embreagem; bomba da embreagem; cilindro principal da embreagem.
- Variações de escrita: cilindro mestre da embreajem; silindro mestre da embreagem.

**Rolamento da embreagem** (`itm_rolamento_embreagem`)

- Em página aberta: Rolamento da embreagem [F8, F12, F17, F18].
- Uso corrente, sem página conferida: colar da embreagem; rolamento de encosto; rolamento do platô; rolamento de acionamento da embreagem.
- Variações de escrita: rolamento da embreajem; rolameto da embreagem.

**Volante do motor** (`itm_volante_motor`)

- Em página aberta: Volante do motor [F3, F8, F10]; volante bimassa [F10]; retífica do volante [F3, F10].
- Uso corrente, sem página conferida: volante de dupla massa; volante da embreagem; cremalheira do volante.
- Variações de escrita: volante bimaça; volante do mortor.

**Fluido da embreagem** (`itm_fluido_embreagem`)

- Em página aberta: Fluido da embreagem [F3, F8]; sangria da embreagem [F8].
- Uso corrente, sem página conferida: óleo da embreagem; fluido do atuador da embreagem; troca do fluido da embreagem.
- Variações de escrita: fluido da embreajem; fluido da embreagen.

**Cabo da embreagem** (`itm_cabo_embreagem`)

- Em página aberta: Cabo da embreagem [F8, F12].
- Uso corrente, sem página conferida: cabo do pedal da embreagem; regulagem do cabo da embreagem; cabo de acionamento da embreagem; regulagem da embreagem.
- Variações de escrita: cabo da embreajem; cabu da embreagem.

**Garfo da embreagem** (`itm_garfo_embreagem`)

- Em página aberta: Garfo da embreagem [F3, F12]; garfo de acionamento da embreagem [F11]; alavanca da embreagem [F3].
- Uso corrente, sem página conferida: garfo do colar; garfo do rolamento da embreagem.
- Variações de escrita: garfo da embreajem; galfo da embreagem.

**Retentor do câmbio** (`itm_retentor_cambio`)

- Em página aberta: retentor do eixo piloto [F3, F7]; retentor da saída do câmbio [F7].
- Uso corrente, sem página conferida: Retentor do câmbio; retentor da caixa de câmbio; retentor traseiro do câmbio; vazamento no câmbio.
- Variações de escrita: retentor do canbio; retemtor do câmbio.

**Retentor da caixa de transferência** (`itm_retentor_caixa_transferencia`)

- Em página aberta: retentor da transfer [F11].
- Uso corrente, sem página conferida: Retentor da caixa de transferência; retentor da reduzida; retentor da caixa de redução; vazamento na caixa de transferência.
- Variações de escrita: retentor da caixa de tranferência; retentor da redusida.

**Coxim do câmbio** (`itm_coxim_cambio`)

- Em página aberta: Coxim do câmbio [F7, F15]; coxim da transmissão [F7].
- Uso corrente, sem página conferida: calço do câmbio; suporte do câmbio; coxim da caixa de câmbio.
- Variações de escrita: cochim do câmbio; coxin do canbio.

**Trambulador** (`itm_trambulador`)

- Em página aberta: Trambulador [F4, F7]; alavanca de câmbio [F4, F7, F19, F20]; bucha do trambulador [F7].
- Uso corrente, sem página conferida: kit trambulador; reparo do trambulador; haste do câmbio.
- Variações de escrita: tranbulador; trabulador.

**Radiador de óleo do câmbio** (`itm_radiador_oleo_cambio`)

- Uso corrente, sem página conferida: Radiador de óleo do câmbio; resfriador de óleo do câmbio; trocador de calor do câmbio; radiador do câmbio automático; cooler do câmbio; radiador de ATF.
- Variações de escrita: radiador de óleo do canbio; resfriador de olio do câmbio.

**Filtro do câmbio automático** (`itm_filtro_cambio`)

- Em página aberta: Filtro do câmbio automático [F7].
- Uso corrente, sem página conferida: filtro de óleo do câmbio; filtro da transmissão automática; filtro do ATF; tela do câmbio automático.
- Variações de escrita: filtro do canbio automático; filtro do câmbio altomático.

**Conversor de torque** (`itm_conversor_torque`)

- Em página aberta: Conversor de torque [F7, F11, F14].
- Uso corrente, sem página conferida: conversor do câmbio automático; conversor de torque do câmbio; reparo do conversor de torque; conversor da transmissão.
- Variações de escrita: conversor de torqui; converssor de torque.

**Anel sincronizador** (`itm_anel_sincronizador`)

- Em página aberta: Anel sincronizador [F4, F7]; sincronizado [F10]; sincronizador [F4, F7].
- Uso corrente, sem página conferida: anel sincronizado; sincronizado da marcha.
- Variações de escrita: sicronizado; sincronisado.

**Revisão do câmbio** (`itm_revisao_cambio`)

- Em página aberta: abrir o câmbio [F10, F12].
- Uso corrente, sem página conferida: Revisão do câmbio; reparo do câmbio; câmbio revisado; conserto do câmbio; revisão da caixa de câmbio.
- Variações de escrita: revisão do canbio; revizão do câmbio.

**Alavanca da reduzida** (`itm_alavanca_reduzida`)

- Em página aberta: Alavanca da reduzida [F11]; alavanca da tração [F16].
- Uso corrente, sem página conferida: alavanca do 4x4; seletor de tração; botão do 4x4; alavanca da caixa de transferência.
- Variações de escrita: alavanca da redusida; alavanca da reduzia.

**Atuador da tração 4x4** (`itm_atuador_tracao`)

- Uso corrente, sem página conferida: Atuador da tração 4x4; motor da caixa de transferência; atuador da caixa de transferência; motor do 4x4; atuador da reduzida; motorzinho da tração.
- Variações de escrita: atuador da trassão 4x4; atuador da trasão 4x4.

**Corrente da caixa de transferência** (`itm_corrente_caixa_transferencia`)

- Uso corrente, sem página conferida: Corrente da caixa de transferência; corrente da reduzida; corrente da transfer; corrente da caixa de tração; corrente da caixa de redução.
- Variações de escrita: corrente da caixa de tranferência; corente da reduzida.

**Rolamento central do cardan** (`itm_rolamento_central_cardan`)

- Em página aberta: mancal do cardan [F9]; mancal central [F9].
- Uso corrente, sem página conferida: Rolamento central do cardan; rolamento do cardã; suporte central do cardan; rolamento de centro do cardan.
- Variações de escrita: rolamento central do cardam; mancau do cardan.

**Luva do cardan** (`itm_luva_cardan`)

- Em página aberta: Luva do cardan [F14]; ponteira do cardan [F9].
- Uso corrente, sem página conferida: luva deslizante do cardan; luva estriada; entalhado do cardan.
- Variações de escrita: luva do cardam; luva do kardan.

**Flange do cardan** (`itm_flange_cardan`)

- Em página aberta: Flange do cardan [F14]; flange de acoplamento [F9].
- Uso corrente, sem página conferida: flange do cardã; parafusos do cardan; flange do pinhão.
- Variações de escrita: frange do cardan; flanje do cardan.

**Pino graxeiro** (`itm_pino_graxeiro`)

- Em página aberta: graxeira [F13]; bico de graxa [F13]; engraxadeira [F5].
- Uso corrente, sem página conferida: Pino graxeiro; bico graxeiro.
- Variações de escrita: pino grachero; graxera.

**Kit de embreagem** (`itm_kit_embreagem`), sinônimos acrescentados

- Em página aberta: troca da embreagem [F3, F10, F11]; embreagem patinando [F3, F10].
- Uso corrente, sem página conferida: kit de embreagem reforçado; embreagem de cerâmica.

**Óleo da caixa de transferência** (`itm_oleo_caixa_transferencia`), sinônimos acrescentados

- Uso corrente, sem página conferida: óleo da caixa de transferência do 4x4.

### Intervalos

Intervalo genérico só entra com fonte (BAS-02). Cada linha abaixo vem de uma página aberta e lida em 01/12/2026, com o trecho que sustenta o número. Vale uma página por linha, sem misturar números de páginas diferentes. Quando a página dá uma faixa, entrou o menor valor, e a faixa inteira fica anotada aqui. Nenhuma linha depende de modelo de veículo, e o manual do veículo sempre manda. O campo `approved_by` ficou vazio em todas as linhas: é do responsável. O critério completo e o fator de uso severo estão em `estrutura.md`.

2 linhas em `intervals.json` para itens deste sistema. Os outros itens ficam sem intervalo.

**Graxa do cardan** (`itm_graxa_cardan`): 8.000 km ou 1 mês

- Página: [Cuidados na lubrificação de cardans: acompanhe o procedimento (Dana Brasil)](https://dana.com.br/dana-informa/cuidados-na-lubrificacao-de-cardans).
- Trecho lido: "Se o veículo circula na cidade, o ideal é engraxar entre 8 mil a 13 mil km ou um mês de circulação. Em uso rodoviário, os prazos podem ser maiores: até 20 mil km ou três meses, o que ocorrer primeiro."
- Faixa na página: cidade: 8 mil a 13 mil km ou um mês; estrada: até 20 mil km ou três meses.
- Observação: A página separa cidade e estrada e manda encurtar em uso severo ou fora de estrada; entrou o menor valor do uso em cidade.
- Outras páginas lidas sobre o tema: [Mecânica Online](https://mecanicaonline.com.br/2018/05/condicoes-de-uso-interferem-no-intervalo-da-lubrificacao-dos-componentes-do-cardan-dos-caminhoes-e-picapes/): 10 mil km (cidade); até 20 mil km (estrada); um mês (cidade); três meses (estrada); a cada 15 dias em aplicações severas ou fora de estrada; [Dana Brasil (fabricante de eixos e cardans)](https://dana.com.br/quando-fazer-a-manutencao-da-transmissao-em-caminhoes): 10.000 km; mensalmente; quinzenalmente em uso severo ou fora de estrada; [Portal da Reparação](https://portaldareparacao.com.br/condicoes-de-uso-interferem-no-intervalo-da-lubrificacao-dos-componentes-cardan-dos-caminhoes-e-picapes/): 10 mil km (cidade); até 20 mil km (rodoviário); um mês (cidade); três meses (rodoviário); 15 dias (severo/fora de estrada).

**Óleo do câmbio** (`itm_oleo_cambio`): 50.000 km

- Página: [Troca do óleo do câmbio manual: quando fazer e qual óleo usar; Mecânico Responde (Revista O Mecânico)](https://omecanico.com.br/?p=124486).
- Trecho lido: "“O câmbio manual exige verificação periódica e a troca do óleo não deve passar de 50 mil quilômetros, dependendo das condições de uso”, afirma."
- Observação: A página trata do óleo do câmbio manual e fala em não passar desse valor. Não existe item separado para o fluido do câmbio automático; as páginas lidas sobre ele estão em "Temas procurados que ficaram sem linha".
- Outras páginas lidas sobre o tema: [Revista O Mecânico](https://omecanico.com.br/qual-o-intervalo-de-troca-do-fluido-do-cambio-manual): 40 mil ou 50 mil km (condições severas); [Olhar Digital](https://olhardigital.com.br/2025/02/10/carros-e-tecnologia/precisa-mesmo-trocar-o-oleo-do-cambio/): 40.000 ou 60.000 quilômetros.

#### Temas procurados que ficaram sem linha

- Óleo da caixa de transferência (`itm_oleo_caixa_transferencia`): não apareceu página que desse um intervalo geral para ele.
- Fluido da embreagem (`itm_fluido_embreagem`): as duas páginas lidas são blog de empresa e blog de oficina ([Imperial Freios, blog de empresa de componentes de freio e embreagem](https://imperialfreios.com.br/blog/categorias/artigos/servo-de-embreagem-como-funciona-e-quando-substituir), [TK Garage, blog de oficina](https://tkgarage.com.br/embreagem-dura)), o que não basta pelo critério de fonte.
- Fluido do câmbio automático: não há item separado para ele, e as páginas lidas divergem muito. Páginas lidas: [Mecânica Online](https://mecanicaonline.com.br/2020/12/troca-do-oleo-do-cambio-mantem-o-sistema-de-transmissao-automatica-em-boas-condicoes/): 40.000 km; [AutoPapo](https://autopapo.com.br/noticia/oleo-cambio-automatico/): 60 mil km (40 mil km em modelos mais antigos); [Mecânica Online](https://mecanicaonline.com.br/2026/09/manutencao-do-cambio-automatico-fluido-deve-ser-trocado-a-cada-50-mil-km/): 50 mil quilômetros; três anos; [Revista O Mecânico](https://omecanico.com.br/?p=124945): 40 mil e 60 mil km; [Vrum](https://www.vrum.com.br/colunistas/boris-feldman/2024/03/6811940-oleo-do-cambio-quando-deve-ser-feita-a-troca.html): 60 mil a 100 mil quilômetros; [AutoPapo](https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/): 60 a 100 mil km; 2 a 4 anos.

Para os itens que não aparecem acima não foi procurado intervalo: são peças trocadas quando gastam ou quebram, ou serviços feitos quando há necessidade. Sem fonte, o campo fica vazio (BAS-02).

### Inspeções antes da viagem

Este sistema não tem item em ficha de acessório, de elétrica ou de suspensão, e nenhuma inspeção específica entrou para ele.

### Inspeções de saída por terreno

1 linha de `terrains.json` aponta para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Serra** (`ter_serra`), Embreagem (`cmp_embreagem`): `inspection.terrain.serra_embreagem`

- Texto: "Repara se o pedal da minha embreagem está muito duro ou se ela patina. Se estiver, não arrisca a serra."
- Segurança: não.
- Página: [Saiba o que cada tipo de estrada exige do seu carro](https://g1.globo.com/carros/oficina-do-g1/noticia/2013/12/saiba-o-que-cada-tipo-de-estrada-exige-do-seu-carro.html), G1, Oficina do G1 (imprensa).
- Ressalva sobre a página: página de 2013.
- Trecho lido: "Se o pedal de embreagem já estiver muito duro ou se você já sentiu que a embreagem patina na primeira marcha e na marcha ré, não arrisque"

### Inspeções de volta por ocorrência

3 linhas de `occurrences.json` apontam para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Travessia de água** (`occ_travessia_agua`), Câmbio (`cmp_cambio`): `inspection.post_trip.agua_cambio`

- Texto: "Passei por água: confere se entrou água no óleo do meu câmbio. Se entrou, o óleo precisa ser trocado."
- Segurança: não.
- Página: [4×4 não é submarino](https://autoentusiastas.com.br/2020/03/4x4-nao-e-submarino), Autoentusiastas (imprensa automotiva).
- Trecho lido: "Assim que possível, pare o veículo num posto para inspeção de todos os fluidos. Possivelmente, pode haver contaminação de água em óleo de câmbio, caixa de transferência, diferenciais, etc. Se constatado, troque imediatamente todos os fluidos por novos, dentro das especificações corretas."
- Outras páginas lidas sobre o mesmo ponto: https://militecbrasil.com.br/blog/4x4-encarar-proxima-trilha ; https://canaltech.com.br/carros/entrou-com-o-carro-na-enchente-veja-o-que-e-preciso-verificar

**Travessia de água** (`occ_travessia_agua`), Caixa de transferência (`cmp_caixa_transferencia`): `inspection.post_trip.agua_caixa_transferencia`

- Texto: "Passei por água: confere se entrou água no óleo da minha caixa de transferência. Se entrou, o óleo precisa ser trocado."
- Segurança: não.
- Página: [4×4 não é submarino](https://autoentusiastas.com.br/2020/03/4x4-nao-e-submarino), Autoentusiastas (imprensa automotiva).
- Trecho lido: "Assim que possível, pare o veículo num posto para inspeção de todos os fluidos. Possivelmente, pode haver contaminação de água em óleo de câmbio, caixa de transferência, diferenciais, etc. Se constatado, troque imediatamente todos os fluidos por novos, dentro das especificações corretas."

**Impacto por baixo** (`occ_impacto_por_baixo`), Câmbio (`cmp_cambio`): `inspection.post_trip.impacto_cambio`

- Texto: "Bati por baixo: repara se ficou difícil trocar de marcha. É o sinal de problema na minha caixa de câmbio."
- Segurança: não.
- Página: [De olho na parte debaixo](https://www.gazetadopovo.com.br/automoveis/de-olho-na-parte-debaixo-apj2p9rglu61k9zmjoxhqaqmm/), Gazeta do Povo (imprensa).
- Ressalva sobre a página: página de 2007.
- Trecho lido: "No caso da caixa de câmbio, o único sinal de um possível problema devido a uma batida na parte de baixo do automóvel é a dificuldade de fazer mudanças de marchas."

### Intervalos e inspeções com segurança

Nenhum intervalo e nenhuma inspeção deste sistema trata de tema de segurança.

### O que ficou de fora

- Peças internas do câmbio além do anel sincronizador (engrenagens, eixos, rolamentos internos): ficam cobertas por "Revisão do câmbio".
- Especificação e volume de óleo de câmbio e de caixa de transferência: dependem do veículo (BAS-03).

### Pontos para a revisão do responsável

- "Cooler do câmbio" e "radiador de ATF" apontam para o radiador de óleo do câmbio; "filtro do ATF", para o filtro do câmbio automático.
- "Pino graxeiro" ficou neste sistema, com os cardans, embora exista em outros pontos do carro.
- "Embreagem de cerâmica" e "kit de embreagem reforçado" entram como sinônimos do kit de embreagem, só para a busca.
- A única linha de câmbio vem de página sobre câmbio manual. Vale decidir se o dicionário precisa de um item para o fluido do câmbio automático.
- A graxa do cardan entrou com 8.000 km ou 1 mês, o menor valor do uso em cidade. É o intervalo mais curto da baseline; vale conferir.
