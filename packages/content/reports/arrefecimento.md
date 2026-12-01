# Baseline, sistema: arrefecimento

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

## O que foi coberto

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

## Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

## Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F2 | Oficina Brasil | Parte 1 - Sistema de arrefecimento: funcionamento e componentes | https://oficinabrasil.com.br/noticia/tecnicas/parte-1-sistema-de-arrefecimento-funcionamento-e-componentes |
| F3 | Revista O Mecânico | Para não deixar ferver | https://omecanico.com.br/para-nao-deixar-ferver/ |
| F4 | AutoPapo | Manutenção de carro: veja 5 itens normalmente esquecidos | https://autopapo.com.br/noticia/5-itens-manutencao-carro-esquecidos/ |
| F5 | AutoPapo | Cinco peças que você precisa trocar a cada manutenção do carro | https://autopapo.com.br/noticia/cinco-pecas-trocar-sempre/ |

## Termos e de onde vieram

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

## O que ficou de fora

- Proporção de aditivo e água e intervalo de troca do líquido: as páginas citam valores de exemplo; nenhum foi registrado.

## Pontos para a revisão do responsável

- "Aditivo", sozinho, aponta para o líquido de arrefecimento. Pode confundir com aditivo de combustível; conferir.
- "Água do radiador" aponta para o líquido de arrefecimento.
- "Coolant" entra como termo popular, por ser palavra de embalagem e de vídeo.

## O que fica para a C2b

- Itens ainda não levantados: reservatório de expansão, sensor de temperatura, radiador de óleo, embreagem viscosa, abraçadeiras, limpeza do sistema.
- Intervalos com fonte.
