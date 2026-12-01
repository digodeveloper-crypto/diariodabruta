# Baseline, sistema: motor

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

## O que foi coberto

6 itens e 32 sinônimos.

Componentes do sistema em `components.json`: Motor (`cmp_motor`).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_oleo_motor` | Óleo do motor | fluido (`fluid`) | Motor (`cmp_motor`) | - | 5 |
| `itm_filtro_oleo` | Filtro de óleo | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 5 |
| `itm_correia_dentada` | Correia dentada | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 6 |
| `itm_correia_acessorios` | Correia de acessórios | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 6 |
| `itm_tensor_correia` | Tensor da correia | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 5 |
| `itm_vela_ignicao` | Vela de ignição | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 5 |

A amostra cobre a lubrificação (óleo e filtro), o sincronismo (correia dentada e tensor), a correia de acessórios e a vela de ignição. São os itens de troca periódica mais lançados.

## Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

## Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F2 | AutoPapo | Cinco peças que você precisa trocar a cada manutenção do carro | https://autopapo.com.br/noticia/cinco-pecas-trocar-sempre/ |
| F3 | Dana Brasil | Quais são as falhas mais comuns nos veículos Diesel? | https://dana.com.br/dana-informa/quais-sao-as-falhas-mais-comuns-em-veiculos-diesel |
| F4 | Mecânica Online | Manutenção dos filtros é fundamental para o bom funcionamento dos motores diesel | https://mecanicaonline.com.br/2007/08/manutencao-dos-filtros-e-fundamental-para-o-bom-funcionamento-dos-motores-diesel/ |

## Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 6 de 30 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Óleo do motor** (`itm_oleo_motor`)

- Em página aberta: Óleo do motor [F1]; troca de óleo [F1, F2]; óleo lubrificante [F1, F2, F3].
- Uso corrente, sem página conferida: óleo do cárter; lubrificante do motor.
- Variações de escrita: olio do motor.

**Filtro de óleo** (`itm_filtro_oleo`)

- Em página aberta: Filtro de óleo [F1, F2, F4].
- Uso corrente, sem página conferida: filtro de óleo do motor; filtro do lubrificante; elemento do filtro de óleo; filtro de óleo lubrificante.
- Variações de escrita: filtro de olio.

**Correia dentada** (`itm_correia_dentada`)

- Em página aberta: Correia dentada [F1, F2].
- Uso corrente, sem página conferida: correia de distribuição; correia do comando; kit de correia dentada; correia de sincronismo.
- Variações de escrita: correia dentado; corrêa dentada.

**Correia de acessórios** (`itm_correia_acessorios`)

- Em página aberta: correia do alternador [F1].
- Uso corrente, sem página conferida: Correia de acessórios; correia auxiliar; correia de serviço; correia do ar-condicionado; correia estriada.
- Variações de escrita: correia de acesorios.

**Tensor da correia** (`itm_tensor_correia`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Tensor da correia; tensionador; esticador da correia; rolamento tensor; polia tensora.
- Variações de escrita: tencionador.

**Vela de ignição** (`itm_vela_ignicao`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Vela de ignição; jogo de velas; vela do motor; troca de velas.
- Variações de escrita: vela de iguinição; vela de ignissão.

## O que ficou de fora

- Nomes comerciais de perfil de correia: são marcas, e marca não entra como sinônimo.
- Qualquer intervalo de troca de óleo, filtro ou correia: as páginas abertas citam prazos de exemplo, que não são faixa geral com fonte de fabricante de componente. Ficam para a C2b, com fonte anotada.
- Viscosidade e especificação de óleo: são campos que a pessoa preenche; a baseline não sugere valor.

## Pontos para a revisão do responsável

- "Correia de acessórios" reúne a correia do alternador e a do ar-condicionado em um item só. Conferir se é melhor separar.
- "Troca de óleo", sem dizer de onde, aponta para o óleo do motor.
- A vela de ignição e os termos do tensor não aparecem em nenhuma página aberta; são uso corrente.

## O que fica para a C2b

- Itens ainda não levantados: corrente de comando, junta do cabeçote, junta da tampa de válvulas, retentores, coxins do motor, bomba de óleo, vela aquecedora, cabos de vela, bobina, polias.
- Intervalos de troca com fonte (faixa geral publicada por fabricante de componente ou de lubrificante).
- Inspeções específicas do sistema.
