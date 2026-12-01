# Baseline, sistema: rodas

Levantamento da baseline (BAS-01) em duas levas, as duas feitas em 01/12/2026. A primeira (tarefa C2a) trouxe uma amostra de itens com sinônimos. A segunda (tarefa C2b) completa o sistema. A primeira leva está aqui como foi entregue; o que veio depois dela está na segunda.

## Resumo do sistema

26 itens e 183 sinônimos: 8 itens da primeira leva e 18 da segunda. Média de 7,0 sinônimos por item; o item com menos sinônimos tem 5.

Componentes do sistema em `components.json`: Rodas e pneus (`cmp_rodas_pneus`).

Itens com segurança: 7 de 26 (4 entraram na segunda leva e estão listados mais abaixo, para a aprovação do responsável).

Na segunda leva entraram também, para os itens e componentes deste sistema: 4 intervalos com fonte, 4 inspeções específicas antes da viagem, 3 inspeções de saída por terreno e 1 inspeção de volta por ocorrência. A página e o trecho lido de cada linha estão na segunda leva.

## Primeira leva (C2a)

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

### O que foi coberto

8 itens e 53 sinônimos.

Componentes do sistema em `components.json`: Rodas e pneus (`cmp_rodas_pneus`).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_pneu` | Pneu | pneu (`tire`) | Rodas e pneus (`cmp_rodas_pneus`) | segurança | 11 |
| `itm_estepe` | Estepe | pneu (`tire`) | Rodas e pneus (`cmp_rodas_pneus`) | segurança | 6 |
| `itm_rodizio_pneus` | Rodízio de pneus | pneu (`tire`) | Rodas e pneus (`cmp_rodas_pneus`) | serviço simples | 6 |
| `itm_reparo_pneu` | Reparo de pneu | pneu (`tire`) | Rodas e pneus (`cmp_rodas_pneus`) | segurança | 7 |
| `itm_calibragem_pneus` | Calibragem dos pneus | serviço (`service`) | Rodas e pneus (`cmp_rodas_pneus`) | serviço simples | 6 |
| `itm_alinhamento` | Alinhamento | serviço (`service`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 7 |
| `itm_balanceamento` | Balanceamento | serviço (`service`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 5 |
| `itm_roda` | Roda | acessório (`accessory`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 5 |

A amostra cobre pneu, estepe, reparo de pneu, roda e os serviços de rodízio, calibragem, alinhamento e balanceamento. Pneu, estepe e reparo levam a marcação de segurança (BAS-08). Rodízio e calibragem são serviços simples (PRD, seção 11).

### Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Pneu é tema de segurança (BAS-08). As páginas abertas citam prazos de rodízio, de calibragem e de alinhamento; nenhum foi registrado. A baseline não guarda capacidade, torque nem dado de fábrica de veículo nenhum; o manual do veículo manda.

### Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F2 | AutoPapo | Cinco peças que você precisa trocar a cada manutenção do carro | https://autopapo.com.br/noticia/cinco-pecas-trocar-sempre/ |
| F3 | Portal do Trânsito | Quer aumentar a vida útil dos pneus? Veja dicas de manutenção | https://www.portaldotransito.com.br/noticias/mobilidade-e-tecnologia/seguranca/quer-aumentar-a-vida-util-dos-pneus-veja-dicas-de-manutencao/ |
| F4 | Portal do Trânsito | Alinhamento e balanceamento dos pneus: quais são os benefícios | https://www.portaldotransito.com.br/noticias/alinhamento-e-balanceamento-dos-pneus-quais-sao-os-beneficios/ |
| F5 | Olhar Digital | Tipos de pneus para SUV: qual a diferença entre AT, HT, MT? | https://olhardigital.com.br/2025/03/10/carros-e-tecnologia/tipos-de-pneus-para-suv-qual-a-diferenca-entre-at-ht-mt/ |
| F6 | AutoPapo | Pneu: todos os tipos para nunca mais errar! | https://autopapo.com.br/pneu-todos-os-tipos/ |
| F7 | Webmotors | Confira como e quando é necessário fazer o rodízio dos pneus | https://www.webmotors.com.br/wm1/dicas/confira-como-quando-rodizio-pneus |
| F8 | King4x4 (blog de loja) | O que é Overland 4x4? Guia de Equipamentos e Como Começar | https://www.king4x4.com.br/blog/o-que-e-overland-4x4-guia-completo-equipamentos-e-como-comecar |
| F9 | AutoPapo | Manutenção de carro: veja 5 itens normalmente esquecidos | https://autopapo.com.br/noticia/5-itens-manutencao-carro-esquecidos/ |

### Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 22 de 46 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Pneu** (`itm_pneu`)

- Em página aberta: Pneu [F1, F2, F3, F4, F5, F6, F7, F8]; jogo de pneus [F4]; troca de pneus [F2, F8]; pneu novo [F2]; pneu AT (abreviação) [F5]; pneu MT (abreviação) [F5]; pneu HT (abreviação) [F5].
- Uso corrente, sem página conferida: pneu lameiro (gíria); pneu all terrain; pneu mud terrain.
- Variações de escrita: pineu; peneu.

**Estepe** (`itm_estepe`)

- Em página aberta: Estepe [F1, F3, F7].
- Uso corrente, sem página conferida: pneu reserva; pneu sobressalente; roda reserva.
- Variações de escrita: step; stepe; estepi.

**Rodízio de pneus** (`itm_rodizio_pneus`)

- Em página aberta: Rodízio de pneus [F3, F7]; rodízio [F2, F3, F4, F7]; troca de posição dos pneus [F7].
- Uso corrente, sem página conferida: rodízio das rodas; revezamento de pneus.
- Variações de escrita: rodisio de pneus; rodizio de pineus.

**Reparo de pneu** (`itm_reparo_pneu`)

- Em página aberta: conserto de pneu [F6].
- Uso corrente, sem página conferida: Reparo de pneu; remendo de pneu; pneu furado; vulcanização; macarrão no pneu (gíria).
- Variações de escrita: reparo de pineu; remendo de peneu.

**Calibragem dos pneus** (`itm_calibragem_pneus`)

- Em página aberta: Calibragem dos pneus [F3]; calibragem [F1, F3, F4, F7]; pressão dos pneus [F2].
- Uso corrente, sem página conferida: calibrar os pneus; encher os pneus.
- Variações de escrita: calibrajem; calibragem dos pineus.

**Alinhamento** (`itm_alinhamento`)

- Em página aberta: Alinhamento [F1, F3, F4, F7]; alinhamento de direção [F3].
- Uso corrente, sem página conferida: geometria; alinhar as rodas; alinhamento 3D; alinhamento e cambagem.
- Variações de escrita: alinhameto; alinhamentu.

**Balanceamento** (`itm_balanceamento`)

- Em página aberta: Balanceamento [F3, F4, F7]; balanceamento das rodas [F7]; balanceamento de pneus [F4].
- Uso corrente, sem página conferida: balancear as rodas.
- Variações de escrita: balanciamento; balançamento.

**Roda** (`itm_roda`)

- Em página aberta: Roda [F1, F2, F3, F4, F5, F6, F7, F9]; aro [F4].
- Uso corrente, sem página conferida: jogo de rodas; roda de liga leve; roda de ferro; roda de aço.

### O que ficou de fora

- Pressão de calibragem: é dado do veículo e do pneu, nunca da baseline.
- Qualquer prazo de rodízio, alinhamento ou balanceamento citado nas páginas.

### Pontos para a revisão do responsável

- O rodízio está na ficha de pneu e a calibragem na ficha de serviço. Como os dois são serviço simples, a ficha não muda o que é pedido (só item, data e natureza).
- Alinhamento e balanceamento têm "Rodas e pneus" como componente padrão. A alternativa para o alinhamento seria a direção ou a suspensão.
- "Pneu AT", "pneu MT" e "pneu HT" entram como abreviação; "pneu lameiro", como gíria.
- "Pneu furado" e "macarrão no pneu" apontam para o reparo de pneu.

A lista do que ficava para a segunda leva saiu deste relatório: o que foi levantado está abaixo, e o que continuou de fora está em "O que ficou de fora".

## Segunda leva (C2b)

### Itens novos

18 itens novos, com 119 sinônimos.

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_valvula_pneu` | Válvula do pneu | peça de desgaste (`wear_part`) | Rodas e pneus (`cmp_rodas_pneus`) | segurança | 8 |
| `itm_camara_ar` | Câmara de ar | peça de desgaste (`wear_part`) | Rodas e pneus (`cmp_rodas_pneus`) | segurança | 6 |
| `itm_kit_reparo_pneu` | Kit de reparo de pneu | acessório (`accessory`) | Rodas e pneus (`cmp_rodas_pneus`) | segurança | 7 |
| `itm_recapagem` | Recapagem de pneu | pneu (`tire`) | Rodas e pneus (`cmp_rodas_pneus`) | segurança | 7 |
| `itm_porca_roda` | Porca de roda | peça de desgaste (`wear_part`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 7 |
| `itm_espacador_roda` | Espaçador de roda | acessório (`accessory`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 7 |
| `itm_roda_beadlock` | Roda com trava de talão | acessório (`accessory`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 7 |
| `itm_sensor_pressao_pneu` | Sensor de pressão do pneu | peça de desgaste (`wear_part`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 7 |
| `itm_capa_estepe` | Capa de estepe | acessório (`accessory`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 6 |
| `itm_trava_estepe` | Trava de estepe | acessório (`accessory`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 6 |
| `itm_calota` | Calota | acessório (`accessory`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 7 |
| `itm_anel_centralizador` | Anel centralizador de roda | acessório (`accessory`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 6 |
| `itm_desinflador` | Desinflador de pneus | acessório (`accessory`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 7 |
| `itm_calibrador` | Calibrador de pneus | acessório (`accessory`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 6 |
| `itm_montagem_pneus` | Montagem de pneus | serviço (`service`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 6 |
| `itm_cambagem` | Cambagem | serviço (`service`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 6 |
| `itm_desempeno_roda` | Desempeno de roda | serviço (`service`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 7 |
| `itm_reforma_roda` | Reforma de rodas | serviço (`service`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 6 |

### Sinônimos acrescentados a itens da primeira leva

11 sinônimos acrescentados a 3 itens. Nenhum sinônimo da primeira leva foi tirado ou mudado.

| Código | Nome | Antes | Acrescentados | Agora |
| --- | --- | --- | --- | --- |
| `itm_pneu` | Pneu | 11 | 6 | 17 |
| `itm_estepe` | Estepe | 6 | 2 | 8 |
| `itm_roda` | Roda | 5 | 3 | 8 |

### Linhas novas com segurança

O esquema de `items.json` não tem o campo `approved_by`, e o agente não aprova nada. Estas são as linhas novas com segurança verdadeiro, para o responsável aprovar na C5 (BAS-08):

- `itm_valvula_pneu`: Válvula do pneu.
- `itm_camara_ar`: Câmara de ar.
- `itm_kit_reparo_pneu`: Kit de reparo de pneu.
- `itm_recapagem`: Recapagem de pneu.

### Fontes da segunda leva

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou em nome, sinônimo ou regra. As páginas da primeira leva mantêm o número que tinham; as novas seguem a contagem. Das 21 páginas novas, 7 são tópicos de fórum do nicho (BAS-07). Título de tópico de fórum ou de matéria pode citar modelo de veículo: é só a citação da fonte.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F10 | Guia do Auto | Junta homocinética: 5 sinais de defeito | https://guiadoauto.com.br/homocinetica-cubo-roda-semieixo/ |
| F11 | Autoentusiastas | Má ideia: ir para a trilha sem preparação | https://autoentusiastas.com.br/2016/05/uma-ideia-para-trilha-sem-estar-preparado/ |
| F12 | Fórum 4x4 Brasil | CUIDADO, SEU EIXO SEMI-FLUTUANTE PODE MATAR [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-1915-p-3.html |
| F13 | Fórum 4x4 Brasil | Ponto fraco Dana44 willys dianteiro-CRUZETAS E SEMI EIXOS [Arquivo] - Página 2 - 4x4 Brasil - Portal Off-Road - Fórum 4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-6007-p-2.html |
| F14 | Fórum 4x4 Brasil | S4T + Dana 30 em trilhas [Arquivo] - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-39077.html |
| F15 | Fórum 4x4 Brasil | Kit lift p/ Cherokee Sport [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-24642-p-3.html |
| F16 | Fórum 4x4 Brasil | "Body Lift"/Calço na Pajero TR4 [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-35498-p-3.html |
| F17 | Autoforum | Suspensão a Ar - [ Técnica] Suspensão / Rodas / Pneus - AutoForum.com.br - Som automotivo e automóveis | https://autoforum.com.br/topic/150479-suspens%C3%A3o-a-ar |
| F18 | Griffe Pneus | Manutenção preventiva de pneus: checklist e frequência | https://griffepneus.com.br/dicas-pneus/8-dicas-essenciais-sobre-manutencao-preventiva-de-pneus |
| F19 | Chaim Pneus | Kit de reparo ou estepe: o que levar no porta-malas - Blog Chaim Pneus | https://chaimpneus.com/blog/kit-reparo-ou-estepe |
| F20 | Pneu Remold | Remold, recapado e recauchutado: qual é a diferença? - SportFire Pneus Remold | https://www.pneuremold.com/blog-remold-recapado-e-recauchutado-qual-e-a-diferenca |
| F21 | Fórum 4x4 Brasil | calibragem do pneu e destalonamento [Arquivo] - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-34068.html |
| F22 | Michelin Brasil | Montagem de pneus no seu carro - Michelin | https://michelin.com.br/auto/conselhos/troca-de-pneus/montagem-de-pneus |
| F23 | Chaim Pneus | O que acontece numa troca de pneus bem feita - Blog Chaim Pneus | https://chaimpneus.com/blog/bastidores-troca-pneus |
| F24 | Continental Pneus | Qual diferença entre recapados, recauchutados e remoldados? | https://conti.com.br/about-us/newsroom/newsroom-truck-and-bus/pneus-recapados-remoldados-recauchutados |
| F25 | Off Limits | Qual Melhor Calibragem Dos Pneus No Off Road? Entenda agora | https://offlimits.com.br/blog/calibragem-dos-pneus-no-off-road |
| F26 | AutoPapo | A limpeza do TBI é realmente necessária? | https://autopapo.com.br/blog-do-boris/limpeza-do-tbi-necessaria/ |
| F27 | Autopapo | Modificações em carros: o que é permitido (ou não) pela lei | https://autopapo.com.br/noticia/carros-modificados-o-que-a-lei-permite/ |
| F28 | Autopapo (Blog do Boris) | Calha de chuva para carros: vale a pena? | https://autopapo.com.br/blog-do-boris/calha-de-chuva-para-carros-vale-a-pena/ |
| F29 | Mecânica Online | Consumidor brasileiro aponta câmera de ré como item importante | https://mecanicaonline.com.br/?p=68174 |
| F30 | Pedal Commander | Acessórios essenciais para off-road e um dia melhor na trilha | https://pedalcommander.com/pt-br/blogs/backyard/essential-off-road-accessories |

### Termos e de onde vieram

O método é o da primeira leva: cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app. Termo de mais de uma palavra foi procurado em todas as páginas lidas; termo de uma palavra só, apenas nas páginas do próprio sistema. Os achados de uma palavra só e os achados em página de outro sistema foram lidos um a um, e o que aparecia com outro sentido, em menu de site ou em anúncio foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Nesta leva, 39 de 111 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta. Os outros 72 são uso corrente.

**Válvula do pneu** (`itm_valvula_pneu`)

- Em página aberta: Válvula do pneu [F2]; bico do pneu [F26]; tampinha da válvula [F18].
- Uso corrente, sem página conferida: válvula de ar do pneu; bico de ar; válvula de borracha; bico de metal.
- Variações de escrita: valvla do pneu; bico do pineu.

**Câmara de ar** (`itm_camara_ar`)

- Em página aberta: Câmara de ar [F6, F15, F21, F22, F24]; pneu com câmara [F6].
- Uso corrente, sem página conferida: câmara do pneu; câmara de ar do pneu; câmara reserva.
- Variações de escrita: câmera de ar; cambra de ar.

**Kit de reparo de pneu** (`itm_kit_reparo_pneu`)

- Em página aberta: Kit de reparo de pneu [F19].
- Uso corrente, sem página conferida: kit macarrão; kit de remendo de pneu; kit de conserto de pneu sem câmara; kit tarugo; kit de plugue de pneu.
- Variações de escrita: kit de reparo de pineu; kit macarão.

**Recapagem de pneu** (`itm_recapagem`)

- Em página aberta: Recapagem de pneu [F24]; recapagem [F6, F20, F22, F24]; pneu recapado [F24]; pneu remold [F20]; recauchutagem [F6, F20, F24].
- Uso corrente, sem página conferida: ressolagem.
- Variações de escrita: recapajem; recalchutagem.

**Porca de roda** (`itm_porca_roda`)

- Em página aberta: Porca de roda [F22]; parafuso de roda [F22]; prisioneiro de roda [F13]; parafuso antifurto [F19, F29].
- Uso corrente, sem página conferida: jogo de porcas de roda; porca antifurto.
- Variações de escrita: poca de roda; porka de roda.

**Espaçador de roda** (`itm_espacador_roda`)

- Em página aberta: Espaçador de roda [F10, F14, F16]; alargador de roda [F12].
- Uso corrente, sem página conferida: alargador de bitola; adaptador de roda; adaptador de furação; espaçador de bitola.
- Variações de escrita: espassador de roda; espaçado de roda.

**Roda com trava de talão** (`itm_roda_beadlock`)

- Em página aberta: beadlock [F21, F25]; roda beadlock [F25]; anel de beadlock [F25].
- Uso corrente, sem página conferida: Roda com trava de talão; trava de talão.
- Variações de escrita: bead lock; bidlock; beadlok.

**Sensor de pressão do pneu** (`itm_sensor_pressao_pneu`)

- Em página aberta: TPMS (abreviação) [F18, F23].
- Uso corrente, sem página conferida: Sensor de pressão do pneu; monitoramento de pressão dos pneus; sensor de calibragem; sensor do bico; sensor TPMS.
- Variações de escrita: sensor de preção do pneu; sensor de pressão do pineu.

**Capa de estepe** (`itm_capa_estepe`)

- Uso corrente, sem página conferida: Capa de estepe; capa do pneu reserva; capa de estepe rígida; cobertura do estepe; capa de roda reserva.
- Variações de escrita: capa de stepe; capa de estepi.

**Trava de estepe** (`itm_trava_estepe`)

- Uso corrente, sem página conferida: Trava de estepe; trava antifurto do estepe; cadeado do estepe; antifurto de estepe; trava do pneu reserva.
- Variações de escrita: trava de stepe; trava de estepi.

**Calota** (`itm_calota`)

- Em página aberta: Calota [F22].
- Uso corrente, sem página conferida: calota central; calotinha; calota da roda; tampa do cubo da roda; jogo de calotas.
- Variações de escrita: kalota; callota.

**Anel centralizador de roda** (`itm_anel_centralizador`)

- Uso corrente, sem página conferida: Anel centralizador de roda; anel centralizador; anel de centragem; bucha centralizadora da roda; anel do cubo da roda.
- Variações de escrita: anel sentralizador; anel centralisador.

**Desinflador de pneus** (`itm_desinflador`)

- Em página aberta: Desinflador de pneus [F25].
- Uso corrente, sem página conferida: deflator; esvaziador de pneus; válvula de esvaziar pneu; murchador de pneu; deflator rápido.
- Variações de escrita: desinflador de pineus; defrator.

**Calibrador de pneus** (`itm_calibrador`)

- Em página aberta: Calibrador de pneus [F11]; medidor de pressão dos pneus [F30].
- Uso corrente, sem página conferida: manômetro de pneu; calibrador manual; calibrador digital.
- Variações de escrita: calibrador de pineus; kalibrador de pneus.

**Montagem de pneus** (`itm_montagem_pneus`)

- Em página aberta: Montagem de pneus [F22]; montar os pneus [F18, F22, F23].
- Uso corrente, sem página conferida: montagem e balanceamento; desmontagem de pneu; troca de pneu na roda.
- Variações de escrita: montajem de pneus; montagem de pineus.

**Cambagem** (`itm_cambagem`)

- Em página aberta: Cambagem [F4, F19, F23]; correção de cambagem [F16]; ajuste de câmber [F17].
- Uso corrente, sem página conferida: cáster e cambagem; câmber.
- Variações de escrita: canbagem; cambajem.

**Desempeno de roda** (`itm_desempeno_roda`)

- Em página aberta: Desempeno de roda [F18]; roda empenada [F18]; roda amassada [F19].
- Uso corrente, sem página conferida: desempenar a roda; conserto de roda; recuperação de roda.
- Variações de escrita: dezempeno de roda; desenpeno de roda.

**Reforma de rodas** (`itm_reforma_roda`)

- Uso corrente, sem página conferida: Reforma de rodas; pintura das rodas; roda diamantada; restauração de rodas; pintar as rodas.
- Variações de escrita: refoma de rodas; reforma de roudas.

**Pneu** (`itm_pneu`), sinônimos acrescentados

- Em página aberta: pneu 33 [F12, F13, F14, F15, F16, F21]; pneu 35 [F12, F13, F14, F15]; pneu misto [F6]; pneu careca [F6, F18].
- Uso corrente, sem página conferida: pneu de lama; pneu borrachudo.

**Estepe** (`itm_estepe`), sinônimos acrescentados

- Uso corrente, sem página conferida: segundo estepe; estepe extra.

**Roda** (`itm_roda`), sinônimos acrescentados

- Em página aberta: roda aro 17 [F27]; roda de liga [F23, F28].
- Uso corrente, sem página conferida: roda offroad.

### Intervalos

Intervalo genérico só entra com fonte (BAS-02). Cada linha abaixo vem de uma página aberta e lida em 01/12/2026, com o trecho que sustenta o número. Vale uma página por linha, sem misturar números de páginas diferentes. Quando a página dá uma faixa, entrou o menor valor, e a faixa inteira fica anotada aqui. Nenhuma linha depende de modelo de veículo, e o manual do veículo sempre manda. O campo `approved_by` ficou vazio em todas as linhas: é do responsável. O critério completo e o fator de uso severo estão em `estrutura.md`.

4 linhas em `intervals.json` para itens deste sistema. Os outros itens ficam sem intervalo.

**Alinhamento** (`itm_alinhamento`): 5.000 km ou 6 meses

- Página: [Alinhamento e balanceamento se faz a cada 5 mil km ou 6 meses, explica Goodyear (Revista O Mecânico)](https://omecanico.com.br/alinhamento-e-balanceamento-se-faz-cada-5-mil-km-ou-6-meses-explica-goodyear/).
- Trecho lido: "A recomendação da Goodyear é que o alinhamento e o balanceamento sejam feitos a cada cinco mil quilômetros ou a cada seis meses."
- Observação: A mesma página dá o prazo para alinhamento e balanceamento. O título cita o fabricante de pneus ouvido pela revista: é a citação da fonte.
- Outras páginas lidas sobre o tema: [Garagem360](https://garagem360.com.br/importancia-alinhamento-e-balanceamento): 10 mil quilômetros; [iCarros](https://www.icarros.com.br/noticias/top-10/como-fazer-o-rodizio-de-pneus-no-carro-/30322.html): entre 5.000 e 10.000 Km no máximo; [Continental Tires, fabricante de pneus (página em português de Portugal)](https://www.continental-tires.com/pt/pt/tire-knowledge/balancing-tires/): 5.000-10.000 km; 1-2 anos (o que ocorrer primeiro).

**Balanceamento** (`itm_balanceamento`): 5.000 km ou 6 meses

- Página: [Alinhamento e balanceamento se faz a cada 5 mil km ou 6 meses, explica Goodyear (Revista O Mecânico)](https://omecanico.com.br/alinhamento-e-balanceamento-se-faz-cada-5-mil-km-ou-6-meses-explica-goodyear/).
- Trecho lido: "A recomendação da Goodyear é que o alinhamento e o balanceamento sejam feitos a cada cinco mil quilômetros ou a cada seis meses."
- Observação: A mesma página dá o prazo para alinhamento e balanceamento. O título cita o fabricante de pneus ouvido pela revista: é a citação da fonte.
- Outras páginas lidas sobre o tema: [Garagem360](https://garagem360.com.br/importancia-alinhamento-e-balanceamento): 10 mil quilômetros; [iCarros](https://www.icarros.com.br/noticias/top-10/como-fazer-o-rodizio-de-pneus-no-carro-/30322.html): entre 5.000 e 10.000 Km no máximo; [Continental Tires, fabricante de pneus (página em português de Portugal)](https://www.continental-tires.com/pt/pt/tire-knowledge/balancing-tires/): 5.000-10.000 km; 1-2 anos (o que ocorrer primeiro).

**Calibragem dos pneus** (`itm_calibragem_pneus`): 1 mês

- Página: [Calibragem do Pneu - Cuidados com o pneu (Hankook Tire Brasil)](https://www.hankooktire.com/br/pt/help-support/care-guide/tire-pressure.html).
- Trecho lido: "A Hankook recomenda que você verifique a calibragem dos pneus uma vez por mês."
- Observação: Outras páginas pedem conferência semanal ou duas vezes por mês; o arquivo só aceita meses inteiros, e a linha segue a página que fala em uma vez por mês.
- Outras páginas lidas sobre o tema: [Revista O Mecânico](https://omecanico.com.br/?p=6665): pelo menos 2 vezes ao mês; [Mecânica Online](https://mecanicaonline.com.br/2017/06/bridgestone-explica-a-importancia-da-calibragem/): checagem semanal; [Mecânica Online](https://mecanicaonline.com.br/2025/10/cuidados-com-os-pneus-por-que-a-manutencao-correta-e-vital-para-a-seguranca/): semanalmente.

**Rodízio de pneus** (`itm_rodizio_pneus`): 10.000 km

- Página: [Confira como e quando é necessário fazer o rodízio dos pneus (Webmotors)](https://www.webmotors.com.br/wm1/dicas/confira-como-quando-rodizio-pneus).
- Trecho lido: "Na hipótese de o manual não informar a periodicidade recomendada para o rodízio, a Anip orienta a fazê-lo a cada 10.000 km rodados, caso os pneus sejam radiais"
- Outras páginas lidas sobre o tema: [Motonline](https://www.motonline.com.br/noticia/goodyear-alerta-para-a-importancia-da-revisao-dos-pneus-nas-ferias/): 5 mil quilômetros; [Revista O Mecânico](https://omecanico.com.br/?p=23638): 7 mil km ou, no máximo, 10 mil km, conforme o fabricante de pneus ouvido.

#### Temas procurados que ficaram sem linha

- Idade do pneu (`itm_pneu`): os prazos contam da data de fabricação, não da instalação, e as páginas divergem (verificação aos cinco anos, limite de dez anos, ou nenhum prazo de validade). Páginas lidas: [Portal do Trânsito](https://www.portaldotransito.com.br/noticias/mobilidade-e-tecnologia/veiculos/pneu-tem-prazo-de-validade-mitos-e-verdades-sobre-sua-vida-util/): cinco anos (verificação por técnico) / dez anos (limite de uso); [Olhar Digital](https://olhardigital.com.br/2025/03/30/carros-e-tecnologia/pneu-de-veiculos-tem-validade-veja-como-isso-se-aplica-a-carro-moto-e-caminhao/): inspeção anual após cinco anos de vida; [Revista Carro](https://revistacarro.com.br/pneu-tem-prazo-de-validade/): inspeção anual após cinco anos de vida; [Bem Paraná](https://www.bemparana.com.br/consumidor/pneus-indicam-quando-e-a-hora-de-ser-trocado/): garantia de cinco anos (não é validade).
- Reaperto das rodas (`itm_reaperto`, item sem sistema): as páginas lidas falam de um reaperto único depois de montar a roda, não de um prazo que se repete ([Continental Pneus, fabricante de pneus (página em português de Portugal)](https://continental-tires.com/pt/pt/tire-knowledge/retorquing-wheels), [Continental Pneus, fabricante de pneus (página em português de Portugal)](https://continental-tires.com/pt/pt/tire-knowledge/how-to-change-a-tire), [Velocé Pneus, blog de loja de pneus](https://blog.velocepneus.com.br/apertar-roda-carro-corretamente), [Autoentusiastas Classic](https://www.autoentusiastasclassic.com.br/2010/12/fixacao-de-roda.html)).

Para os itens que não aparecem acima não foi procurado intervalo: são peças trocadas quando gastam ou quebram, ou serviços feitos quando há necessidade. Sem fonte, o campo fica vazio (BAS-02).

### Inspeções antes da viagem

Cada tipo de ficha tem uma inspeção padrão, que vale para todo item sem linha própria. Inspeção específica só entra com fonte (BAS-04): a página sustenta o que conferir, e o momento de conferir vem do checklist. Os textos estão em `packages/texts/baseline.json`, sem número, sem marca e sem especificação: texto neutro nas linhas de segurança, voz do carro nas outras.

4 linhas específicas em `inspections.json` para itens deste sistema, com 4 textos.

**`inspection.item.estepe`**: Estepe (`itm_estepe`)

- Texto: "Estepe: conferir se está calibrado e em bom estado."
- Segurança: sim, por pneus (BAS-08).
- Página: [Motorista, verifique seu carro antes de viajar](https://detran.es.gov.br/motorista-verifique-seu-carro-antes-de-viajar), Detran-ES (órgão público de trânsito).
- Trecho lido: "O pneu sobressalente também deve estar em bom estado de conservação e calibrado."
- Outras páginas lidas sobre o mesmo ponto: https://blog.fras-le.com/revisao-para-viagens-longas ; https://vrum.com.br/noticias/seu-carro-esta-preparado-para-pegar-estrada-confira-esse-checklist ; https://carroguia.com.br/materia/como-conferir-o-estepe-ou-o-kit-de-reparo-antes-de-viajar/

**`inspection.item.kit_reparo_pneu`**: Kit de reparo de pneu (`itm_kit_reparo_pneu`)

- Texto: "Kit de reparo de pneu: conferir a validade do selante e o estado das peças."
- Segurança: sim: segue a marcação do item (pneus, BAS-08).
- Página: [Kit de reparo emergencial de pneu: veja passo a passo como usar](https://autoesporte.globo.com/servicos/noticia/2026/10/kit-de-reparo-pneu-veja-passo-a-passo-como-usar.ghtml), Autoesporte (imprensa automotiva).
- Trecho lido: "Antes de viajar, vale conferir a validade do selante, as condições dos componentes e as instruções de uso."

**`inspection.item.pneu_calibragem`**: Pneu (`itm_pneu`)

- Texto: "Pneus: calibrar frios, na pressão que o manual indica."
- Segurança: sim, por pneus (BAS-08).
- Página: [Dia Nacional do Motorista: Continental responde dúvidas sobre pneus](https://conti.com.br/about-us/newsroom/newsroom-institutional/dia-nacional-do-motorista-perguntas-respostas-pneus), Continental (fabricante de pneus).
- Trecho lido: "A calibragem deve ser feita, preferencialmente, a cada 15 dias ou antes de viagens longas, sempre com os pneus frios e seguindo a pressão recomendada pela montadora do veículo."
- Outras páginas lidas sobre o mesmo ponto: https://vrum.com.br/noticias/seu-carro-esta-preparado-para-pegar-estrada-confira-esse-checklist
- Observação: O prazo de 15 dias que a página dá não foi usado.

**`inspection.item.pneu_estado`**: Pneu (`itm_pneu`)

- Texto: "Pneus: conferir se o desgaste chegou ao indicador (TWI) e se tem desgaste irregular, corte, bolha ou deformação."
- Segurança: sim, por pneus (BAS-08).
- Página: [Dia Nacional do Motorista: Continental responde dúvidas sobre pneus](https://conti.com.br/about-us/newsroom/newsroom-institutional/dia-nacional-do-motorista-perguntas-respostas-pneus), Continental (fabricante de pneus).
- Trecho lido: "O jeito mais simples é observar os indicadores de desgaste TWI, pequenas saliências localizadas dentro dos sulcos do pneu. Quando a banda de rodagem fica nivelada com esses indicadores, chegou o momento da substituição. Também é importante observar se existe desgaste irregular, cortes, bolhas ou deformações, que podem comprometer a estrutura do pneu e exigir a troca imediata."
- Outras páginas lidas sobre o mesmo ponto: https://blog.fras-le.com/revisao-para-viagens-longas ; https://vrum.com.br/noticias/seu-carro-esta-preparado-para-pegar-estrada-confira-esse-checklist

Este sistema tem 10 itens em ficha de acessório. 1 tem inspeção própria; os outros 9 usam a inspeção padrão da ficha.

Foi procurada página para Roda (`itm_roda`), sem achar uma que servisse pelo critério de fonte. Fica na inspeção padrão da ficha.

### Inspeções de saída por terreno

3 linhas de `terrains.json` apontam para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Areia** (`ter_areia`), Rodas e pneus (`cmp_rodas_pneus`): `inspection.terrain.areia_pneus`

- Texto: "Pneus: conferir o estado antes de entrar na areia."
- Segurança: sim, por pneus (BAS-08).
- Página: [Carro na praia: 8 dicas para evitar danos causados pela maresia](https://viemar.com/blog/voce-motorista/carro-na-praia-8-dicas-para-evitar-danos-causados-pela-maresia), Viemar (fabricante de autopeças).
- Trecho lido: "Antes de sair de férias ou a passeio, faça a verificação regular do seu carro, a fim de garantir que o veículo esteja em boas condições antes de entrar na areia. Verifique os pneus, o sistema de suspensão, direção e freios, motor e parte elétrica."
- Observação: A página só lista os sistemas, sem dizer o que olhar em cada um. Suspensão, motor e parte elétrica, da mesma lista, ficaram fora por serem genéricos demais.

**Asfalto longo** (`ter_asfalto_longo`), Rodas e pneus (`cmp_rodas_pneus`): `inspection.terrain.asfalto_pneus`

- Texto: "Pneus: conferir sulco, desgaste irregular, rachadura, bolha e corte na lateral. Calibrar pelo manual, contando com a carga, sem esquecer o estepe."
- Segurança: sim, por pneus (BAS-08).
- Página: [Revisão para viagens longas: checklist antes da estrada](https://blog.fras-le.com/revisao-para-viagens-longas), Fras-le (fabricante de materiais de fricção).
- Trecho lido: "Verificar estado dos pneus: profundidade dos sulcos; desgaste irregular; rachaduras, bolhas, cortes nas laterais. Conferir calibragem conforme o manual, considerando o carro carregado - e incluir o estepe."
- Outras páginas lidas sobre o mesmo ponto: https://conti.com.br/about-us/newsroom/newsroom-institutional/dia-nacional-do-motorista-perguntas-respostas-pneus ; https://vrum.com.br/noticias/seu-carro-esta-preparado-para-pegar-estrada-confira-esse-checklist

**Asfalto longo** (`ter_asfalto_longo`), Rodas e pneus (`cmp_rodas_pneus`): `inspection.terrain.asfalto_alinhamento`

- Texto: "Alinhamento e balanceamento: conferir se estão em dia. Em velocidade alta é o que mais incomoda."
- Segurança: sim, por pneus (BAS-08).
- Página: [Saiba o que cada tipo de estrada exige do seu carro](https://g1.globo.com/carros/oficina-do-g1/noticia/2013/12/saiba-o-que-cada-tipo-de-estrada-exige-do-seu-carro.html), G1, Oficina do G1 (imprensa).
- Ressalva sobre a página: página de 2013.
- Trechos lidos: "Falta de alinhamento e de balanceamento são os itens que mais incomodam quando se anda em velocidades altas." / "Previna-se: leve o carro para avaliação dos pneus, substituía os que estão em mau estado (não esqueça do estepe), balanceamento de rodas e verificação dos fluidos e pastilhas de freio."
- Outras páginas lidas sobre o mesmo ponto: https://blog.fras-le.com/revisao-para-viagens-longas

### Inspeções de volta por ocorrência

1 linha de `occurrences.json` aponta para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Lama pesada** (`occ_lama_pesada`), Rodas e pneus (`cmp_rodas_pneus`): `inspection.post_trip.lama_rodas`

- Texto: "Rodas: depois de lama pesada, conferir se ficou barro. Barro acumulado dá ruído e vibração."
- Segurança: sim, por pneus e rodas (BAS-08).
- Página: [Revisão pós-férias: por que é tão importante?](https://bovenau.com.br/blog/revisao-pos-ferias-por-que-e-tao-importante), Bovenau (fabricante de macacos e ferramentas).
- Trechos lidos: "É importante verificar se há barro nas rodas do seu veículo." / "bem como provocar ruídos e vibrações nas rodas."

### Intervalos e inspeções com segurança

Além dos itens novos listados acima, estas linhas tratam de tema de segurança. O agente não aprovou nenhuma: ficam para o responsável aprovar na C5 (BAS-08).

- Inspeção antes da viagem de `itm_estepe` (Estepe): `inspection.item.estepe`.
- Inspeção antes da viagem de `itm_kit_reparo_pneu` (Kit de reparo de pneu): `inspection.item.kit_reparo_pneu`.
- Inspeção antes da viagem de `itm_pneu` (Pneu): `inspection.item.pneu_calibragem`.
- Inspeção antes da viagem de `itm_pneu` (Pneu): `inspection.item.pneu_estado`.
- Inspeção de saída, areia (`ter_areia`), Rodas e pneus: `inspection.terrain.areia_pneus`.
- Inspeção de saída, asfalto longo (`ter_asfalto_longo`), Rodas e pneus: `inspection.terrain.asfalto_pneus`.
- Inspeção de saída, asfalto longo (`ter_asfalto_longo`), Rodas e pneus: `inspection.terrain.asfalto_alinhamento`.
- Inspeção de volta, lama pesada (`occ_lama_pesada`), Rodas e pneus: `inspection.post_trip.lama_rodas`.

### O que ficou de fora

- Pressão de calibragem por terreno: o app nunca sugere pressão (UPG-12).
- Medidas de pneu e de roda como itens: são campos do registro.

### Pontos para a revisão do responsável

- Segurança entrou em: recapagem de pneu, válvula do pneu, câmara de ar e kit de reparo de pneu, além do que veio da primeira leva. Ficaram sem segurança as fixações da roda: porca de roda, espaçador de roda e roda com trava de talão. BAS-08 lista "pneus"; CHK-05 fala em "fixações". Vale decidir se as fixações da roda levam segurança.
- "Recapagem de pneu" entra na ficha de pneu. "Pneu remold" aponta para ela.
- O item da roda com anel de travamento se chama "Roda com trava de talão"; "beadlock" é sinônimo.
- Os sinônimos "pneu 33", "pneu 35" (pneu) e "roda aro 17" (roda) trazem medida no texto. Entram só como termo de busca.
- "TPMS" entra como abreviação do sensor de pressão do pneu.
- A linha padrão da ficha de pneu leva segurança verdadeiro, porque pneu é tema de BAS-08. As outras fichas ficam com segurança falso na linha padrão.
- Alinhamento e balanceamento compartilham a mesma página e o mesmo prazo.
