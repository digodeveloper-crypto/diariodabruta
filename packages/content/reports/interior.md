# Baseline, sistema: interior

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

## O que foi coberto

5 itens e 28 sinônimos.

Componentes do sistema em `components.json`: Interior (`cmp_interior`).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_filtro_cabine` | Filtro de cabine | peça de desgaste (`wear_part`) | Interior (`cmp_interior`) | - | 6 |
| `itm_higienizacao_ar` | Higienização do ar-condicionado | serviço (`service`) | Interior (`cmp_interior`) | - | 5 |
| `itm_tapete` | Tapete | acessório (`accessory`) | Interior (`cmp_interior`) | - | 5 |
| `itm_capa_banco` | Capa de banco | acessório (`accessory`) | Interior (`cmp_interior`) | - | 5 |
| `itm_multimidia` | Central multimídia | elétrica (`electrical`) | Interior (`cmp_interior`) | - | 7 |

A amostra cobre o filtro de cabine, a higienização do ar-condicionado, tapete, capa de banco e a central multimídia.

## Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

## Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F2 | AutoPapo | Cinco peças que você precisa trocar a cada manutenção do carro | https://autopapo.com.br/noticia/cinco-pecas-trocar-sempre/ |
| F3 | AutoPapo | Filtro de cabine: tiramos as principais dúvidas para você respirar melhor | https://autopapo.com.br/noticia/filtro-cabine-principais-duvidas/ |
| F4 | AutoPapo | Manutenção de carro: veja 5 itens normalmente esquecidos | https://autopapo.com.br/noticia/5-itens-manutencao-carro-esquecidos/ |

## Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 6 de 25 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Filtro de cabine** (`itm_filtro_cabine`)

- Em página aberta: Filtro de cabine [F1, F2, F3]; filtro do ar-condicionado [F4]; filtro antipólen [F4]; filtro de pólen [F4]; filtro de ar da cabine [F2].
- Variações de escrita: filtro de cabini; filtro de gabine.

**Higienização do ar-condicionado** (`itm_higienizacao_ar`)

- Em página aberta: limpeza do ar-condicionado [F1].
- Uso corrente, sem página conferida: Higienização do ar-condicionado; higienização; higienização do ar.
- Variações de escrita: higienisação do ar-condicionado; igienização do ar-condicionado.

**Tapete** (`itm_tapete`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Tapete; jogo de tapetes; tapete de borracha; tapete bandeja; tapete do porta-malas.
- Variações de escrita: tapeti.

**Capa de banco** (`itm_capa_banco`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Capa de banco; capa de couro; capa impermeável; revestimento dos bancos; jogo de capas.
- Variações de escrita: capa de banko.

**Central multimídia** (`itm_multimidia`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Central multimídia; multimídia; som automotivo; rádio do carro; kit multimídia; tela multimídia.
- Variações de escrita: central mutimídia; central multimidea.

## O que ficou de fora

- Um nome comercial de processo de higienização: é marca.
- Intervalo de troca do filtro de cabine: a página cita um prazo de exemplo; não foi registrado.

## Pontos para a revisão do responsável

- Tapete e capa de banco não aparecem em nenhuma página aberta; são uso corrente.
- A central multimídia usa a ficha elétrica, com "Interior" como componente padrão.
- "Rádio do carro" aponta para a central multimídia; "rádio comunicador", para o rádio PX.

## O que fica para a C2b

- Itens ainda não levantados: gás e compressor do ar-condicionado, bancos, cinto de segurança, volante, isolamento acústico, câmera de ré, sensor de estacionamento, console de teto, forro.
- Intervalos com fonte.
