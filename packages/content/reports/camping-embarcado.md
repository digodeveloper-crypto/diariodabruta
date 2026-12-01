# Baseline, sistema: camping embarcado

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

## O que foi coberto

5 itens e 34 sinônimos.

Componentes do sistema em `components.json`: Camping embarcado (`cmp_camping`, opcional).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_barraca_teto` | Barraca de teto | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 7 |
| `itm_toldo` | Toldo | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 6 |
| `itm_geladeira` | Geladeira portátil | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 7 |
| `itm_gaveteiro` | Gaveteiro | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 7 |
| `itm_reservatorio_agua` | Reservatório de água | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 7 |

A amostra cobre barraca de teto, toldo, geladeira portátil, gaveteiro e reservatório de água. O componente "Camping embarcado" é opcional. Todos usam a ficha de acessório, que tem peso e ligação elétrica como campos opcionais.

## Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

## Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | King4x4 (blog de loja) | O que é Overland 4x4? Guia de Equipamentos e Como Começar | https://www.king4x4.com.br/blog/o-que-e-overland-4x4-guia-completo-equipamentos-e-como-comecar |
| F2 | King4x4 (blog de loja) | 15 Acessórios Indispensáveis para Montar Overland | https://www.king4x4.com.br/blog/acessorios-para-overland-lista-completa |
| F3 | Been Brasil | Checklist para sua primeira viagem Overland | https://www.beenbrasil.com.br/post/checklist-para-sua-primeira-viagem-overland |

Duas das páginas são blog de loja. Serviram só para conferir como o público chama os equipamentos; nenhum produto nem marca delas entrou.

## Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 8 de 29 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Barraca de teto** (`itm_barraca_teto`)

- Em página aberta: Barraca de teto [F1, F2, F3]; barraca [F1, F2, F3].
- Uso corrente, sem página conferida: barraca automotiva; tenda de teto; rooftop tent; barraca de teto rígida.
- Variações de escrita: baraca de teto; barraca de tetu.

**Toldo** (`itm_toldo`)

- Em página aberta: Toldo [F1].
- Uso corrente, sem página conferida: toldo lateral; toldo retrátil; toldo 270; awning.
- Variações de escrita: toudo; toldu.

**Geladeira portátil** (`itm_geladeira`)

- Em página aberta: Geladeira portátil [F2]; geladeira [F1, F2, F3]; geladeira 12v [F3]; geladeira automotiva [F1].
- Uso corrente, sem página conferida: freezer portátil; cooler elétrico.
- Variações de escrita: geladera portátil; jeladeira portátil.

**Gaveteiro** (`itm_gaveteiro`)

- Em página aberta: Gaveteiro [F1].
- Uso corrente, sem página conferida: gavetas; sistema de gavetas; gaveteiro de caçamba; gaveta do porta-malas; gaveteiro overland.
- Variações de escrita: gavetero; gaveiteiro.

**Reservatório de água** (`itm_reservatorio_agua`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Reservatório de água; caixa d'água; tanque de água; galão de água; bombona de água; reservatório de água potável.
- Variações de escrita: resevatório de água; rezervatório de água.

## O que ficou de fora

- Peso e capacidade de cada equipamento: a pessoa preenche; a baseline não sugere valor.
- Limite de carga no teto: é dado de fábrica do veículo.

## Pontos para a revisão do responsável

- "Barraca", sozinho, aponta para a barraca de teto; "geladeira", para a geladeira portátil.
- Termos em inglês de uso comum no nicho ("rooftop tent", "awning") entram como populares.

## O que fica para a C2b

- Itens ainda não levantados: fogareiro, cozinha embarcada, mesa e cadeira, chuveiro, bomba de água, iluminação de acampamento, caixas organizadoras, suporte de galão, mosquiteiro e avancê.
- Inspeções específicas.
