# Baseline, sistema: admissão

Levantamento da baseline (BAS-01) em duas levas, as duas feitas em 01/12/2026. A primeira (tarefa C2a) trouxe uma amostra de itens com sinônimos. A segunda (tarefa C2b) completa o sistema. A primeira leva está aqui como foi entregue; o que veio depois dela está na segunda.

## Resumo do sistema

20 itens e 140 sinônimos: 5 itens da primeira leva e 15 da segunda. Média de 7,0 sinônimos por item; o item com menos sinônimos tem 5.

Componentes do sistema em `components.json`: Admissão de ar (`cmp_admissao`), Turbo e intercooler (`cmp_turbo`).

Nenhum item deste sistema leva a marcação de segurança.

Na segunda leva entraram também, para os itens e componentes deste sistema: 1 intervalo com fonte, 1 inspeção específica antes da viagem, 3 inspeções de saída por terreno e 2 inspeções de volta por ocorrência. A página e o trecho lido de cada linha estão na segunda leva.

## Primeira leva (C2a)

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

### O que foi coberto

5 itens e 33 sinônimos.

Componentes do sistema em `components.json`: Admissão de ar (`cmp_admissao`); Turbo e intercooler (`cmp_turbo`, opcional).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_filtro_ar` | Filtro de ar | peça de desgaste (`wear_part`) | Admissão de ar (`cmp_admissao`) | - | 7 |
| `itm_snorkel` | Snorkel | acessório (`accessory`) | Admissão de ar (`cmp_admissao`) | - | 7 |
| `itm_intercooler` | Intercooler | peça de desgaste (`wear_part`) | Turbo e intercooler (`cmp_turbo`) | - | 5 |
| `itm_turbina` | Turbina | peça de desgaste (`wear_part`) | Turbo e intercooler (`cmp_turbo`) | - | 7 |
| `itm_mangueira_intercooler` | Mangueira do intercooler | peça de desgaste (`wear_part`) | Turbo e intercooler (`cmp_turbo`) | - | 7 |

A amostra cobre o filtro de ar, o snorkel, o intercooler, a turbina e a mangueira do intercooler. O componente "Turbo e intercooler" é opcional, porque nem todo motor é turbinado.

### Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

### Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F2 | AutoPapo | Cinco peças que você precisa trocar a cada manutenção do carro | https://autopapo.com.br/noticia/cinco-pecas-trocar-sempre/ |
| F3 | AutoPapo | Manutenção de carro: veja 5 itens normalmente esquecidos | https://autopapo.com.br/noticia/5-itens-manutencao-carro-esquecidos/ |
| F4 | Mecânica Online | Manutenção dos filtros é fundamental para o bom funcionamento dos motores diesel | https://mecanicaonline.com.br/2007/08/manutencao-dos-filtros-e-fundamental-para-o-bom-funcionamento-dos-motores-diesel/ |
| F5 | Dana Brasil | Quais são as falhas mais comuns nos veículos Diesel? | https://dana.com.br/dana-informa/quais-sao-as-falhas-mais-comuns-em-veiculos-diesel |
| F6 | King4x4 (blog de loja) | O que é Overland 4x4? Guia de Equipamentos e Como Começar | https://www.king4x4.com.br/blog/o-que-e-overland-4x4-guia-completo-equipamentos-e-como-comecar |

### Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 6 de 23 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Filtro de ar** (`itm_filtro_ar`)

- Em página aberta: Filtro de ar [F1, F2, F3, F4, F5]; filtro de ar do motor [F2].
- Uso corrente, sem página conferida: elemento filtrante; filtro de ar esportivo; filtro de ar lavável; refil do filtro de ar.
- Variações de escrita: filtro di ar; fitro de ar.

**Snorkel** (`itm_snorkel`)

- Em página aberta: Snorkel [F6].
- Uso corrente, sem página conferida: tomada de ar elevada; snorkel de admissão.
- Variações de escrita: snorkle; snorquel; esnorquel; isnorkel; snorkeu.

**Intercooler** (`itm_intercooler`)

- Em página aberta: Intercooler [F5].
- Uso corrente, sem página conferida: resfriador de ar; radiador do turbo.
- Variações de escrita: intercoler; inter cooler; interculer.

**Turbina** (`itm_turbina`)

- Em página aberta: turbo [F5]; turbocompressor [F5].
- Uso corrente, sem página conferida: Turbina; turbina do motor; reparo da turbina.
- Variações de escrita: turbo compressor; tubina; turbna.

**Mangueira do intercooler** (`itm_mangueira_intercooler`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Mangueira do intercooler; mangote do intercooler; mangueira do turbo; mangote da turbina; mangueira de pressurização; mangote de pressurização.
- Variações de escrita: mangueira do intercoler; mangera do intercooler.

### O que ficou de fora

- Nomes comerciais de mangueira reforçada: são marcas.
- Pressão de turbo: é dado de fábrica do veículo.

### Pontos para a revisão do responsável

- "Turbo", sozinho, aponta para a turbina.
- Os termos da mangueira do intercooler ("mangote", "pressurização") não aparecem em página aberta; são uso corrente.
- O snorkel fica na admissão, e não na carroceria.

A lista do que ficava para a segunda leva saiu deste relatório: o que foi levantado está abaixo, e o que continuou de fora está em "O que ficou de fora".

## Segunda leva (C2b)

### Itens novos

15 itens novos, com 98 sinônimos.

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_corpo_borboleta` | Corpo de borboleta | peça de desgaste (`wear_part`) | Admissão de ar (`cmp_admissao`) | - | 7 |
| `itm_sensor_fluxo_ar` | Sensor de fluxo de ar | peça de desgaste (`wear_part`) | Admissão de ar (`cmp_admissao`) | - | 7 |
| `itm_sensor_pressao_admissao` | Sensor de pressão do coletor | peça de desgaste (`wear_part`) | Admissão de ar (`cmp_admissao`) | - | 6 |
| `itm_sensor_temperatura_ar` | Sensor de temperatura do ar | peça de desgaste (`wear_part`) | Admissão de ar (`cmp_admissao`) | - | 6 |
| `itm_valvula_egr` | Válvula EGR | peça de desgaste (`wear_part`) | Admissão de ar (`cmp_admissao`) | - | 7 |
| `itm_coletor_admissao` | Coletor de admissão | peça de desgaste (`wear_part`) | Admissão de ar (`cmp_admissao`) | - | 6 |
| `itm_pre_filtro_ciclonico` | Pré-filtro ciclônico | acessório (`accessory`) | Admissão de ar (`cmp_admissao`) | - | 7 |
| `itm_caixa_filtro_ar` | Caixa do filtro de ar | peça de desgaste (`wear_part`) | Admissão de ar (`cmp_admissao`) | - | 6 |
| `itm_mangueira_admissao` | Mangueira de admissão | peça de desgaste (`wear_part`) | Admissão de ar (`cmp_admissao`) | - | 7 |
| `itm_catch_can` | Reservatório de óleo do respiro | acessório (`accessory`) | Admissão de ar (`cmp_admissao`) | - | 6 |
| `itm_limpeza_admissao` | Limpeza da admissão | serviço (`service`) | Admissão de ar (`cmp_admissao`) | - | 6 |
| `itm_valvula_alivio_turbo` | Válvula de alívio do turbo | peça de desgaste (`wear_part`) | Turbo e intercooler (`cmp_turbo`) | - | 7 |
| `itm_atuador_turbina` | Atuador da turbina | peça de desgaste (`wear_part`) | Turbo e intercooler (`cmp_turbo`) | - | 7 |
| `itm_manometro_turbo` | Manômetro de pressão do turbo | acessório (`accessory`) | Turbo e intercooler (`cmp_turbo`) | - | 6 |
| `itm_tubo_intercooler` | Tubulação do intercooler | acessório (`accessory`) | Turbo e intercooler (`cmp_turbo`) | - | 7 |

### Sinônimos acrescentados a itens da primeira leva

9 sinônimos acrescentados a 3 itens. Nenhum sinônimo da primeira leva foi tirado ou mudado.

| Código | Nome | Antes | Acrescentados | Agora |
| --- | --- | --- | --- | --- |
| `itm_filtro_ar` | Filtro de ar | 7 | 3 | 10 |
| `itm_snorkel` | Snorkel | 7 | 3 | 10 |
| `itm_turbina` | Turbina | 7 | 3 | 10 |

### Linhas novas com segurança

Nenhuma linha nova deste sistema leva segurança.

### Fontes da segunda leva

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou em nome, sinônimo ou regra. As páginas da primeira leva mantêm o número que tinham; as novas seguem a contagem. Título de tópico de fórum ou de matéria pode citar modelo de veículo: é só a citação da fonte.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F7 | Injesan | Bobina de Ignição: Por Que Esse Componente é Essencial para a Pa... | https://injesan.com.br/blog/blog-p/pecas-motor/bobina-de-ignicao-por-que-esse-componente-e-essencial-para-a-partida-e-o-desempenho-do-motor |
| F8 | Tork One | Piggyback ou Remap? (Explicando Tudo) - Tork One - Soluções em Performance Automotiva | https://torkone.com.br/piggyback-ou-remap |
| F9 | Carros Tech | Para que serve a vela do carro: função, componentes e código | https://carrostech.com.br/para-que-serve-a-vela-do-carro |
| F10 | Revista O Mecânico | Defeitos na válvula do cânister: como identificar | https://omecanico.com.br/defeitos-na-valvula-do-canister-como-identificar/ |
| F11 | Revista O Mecânico | Artigo - A importância da limpeza correta do corpo de borboleta | https://omecanico.com.br/?p=106447 |
| F12 | Oficina Brasil | Desenvolvimento e aplicação do sistema de injeção eletrônica nos motores do ciclo OTTO | https://oficinabrasil.com.br/noticia/consultor-ob/desenvolvimento-e-aplicacao-do-sistema-de-injecao-eletronica-nos-motores-do-ciclo-otto |
| F13 | Oficina Brasil | Afinal de contas, o que faz um sensor MAP e quais os sintomas de defeito? | https://oficinabrasil.com.br/noticia/consultor-ob/afinal-de-contas-o-que-faz-um-sensor-map-e-quais-os-sintomas-de-defeito |
| F14 | Oficina Brasil | Sistema de admissão de ar | https://oficinabrasil.com.br/noticia/materia-exclusiva/sistema-de-admissao-de-ar |
| F15 | Oficina Brasil | Carbonização de motores diesel é um dos motivos comuns da manutenção nas oficinas | https://oficinabrasil.com.br/noticia/reparador-diesel/carbonizacao-de-motores-diesel-e-um-dos-motivos-comuns-da-manutencao-nas-oficinas |
| F16 | AutoPapo | A limpeza do TBI é realmente necessária? | https://autopapo.com.br/blog-do-boris/limpeza-do-tbi-necessaria/ |
| F17 | Oficina Brasil | Turbina com geometria variável (TGV) - conhecendo o sistema de controle para diagnosticar | https://oficinabrasil.com.br/noticia/consultor-ob/turbina-com-geometria-variavel-tgv-conhecendo-o-sistema-de-controle-para-diagnosticar |
| F18 | Revista O Mecânico | Manutenção de motores sobrealimentados (turbo) | https://omecanico.com.br/manutencao-de-motores-sobrealimentados-turbo/ |
| F19 | Oficina Brasil | Regeneração do filtro DPF do motor 2.0 TDI da Picape Amarok | https://oficinabrasil.com.br/noticia/volkswagen/Regeneracao-do-filtro-DPF-do-motor-20-TDI-da-Picape-Amarok- |
| F20 | Revista O Mecânico | Como funciona o filtro de partículas em veículos com motor a diesel | https://omecanico.com.br/como-funciona-o-filtro-de-particulas-dpf-motores-a-diesel/ |
| F21 | Oficina Brasil | Ford Ranger equipada com motor 3.2 Duratorq de 5 cilindros injeta diesel no escapamento | https://oficinabrasil.com.br/noticia/reparador-diesel/ford-ranger-equipada-com-motor-3-2-duratorq-de-5-cilindros-injeta-diesel-no-escapamento |

### Termos e de onde vieram

O método é o da primeira leva: cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app. Termo de mais de uma palavra foi procurado em todas as páginas lidas; termo de uma palavra só, apenas nas páginas do próprio sistema. Os achados de uma palavra só e os achados em página de outro sistema foram lidos um a um, e o que aparecia com outro sentido, em menu de site ou em anúncio foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Nesta leva, 25 de 92 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta. Os outros 67 são uso corrente.

**Corpo de borboleta** (`itm_corpo_borboleta`)

- Em página aberta: Corpo de borboleta [F11, F12, F16, F18]; TBI (abreviação) [F11, F16]; corpo de borboleta eletrônico [F18]; borboleta de aceleração [F11]; limpeza de TBI [F16].
- Uso corrente, sem página conferida: limpeza do corpo de borboleta.
- Variações de escrita: corpo de borbuleta; corpo de borboreta.

**Sensor de fluxo de ar** (`itm_sensor_fluxo_ar`)

- Em página aberta: Sensor de fluxo de ar [F12, F13]; MAF (abreviação) [F12, F13, F14, F17]; sensor MAF [F8, F13, F14].
- Uso corrente, sem página conferida: sensor de massa de ar; medidor de massa de ar; fluxômetro.
- Variações de escrita: sensor de fluxu de ar; sençor de fluxo de ar.

**Sensor de pressão do coletor** (`itm_sensor_pressao_admissao`)

- Em página aberta: Sensor de pressão do coletor [F13, F20]; MAP (abreviação) [F12, F13, F14, F17, F18]; sensor MAP [F12, F13, F19]; sensor de pressão do turbo [F20].
- Uso corrente, sem página conferida: sensor de pressão da admissão.
- Variações de escrita: sensor de preção do coletor; sensor de pressão do coleto.

**Sensor de temperatura do ar** (`itm_sensor_temperatura_ar`)

- Em página aberta: Sensor de temperatura do ar [F12, F17, F21]; sensor de temperatura do ar de admissão [F17].
- Uso corrente, sem página conferida: sensor de temperatura da admissão; sensor IAT; sensor de ar da admissão.
- Variações de escrita: sensor de tenperatura do ar; sençor de temperatura do ar.

**Válvula EGR** (`itm_valvula_egr`)

- Em página aberta: Válvula EGR [F12, F15, F21]; EGR (abreviação) [F12, F15, F17]; resfriador da EGR [F21].
- Uso corrente, sem página conferida: válvula de recirculação dos gases; limpeza da EGR; válvula EGR travada.
- Variações de escrita: válvula EGER; valvla EGR.

**Coletor de admissão** (`itm_coletor_admissao`)

- Em página aberta: Coletor de admissão [F7, F10, F12, F13, F14, F15, F17, F20, F21].
- Uso corrente, sem página conferida: coletor de ar; limpeza do coletor de admissão; junta do coletor de admissão; coletor de admissão carbonizado.
- Variações de escrita: coletor de admição; coleto de admissão.

**Pré-filtro ciclônico** (`itm_pre_filtro_ciclonico`)

- Uso corrente, sem página conferida: Pré-filtro ciclônico; pré-filtro do snorkel; ciclone do snorkel; pré-filtro de ar; cabeça ciclônica; pré-limpador ciclônico.
- Variações de escrita: pré-filtro siclônico; prefiltro ciclonico.

**Caixa do filtro de ar** (`itm_caixa_filtro_ar`)

- Em página aberta: Caixa do filtro de ar [F15].
- Uso corrente, sem página conferida: carcaça do filtro de ar; airbox; caixa de ar; tampa do filtro de ar.
- Variações de escrita: caxa do filtro de ar; caixa do fitro de ar.

**Mangueira de admissão** (`itm_mangueira_admissao`)

- Em página aberta: tubo de admissão [F13].
- Uso corrente, sem página conferida: Mangueira de admissão; mangote do filtro de ar; duto de admissão; mangueira do filtro de ar; mangote de admissão.
- Variações de escrita: mangera de admissão; mangueira de admição.

**Reservatório de óleo do respiro** (`itm_catch_can`)

- Uso corrente, sem página conferida: Reservatório de óleo do respiro; catch can; oil catch can; separador de óleo do respiro; decantador de óleo.
- Variações de escrita: cat can; ketch can.

**Limpeza da admissão** (`itm_limpeza_admissao`)

- Uso corrente, sem página conferida: Limpeza da admissão; limpeza do sistema de admissão; limpeza da borra da admissão; limpeza do coletor; descarbonização da admissão.
- Variações de escrita: limpeza da admição; limpesa da admissão.

**Válvula de alívio do turbo** (`itm_valvula_alivio_turbo`)

- Em página aberta: wastegate [F18]; válvula de alívio [F17, F18].
- Uso corrente, sem página conferida: Válvula de alívio do turbo; válvula de prioridade; blow-off; atuador da wastegate.
- Variações de escrita: válvula de alívio do tubro; westgate.

**Atuador da turbina** (`itm_atuador_turbina`)

- Em página aberta: geometria variável [F17].
- Uso corrente, sem página conferida: Atuador da turbina; atuador de geometria variável; atuador eletrônico da turbina; válvula de controle do turbo; solenoide do turbo.
- Variações de escrita: atuador da tubina; atuado da turbina.

**Manômetro de pressão do turbo** (`itm_manometro_turbo`)

- Uso corrente, sem página conferida: Manômetro de pressão do turbo; manômetro de turbo; relógio de pressão do turbo; manômetro de boost; medidor de pressão do turbo.
- Variações de escrita: manômetro de tubro; manômetro de preção do turbo.

**Tubulação do intercooler** (`itm_tubo_intercooler`)

- Uso corrente, sem página conferida: Tubulação do intercooler; kit de tubos do intercooler; pressurização em alumínio; tubo de pressurização; kit de pressurização; cano do intercooler.
- Variações de escrita: tubulação do intercoler; tubulassão do intercooler.

**Filtro de ar** (`itm_filtro_ar`), sinônimos acrescentados

- Em página aberta: troca do filtro de ar [F14, F16]; filtro de ar sujo [F9].
- Uso corrente, sem página conferida: limpeza do filtro de ar.

**Snorkel** (`itm_snorkel`), sinônimos acrescentados

- Uso corrente, sem página conferida: snorkel de aço; snorkel de plástico; snorkel com pré-filtro.

**Turbina** (`itm_turbina`), sinônimos acrescentados

- Uso corrente, sem página conferida: turbina de geometria variável; turbina maior; turbina assobiando.

### Intervalos

Intervalo genérico só entra com fonte (BAS-02). Cada linha abaixo vem de uma página aberta e lida em 01/12/2026, com o trecho que sustenta o número. Vale uma página por linha, sem misturar números de páginas diferentes. Quando a página dá uma faixa, entrou o menor valor, e a faixa inteira fica anotada aqui. Nenhuma linha depende de modelo de veículo, e o manual do veículo sempre manda. O campo `approved_by` ficou vazio em todas as linhas: é do responsável. O critério completo e o fator de uso severo estão em `estrutura.md`.

1 linha em `intervals.json` para itens deste sistema. Os outros itens ficam sem intervalo.

**Filtro de ar** (`itm_filtro_ar`): 10.000 km ou 12 meses

- Página: [Como saber se é a hora de trocar o filtro de ar? (Tecfil)](https://www.tecfil.com.br/como-saber-se-e-a-hora-de-trocar-o-filtro-de-ar/).
- Trecho lido: "Geralmente, no caso do filtro de ar de motor, a recomendação é que a troca seja feita a cada 10 mil quilômetros rodados, ou também 1 ano de uso (no máximo)."
- Outras páginas lidas sobre o tema: [Valvoline (fabricante de lubrificantes)](https://valvolineglobal.com.br/saiba-qual-a-importancia-de-trocar-o-filtro-de-ar-do-seu-carro): 10 mil quilômetros (via urbana); 5 mil quilômetros (estrada de terra); [Texaco Havoline (blog de fabricante de lubrificantes)](https://blog.texaco.com.br/havoline/filtro-de-ar-do-motor): 10 mil a 20 mil km; um a dois anos.

#### Temas procurados que ficaram sem linha

- Válvula EGR (`itm_valvula_egr`): uma página brasileira fala em análise visual por volta de 60.000 km em vans e utilitários a diesel ([Oficina Brasil (revista técnica do setor)](https://oficinabrasil.com.br/noticia/tecnicas/cuidados-com-a-manutencao-em-sistemas-egr-aplicados-em-vans-e-utilitarios-com-motor-diesel)), uma frase aproximada e de uma família de veículos; a outra é página de produto de limpeza, de Portugal ([No Leaky, fabricante de produto de limpeza (página em português de Portugal)](https://noleaky.com/pt/blog/egr-valve-cleaning-function-and-replacement-guide)).

Para os itens que não aparecem acima não foi procurado intervalo: são peças trocadas quando gastam ou quebram, ou serviços feitos quando há necessidade. Sem fonte, o campo fica vazio (BAS-02).

### Inspeções antes da viagem

Cada tipo de ficha tem uma inspeção padrão, que vale para todo item sem linha própria. Inspeção específica só entra com fonte (BAS-04): a página sustenta o que conferir, e o momento de conferir vem do checklist. Os textos estão em `packages/texts/baseline.json`, sem número, sem marca e sem especificação: texto neutro nas linhas de segurança, voz do carro nas outras.

1 linha específica em `inspections.json` para itens deste sistema, com 1 texto.

**`inspection.item.snorkel`**: Snorkel (`itm_snorkel`)

- Texto: "Snorkel: conferir as vedações e as fixações, e se tem sujeira incrustada."
- Segurança: sim, por fixação (CHK-05).
- Página: [Snorkel não é apenas estético mas também não torna o carro um submarino. Veja a função do acessório em SUVs e picapes](https://clickpetroleoegas.com.br/snorkel-nao-e-estetica-mas-tambem-nao-torna-o-carro-um-submarino-veja-a-funcao-do-acessorio-em-suvs-e-picapes-sima00), Click Petróleo e Gás (portal de notícias).
- Ressalva sobre a página: fonte limítrofe: portal de notícias gerais, não é imprensa automotiva nem fabricante.
- Trecho lido: "E após travessias alagadas ou poeirentas, recomenda-se verificar vedações, fixações e possíveis incrustações para manter o sistema eficiente."
- Outras páginas lidas sobre o mesmo ponto: https://offlimits.com.br/blog/o-que-e-beneficios-snorkel-no-4x4-offroad ; https://lets.com.br/implementos/snorkel
- Observação: A página manda verificar depois de travessia alagada ou poeirenta.

Este sistema tem 5 itens em ficha de acessório. 1 tem inspeção própria; os outros 4 usam a inspeção padrão da ficha.

### Inspeções de saída por terreno

3 linhas de `terrains.json` apontam para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Água** (`ter_agua`), Admissão de ar (`cmp_admissao`): `inspection.terrain.agua_tomada_ar`

- Texto: "Descobre onde fica minha tomada de ar: é por ali que a água pode chegar ao meu motor."
- Segurança: não.
- Página: [4×4 não é submarino](https://autoentusiastas.com.br/2020/03/4x4-nao-e-submarino), Autoentusiastas (imprensa automotiva).
- Trecho lido: "E a primeira coisa é saber EXATAMENTE onde fica a tomada de ar do seu carro."

**Água** (`ter_agua`), Admissão de ar (`cmp_admissao`): `inspection.terrain.agua_profundidade`

- Texto: "Confere no meu manual a profundidade e a velocidade máximas de travessia."
- Segurança: não.
- Página: [4×4 não é submarino](https://autoentusiastas.com.br/2020/03/4x4-nao-e-submarino), Autoentusiastas (imprensa automotiva).
- Trechos lidos: "IMPORTANTE: conheça a recomendação de profundidade máxima do seu veículo." / "E além de conhecer a profundidade, descubra qual a velocidade máxima de travessia recomendada pelo fabricante"
- Observação: A página dá faixas em centímetros e em km/h; nenhum número entrou.

**Poeira** (`ter_poeira`), Admissão de ar (`cmp_admissao`): `inspection.terrain.poeira_filtro_ar`

- Texto: "Confere meu filtro de ar. Na poeira ele entope antes do prazo do manual."
- Segurança: não.
- Página: [Cuidado na estrada de terra? Motor e pulmão](https://autopapo.com.br/blog-do-boris/cuidado-na-estrada-de-terra/), AutoPapo (imprensa automotiva).
- Trechos lidos: "Pois o filtro se impregna com esta poeira e se entope, impedindo a passagem do ar para o interior do motor." / "E o que evita este transtorno e prejuízo é o filtro de ar. Então, esse é um caso típico de se reduzir os períodos recomendados pela fábrica para verificar e/ou trocar este filtro."
- Outras páginas lidas sobre o mesmo ponto: https://militecbrasil.com.br/blog/4x4-encarar-proxima-trilha

### Inspeções de volta por ocorrência

2 linhas de `occurrences.json` apontam para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Travessia de água** (`occ_travessia_agua`), Admissão de ar (`cmp_admissao`): `inspection.post_trip.agua_filtro_ar`

- Texto: "Passei por água: abre a caixa do meu filtro de ar e vê se ele está molhado."
- Segurança: não.
- Página: [4×4 não é submarino](https://autoentusiastas.com.br/2020/03/4x4-nao-e-submarino), Autoentusiastas (imprensa automotiva).
- Trecho lido: "Com o veículo fora do alagado, abra o compartimento do filtro de ar e veja se ele está molhado."
- Outras páginas lidas sobre o mesmo ponto: https://canaltech.com.br/carros/entrou-com-o-carro-na-enchente-veja-o-que-e-preciso-verificar
- Observação: Na página, a frase está no roteiro do que fazer quando o motor apaga dentro da água.

**Areia** (`occ_areia`), Admissão de ar (`cmp_admissao`): `inspection.post_trip.areia_filtro_ar`

- Texto: "Andei na areia: confere meu filtro de ar. Areia que passa por ali prejudica o motor."
- Segurança: não.
- Página: [Carro na praia: 8 dicas para evitar danos causados pela maresia](https://viemar.com/blog/voce-motorista/carro-na-praia-8-dicas-para-evitar-danos-causados-pela-maresia), Viemar (fabricante de autopeças).
- Trecho lido: "Atente ao sistema de filtros. A entrada de areia nos sistemas do veículo, como filtros de ar, pode prejudicar o desempenho do motor e causar danos nos componentes internos."

### Intervalos e inspeções com segurança

Além dos itens novos listados acima, estas linhas tratam de tema de segurança. O agente não aprovou nenhuma: ficam para o responsável aprovar na C5 (BAS-08).

- Inspeção antes da viagem de `itm_snorkel` (Snorkel): `inspection.item.snorkel`.

### O que ficou de fora

- Pressão de turbo e qualquer valor de mapa: dependem do veículo e da preparação (BAS-03).

### Pontos para a revisão do responsável

- O item do "catch can" se chama "Reservatório de óleo do respiro"; "catch can" e "oil catch can" são sinônimos. Vale conferir se o nome em português é o que o dono procura.
- Siglas que entram como abreviação: "TBI" (corpo de borboleta), "MAF" (sensor de fluxo de ar), "MAP" (sensor de pressão do coletor), "EGR" (válvula EGR).
- "Wastegate", "blow-off" e "válvula de prioridade" apontam todos para a válvula de alívio do turbo, embora sejam peças diferentes. Vale decidir se viram itens separados.
- "Limpeza da EGR" e "limpeza do corpo de borboleta" são sinônimos da peça, e não do serviço "Limpeza da admissão".
- A linha do snorkel vem de portal de notícias gerais, não de imprensa automotiva nem de fabricante. Vale conferir a fonte.
