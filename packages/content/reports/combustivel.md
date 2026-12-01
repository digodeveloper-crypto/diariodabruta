# Baseline, sistema: combustível

Levantamento da baseline (BAS-01) em duas levas, as duas feitas em 01/12/2026. A primeira (tarefa C2a) trouxe uma amostra de itens com sinônimos. A segunda (tarefa C2b) completa o sistema. A primeira leva está aqui como foi entregue; o que veio depois dela está na segunda.

## Resumo do sistema

21 itens e 140 sinônimos: 5 itens da primeira leva e 16 da segunda. Média de 6,7 sinônimos por item; o item com menos sinônimos tem 6.

Componentes do sistema em `components.json`: Sistema de combustível (`cmp_combustivel`).

Nenhum item deste sistema leva a marcação de segurança.

Na segunda leva entraram também, para os itens e componentes deste sistema: 2 intervalos com fonte, 1 inspeção específica antes da viagem, 1 inspeção de saída por terreno e 1 inspeção de volta por ocorrência. A página e o trecho lido de cada linha estão na segunda leva.

## Primeira leva (C2a)

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

### O que foi coberto

5 itens e 31 sinônimos.

Componentes do sistema em `components.json`: Sistema de combustível (`cmp_combustivel`).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_filtro_combustivel` | Filtro de combustível | peça de desgaste (`wear_part`) | Sistema de combustível (`cmp_combustivel`) | - | 5 |
| `itm_filtro_separador` | Filtro separador de água | peça de desgaste (`wear_part`) | Sistema de combustível (`cmp_combustivel`) | - | 6 |
| `itm_bomba_combustivel` | Bomba de combustível | peça de desgaste (`wear_part`) | Sistema de combustível (`cmp_combustivel`) | - | 7 |
| `itm_bico_injetor` | Bico injetor | peça de desgaste (`wear_part`) | Sistema de combustível (`cmp_combustivel`) | - | 7 |
| `itm_bomba_alta` | Bomba de alta pressão | peça de desgaste (`wear_part`) | Sistema de combustível (`cmp_combustivel`) | - | 6 |

A amostra cobre o filtro de combustível, o filtro separador de água, a bomba de combustível, o bico injetor e a bomba de alta pressão.

### Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

### Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F2 | AutoPapo | Cinco peças que você precisa trocar a cada manutenção do carro | https://autopapo.com.br/noticia/cinco-pecas-trocar-sempre/ |
| F3 | Mecânica Online | Manutenção dos filtros é fundamental para o bom funcionamento dos motores diesel | https://mecanicaonline.com.br/2007/08/manutencao-dos-filtros-e-fundamental-para-o-bom-funcionamento-dos-motores-diesel/ |
| F4 | AutoPapo | Como evitar que o diesel B15 detone a bomba de alta da picape | https://autopapo.com.br/noticia/problemas-diesel-b15-bomba-de-alta/ |
| F5 | Dana Brasil | Quais são as falhas mais comuns nos veículos Diesel? | https://dana.com.br/dana-informa/quais-sao-as-falhas-mais-comuns-em-veiculos-diesel |

### Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 7 de 27 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Filtro de combustível** (`itm_filtro_combustivel`)

- Em página aberta: Filtro de combustível [F1, F2, F3, F4].
- Uso corrente, sem página conferida: filtro de diesel; filtro de gasolina; elemento do filtro de combustível.
- Variações de escrita: filtro de conbustível; filtro de combustivil.

**Filtro separador de água** (`itm_filtro_separador`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Filtro separador de água; separador de água; pré-filtro de combustível; filtro sedimentador; copo sedimentador; pré-filtro do diesel.
- Variações de escrita: filtro ceparador de água.

**Bomba de combustível** (`itm_bomba_combustivel`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Bomba de combustível; bomba de gasolina; bomba elétrica de combustível; bomba de baixa; bomba do tanque; bomba de diesel.
- Variações de escrita: bonba de combustível; bomba de combustivil.

**Bico injetor** (`itm_bico_injetor`)

- Em página aberta: Bico injetor [F3, F4]; bico [F3, F4]; injetor [F3, F4, F5].
- Uso corrente, sem página conferida: bico de injeção; jogo de bicos; limpeza de bicos.
- Variações de escrita: bico ingetor; bico enjetor.

**Bomba de alta pressão** (`itm_bomba_alta`)

- Em página aberta: Bomba de alta pressão [F4]; bomba de alta [F4]; bomba injetora [F3, F4].
- Uso corrente, sem página conferida: bomba de alta do diesel; bomba common rail.
- Variações de escrita: bomba de auta pressão; bomba de alta preção.

### O que ficou de fora

- O nome comercial pelo qual o pré-filtro separador é muito chamado: é marca.
- Pressão de bomba e de bico e intervalo de troca de filtro: sem fonte geral, ficam vazios.

### Pontos para a revisão do responsável

- "Bomba injetora" aponta para a bomba de alta pressão. Em motor diesel mais antigo, é o nome da própria bomba; conferir se merece item próprio.
- "Bico" e "injetor", sozinhos, apontam para o bico injetor.
- A bomba de combustível e os termos "sedimentador" e "pré-filtro" não aparecem em página aberta; são uso corrente.

A lista do que ficava para a segunda leva saiu deste relatório: o que foi levantado está abaixo, e o que continuou de fora está em "O que ficou de fora".

## Segunda leva (C2b)

### Itens novos

16 itens novos, com 104 sinônimos.

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_tanque_combustivel` | Tanque de combustível | peça de desgaste (`wear_part`) | Sistema de combustível (`cmp_combustivel`) | - | 7 |
| `itm_tanque_suplementar` | Tanque suplementar | acessório (`accessory`) | Sistema de combustível (`cmp_combustivel`) | - | 7 |
| `itm_boia_combustivel` | Boia de combustível | peça de desgaste (`wear_part`) | Sistema de combustível (`cmp_combustivel`) | - | 6 |
| `itm_mangueira_combustivel` | Mangueira de combustível | peça de desgaste (`wear_part`) | Sistema de combustível (`cmp_combustivel`) | - | 7 |
| `itm_tampa_tanque` | Tampa do tanque | peça de desgaste (`wear_part`) | Sistema de combustível (`cmp_combustivel`) | - | 6 |
| `itm_regulador_pressao_combustivel` | Regulador de pressão de combustível | peça de desgaste (`wear_part`) | Sistema de combustível (`cmp_combustivel`) | - | 6 |
| `itm_limpeza_tanque` | Limpeza do tanque | serviço (`service`) | Sistema de combustível (`cmp_combustivel`) | - | 6 |
| `itm_galao_combustivel` | Galão de combustível | acessório (`accessory`) | Sistema de combustível (`cmp_combustivel`) | - | 8 |
| `itm_protetor_tanque` | Protetor de tanque | acessório (`accessory`) | Sistema de combustível (`cmp_combustivel`) | - | 6 |
| `itm_flauta_injecao` | Flauta de injeção | peça de desgaste (`wear_part`) | Sistema de combustível (`cmp_combustivel`) | - | 7 |
| `itm_sensor_pressao_rail` | Sensor de pressão do rail | peça de desgaste (`wear_part`) | Sistema de combustível (`cmp_combustivel`) | - | 6 |
| `itm_valvula_canister` | Válvula do cânister | peça de desgaste (`wear_part`) | Sistema de combustível (`cmp_combustivel`) | - | 6 |
| `itm_aditivo_combustivel` | Aditivo de combustível | fluido (`fluid`) | Sistema de combustível (`cmp_combustivel`) | - | 7 |
| `itm_drenagem_filtro` | Drenagem do filtro separador | serviço (`service`) | Sistema de combustível (`cmp_combustivel`) | - | 7 |
| `itm_bomba_transferencia` | Bomba de transferência de combustível | acessório (`accessory`) | Sistema de combustível (`cmp_combustivel`) | - | 6 |
| `itm_pescador_combustivel` | Pescador de combustível | peça de desgaste (`wear_part`) | Sistema de combustível (`cmp_combustivel`) | - | 6 |

### Sinônimos acrescentados a itens da primeira leva

5 sinônimos acrescentados a 2 itens. Nenhum sinônimo da primeira leva foi tirado ou mudado.

| Código | Nome | Antes | Acrescentados | Agora |
| --- | --- | --- | --- | --- |
| `itm_filtro_combustivel` | Filtro de combustível | 5 | 2 | 7 |
| `itm_bico_injetor` | Bico injetor | 7 | 3 | 10 |

### Linhas novas com segurança

Nenhuma linha nova deste sistema leva segurança.

### Fontes da segunda leva

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou em nome, sinônimo ou regra. As páginas da primeira leva mantêm o número que tinham; as novas seguem a contagem. Título de tópico de fórum ou de matéria pode citar modelo de veículo: é só a citação da fonte.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F6 | Oficina Brasil | Parte 1 - Sistema de arrefecimento: funcionamento e componentes | https://oficinabrasil.com.br/noticia/tecnicas/parte-1-sistema-de-arrefecimento-funcionamento-e-componentes |
| F7 | Oficina Brasil | Sistema de Direção Hidráulica: funcionamento e características importantes para o reparador | https://oficinabrasil.com.br/noticia/tecnicas/sistema-de-direcao-hidraulica-funcionamento-e-caracteristicas-importantes-para-o-reparador |
| F8 | Carros Tech | Para que serve a vela do carro: função, componentes e código | https://carrostech.com.br/para-que-serve-a-vela-do-carro |
| F9 | Griffe Pneus | Manutenção preventiva de pneus: checklist e frequência | https://griffepneus.com.br/dicas-pneus/8-dicas-essenciais-sobre-manutencao-preventiva-de-pneus |
| F10 | Revista O Mecânico | Motor diesel precisa de refrigeração | https://omecanico.com.br/motor-diesel-precisa-de-refrigeracao/ |
| F11 | Revista O Mecânico | Líquido de arrefecimento: Troca correta está nos detalhes | https://omecanico.com.br/troca-correta-esta-nos-detalhes/ |
| F12 | AutoPapo | Tanque de combustível: saiba quando se deve fazer a limpeza | https://autopapo.com.br/noticia/tanque-de-combustivel-quando-limpeza/ |
| F13 | Revista O Mecânico | Delphi orienta como fazer a limpeza do tanque de combustível | https://omecanico.com.br/delphi-orienta-como-fazer-a-limpeza-do-tanque-de-combustivel/ |
| F14 | Oficina Brasil | Manutenção no sistema de injeção diesel da Ford Ranger equipada com motor 3.2 Duratorq | https://oficinabrasil.com.br/noticia/reparador-diesel/manutencao-no-sistema-de-injecao-diesel-da-ford-ranger-equipada-com-motor-3-2-duratorq |
| F15 | Oficina Brasil | Como funciona o sistema de injeção direta Common-Rail | https://oficinabrasil.com.br/noticia/materia-exclusiva/como-funciona-o-sistema-de-injecao-direta-common-rail |
| F16 | Oficina Brasil | Válvula reguladora de pressão de combustível (MProp) em sistemas Diesel Common Rail | https://oficinabrasil.com.br/noticia/tecnicas/valvula-reguladora-de-pressao-de-combustivel-mprop-em-sistemas-diesel-common-rail |
| F17 | Revista O Mecânico | Defeitos na válvula do cânister: como identificar | https://omecanico.com.br/defeitos-na-valvula-do-canister-como-identificar/ |
| F18 | AutoPapo | Marcador de combustível: confira os defeitos mais comuns | https://autopapo.com.br/noticia/marcador-de-combustivel-com-defeito/ |
| F19 | Oficina Brasil | Desenvolvimento e aplicação do sistema de injeção eletrônica nos motores do ciclo OTTO | https://oficinabrasil.com.br/noticia/consultor-ob/desenvolvimento-e-aplicacao-do-sistema-de-injecao-eletronica-nos-motores-do-ciclo-otto |
| F20 | Revista O Mecânico | Pós-Tratamento: Preventiva do sistema Denoxtronic 2.0 | https://omecanico.com.br/preventiva-do-sistema-denoxtronic-2-0/ |
| F21 | Oficina Brasil | Regeneração do filtro DPF do motor 2.0 TDI da Picape Amarok | https://oficinabrasil.com.br/noticia/volkswagen/Regeneracao-do-filtro-DPF-do-motor-20-TDI-da-Picape-Amarok- |
| F22 | Revista O Mecânico | Como funciona o filtro de partículas em veículos com motor a diesel | https://omecanico.com.br/como-funciona-o-filtro-de-particulas-dpf-motores-a-diesel/ |
| F23 | Oficina Brasil | Ford Ranger equipada com motor 3.2 Duratorq de 5 cilindros injeta diesel no escapamento | https://oficinabrasil.com.br/noticia/reparador-diesel/ford-ranger-equipada-com-motor-3-2-duratorq-de-5-cilindros-injeta-diesel-no-escapamento |
| F24 | Autopapo | Modificações em carros: o que é permitido (ou não) pela lei | https://autopapo.com.br/noticia/carros-modificados-o-que-a-lei-permite/ |
| F25 | Qual Melhor Comprar | Qual Melhor Protetor de Cárter Para 4x4: Como Escolher | https://qualmelhorcomprar.com.br/qual-melhor-protetor-de-carter-para-4x4 |
| F26 | Oficina Brasil | Troca técnica de compressor de ar-condicionado seguindo rigorosamente todos os procedimentos | https://oficinabrasil.com.br/noticia/tecnicas/troca-tecnica-de-compressor-de-ar-condicionado-seguindo-rigorosamente-todos-os-procedimentos |
| F27 | Pedal Commander | Maximize sua aventura de overlanding com estes itens essenciais | https://pedalcommander.com/pt-br/blogs/garage/maximize-your-overlanding-adventure-with-must-have-essentials |

### Termos e de onde vieram

O método é o da primeira leva: cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app. Termo de mais de uma palavra foi procurado em todas as páginas lidas; termo de uma palavra só, apenas nas páginas do próprio sistema. Os achados de uma palavra só e os achados em página de outro sistema foram lidos um a um, e o que aparecia com outro sentido, em menu de site ou em anúncio foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Nesta leva, 28 de 93 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta. Os outros 65 são uso corrente.

**Tanque de combustível** (`itm_tanque_combustivel`)

- Em página aberta: Tanque de combustível [F4, F12, F13, F14, F19, F25, F27]; tanque [F3, F4, F12, F13, F14, F16, F18]; tanque de diesel [F4, F14]; tanque de gasolina [F24].
- Uso corrente, sem página conferida: reservatório de combustível; tanque original.
- Variações de escrita: tanque de conbustível; tanki de combustível.

**Tanque suplementar** (`itm_tanque_suplementar`)

- Uso corrente, sem página conferida: Tanque suplementar; tanque auxiliar; tanque extra; segundo tanque; tanque de longo alcance; tanque de maior capacidade.
- Variações de escrita: tanque suplementa; tanque ausiliar.

**Boia de combustível** (`itm_boia_combustivel`)

- Em página aberta: Boia de combustível [F18]; boia do tanque [F14]; sensor de nível de combustível [F14]; medidor de combustível [F18].
- Uso corrente, sem página conferida: boia do marcador.
- Variações de escrita: boia de conbustível; boya de combustível.

**Mangueira de combustível** (`itm_mangueira_combustivel`)

- Em página aberta: linha de combustível [F15, F16].
- Uso corrente, sem página conferida: Mangueira de combustível; mangueira de diesel; mangueira de gasolina; tubulação de combustível; mangueira de retorno do diesel.
- Variações de escrita: mangera de combustível; mangueira de conbustível.

**Tampa do tanque** (`itm_tampa_tanque`)

- Em página aberta: Tampa do tanque [F9]; tampa do bocal [F10]; tampa do bocal de abastecimento [F10].
- Uso corrente, sem página conferida: tampa de combustível; tampa do tanque com chave.
- Variações de escrita: tanpa do tanque; tampa do tanki.

**Regulador de pressão de combustível** (`itm_regulador_pressao_combustivel`)

- Em página aberta: válvula reguladora de pressão [F15, F16].
- Uso corrente, sem página conferida: Regulador de pressão de combustível; regulador de pressão; regulador da flauta; válvula reguladora do rail.
- Variações de escrita: regulador de preção de combustível; regulador de pressão de conbustível.

**Limpeza do tanque** (`itm_limpeza_tanque`)

- Em página aberta: Limpeza do tanque [F12, F13, F14]; limpeza do tanque de combustível [F12, F13].
- Uso corrente, sem página conferida: lavagem do tanque; drenar o tanque; tanque sujo.
- Variações de escrita: limpesa do tanque; limpeza do tanki.

**Galão de combustível** (`itm_galao_combustivel`)

- Uso corrente, sem página conferida: Galão de combustível; galão de reserva; jerrican; galão de diesel; bombona de combustível; galão metálico; camburão.
- Variações de escrita: galam de combustível; jerican.

**Protetor de tanque** (`itm_protetor_tanque`)

- Em página aberta: Protetor de tanque [F14, F25]; protetor do tanque de combustível [F25].
- Uso corrente, sem página conferida: chapa do tanque; proteção do tanque; skid do tanque.
- Variações de escrita: protetor de tanki; protetô de tanque.

**Flauta de injeção** (`itm_flauta_injecao`)

- Em página aberta: tubo distribuidor [F11]; rail [F15, F16]; common rail [F6, F7, F15, F16, F20, F21, F22, F26].
- Uso corrente, sem página conferida: Flauta de injeção; galeria de combustível; flauta dos bicos.
- Variações de escrita: frauta de injeção; flauta de injessão.

**Sensor de pressão do rail** (`itm_sensor_pressao_rail`)

- Em página aberta: sensor de pressão do combustível [F15].
- Uso corrente, sem página conferida: Sensor de pressão do rail; sensor da flauta; sensor de alta pressão; sensor do common rail.
- Variações de escrita: sensor de preção do rail; sençor de pressão do rail.

**Válvula do cânister** (`itm_valvula_canister`)

- Em página aberta: Válvula do cânister [F17]; cânister [F17]; válvula de purga [F17].
- Uso corrente, sem página conferida: filtro de carvão ativado; solenoide do cânister.
- Variações de escrita: canistre; válvula do kanister.

**Aditivo de combustível** (`itm_aditivo_combustivel`)

- Em página aberta: Aditivo de combustível [F8].
- Uso corrente, sem página conferida: aditivo para diesel; aditivo de tanque; limpa bicos; aditivo para gasolina; bactericida para diesel.
- Variações de escrita: aditivo de conbustível; adtivo de combustível.

**Drenagem do filtro separador** (`itm_drenagem_filtro`)

- Uso corrente, sem página conferida: Drenagem do filtro separador; drenar o filtro de diesel; drenar a água do diesel; sangria do filtro de combustível; tirar a água do filtro; purgar o filtro.
- Variações de escrita: drenajem do filtro separador; drenagem do filtro separado.

**Bomba de transferência de combustível** (`itm_bomba_transferencia`)

- Uso corrente, sem página conferida: Bomba de transferência de combustível; bomba de transferência; bomba de abastecimento; bomba de trasfega; bomba do tanque auxiliar.
- Variações de escrita: bomba de tranferência; bonba de transferência.

**Pescador de combustível** (`itm_pescador_combustivel`)

- Em página aberta: Pescador de combustível [F14].
- Uso corrente, sem página conferida: pescador do tanque; tubo pescador; pré-filtro do pescador; tela da bomba de combustível.
- Variações de escrita: pescador de conbustível; pescado de combustível.

**Filtro de combustível** (`itm_filtro_combustivel`), sinônimos acrescentados

- Em página aberta: troca do filtro de combustível [F2, F4].
- Uso corrente, sem página conferida: filtro do diesel entupido.

**Bico injetor** (`itm_bico_injetor`), sinônimos acrescentados

- Em página aberta: bico injetor diesel [F23].
- Uso corrente, sem página conferida: teste de bicos; bico piezoelétrico.

### Intervalos

Intervalo genérico só entra com fonte (BAS-02). Cada linha abaixo vem de uma página aberta e lida em 01/12/2026, com o trecho que sustenta o número. Vale uma página por linha, sem misturar números de páginas diferentes. Quando a página dá uma faixa, entrou o menor valor, e a faixa inteira fica anotada aqui. Nenhuma linha depende de modelo de veículo, e o manual do veículo sempre manda. O campo `approved_by` ficou vazio em todas as linhas: é do responsável. O critério completo e o fator de uso severo estão em `estrutura.md`.

2 linhas em `intervals.json` para itens deste sistema. Os outros itens ficam sem intervalo.

**Filtro de combustível** (`itm_filtro_combustivel`): 10.000 km

- Página: [Saiba tudo sobre os filtros automotivos (Tecfil)](https://tecfil.com.br/saiba-tudo-sobre-os-filtros-automotivos).
- Trecho lido: "A troca do componente deve ser feita entre 10 mil e 15 mil quilômetros rodados, segundo orientações da montadora."
- Faixa na página: 10 mil a 15 mil km.
- Outras páginas lidas sobre o tema: [Oficina Brasil (revista técnica do setor)](https://oficinabrasil.com.br/noticia/motor/manutencao-de-filtro-de-combustivel-guia-tecnico-para-motores-flex-e-diesel): 10.000 a 15.000 km; [Filtrosul (fabricante de filtros)](https://filtrosul.com.br/quando-trocar-o-filtro-de-combustivel-entenda-os-sinais/): 10.000 a 20.000 km.

**Filtro separador de água** (`itm_filtro_separador`): 25.000 km

- Página: [Filtro separador de água prolonga o tempo de vida dos componentes da injeção diesel (Oficina Brasil)](https://oficinabrasil.com.br/noticia/reparador-diesel/filtro-separador-de-agua-prolonga-o-tempo-de-vida-dos-componentes-da-injecao-diesel).
- Trecho lido: "O período de troca deste filtro geralmente se dá a cada vinte e cinco mil quilômetros rodados, porém essa é só uma média"
- Observação: A página fala do filtro separador de água dos motores a diesel.
- Outras páginas lidas sobre o tema: [Oficina Brasil (revista técnica do setor)](https://oficinabrasil.com.br/noticia/motor/manutencao-de-filtro-de-combustivel-guia-tecnico-para-motores-flex-e-diesel): semanalmente (drenagem); [Tecfil (fabricante de filtros)](https://tecfil.com.br/saiba-tudo-sobre-os-filtros-automotivos): 25 mil quilômetros (filtro separador); [Filtrosul (fabricante de filtros)](https://filtrosul.com.br/quando-trocar-o-filtro-de-combustivel-entenda-os-sinais/): 10.000 a 15.000 km (filtro de combustível diesel).

#### Temas procurados que ficaram sem linha

- Bico injetor (`itm_bico_injetor`): as páginas falam de limpeza, não de troca, e divergem; duas das três vêm de fabricante de aditivo ([Portal Petrus (com gerente de fabricante de aditivos)](https://portalpetrus.com.br/2026/08/residuos-na-injecao-podem-aumentar-o-consumo-de-combustivel), [Blog Bardahl, blog de fabricante de aditivos](https://blog.bardahl.com.br/mix-de-aditivos-para-oficina-mecanica)), e a terceira diz que não existe regra fixa ([Oficina Brasil (revista técnica do setor)](https://oficinabrasil.com.br/noticia/motor/como-limpar-corretamente-os-bicos-injetores-do-motor)).
- Drenagem do filtro separador (`itm_drenagem_filtro`): a página lida pede drenagem semanal ([Oficina Brasil (revista técnica do setor)](https://oficinabrasil.com.br/noticia/motor/manutencao-de-filtro-de-combustivel-guia-tecnico-para-motores-flex-e-diesel)), e o arquivo só aceita meses inteiros.
- Aditivo de combustível (`itm_aditivo_combustivel`): nenhuma página foi procurada; um prazo aqui seria recomendação de produto.

Para os itens que não aparecem acima não foi procurado intervalo: são peças trocadas quando gastam ou quebram, ou serviços feitos quando há necessidade. Sem fonte, o campo fica vazio (BAS-02).

### Inspeções antes da viagem

Cada tipo de ficha tem uma inspeção padrão, que vale para todo item sem linha própria. Inspeção específica só entra com fonte (BAS-04): a página sustenta o que conferir, e o momento de conferir vem do checklist. Os textos estão em `packages/texts/baseline.json`, sem número, sem marca e sem especificação: texto neutro nas linhas de segurança, voz do carro nas outras.

1 linha específica em `inspections.json` para itens deste sistema, com 1 texto.

**`inspection.item.galao_combustivel`**: Galão de combustível (`itm_galao_combustivel`)

- Texto: "Confere o corpo, as emendas, a tampa e a vedação do galão antes de usar."
- Segurança: não.
- Página: [Wavian Jerry Can FAQs: Use, Care, Storage & Parts](https://wavian.com/pages/faq), Wavian USA (fabricante de galões, página em inglês).
- Trecho lido: "Inspect the body, seams, closure and gaskets before use, and replace damaged sealing parts rather than relying on age alone."
- Outras páginas lidas sobre o mesmo ponto: https://autopapo.com.br/noticia/transportar-guardar-galao-de-gasolina-cuidado

Este sistema tem 4 itens em ficha de acessório. 1 tem inspeção própria; os outros 3 usam a inspeção padrão da ficha.

Foi procurada página para Tanque suplementar (`itm_tanque_suplementar`), sem achar uma que servisse pelo critério de fonte. Fica na inspeção padrão da ficha.

### Inspeções de saída por terreno

1 linha de `terrains.json` aponta para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Poeira** (`ter_poeira`), Sistema de combustível (`cmp_combustivel`): `inspection.terrain.poeira_filtro_combustivel`

- Texto: "Confere o estado do meu filtro de combustível."
- Segurança: não.
- Página: [Seu 4x4 está pronto para encarar a para a próxima trilha?](https://militecbrasil.com.br/blog/4x4-encarar-proxima-trilha), Militec Brasil (blog de marca de aditivo).
- Ressalva sobre a página: fonte limítrofe: blog de marca; a página cita o próprio produto em outras frases, que não foram usadas.
- Trecho lido: "Filtros: verifique o estado dos filtros de ar e combustível. A poeira da trilha é implacável."

### Inspeções de volta por ocorrência

1 linha de `occurrences.json` aponta para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Impacto por baixo** (`occ_impacto_por_baixo`), Sistema de combustível (`cmp_combustivel`): `inspection.post_trip.impacto_tanque`

- Texto: "Bati por baixo: repara se tem cheiro forte de combustível ou vazamento. É sinal de avaria no meu tanque."
- Segurança: não.
- Página: [De olho na parte debaixo](https://www.gazetadopovo.com.br/automoveis/de-olho-na-parte-debaixo-apj2p9rglu61k9zmjoxhqaqmm/), Gazeta do Povo (imprensa).
- Ressalva sobre a página: página de 2007.
- Trecho lido: "Existem, inclusive, alguns sinais que podem revelar uma avaria nessa peça, como um cheiro forte de combustível ou vazamento."
- Outras páginas lidas sobre o mesmo ponto: https://vrum.com.br/noticias/carro-vazando-fluidos

### Intervalos e inspeções com segurança

Nenhum intervalo e nenhuma inspeção deste sistema trata de tema de segurança.

### O que ficou de fora

- Capacidade de tanque e pressão de linha: dependem do veículo (BAS-03).
- Regra legal sobre transporte de combustível em galão: não é conteúdo do dicionário.

### Pontos para a revisão do responsável

- "Jerrican" e "camburão" apontam para o galão de combustível. "Suporte de jerrican" aponta para o suporte de galão, no camping embarcado.
- "Rail" e "common rail" apontam para a flauta de injeção; "cânister", sozinho, para a válvula do cânister.
- "Aditivo de combustível" entra na ficha de fluido. "Limpa bicos" e "bactericida para diesel" são sinônimos de busca; o app não recomenda aditivo.
- "Tanque", sozinho, aponta para o tanque de combustível.
- O filtro de combustível entrou pelo menor valor da faixa (10 mil a 15 mil km).
