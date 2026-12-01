# Baseline, sistema: transmissão

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

## O que foi coberto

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

## Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

## Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Manutenção de carro: veja 5 itens normalmente esquecidos | https://autopapo.com.br/noticia/5-itens-manutencao-carro-esquecidos/ |
| F2 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F3 | Revista O Mecânico | Embreagem na medida | https://omecanico.com.br/embreagem-na-medida/ |
| F4 | Dana Brasil | Quais são as falhas mais comuns nos veículos Diesel? | https://dana.com.br/dana-informa/quais-sao-as-falhas-mais-comuns-em-veiculos-diesel |
| F5 | Dana Brasil | Cuidados na lubrificação de cardans: acompanhe o procedimento | https://dana.com.br/dana-informa/cuidados-na-lubrificacao-de-cardans |
| F6 | Oficina Brasil | Lubrificação das cruzetas garante bom funcionamento do eixo cardan do caminhão, ônibus e picape | https://oficinabrasil.com.br/noticia/pitstop/lubrificacao-das-cruzetas-garante-bom-funcionamento-do-eixo-cardan-do-caminhao-onibus-e-picape |

## Termos e de onde vieram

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

## O que ficou de fora

- Um apelido da caixa de transferência que não foi conferido em página nenhuma ("caixinha") ficou fora.
- Capacidade de óleo e intervalo de troca: sem fonte geral, ficam vazios.

## Pontos para a revisão do responsável

- "ATF" entra como abreviação de fluido de câmbio automático. É sigla genérica, não marca.
- A graxa do cardan está na ficha de fluido, que pede viscosidade e especificação como essenciais. Conferir se isso serve para graxa ou se o item deve ir para serviço.
- Os termos do óleo da caixa de transferência ("reduzida", "transfer", "caixa de tração") não aparecem em página aberta; são uso corrente do nicho.

## O que fica para a C2b

- Itens ainda não levantados: atuador e cilindro de embreagem, rolamento de embreagem, volante do motor, retentores do câmbio e da caixa de transferência, coxim do câmbio, trambulador, radiador de óleo do câmbio, rolamento central do cardan.
- Intervalos com fonte.
