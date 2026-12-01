# Baseline, sistema: camping embarcado

Levantamento da baseline (BAS-01) em duas levas, as duas feitas em 01/12/2026. A primeira (tarefa C2a) trouxe uma amostra de itens com sinônimos. A segunda (tarefa C2b) completa o sistema. A primeira leva está aqui como foi entregue; o que veio depois dela está na segunda.

## Resumo do sistema

31 itens e 211 sinônimos: 5 itens da primeira leva e 26 da segunda. Média de 6,8 sinônimos por item; o item com menos sinônimos tem 6.

Componentes do sistema em `components.json`: Camping embarcado (`cmp_camping`).

Nenhum item deste sistema leva a marcação de segurança.

Na segunda leva entraram também, para os itens e componentes deste sistema: 0 intervalos com fonte, 1 inspeção específica antes da viagem, 0 inspeções de saída por terreno e 0 inspeções de volta por ocorrência. A página e o trecho lido de cada linha estão na segunda leva.

## Primeira leva (C2a)

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

### O que foi coberto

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

### Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

### Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | King4x4 (blog de loja) | O que é Overland 4x4? Guia de Equipamentos e Como Começar | https://www.king4x4.com.br/blog/o-que-e-overland-4x4-guia-completo-equipamentos-e-como-comecar |
| F2 | King4x4 (blog de loja) | 15 Acessórios Indispensáveis para Montar Overland | https://www.king4x4.com.br/blog/acessorios-para-overland-lista-completa |
| F3 | Been Brasil | Checklist para sua primeira viagem Overland | https://www.beenbrasil.com.br/post/checklist-para-sua-primeira-viagem-overland |

Duas das páginas são blog de loja. Serviram só para conferir como o público chama os equipamentos; nenhum produto nem marca delas entrou.

### Termos e de onde vieram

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

### O que ficou de fora

- Peso e capacidade de cada equipamento: a pessoa preenche; a baseline não sugere valor.
- Limite de carga no teto: é dado de fábrica do veículo.

### Pontos para a revisão do responsável

- "Barraca", sozinho, aponta para a barraca de teto; "geladeira", para a geladeira portátil.
- Termos em inglês de uso comum no nicho ("rooftop tent", "awning") entram como populares.

A lista do que ficava para a segunda leva saiu deste relatório: o que foi levantado está abaixo, e o que continuou de fora está em "O que ficou de fora".

## Segunda leva (C2b)

### Itens novos

26 itens novos, com 170 sinônimos.

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_fogareiro` | Fogareiro | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 7 |
| `itm_cozinha_embarcada` | Cozinha embarcada | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 7 |
| `itm_mesa_camping` | Mesa de camping | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 6 |
| `itm_cadeira_camping` | Cadeira de camping | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 6 |
| `itm_chuveiro` | Chuveiro de camping | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 7 |
| `itm_bomba_agua_camping` | Bomba de água 12V | elétrica (`electrical`) | Camping embarcado (`cmp_camping`) | - | 7 |
| `itm_iluminacao_camping` | Iluminação de acampamento | elétrica (`electrical`) | Camping embarcado (`cmp_camping`) | - | 7 |
| `itm_caixa_organizadora` | Caixa organizadora | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 7 |
| `itm_suporte_galao` | Suporte de galão | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 6 |
| `itm_mosquiteiro` | Mosquiteiro | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 6 |
| `itm_avance` | Avancê | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 7 |
| `itm_caixa_termica` | Caixa térmica | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 6 |
| `itm_plataforma_dormir` | Plataforma de dormir | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 6 |
| `itm_botijao_gas` | Botijão de gás | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 7 |
| `itm_estacao_energia` | Estação de energia portátil | elétrica (`electrical`) | Camping embarcado (`cmp_camping`) | - | 7 |
| `itm_gerador_portatil` | Gerador portátil | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 6 |
| `itm_pia_embarcada` | Pia embarcada | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 7 |
| `itm_banheiro_portatil` | Banheiro portátil | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 6 |
| `itm_tenda_banho` | Tenda de banho | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 7 |
| `itm_aquecedor_agua` | Aquecedor de água | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 6 |
| `itm_filtro_agua` | Filtro de água | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 6 |
| `itm_churrasqueira` | Churrasqueira portátil | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 6 |
| `itm_rede_carga` | Rede de carga | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 7 |
| `itm_trilho_fixacao` | Trilho de fixação | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 7 |
| `itm_bandeja_geladeira` | Bandeja deslizante da geladeira | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 7 |
| `itm_tenda_traseira` | Tenda traseira | acessório (`accessory`) | Camping embarcado (`cmp_camping`) | - | 6 |

### Sinônimos acrescentados a itens da primeira leva

7 sinônimos acrescentados a 3 itens. Nenhum sinônimo da primeira leva foi tirado ou mudado.

| Código | Nome | Antes | Acrescentados | Agora |
| --- | --- | --- | --- | --- |
| `itm_barraca_teto` | Barraca de teto | 7 | 2 | 9 |
| `itm_toldo` | Toldo | 6 | 2 | 8 |
| `itm_geladeira` | Geladeira portátil | 7 | 3 | 10 |

### Linhas novas com segurança

Nenhuma linha nova deste sistema leva segurança.

### Fontes da segunda leva

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou em nome, sinônimo ou regra. As páginas da primeira leva mantêm o número que tinham; as novas seguem a contagem. Das 11 páginas novas, 1 é tópico de fórum do nicho (BAS-07). Título de tópico de fórum ou de matéria pode citar modelo de veículo: é só a citação da fonte.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F4 | Casa das Capotas (blog de loja) | Acessórios para picape: quais instalar primeiro? | https://blog.casadascapotas.com.br/acessorios-para-picape-instalar-primeiro/ |
| F5 | King4x4 | Bloqueio de Diferencial para 4x4: O Que É e Como Funciona? | https://www.king4x4.com.br/blog/bloqueio-de-diferencial-para-4x4 |
| F6 | Solar dos Pomares | Melhor Placa Solar para Motorhome: Flexível, Rígida ou Portátil? | https://solardospomares.com.br/melhor-placa-solar-para-motorhome |
| F7 | Mundo dos Reviews | Chuveiro Portátil 12V: Banho na Estrada com Pressão | https://mundodosreviews.com.br/chuveiro-portatil-12v-banho-na-estrada-com-pressao/ |
| F8 | Pedal Commander | Maximize sua aventura de overlanding com estes itens essenciais | https://pedalcommander.com/pt-br/blogs/garage/maximize-your-overlanding-adventure-with-must-have-essentials |
| F9 | Tendaro | O que levar para acampar? 7 itens essenciais para acampamento | https://www.tendaro.com.br/vai-acampar-7-itens-essenciais-para-o-acampamento-perfeito/ |
| F10 | Mala de Aventuras | O que levar para acampar: guia para não passar perrengues | https://www.maladeaventuras.com/o-que-levar-para-acampar/ |
| F11 | Catraca Livre | Um dia no camping: 11 coisas que você precisa saber | https://catracalivre.com.br/viagem-livre/um-dia-no-camping-11-coisas-que-voce-precisa-saber/ |
| F12 | Qual Melhor Comprar | Qual Melhor Chuveiro Portátil de Camping? 10 Análises | https://qualmelhorcomprar.com.br/qual-melhor-chuveiro-portatil-de-camping |
| F13 | Fórum MaCamp | Flip-Pac camper nacional para nossas picapes - Fórum MaCamp | https://macamp.com.br/forum/topico/flip-pac-camper-nacional-para-nossas-picapes/page/8/ |
| F14 | Olhar Digital | Esta "caminhonete de acampamento" vai deixar rivais parecendo pequenas | https://olhardigital.com.br/2024/04/03/carros-e-tecnologia/esta-caminhonete-de-acampamento-vai-deixar-rivais-parecendo-pequenas/ |

### Termos e de onde vieram

O método é o da primeira leva: cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app. Termo de mais de uma palavra foi procurado em todas as páginas lidas; termo de uma palavra só, apenas nas páginas do próprio sistema. Os achados de uma palavra só e os achados em página de outro sistema foram lidos um a um, e o que aparecia com outro sentido, em menu de site ou em anúncio foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Nesta leva, 28 de 151 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta. Os outros 123 são uso corrente.

**Fogareiro** (`itm_fogareiro`)

- Em página aberta: Fogareiro [F1, F3, F7, F8, F9, F10, F11, F12, F13]; fogão portátil [F14].
- Uso corrente, sem página conferida: fogareiro a gás; fogão de camping; fogareiro de duas bocas; fogão de duas bocas.
- Variações de escrita: fogarero; fugareiro.

**Cozinha embarcada** (`itm_cozinha_embarcada`)

- Em página aberta: cozinha de camping [F7, F9, F10].
- Uso corrente, sem página conferida: Cozinha embarcada; cozinha de caçamba; cozinha overland; cozinha deslizante; módulo de cozinha.
- Variações de escrita: cosinha embarcada; cozinha enbarcada.

**Mesa de camping** (`itm_mesa_camping`)

- Em página aberta: mesa dobrável [F11].
- Uso corrente, sem página conferida: Mesa de camping; mesa de alumínio; mesa retrátil; mesa da tampa traseira.
- Variações de escrita: meza de camping; mesa de campin.

**Cadeira de camping** (`itm_cadeira_camping`)

- Em página aberta: Cadeira de camping [F11]; cadeira dobrável [F2]; cadeira de praia [F11].
- Uso corrente, sem página conferida: cadeira diretor; banqueta dobrável.
- Variações de escrita: cadera de camping; cadeira de campin.

**Chuveiro de camping** (`itm_chuveiro`)

- Em página aberta: Chuveiro de camping [F12]; chuveiro portátil [F2, F7, F12]; ducha portátil [F7, F12]; chuveiro 12v [F7, F12].
- Uso corrente, sem página conferida: chuveiro de pressão; ducha de camping.
- Variações de escrita: xuveiro de camping; chuvero de camping.

**Bomba de água 12V** (`itm_bomba_agua_camping`)

- Uso corrente, sem página conferida: Bomba de água 12V; bomba d'água de camping; bomba de pressurização de água; bomba do reservatório de água; bomba de água potável; bomba pressurizadora.
- Variações de escrita: bonba de água 12V; bomba de agoa 12V.

**Iluminação de acampamento** (`itm_iluminacao_camping`)

- Em página aberta: Iluminação de acampamento [F9]; lampião [F10].
- Uso corrente, sem página conferida: luz de acampamento; luminária de camping; fita de LED de camping; luz de toldo.
- Variações de escrita: iluminassão de acampamento; iluminação de acanpamento.

**Caixa organizadora** (`itm_caixa_organizadora`)

- Em página aberta: Caixa organizadora [F4].
- Uso corrente, sem página conferida: caixa de carga; caixa plástica; caixa estanque; baú organizador; caixa de camping.
- Variações de escrita: caixa organisadora; caxa organizadora.

**Suporte de galão** (`itm_suporte_galao`)

- Uso corrente, sem página conferida: Suporte de galão; suporte de jerrican; suporte de galão de combustível; suporte de galão de água; porta-galão.
- Variações de escrita: suporte de galam; suporte de galãu.

**Mosquiteiro** (`itm_mosquiteiro`)

- Em página aberta: Mosquiteiro [F10].
- Uso corrente, sem página conferida: tela mosquiteira; mosquiteiro do toldo; tela de janela; mosquiteiro de barraca.
- Variações de escrita: mosquitero; musquiteiro.

**Avancê** (`itm_avance`)

- Em página aberta: Avancê [F13].
- Uso corrente, sem página conferida: avancê do toldo; paredes do toldo; fechamento do toldo; quarto anexo; anexo da barraca.
- Variações de escrita: avamcê; avansê.

**Caixa térmica** (`itm_caixa_termica`)

- Em página aberta: Caixa térmica [F2, F7, F10]; cooler [F3, F7, F8, F9, F10].
- Uso corrente, sem página conferida: caixa de gelo; caixa térmica rígida; cooler rígido.
- Variações de escrita: caixa termika; caxa térmica.

**Plataforma de dormir** (`itm_plataforma_dormir`)

- Uso corrente, sem página conferida: Plataforma de dormir; cama embarcada; cama no porta-malas; estrado de dormir; cama de caçamba.
- Variações de escrita: plataforma de dormi; prataforma de dormir.

**Botijão de gás** (`itm_botijao_gas`)

- Em página aberta: Botijão de gás [F13]; cartucho de gás [F10].
- Uso corrente, sem página conferida: botijão P2; lata de gás; refil de gás; botijão pequeno.
- Variações de escrita: butijão de gás; botijão de gaz.

**Estação de energia portátil** (`itm_estacao_energia`)

- Em página aberta: Estação de energia portátil [F1, F2, F6, F8]; estação de energia [F1, F2, F5, F6, F8, F9].
- Uso corrente, sem página conferida: power station; bateria portátil; gerador solar; banco de energia.
- Variações de escrita: estassão de energia portátil; estação de enerjia.

**Gerador portátil** (`itm_gerador_portatil`)

- Uso corrente, sem página conferida: Gerador portátil; gerador a gasolina; gerador inverter; grupo gerador; gerador de energia.
- Variações de escrita: jerador portátil; gerador portatiu.

**Pia embarcada** (`itm_pia_embarcada`)

- Uso corrente, sem página conferida: Pia embarcada; pia de camping; pia com torneira; torneira 12v; cuba de camping; lavatório portátil.
- Variações de escrita: pia enbarcada; pia embarkada.

**Banheiro portátil** (`itm_banheiro_portatil`)

- Em página aberta: sanitário portátil [F2, F9].
- Uso corrente, sem página conferida: Banheiro portátil; vaso sanitário químico; privada portátil; banheiro químico portátil.
- Variações de escrita: banhero portátil; banheiro portatiu.

**Tenda de banho** (`itm_tenda_banho`)

- Uso corrente, sem página conferida: Tenda de banho; barraca de banho; cabine de banho; tenda chuveiro; trocador portátil; barraca banheiro.
- Variações de escrita: temda de banho; tenda de bamho.

**Aquecedor de água** (`itm_aquecedor_agua`)

- Uso corrente, sem página conferida: Aquecedor de água; aquecedor de água a gás; aquecedor portátil de água; boiler; chuveiro quente de camping.
- Variações de escrita: aquesedor de água; aquecedo de água.

**Filtro de água** (`itm_filtro_agua`)

- Em página aberta: Filtro de água [F12].
- Uso corrente, sem página conferida: filtro de água potável; purificador de água; filtro do reservatório de água; filtro de água portátil.
- Variações de escrita: filtro de agoa; fitro de água.

**Churrasqueira portátil** (`itm_churrasqueira`)

- Em página aberta: Churrasqueira portátil [F9]; churrasqueira [F9].
- Uso corrente, sem página conferida: grelha de camping; churrasqueira dobrável; grelha de fogueira.
- Variações de escrita: xurrasqueira portátil; churasqueira.

**Rede de carga** (`itm_rede_carga`)

- Uso corrente, sem página conferida: Rede de carga; rede elástica de carga; rede de caçamba; rede de amarração; aranha elástica; elástico de carga.
- Variações de escrita: rede de calga; redi de carga.

**Trilho de fixação** (`itm_trilho_fixacao`)

- Uso corrente, sem página conferida: Trilho de fixação; trilho de amarração; trilho de carga; trilho de ancoragem de carga; olhal de amarração; argola de amarração.
- Variações de escrita: trilho de fixassão; trilio de fixação.

**Bandeja deslizante da geladeira** (`itm_bandeja_geladeira`)

- Uso corrente, sem página conferida: Bandeja deslizante da geladeira; slide de geladeira; trilho de geladeira; bandeja deslizante; base deslizante da geladeira; gaveta da geladeira.
- Variações de escrita: bandeja deslisante da geladeira; bandeija deslizante.

**Tenda traseira** (`itm_tenda_traseira`)

- Uso corrente, sem página conferida: Tenda traseira; barraca de tampa traseira; tenda de porta-malas; barraca traseira; tenda acoplada ao carro.
- Variações de escrita: temda traseira; tenda trazeira.

**Geladeira portátil** (`itm_geladeira`), sinônimos acrescentados

- Uso corrente, sem página conferida: geladeira de compressor; geladeira de caçamba; geladeira de camping.

**Barraca de teto** (`itm_barraca_teto`), sinônimos acrescentados

- Em página aberta: barraca de teto de lona [F1].
- Uso corrente, sem página conferida: barraca de teto automática.

**Toldo** (`itm_toldo`), sinônimos acrescentados

- Em página aberta: toldo automotivo [F1].
- Uso corrente, sem página conferida: toldo de rack.

### Intervalos

Nenhum tema de intervalo foi procurado para este sistema: são acessórios, sem troca periódica.

### Inspeções antes da viagem

Cada tipo de ficha tem uma inspeção padrão, que vale para todo item sem linha própria. Inspeção específica só entra com fonte (BAS-04): a página sustenta o que conferir, e o momento de conferir vem do checklist. Os textos estão em `packages/texts/baseline.json`, sem número, sem marca e sem especificação: texto neutro nas linhas de segurança, voz do carro nas outras.

1 linha específica em `inspections.json` para itens deste sistema, com 1 texto.

**`inspection.item.barraca_teto`**: Barraca de teto (`itm_barraca_teto`)

- Texto: "Barraca de teto: conferir parafusos, suportes, travessas e pontos de contato antes de sair, e de novo depois de terreno irregular."
- Segurança: sim, por fixação (CHK-05).
- Página: [Como cuidar da barraca de teto e aumentar sua vida útil](https://www.tendaro.com.br/como-cuidar-da-barraca-de-teto-e-aumentar-sua-vida-util/), Tendaro (fabricante de barracas de teto).
- Trecho lido: "Antes de viajar, confira parafusos, suportes, travessas e pontos de contato. Faça uma nova verificação depois de percorrer terrenos mais irregulares."
- Observação: A linha trata só da fixação da barraca no carro, não da barraca como bagagem (CHK-04).

Este sistema tem 31 itens em ficha de acessório e elétrica. 1 tem inspeção própria; os outros 30 usam a inspeção padrão da ficha.

Foi procurada página para Geladeira portátil (`itm_geladeira`) e Toldo (`itm_toldo`), sem achar uma que servisse pelo critério de fonte. Ficam na inspeção padrão da ficha.

### Inspeções de saída por terreno

Nenhum terreno aponta para componente deste sistema.

### Inspeções de volta por ocorrência

Nenhuma ocorrência aponta para componente deste sistema.

### Intervalos e inspeções com segurança

Além dos itens novos listados acima, estas linhas tratam de tema de segurança. O agente não aprovou nenhuma: ficam para o responsável aprovar na C5 (BAS-08).

- Inspeção antes da viagem de `itm_barraca_teto` (Barraca de teto): `inspection.item.barraca_teto`.

### O que ficou de fora

- Barraca de chão, saco de dormir, colchão, utensílios de cozinha, comida e roupa: são bagagem, não fazem parte do carro (CHK-04).
- Capacidade em litros de reservatório, geladeira e caixa térmica: é campo do registro.

### Pontos para a revisão do responsável

- Mesa, cadeira, churrasqueira portátil, banheiro portátil, tenda de banho e caixa térmica entraram porque o dono os registra como equipamento do carro. Ficam na fronteira com bagagem (CHK-04); nenhum deles ganha inspeção no checklist por conta própria. Vale decidir se ficam.
- O sinônimo "botijão P2" (botijão de gás) traz um tamanho comercial no texto. Entra só como termo de busca.
- Termos em inglês que entram como sinônimo: "power station" (estação de energia portátil), "cooler" (caixa térmica), "slide de geladeira" (bandeja deslizante).
- "Suporte de jerrican" aponta para o suporte de galão; "jerrican", sozinho, aponta para o galão de combustível.
- Bomba de água, iluminação de acampamento e estação de energia entram na ficha elétrica, com alimentação e fusível.
- A linha da barraca de teto trata só da fixação da barraca no carro, não da barraca como bagagem (CHK-04), e leva segurança pela regra de fixação (CHK-05).
