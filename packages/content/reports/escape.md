# Baseline, sistema: escape

Levantamento da baseline (BAS-01) em duas levas, as duas feitas em 01/12/2026. A primeira (tarefa C2a) trouxe uma amostra de itens com sinônimos. A segunda (tarefa C2b) completa o sistema. A primeira leva está aqui como foi entregue; o que veio depois dela está na segunda.

## Resumo do sistema

19 itens e 125 sinônimos: 5 itens da primeira leva e 14 da segunda. Média de 6,6 sinônimos por item; o item com menos sinônimos tem 4.

Componentes do sistema em `components.json`: Escapamento (`cmp_escape`).

Nenhum item deste sistema leva a marcação de segurança.

Na segunda leva entraram também, para os itens e componentes deste sistema: 0 intervalos com fonte, 0 inspeções específicas antes da viagem, 0 inspeções de saída por terreno e 1 inspeção de volta por ocorrência. A página e o trecho lido de cada linha estão na segunda leva.

## Primeira leva (C2a)

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

### O que foi coberto

5 itens e 28 sinônimos.

Componentes do sistema em `components.json`: Escapamento (`cmp_escape`).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_escapamento` | Escapamento | peça de desgaste (`wear_part`) | Escapamento (`cmp_escape`) | - | 7 |
| `itm_silencioso` | Silencioso | peça de desgaste (`wear_part`) | Escapamento (`cmp_escape`) | - | 7 |
| `itm_catalisador` | Catalisador | peça de desgaste (`wear_part`) | Escapamento (`cmp_escape`) | - | 4 |
| `itm_coletor_escape` | Coletor de escape | peça de desgaste (`wear_part`) | Escapamento (`cmp_escape`) | - | 4 |
| `itm_filtro_particulas` | Filtro de partículas | peça de desgaste (`wear_part`) | Escapamento (`cmp_escape`) | - | 6 |

A amostra cobre o escapamento, o silencioso, o catalisador, o coletor e o filtro de partículas.

### Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

### Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | Portal São Francisco | Escapamento, Sistema, Carro, Veículo, Função Escapamento | https://www.portalsaofrancisco.com.br/mecanica/escapamento |
| F2 | AutoPapo | Manutenção de carro: veja 5 itens normalmente esquecidos | https://autopapo.com.br/noticia/5-itens-manutencao-carro-esquecidos/ |
| F3 | Cummins (página de fabricante) | DPF | https://www.cummins.com/pt-br/parts/why-buy-genuine/diesel-particulate-filters |

A página de fabricante foi usada só para conferir os termos "DPF" e "filtro de partículas diesel".

### Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 15 de 26 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Escapamento** (`itm_escapamento`)

- Em página aberta: Escapamento [F1]; escape [F1]; cano de descarga [F1]; descarga [F1].
- Uso corrente, sem página conferida: cano de escape; escapamento completo.
- Variações de escrita: escapameto; iscapamento.

**Silencioso** (`itm_silencioso`)

- Em página aberta: Silencioso [F1]; abafador [F1]; silenciador [F1]; silencioso traseiro [F1]; silencioso intermediário [F1].
- Uso corrente, sem página conferida: panela do escapamento.
- Variações de escrita: silensioso; cilencioso.

**Catalisador** (`itm_catalisador`)

- Em página aberta: Catalisador [F1].
- Uso corrente, sem página conferida: conversor catalítico; catalisador do escapamento; catalítico.
- Variações de escrita: catalizador.

**Coletor de escape** (`itm_coletor_escape`)

- Em página aberta: Coletor de escape [F1]; coletor de escapamento [F1].
- Uso corrente, sem página conferida: coletor de descarga; coletor de exaustão.
- Variações de escrita: coletor de iscape.

**Filtro de partículas** (`itm_filtro_particulas`)

- Em página aberta: Filtro de partículas [F2, F3]; DPF (abreviação) [F3]; filtro de partículas diesel [F3].
- Uso corrente, sem página conferida: FAP (abreviação); filtro DPF; filtro de fuligem.
- Variações de escrita: filtro de partícolas.

### O que ficou de fora

- Qualquer regra de regeneração do filtro de partículas: depende do veículo.

### Pontos para a revisão do responsável

- "Descarga", sozinho, aponta para o escapamento; "abafador" e "silenciador", para o silencioso.
- "DPF" e "FAP" entram como abreviações do filtro de partículas.

A lista do que ficava para a segunda leva saiu deste relatório: o que foi levantado está abaixo, e o que continuou de fora está em "O que ficou de fora".

## Segunda leva (C2b)

### Itens novos

14 itens novos, com 92 sinônimos.

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_sonda_lambda` | Sonda lambda | peça de desgaste (`wear_part`) | Escapamento (`cmp_escape`) | - | 7 |
| `itm_ponteira_escapamento` | Ponteira de escapamento | acessório (`accessory`) | Escapamento (`cmp_escape`) | - | 6 |
| `itm_flexivel_escapamento` | Flexível do escapamento | peça de desgaste (`wear_part`) | Escapamento (`cmp_escape`) | - | 6 |
| `itm_junta_coletor_escape` | Junta do coletor de escape | peça de desgaste (`wear_part`) | Escapamento (`cmp_escape`) | - | 7 |
| `itm_coxim_escapamento` | Coxim do escapamento | peça de desgaste (`wear_part`) | Escapamento (`cmp_escape`) | - | 6 |
| `itm_arla` | Arla 32 | fluido (`fluid`) | Escapamento (`cmp_escape`) | - | 7 |
| `itm_sistema_scr` | Sistema de redução catalítica | peça de desgaste (`wear_part`) | Escapamento (`cmp_escape`) | - | 8 |
| `itm_sensor_nox` | Sensor de NOx | peça de desgaste (`wear_part`) | Escapamento (`cmp_escape`) | - | 6 |
| `itm_sensor_temperatura_escape` | Sensor de temperatura dos gases de escape | peça de desgaste (`wear_part`) | Escapamento (`cmp_escape`) | - | 6 |
| `itm_sensor_pressao_dpf` | Sensor de pressão diferencial do DPF | peça de desgaste (`wear_part`) | Escapamento (`cmp_escape`) | - | 6 |
| `itm_regeneracao_dpf` | Regeneração do filtro de partículas | serviço (`service`) | Escapamento (`cmp_escape`) | - | 7 |
| `itm_escapamento_esportivo` | Escapamento esportivo | acessório (`accessory`) | Escapamento (`cmp_escape`) | - | 7 |
| `itm_abracadeira_escapamento` | Abraçadeira do escapamento | peça de desgaste (`wear_part`) | Escapamento (`cmp_escape`) | - | 6 |
| `itm_protetor_termico` | Protetor térmico | peça de desgaste (`wear_part`) | Escapamento (`cmp_escape`) | - | 7 |

### Sinônimos acrescentados a itens da primeira leva

5 sinônimos acrescentados a 2 itens. Nenhum sinônimo da primeira leva foi tirado ou mudado.

| Código | Nome | Antes | Acrescentados | Agora |
| --- | --- | --- | --- | --- |
| `itm_escapamento` | Escapamento | 7 | 3 | 10 |
| `itm_filtro_particulas` | Filtro de partículas | 6 | 2 | 8 |

### Linhas novas com segurança

Nenhuma linha nova deste sistema leva segurança.

### Fontes da segunda leva

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou em nome, sinônimo ou regra. As páginas da primeira leva mantêm o número que tinham; as novas seguem a contagem. Das 15 páginas novas, 1 é tópico de fórum do nicho (BAS-07). Título de tópico de fórum ou de matéria pode citar modelo de veículo: é só a citação da fonte.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F4 | Fórum 4x4 Brasil | Retifica Motor Ranger 2.8 Diesel Power Stroker - Página 6 | https://www.4x4brasil.com.br/forum/ford/58905-retifica-motor-ranger-2-8-diesel-power-stroker-6.html |
| F5 | Pergunte ao Mecânico | Junta do carter vazando óleo: causas e soluções | https://pergunteaomecanico.com.br/junta-carter-vazando-oleo |
| F6 | Carros Tech | Para que serve a vela do carro: função, componentes e código | https://carrostech.com.br/para-que-serve-a-vela-do-carro |
| F7 | Consulta de Placa | Direção hidráulica ou elétrica: como funciona cada uma e o que falha (2026) - Guia Completo - Consulta de Placa | https://consultadeplaca.net/blog/direcao-hidraulica-ou-eletrica |
| F8 | Revista O Mecânico | Líquido de arrefecimento: Troca correta está nos detalhes | https://omecanico.com.br/troca-correta-esta-nos-detalhes/ |
| F9 | Oficina Brasil | Desenvolvimento e aplicação do sistema de injeção eletrônica nos motores do ciclo OTTO | https://oficinabrasil.com.br/noticia/consultor-ob/desenvolvimento-e-aplicacao-do-sistema-de-injecao-eletronica-nos-motores-do-ciclo-otto |
| F10 | Revista O Mecânico | Mecânico Pro: Sistemas diesel Euro 6 | https://omecanico.com.br/mecanico-pro-sistemas-diesel-euro-6/ |
| F11 | Revista O Mecânico | Pós-Tratamento: Preventiva do sistema Denoxtronic 2.0 | https://omecanico.com.br/preventiva-do-sistema-denoxtronic-2-0/ |
| F12 | Oficina Brasil | Regeneração do filtro DPF do motor 2.0 TDI da Picape Amarok | https://oficinabrasil.com.br/noticia/volkswagen/Regeneracao-do-filtro-DPF-do-motor-20-TDI-da-Picape-Amarok- |
| F13 | Revista O Mecânico | Como funciona o filtro de partículas em veículos com motor a diesel | https://omecanico.com.br/como-funciona-o-filtro-de-particulas-dpf-motores-a-diesel/ |
| F14 | Oficina Brasil | Ford Ranger equipada com motor 3.2 Duratorq de 5 cilindros injeta diesel no escapamento | https://oficinabrasil.com.br/noticia/reparador-diesel/ford-ranger-equipada-com-motor-3-2-duratorq-de-5-cilindros-injeta-diesel-no-escapamento |
| F15 | Oficina Brasil | Sensor de Oxigênio, a mais “conhecida” sonda lambda: as dúvidas continuam - Parte 1 | https://oficinabrasil.com.br/noticia/motos-e-servicos/sensor-de-oxigenio-a-mais-conhecida-sonda-lambda-as-duvidas-continuam-parte-1 |
| F16 | Doutor Multas | 20 Coisas Que Você Simplesmente PRECISA Saber Sobre Escapamentos | https://doutormultas.com.br/?p=15872 |
| F17 | Autopapo | Modificações em carros: o que é permitido (ou não) pela lei | https://autopapo.com.br/noticia/carros-modificados-o-que-a-lei-permite/ |
| F18 | Portal do Trânsito | Escapamento furado pode provocar falhas e aumento no consumo | https://www.portaldotransito.com.br/noticias/escapamento-furado-pode-provocar-falhas-e-aumento-no-consumo/ |

### Termos e de onde vieram

O método é o da primeira leva: cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app. Termo de mais de uma palavra foi procurado em todas as páginas lidas; termo de uma palavra só, apenas nas páginas do próprio sistema. Os achados de uma palavra só e os achados em página de outro sistema foram lidos um a um, e o que aparecia com outro sentido, em menu de site ou em anúncio foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Nesta leva, 25 de 83 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta. Os outros 58 são uso corrente.

**Sonda lambda** (`itm_sonda_lambda`)

- Em página aberta: Sonda lambda [F6, F8, F9, F11, F12, F15, F16]; sensor de oxigênio [F9, F15]; sensor lambda [F15]; sensor O2 [F15].
- Uso corrente, sem página conferida: sonda lambda pré-catalisador; sonda pós-catalisador.
- Variações de escrita: sonda lanbda; sonda lâmbida.

**Ponteira de escapamento** (`itm_ponteira_escapamento`)

- Em página aberta: Ponteira de escapamento [F1]; ponteira [F1].
- Uso corrente, sem página conferida: ponteira esportiva; ponteira cromada; ponteira dupla.
- Variações de escrita: ponteira de escapameto; pontera de escapamento.

**Flexível do escapamento** (`itm_flexivel_escapamento`)

- Em página aberta: Flexível do escapamento [F14].
- Uso corrente, sem página conferida: malha do escapamento; flexível de escape; tubo flexível do escapamento; sanfona do escapamento.
- Variações de escrita: flexível do escapameto; frexível do escapamento.

**Junta do coletor de escape** (`itm_junta_coletor_escape`)

- Em página aberta: Junta do coletor de escape [F5].
- Uso corrente, sem página conferida: junta do escapamento; junta do coletor de escapamento; junta da descarga; anel do escapamento; junta do tubo de escape.
- Variações de escrita: junta do coletor de escapi; junta do coleto de escape.

**Coxim do escapamento** (`itm_coxim_escapamento`)

- Uso corrente, sem página conferida: Coxim do escapamento; borracha do escapamento; suporte do escapamento; coxim do silencioso; borrachão do escapamento.
- Variações de escrita: cochim do escapamento; coxin do escapamento.

**Arla 32** (`itm_arla`)

- Em página aberta: Arla 32 [F7, F10, F11, F13]; Arla [F10, F11, F13]; agente redutor líquido automotivo [F10].
- Uso corrente, sem página conferida: reagente do escapamento; ureia automotiva; reabastecer o Arla.
- Variações de escrita: alra 32; harla.

**Sistema de redução catalítica** (`itm_sistema_scr`)

- Em página aberta: Sistema de redução catalítica [F11]; SCR (abreviação) [F10, F11, F14]; catalisador SCR [F10, F11].
- Uso corrente, sem página conferida: bomba de Arla; bico dosador de Arla; sensor de Arla; módulo de Arla.
- Variações de escrita: sistema de redussão catalítica; sistema de redução catalítika.

**Sensor de NOx** (`itm_sensor_nox`)

- Em página aberta: Sensor de NOx [F10, F11].
- Uso corrente, sem página conferida: sonda NOx; sensor de óxido de nitrogênio; sensor de NOx do escapamento; sensor de emissões.
- Variações de escrita: sensor de noxi; sençor de NOx.

**Sensor de temperatura dos gases de escape** (`itm_sensor_temperatura_escape`)

- Em página aberta: Sensor de temperatura dos gases de escape [F12, F14]; sensor EGT [F14].
- Uso corrente, sem página conferida: sensor de temperatura do escapamento; sensor de temperatura do DPF; pirômetro.
- Variações de escrita: sensor de tenperatura dos gases de escape; sensor de temperatura dos gazes de escape.

**Sensor de pressão diferencial do DPF** (`itm_sensor_pressao_dpf`)

- Em página aberta: Sensor de pressão diferencial do DPF [F14]; sensor de pressão do DPF [F14].
- Uso corrente, sem página conferida: sensor diferencial do filtro de partículas; sensor de contrapressão; sensor de pressão do escapamento.
- Variações de escrita: sensor de preção do DPF; sensor de pressão diferencial do DFP.

**Regeneração do filtro de partículas** (`itm_regeneracao_dpf`)

- Em página aberta: Regeneração do filtro de partículas [F12, F13]; regeneração do DPF [F14]; regeneração forçada [F10, F12, F13].
- Uso corrente, sem página conferida: limpeza do DPF; regenerar o DPF; limpeza do filtro de partículas.
- Variações de escrita: regenerassão do DPF; regeneração do DFP.

**Escapamento esportivo** (`itm_escapamento_esportivo`)

- Em página aberta: Escapamento esportivo [F15, F16, F17]; escape esportivo [F17].
- Uso corrente, sem página conferida: escapamento em inox; escapamento direto; escape dimensionado; escapamento dimensionado.
- Variações de escrita: escapamento esportivu; escapameto esportivo.

**Abraçadeira do escapamento** (`itm_abracadeira_escapamento`)

- Uso corrente, sem página conferida: Abraçadeira do escapamento; abraçadeira de escape; braçadeira do escapamento; cinta do escapamento; abraçadeira do silencioso.
- Variações de escrita: abrassadeira do escapamento; abraçadera do escapamento.

**Protetor térmico** (`itm_protetor_termico`)

- Uso corrente, sem página conferida: Protetor térmico; manta térmica do escapamento; defletor de calor; chapa defletora; manta térmica; protetor de calor do escapamento.
- Variações de escrita: protetor termiko; protetô térmico.

**Escapamento** (`itm_escapamento`), sinônimos acrescentados

- Em página aberta: escapamento furado [F4, F18].
- Uso corrente, sem página conferida: troca do escapamento; escapamento solto.

**Filtro de partículas** (`itm_filtro_particulas`), sinônimos acrescentados

- Uso corrente, sem página conferida: DPF entupido; filtro de partículas entupido.

### Intervalos

Intervalo genérico só entra com fonte (BAS-02). Cada linha abaixo vem de uma página aberta e lida em 01/12/2026, com o trecho que sustenta o número. Vale uma página por linha, sem misturar números de páginas diferentes. Quando a página dá uma faixa, entrou o menor valor, e a faixa inteira fica anotada aqui. Nenhuma linha depende de modelo de veículo, e o manual do veículo sempre manda. O campo `approved_by` ficou vazio em todas as linhas: é do responsável. O critério completo e o fator de uso severo estão em `estrutura.md`.

Nenhuma linha de `intervals.json` é de item deste sistema.

#### Temas procurados que ficaram sem linha

- Filtro de partículas (`itm_filtro_particulas`): as páginas divergem e nenhuma dá um prazo geral: limpeza a cada 100.000 km em página de Portugal ([Galp - Portal Estrada, portal de empresa de combustíveis (página em português de Portugal)](https://www.galp.com/pt/pt/particulares/estrada/blog/detalhe/filtro-de-particulas-para-que-serve-sinais-de-entupimento-e-como-limpar)) e substituição entre 80.000 e 200.000 km "conforme o veículo" ([Oficina Brasil (revista técnica do setor)](https://oficinabrasil.com.br/noticia/reparador-diesel/filtro-de-material-particulado-diesel-ou-dpf-quatro-razoes-para-mante-lo-no-sistema)).
- Arla 32 (`itm_arla`): as páginas dão o prazo de validade do produto guardado, que depende da temperatura ([CETESB (agência ambiental de São Paulo)](https://www.cetesb.sp.gov.br/cetesb/transparencia/multas_ambientais/arla_32), [Bioarla, fabricante de Arla](https://bioarla.com.br/arla-32-bioarla), [Usiquímica, fabricante de Arla](https://usiquimica.com.br/o-que-voce-deve-saber-sobre-o-arla-32-e-as-razoes-para-conhece-lo/), [Olhar Digital](https://olhardigital.com.br/2024/03/18/carros-e-tecnologia/arla-32-o-que-e-e-para-que-serve-no-combustivel)). Não é intervalo de manutenção.

### Inspeções antes da viagem

Cada tipo de ficha tem uma inspeção padrão, que vale para todo item sem linha própria. Inspeção específica só entra com fonte (BAS-04): a página sustenta o que conferir, e o momento de conferir vem do checklist. Os textos estão em `packages/texts/baseline.json`, sem número, sem marca e sem especificação: texto neutro nas linhas de segurança, voz do carro nas outras.

Este sistema tem 2 itens em ficha de acessório. Nenhum tem inspeção própria: todos usam a inspeção padrão da ficha.

### Inspeções de saída por terreno

Nenhum terreno aponta para componente deste sistema.

### Inspeções de volta por ocorrência

1 linha de `occurrences.json` aponta para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Impacto por baixo** (`occ_impacto_por_baixo`), Escapamento (`cmp_escape`): `inspection.post_trip.impacto_escape`

- Texto: "Bati por baixo: confere se meu escapamento ou o catalisador ficaram amassados ou quebrados."
- Segurança: não.
- Página: [De olho na parte debaixo](https://www.gazetadopovo.com.br/automoveis/de-olho-na-parte-debaixo-apj2p9rglu61k9zmjoxhqaqmm/), Gazeta do Povo (imprensa).
- Ressalva sobre a página: página de 2007.
- Trechos lidos: "Valetas, lombadas, pedras e buracos são inimigos de itens como tanque, cárter do motor, caixa de câmbio, catalisador e escapamento." / "Quando a peça é amassada ou quebrada, deve ser trocada"

### Intervalos e inspeções com segurança

Nenhum intervalo e nenhuma inspeção deste sistema trata de tema de segurança.

### O que ficou de fora

- Regra de regeneração do filtro de partículas e consumo de reagente: dependem do veículo.
- Remoção de catalisador, de filtro de partículas ou de sistema de reagente: não entra como item nem como sinônimo.

### Pontos para a revisão do responsável

- "Arla 32" é o nome do item. É a designação do reagente na norma brasileira, e não marca; o número faz parte do nome. Vale conferir.
- "SCR" entra como abreviação do sistema de redução catalítica. "Bomba de Arla", "bico dosador de Arla" e "sensor de Arla" apontam para o sistema inteiro.
- "Escapamento direto" entra como sinônimo do escapamento esportivo, só para a busca; o app não trata de legalidade.
- "Limpeza do DPF" aponta para o serviço de regeneração do filtro de partículas.
