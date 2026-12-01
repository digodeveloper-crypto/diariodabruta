# Baseline, sistema: admissão

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

## O que foi coberto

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

## Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

## Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F2 | AutoPapo | Cinco peças que você precisa trocar a cada manutenção do carro | https://autopapo.com.br/noticia/cinco-pecas-trocar-sempre/ |
| F3 | AutoPapo | Manutenção de carro: veja 5 itens normalmente esquecidos | https://autopapo.com.br/noticia/5-itens-manutencao-carro-esquecidos/ |
| F4 | Mecânica Online | Manutenção dos filtros é fundamental para o bom funcionamento dos motores diesel | https://mecanicaonline.com.br/2007/08/manutencao-dos-filtros-e-fundamental-para-o-bom-funcionamento-dos-motores-diesel/ |
| F5 | Dana Brasil | Quais são as falhas mais comuns nos veículos Diesel? | https://dana.com.br/dana-informa/quais-sao-as-falhas-mais-comuns-em-veiculos-diesel |
| F6 | King4x4 (blog de loja) | O que é Overland 4x4? Guia de Equipamentos e Como Começar | https://www.king4x4.com.br/blog/o-que-e-overland-4x4-guia-completo-equipamentos-e-como-comecar |

## Termos e de onde vieram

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

## O que ficou de fora

- Nomes comerciais de mangueira reforçada: são marcas.
- Pressão de turbo: é dado de fábrica do veículo.

## Pontos para a revisão do responsável

- "Turbo", sozinho, aponta para a turbina.
- Os termos da mangueira do intercooler ("mangote", "pressurização") não aparecem em página aberta; são uso corrente.
- O snorkel fica na admissão, e não na carroceria.

## O que fica para a C2b

- Itens ainda não levantados: corpo de borboleta, sensor de fluxo de ar, válvula EGR, coletor de admissão, pré-filtro ciclônico, válvula de alívio do turbo, caixa do filtro de ar.
- Intervalos com fonte.
