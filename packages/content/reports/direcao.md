# Baseline, sistema: direção

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

## O que foi coberto

6 itens e 32 sinônimos.

Componentes do sistema em `components.json`: Direção (`cmp_direcao`).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_caixa_direcao` | Caixa de direção | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 5 |
| `itm_terminal_direcao` | Terminal de direção | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 6 |
| `itm_barra_axial` | Barra axial | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 6 |
| `itm_barra_direcao` | Barra de direção | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 5 |
| `itm_fluido_direcao` | Fluido de direção hidráulica | fluido (`fluid`) | Direção (`cmp_direcao`) | segurança | 6 |
| `itm_amortecedor_direcao` | Amortecedor de direção | peça de desgaste (`wear_part`) | Direção (`cmp_direcao`) | segurança | 4 |

A amostra cobre a caixa de direção, os terminais, a barra axial, a barra de direção, o fluido da direção hidráulica e o amortecedor de direção. Todos os itens levam a marcação de segurança (BAS-08).

## Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Direção é tema de segurança: intervalo e inspeção só entram com fonte e com aprovação do responsável (BAS-08). A baseline não guarda capacidade, torque nem dado de fábrica de veículo nenhum; o manual do veículo manda.

## Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | Portal do Trânsito | Dicas de revisão do sistema de direção para identificar falhas nos componentes | https://www.portaldotransito.com.br/noticias/dicas-de-revisao-do-sistema-de-direcao-para-identificar-falhas-nos-componentes/ |
| F2 | Oficina Brasil | Sistema de Direção Hidráulica: funcionamento e características importantes para o reparador | https://oficinabrasil.com.br/noticia/tecnicas/sistema-de-direcao-hidraulica-funcionamento-e-caracteristicas-importantes-para-o-reparador |
| F3 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |

## Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 10 de 26 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Caixa de direção** (`itm_caixa_direcao`)

- Em página aberta: Caixa de direção [F1]; caixa de direção hidráulica [F1]; cremalheira [F2].
- Uso corrente, sem página conferida: setor de direção.
- Variações de escrita: caxa de direção; caixa de diressão.

**Terminal de direção** (`itm_terminal_direcao`)

- Em página aberta: Terminal de direção [F1]; terminal [F1, F2].
- Uso corrente, sem página conferida: ponteira de direção; terminal da barra de direção; pivô de direção.
- Variações de escrita: terminau de direção; terminal de diressão.

**Barra axial** (`itm_barra_axial`)

- Em página aberta: terminal axial [F1]; axial [F1, F2].
- Uso corrente, sem página conferida: Barra axial; braço axial; articulação axial.
- Variações de escrita: barra achial; barra acsial.

**Barra de direção** (`itm_barra_direcao`)

- Em página aberta: Barra de direção [F1].
- Uso corrente, sem página conferida: barra longa da direção; barra de ligação; barra curta da direção.
- Variações de escrita: barra de diressão; bara de direção.

**Fluido de direção hidráulica** (`itm_fluido_direcao`)

- Em página aberta: Fluido de direção hidráulica [F3]; fluido da direção [F3].
- Uso corrente, sem página conferida: óleo da direção; óleo de direção hidráulica; óleo do hidráulico.
- Variações de escrita: fluido de direção idráulica; óleo da diressão.

**Amortecedor de direção** (`itm_amortecedor_direcao`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Amortecedor de direção; estabilizador de direção; amortecedor da barra de direção.
- Variações de escrita: amortesedor de direção; amortecedor de diressão.

## O que ficou de fora

- Especificação de fluido de direção: a pessoa preenche; a baseline não sugere.

## Pontos para a revisão do responsável

- "Pivô de direção" aponta para o terminal de direção; "pivô", sozinho, aponta para o pivô de suspensão. Conferir se é assim que o público fala.
- "Cremalheira" e "setor de direção" apontam para a caixa de direção.
- O amortecedor de direção não aparece em página aberta; é uso corrente do nicho.

## O que fica para a C2b

- Itens ainda não levantados: bomba da direção hidráulica, mangueiras da direção, coluna de direção, cruzeta da coluna, braço pitman, braço auxiliar, coifa da caixa de direção.
- Inspeções e intervalos, com fonte e aprovação do responsável.
