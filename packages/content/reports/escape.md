# Baseline, sistema: escape

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

## O que foi coberto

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

## Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

## Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | Portal São Francisco | Escapamento, Sistema, Carro, Veículo, Função Escapamento | https://www.portalsaofrancisco.com.br/mecanica/escapamento |
| F2 | AutoPapo | Manutenção de carro: veja 5 itens normalmente esquecidos | https://autopapo.com.br/noticia/5-itens-manutencao-carro-esquecidos/ |
| F3 | Cummins (página de fabricante) | DPF | https://www.cummins.com/pt-br/parts/why-buy-genuine/diesel-particulate-filters |

A página de fabricante foi usada só para conferir os termos "DPF" e "filtro de partículas diesel".

## Termos e de onde vieram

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

## O que ficou de fora

- Qualquer regra de regeneração do filtro de partículas: depende do veículo.

## Pontos para a revisão do responsável

- "Descarga", sozinho, aponta para o escapamento; "abafador" e "silenciador", para o silencioso.
- "DPF" e "FAP" entram como abreviações do filtro de partículas.

## O que fica para a C2b

- Itens ainda não levantados: sonda lambda, ponteira, flexível do escapamento, junta do coletor, coxim do escapamento, sistema de redução catalítica com reagente.
- Intervalos com fonte.
