# Baseline, sistema: suspensão

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

## O que foi coberto

10 itens e 64 sinônimos.

Componentes do sistema em `components.json`: Suspensão dianteira (`cmp_suspensao_dianteira`); Suspensão traseira (`cmp_suspensao_traseira`).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_amortecedor` | Amortecedor | suspensão (`suspension`) | nenhum | - | 6 |
| `itm_mola_helicoidal` | Mola helicoidal | suspensão (`suspension`) | nenhum | - | 6 |
| `itm_feixe_molas` | Feixe de molas | suspensão (`suspension`) | nenhum | - | 6 |
| `itm_kit_lift` | Kit de lift | suspensão (`suspension`) | nenhum | - | 8 |
| `itm_bucha_suspensao` | Bucha da suspensão | suspensão (`suspension`) | nenhum | - | 7 |
| `itm_pivo_suspensao` | Pivô de suspensão | suspensão (`suspension`) | nenhum | - | 7 |
| `itm_barra_estabilizadora` | Barra estabilizadora | suspensão (`suspension`) | nenhum | - | 5 |
| `itm_bieleta` | Bieleta | suspensão (`suspension`) | nenhum | - | 6 |
| `itm_bandeja_suspensao` | Bandeja de suspensão | suspensão (`suspension`) | nenhum | - | 8 |
| `itm_coxim_amortecedor` | Coxim do amortecedor | suspensão (`suspension`) | nenhum | - | 5 |

A amostra cobre amortecedor, molas (helicoidal e feixe), kit de lift, buchas, pivô, barra estabilizadora com bieleta, bandeja e coxim. Nenhum item tem componente padrão: a suspensão é dianteira ou traseira, e é a pessoa quem diz qual.

## Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

## Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F2 | AutoPapo | Principais peças da suspensão do carro e suas funções | https://autopapo.com.br/noticia/pecas-suspensao-carro-funcoes/ |

## Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 9 de 54 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Amortecedor** (`itm_amortecedor`)

- Em página aberta: Amortecedor [F1, F2].
- Uso corrente, sem página conferida: amortecedor dianteiro; amortecedor traseiro; jogo de amortecedores; amortecedor a gás.
- Variações de escrita: amortesedor; amortcedor.

**Mola helicoidal** (`itm_mola_helicoidal`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Mola helicoidal; mola espiral; molas da suspensão; mola dianteira; jogo de molas.
- Variações de escrita: mola elicoidal; mola helicoidau.

**Feixe de molas** (`itm_feixe_molas`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Feixe de molas; molejo; mola semielíptica; lâmina de mola; mola mestra.
- Variações de escrita: fecho de molas; feiche de molas.

**Kit de lift** (`itm_kit_lift`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Kit de lift; lift; lift de suspensão; levantamento de suspensão; suspensão elevada; calço de suspensão; espaçador de suspensão; body lift.
- Variações de escrita: kit lifit.

**Bucha da suspensão** (`itm_bucha_suspensao`)

- Em página aberta: bucha [F2].
- Uso corrente, sem página conferida: Bucha da suspensão; buchas da bandeja; bucha de PU; bucha de poliuretano; bucha do feixe de molas.
- Variações de escrita: buxa da suspensão; bucha da suspenção.

**Pivô de suspensão** (`itm_pivo_suspensao`)

- Em página aberta: pivô [F1, F2].
- Uso corrente, sem página conferida: Pivô de suspensão; pivô da bandeja; junta esférica; pivô inferior; pivô superior.
- Variações de escrita: pivor; pivo de suspenção.

**Barra estabilizadora** (`itm_barra_estabilizadora`)

- Em página aberta: Barra estabilizadora [F2]; estabilizadora [F2].
- Uso corrente, sem página conferida: barra estabilizadora dianteira; barra anti-rolagem.
- Variações de escrita: barra estabilisadora; barra establizadora.

**Bieleta** (`itm_bieleta`)

- Em página aberta: Bieleta [F2].
- Uso corrente, sem página conferida: bieleta da barra estabilizadora; haste da barra estabilizadora; tirante da estabilizadora.
- Variações de escrita: bileta; bialeta; bielheta.

**Bandeja de suspensão** (`itm_bandeja_suspensao`)

- Em página aberta: bandeja [F1, F2]; braço oscilante [F2]; leque [F2].
- Uso corrente, sem página conferida: Bandeja de suspensão; balança; bandeja inferior; bandeja superior.
- Variações de escrita: bandeija; bandeja de suspenção.

**Coxim do amortecedor** (`itm_coxim_amortecedor`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Coxim do amortecedor; coxim da suspensão; suporte do amortecedor; coxim dianteiro.
- Variações de escrita: cochim do amortecedor; coxin do amortecedor.

## O que ficou de fora

- Um apelido do lift que não foi conferido ("levante") ficou fora.
- Altura de lift, carga de mola e medida de amortecedor: a pessoa preenche; a baseline não sugere valor.

## Pontos para a revisão do responsável

- "Body lift" aponta para o kit de lift. É um lift de carroceria, não de suspensão; a ficha tem o campo `lift_type` para dizer o tipo. Conferir se merece item próprio.
- Os termos do kit de lift ("calço", "espaçador", "suspensão elevada") não aparecem em página aberta; são uso corrente do nicho.
- "Balança" e "leque" apontam para a bandeja; "molejo", para o feixe de molas.

## O que fica para a C2b

- Itens ainda não levantados: batente, jumelo, grampo de mola, barra Panhard, braço tensor, braços de quatro pontos, mola a ar, calço de feixe, prolongador de bieleta.
- Inspeções específicas e intervalos com fonte.
