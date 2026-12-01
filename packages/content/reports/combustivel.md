# Baseline, sistema: combustível

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

## O que foi coberto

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

## Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

## Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F2 | AutoPapo | Cinco peças que você precisa trocar a cada manutenção do carro | https://autopapo.com.br/noticia/cinco-pecas-trocar-sempre/ |
| F3 | Mecânica Online | Manutenção dos filtros é fundamental para o bom funcionamento dos motores diesel | https://mecanicaonline.com.br/2007/08/manutencao-dos-filtros-e-fundamental-para-o-bom-funcionamento-dos-motores-diesel/ |
| F4 | AutoPapo | Como evitar que o diesel B15 detone a bomba de alta da picape | https://autopapo.com.br/noticia/problemas-diesel-b15-bomba-de-alta/ |
| F5 | Dana Brasil | Quais são as falhas mais comuns nos veículos Diesel? | https://dana.com.br/dana-informa/quais-sao-as-falhas-mais-comuns-em-veiculos-diesel |

## Termos e de onde vieram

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

## O que ficou de fora

- O nome comercial pelo qual o pré-filtro separador é muito chamado: é marca.
- Pressão de bomba e de bico e intervalo de troca de filtro: sem fonte geral, ficam vazios.

## Pontos para a revisão do responsável

- "Bomba injetora" aponta para a bomba de alta pressão. Em motor diesel mais antigo, é o nome da própria bomba; conferir se merece item próprio.
- "Bico" e "injetor", sozinhos, apontam para o bico injetor.
- A bomba de combustível e os termos "sedimentador" e "pré-filtro" não aparecem em página aberta; são uso corrente.

## O que fica para a C2b

- Itens ainda não levantados: tanque de combustível, tanque suplementar, boia, mangueiras, tampa do tanque, regulador de pressão, limpeza do tanque, galão de combustível, protetor de tanque.
- Intervalos com fonte.
