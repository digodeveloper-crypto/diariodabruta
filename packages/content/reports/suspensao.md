# Baseline, sistema: suspensão

Levantamento da baseline (BAS-01) em duas levas, as duas feitas em 01/12/2026. A primeira (tarefa C2a) trouxe uma amostra de itens com sinônimos. A segunda (tarefa C2b) completa o sistema. A primeira leva está aqui como foi entregue; o que veio depois dela está na segunda.

## Resumo do sistema

28 itens e 197 sinônimos: 10 itens da primeira leva e 18 da segunda. Média de 7,0 sinônimos por item; o item com menos sinônimos tem 5.

Componentes do sistema em `components.json`: Suspensão dianteira (`cmp_suspensao_dianteira`), Suspensão traseira (`cmp_suspensao_traseira`).

Nenhum item deste sistema leva a marcação de segurança.

Na segunda leva entraram também, para os itens e componentes deste sistema: 2 intervalos com fonte, 4 inspeções específicas antes da viagem, 2 inspeções de saída por terreno e 4 inspeções de volta por ocorrência. A página e o trecho lido de cada linha estão na segunda leva.

## Primeira leva (C2a)

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

### O que foi coberto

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

### Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

### Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F2 | AutoPapo | Principais peças da suspensão do carro e suas funções | https://autopapo.com.br/noticia/pecas-suspensao-carro-funcoes/ |

### Termos e de onde vieram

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

### O que ficou de fora

- Um apelido do lift que não foi conferido ("levante") ficou fora.
- Altura de lift, carga de mola e medida de amortecedor: a pessoa preenche; a baseline não sugere valor.

### Pontos para a revisão do responsável

- "Body lift" aponta para o kit de lift. É um lift de carroceria, não de suspensão; a ficha tem o campo `lift_type` para dizer o tipo. Conferir se merece item próprio.
- Os termos do kit de lift ("calço", "espaçador", "suspensão elevada") não aparecem em página aberta; são uso corrente do nicho.
- "Balança" e "leque" apontam para a bandeja; "molejo", para o feixe de molas.

A lista do que ficava para a segunda leva saiu deste relatório: o que foi levantado está abaixo, e o que continuou de fora está em "O que ficou de fora".

## Segunda leva (C2b)

### Itens novos

18 itens novos, com 122 sinônimos.

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_batente_suspensao` | Batente da suspensão | suspensão (`suspension`) | - | - | 7 |
| `itm_jumelo` | Jumelo | suspensão (`suspension`) | - | - | 7 |
| `itm_grampo_mola` | Grampo de mola | suspensão (`suspension`) | - | - | 7 |
| `itm_barra_panhard` | Barra Panhard | suspensão (`suspension`) | - | - | 7 |
| `itm_braco_tensor` | Braço tensor | suspensão (`suspension`) | - | - | 7 |
| `itm_bracos_quatro_pontos` | Braços de quatro pontos | suspensão (`suspension`) | - | - | 7 |
| `itm_mola_ar` | Mola a ar | suspensão (`suspension`) | - | - | 7 |
| `itm_calco_feixe` | Calço do feixe de molas | suspensão (`suspension`) | - | - | 7 |
| `itm_calco_mola` | Calço de mola | suspensão (`suspension`) | - | - | 7 |
| `itm_prolongador_bieleta` | Prolongador de bieleta | suspensão (`suspension`) | - | - | 6 |
| `itm_lamina_reforco` | Lâmina de reforço | suspensão (`suspension`) | - | - | 6 |
| `itm_arqueamento_molas` | Arqueamento de molas | suspensão (`suspension`) | - | - | 7 |
| `itm_coilover` | Coilover | suspensão (`suspension`) | - | - | 8 |
| `itm_barra_torcao` | Barra de torção | suspensão (`suspension`) | - | - | 6 |
| `itm_bucha_estabilizadora` | Bucha da barra estabilizadora | suspensão (`suspension`) | - | - | 6 |
| `itm_desconector_estabilizadora` | Desconector da barra estabilizadora | suspensão (`suspension`) | - | - | 6 |
| `itm_corretor_caster` | Corretor de cáster | suspensão (`suspension`) | - | - | 7 |
| `itm_revisao_suspensao` | Revisão da suspensão | suspensão (`suspension`) | - | - | 7 |

Item sem componente padrão serve a mais de um componente (dianteiro e traseiro, por exemplo); o dono escolhe no registro.

### Sinônimos acrescentados a itens da primeira leva

11 sinônimos acrescentados a 3 itens. Nenhum sinônimo da primeira leva foi tirado ou mudado.

| Código | Nome | Antes | Acrescentados | Agora |
| --- | --- | --- | --- | --- |
| `itm_amortecedor` | Amortecedor | 6 | 4 | 10 |
| `itm_feixe_molas` | Feixe de molas | 6 | 3 | 9 |
| `itm_kit_lift` | Kit de lift | 8 | 4 | 12 |

### Linhas novas com segurança

Nenhuma linha nova deste sistema leva segurança.

### Fontes da segunda leva

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou em nome, sinônimo ou regra. As páginas da primeira leva mantêm o número que tinham; as novas seguem a contagem. Das 16 páginas novas, 8 são tópicos de fórum do nicho (BAS-07). Título de tópico de fórum ou de matéria pode citar modelo de veículo: é só a citação da fonte.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F3 | Guia do Auto | Junta homocinética: 5 sinais de defeito | https://guiadoauto.com.br/homocinetica-cubo-roda-semieixo/ |
| F4 | Fórum 4x4 Brasil | CUIDADO, SEU EIXO SEMI-FLUTUANTE PODE MATAR [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-1915-p-3.html |
| F5 | Fórum 4x4 Brasil | Ponto fraco Dana44 willys dianteiro-CRUZETAS E SEMI EIXOS [Arquivo] - Página 2 - 4x4 Brasil - Portal Off-Road - Fórum 4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-6007-p-2.html |
| F6 | Blogaragem | O que é semieixo e como ele funciona? Tudo sobre a peça | https://blogaragem.com.br/o-que-e-como-funciona-o-semieixo/ |
| F7 | Fórum 4x4 Brasil | Kit lift p/ Cherokee Sport [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-24642-p-3.html |
| F8 | CMS Molas | Suspensão para Pickup e Caminhonete - CMS Molas | https://cmsmolas.com.br/pickup/ |
| F9 | Fórum 4x4 Brasil | Modificar sistema molejos em Hilux 95. [Arquivo] - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-51122.html |
| F10 | Fórum 4x4 Brasil | "Body Lift"/Calço na Pajero TR4 [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-35498-p-3.html |
| F11 | Autoforum | Suspensão a Ar - [ Técnica] Suspensão / Rodas / Pneus - AutoForum.com.br - Som automotivo e automóveis | https://autoforum.com.br/topic/150479-suspens%C3%A3o-a-ar |
| F12 | Blogaragem | Bieleta ruim: como identificar e resolver esse problema | https://blogaragem.com.br/bieleta-ruim |
| F13 | CMS Molas | Calço de Mola - Calço para Molejo - CMS Molas | https://cmsmolas.com.br/calco |
| F14 | Fórum 4x4 Brasil | Suspensão do jipe | https://www.4x4brasil.com.br/forum/jeep-willys/39464-suspensao-do-jipe.html |
| F15 | Autobaze | Caixa de direção com folga: diagnóstico e reparo - Blog — AutoBaze | https://autobaze.com.br/blog/caixa-de-direcao-com-folga-diagnostico-e-reparo |
| F16 | Off Limits | Qual Melhor Calibragem Dos Pneus No Off Road? Entenda agora | https://offlimits.com.br/blog/calibragem-dos-pneus-no-off-road |
| F17 | Fórum 4x4 Brasil | Iluminação - Barras de LED | https://www.4x4brasil.com.br/forum/veiculos-e-preparacao/142756-iluminacao-barras-de-led.html |
| F18 | Autopapo | Modificações em carros: o que é permitido (ou não) pela lei | https://autopapo.com.br/noticia/carros-modificados-o-que-a-lei-permite/ |

### Termos e de onde vieram

O método é o da primeira leva: cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app. Termo de mais de uma palavra foi procurado em todas as páginas lidas; termo de uma palavra só, apenas nas páginas do próprio sistema. Os achados de uma palavra só e os achados em página de outro sistema foram lidos um a um, e o que aparecia com outro sentido, em menu de site ou em anúncio foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Nesta leva, 35 de 113 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta. Os outros 78 são uso corrente.

**Batente da suspensão** (`itm_batente_suspensao`)

- Em página aberta: Batente da suspensão [F11]; batente [F7, F8, F10, F11, F12, F13, F14]; batente de borracha [F7, F8, F13]; batente hidráulico [F16].
- Uso corrente, sem página conferida: batente do amortecedor; batente de fim de curso.
- Variações de escrita: batenti; batemte da suspensão.

**Jumelo** (`itm_jumelo`)

- Em página aberta: Jumelo [F7, F8, F9, F13, F14].
- Uso corrente, sem página conferida: jumelo do feixe de molas; algema do feixe; jumelo estendido; jumelo de lift; brinco da mola.
- Variações de escrita: jumelu; gimelo.

**Grampo de mola** (`itm_grampo_mola`)

- Uso corrente, sem página conferida: Grampo de mola; grampo do feixe de molas; grampo U; abraçadeira do feixe; parafuso U; grampo de feixe.
- Variações de escrita: granpo de mola; grampo de molla.

**Barra Panhard** (`itm_barra_panhard`)

- Em página aberta: Barra Panhard [F4, F7, F9, F10].
- Uso corrente, sem página conferida: barra transversal; barra panhard traseira; barra panhard regulável; tirante transversal.
- Variações de escrita: barra panard; barra panhar; barra pan hard.

**Braço tensor** (`itm_braco_tensor`)

- Em página aberta: Braço tensor [F8, F13]; braço longitudinal [F5].
- Uso corrente, sem página conferida: tirante da suspensão; braço tensor traseiro; braço de arrasto; tensor da suspensão.
- Variações de escrita: braço tençor; brasso tensor.

**Braços de quatro pontos** (`itm_bracos_quatro_pontos`)

- Em página aberta: four link [F11]; 4 link [F4, F9].
- Uso corrente, sem página conferida: Braços de quatro pontos; suspensão four link; braços do eixo traseiro; kit 4 link.
- Variações de escrita: 4link; for link.

**Mola a ar** (`itm_mola_ar`)

- Em página aberta: suspensão a ar [F8, F11, F13, F18]; bolsa de ar [F11, F14]; mola pneumática [F8, F13, F14].
- Uso corrente, sem página conferida: Mola a ar; bolsa pneumática; fole de ar.
- Variações de escrita: bolça de ar; suspenção a ar.

**Calço do feixe de molas** (`itm_calco_feixe`)

- Em página aberta: calço de feixe [F7]; calço traseiro [F10].
- Uso corrente, sem página conferida: Calço do feixe de molas; bloco de lift; calço de alumínio do feixe; tarugo do feixe.
- Variações de escrita: calso do feixe de molas; calço do feiche.

**Calço de mola** (`itm_calco_mola`)

- Em página aberta: Calço de mola [F7, F10, F13]; calço dianteiro [F10].
- Uso corrente, sem página conferida: calço da mola helicoidal; espaçador de mola; calço de poliuretano; coxim da mola.
- Variações de escrita: calso de mola; calço de molla.

**Prolongador de bieleta** (`itm_prolongador_bieleta`)

- Em página aberta: Prolongador de bieleta [F7]; bieleta alongada [F10].
- Uso corrente, sem página conferida: extensor de bieleta; bieleta estendida; prolongador da barra estabilizadora.
- Variações de escrita: prolongador de bileta; prolongador de bialeta.

**Lâmina de reforço** (`itm_lamina_reforco`)

- Em página aberta: lâmina extra [F7]; mola de reforço [F8].
- Uso corrente, sem página conferida: Lâmina de reforço; reforço do feixe de molas; lâmina adicional.
- Variações de escrita: lâmina de reforso; lâmina de reforsso.

**Arqueamento de molas** (`itm_arqueamento_molas`)

- Em página aberta: Arqueamento de molas [F14]; arquear o feixe [F7]; arquear as molas [F7, F14].
- Uso corrente, sem página conferida: arqueamento do feixe de molas; rearqueamento; calandrar as molas.
- Variações de escrita: arquiamento de molas; arqueameto de molas.

**Coilover** (`itm_coilover`)

- Em página aberta: Coilover [F9]; conjunto mola e amortecedor [F11].
- Uso corrente, sem página conferida: amortecedor com mola; suspensão coilover; amortecedor de rosca; suspensão de rosca.
- Variações de escrita: coil over; coiover; coilouver.

**Barra de torção** (`itm_barra_torcao`)

- Em página aberta: Barra de torção [F9, F17].
- Uso corrente, sem página conferida: regulagem da barra de torção; subir a barra de torção; barra de torção dianteira; suspensão por barra de torção.
- Variações de escrita: barra de torsão; barra de torssão.

**Bucha da barra estabilizadora** (`itm_bucha_estabilizadora`)

- Em página aberta: Bucha da barra estabilizadora [F12, F15].
- Uso corrente, sem página conferida: bucha da estabilizadora; borracha da barra estabilizadora; coxim da barra estabilizadora; bucha do estabilizador.
- Variações de escrita: buxa da barra estabilizadora; bucha da barra estabilisadora.

**Desconector da barra estabilizadora** (`itm_desconector_estabilizadora`)

- Uso corrente, sem página conferida: Desconector da barra estabilizadora; sway bar disconnect; desconexão da barra estabilizadora; bieleta de engate rápido; barra estabilizadora desconectável.
- Variações de escrita: disconector da barra estabilizadora; desconector da barra estabilisadora.

**Corretor de cáster** (`itm_corretor_caster`)

- Uso corrente, sem página conferida: Corretor de cáster; bucha excêntrica; correção de cáster; kit de correção de cáster; calço de cáster; parafuso excêntrico.
- Variações de escrita: corretor de kaster; coretor de cáster.

**Revisão da suspensão** (`itm_revisao_suspensao`)

- Em página aberta: Revisão da suspensão [F12]; barulho na suspensão [F3, F6, F12].
- Uso corrente, sem página conferida: suspensão revisada; refazer a suspensão; revisão do trem dianteiro; revisão do trem de rodagem.
- Variações de escrita: revisão da suspenção; revizão da suspensão.

**Amortecedor** (`itm_amortecedor`), sinônimos acrescentados

- Em página aberta: amortecedor com reservatório [F16].
- Uso corrente, sem página conferida: amortecedor regulável; amortecedor hidráulico; amortecedor vazando.

**Kit de lift** (`itm_kit_lift`), sinônimos acrescentados

- Em página aberta: lift de 2 polegadas [F10]; kit de suspensão [F7, F11]; levantar a suspensão [F11].
- Uso corrente, sem página conferida: lift de 3 polegadas.

**Feixe de molas** (`itm_feixe_molas`), sinônimos acrescentados

- Em página aberta: feixe de molas traseiro [F8].
- Uso corrente, sem página conferida: feixe reforçado; feixe de molas parabólico.

### Intervalos

Intervalo genérico só entra com fonte (BAS-02). Cada linha abaixo vem de uma página aberta e lida em 01/12/2026, com o trecho que sustenta o número. Vale uma página por linha, sem misturar números de páginas diferentes. Quando a página dá uma faixa, entrou o menor valor, e a faixa inteira fica anotada aqui. Nenhuma linha depende de modelo de veículo, e o manual do veículo sempre manda. O campo `approved_by` ficou vazio em todas as linhas: é do responsável. O critério completo e o fator de uso severo estão em `estrutura.md`.

2 linhas em `intervals.json` para itens deste sistema. Os outros itens ficam sem intervalo.

**Amortecedor** (`itm_amortecedor`): 40.000 km

- Página: [Magneti Marelli reforça manutenção preventiva em amortecedores (Revista O Mecânico)](https://omecanico.com.br/?p=50501).
- Trecho lido: "A Magneti Marelli Cofap recomenda a troca preventiva dos amortecedores em veículos em torno dos 40 mil km rodados, porém ressalta que a vida útil desse componente está ligada ao modo de conduzir o veículo, as condições do piso onde se trafega, além de outros fatores."
- Observação: A matéria é de 2005 e fala em troca preventiva "em torno" desse valor. O título cita o fabricante ouvido pela revista: é a citação da fonte.
- Outras páginas lidas sobre o tema: [Revista O Mecânico](https://omecanico.com.br/?p=32348): verificar a partir de 40 mil km em veículos novos e a cada 10 mil km desde a última revisão; [AutoPapo](https://autopapo.com.br/noticia/picaretagem-amortex-amortecedor/): revisão a cada 10 mil km; substituição a cada 50 mil km; [Vrum](https://www.vrum.com.br/colunistas/quando-trocar-amortecedor/): verificar a cada 10 mil quilômetros.

**Revisão da suspensão** (`itm_revisao_suspensao`): 10.000 km

- Página: [Como e quando fazer a manutenção da suspensão do carro? (Autoesporte)](https://autoesporte.globo.com/servicos/manutencao-de-automoveis/noticia/2025/08/como-fazer-manutencao-suspensao-carro.ghtml).
- Trecho lido: "Apesar de não haver um intervalo fixo para a troca de componentes, os fabricantes recomendam que o sistema seja inspecionado a cada 10 mil quilômetros, ou sempre que houver mudança no comportamento do carro"
- Observação: A linha é a periodicidade da revisão da suspensão, não a troca de uma peça.
- Outras páginas lidas sobre o tema: [Canal Dana, canal de fabricante de autopeças](https://dana.com.br/canaldana/2021/02/24/revisao-preventiva-do-sistema-de-suspensao-garante-durabilidade-das-pecas): a cada 10 mil km, depois dos 40 mil km; [Revista O Mecânico](https://omecanico.com.br/veja-como-identificar-os-sinais-de-desgastes-da-suspensao): a cada 10.000 km, depois dos 40.000 km; [Revista O Mecânico](https://omecanico.com.br/avaliacao-e-substituicao-de-pivos-e-terminais-exigem-atencao-na-hora-da-manutencao): ao menos uma revisão anual; [Viemar, fabricante de pivôs e terminais](https://viemar.com/blog/voce-mecanico/pivos-de-suspensao-saiba-por-que-se-deve-substitui-los-em-pares): inspeção a cada 5.000 km, no mínimo; [Quatro Rodas](https://quatrorodas.abril.com.br/auto-servico/suspensao-de-carros-modernos-tambem-precisa-de-engraxamento): 10.000 km (revisão).

Para os itens que não aparecem acima não foi procurado intervalo: são peças trocadas quando gastam ou quebram, ou serviços feitos quando há necessidade. Sem fonte, o campo fica vazio (BAS-02).

### Inspeções antes da viagem

Cada tipo de ficha tem uma inspeção padrão, que vale para todo item sem linha própria. Inspeção específica só entra com fonte (BAS-04): a página sustenta o que conferir, e o momento de conferir vem do checklist. Os textos estão em `packages/texts/baseline.json`, sem número, sem marca e sem especificação: texto neutro nas linhas de segurança, voz do carro nas outras.

4 linhas específicas em `inspections.json` para itens deste sistema, com 3 textos.

**`inspection.item.bucha_suspensao`**: Bucha da suspensão (`itm_bucha_suspensao`)

- Texto: "Confere se minhas buchas têm rachadura ou ressecamento."
- Segurança: não.
- Página: [Ruídos na suspensão: como identificar e resolver 5 problemas comuns](https://blog.mmcofap.com.br/2025/07/07/ruidos-na-suspensao-como-identificar-e-resolver-5-problemas-comuns), Cofap (fabricante de autopeças).
- Trecho lido: "Uma inspeção visual pode revelar se as buchas estão danificadas. Se houver rachaduras ou ressecamento, a troca é necessária para evitar danos maiores a outras peças."

**`inspection.item.grampo_mola`**: Feixe de molas (`itm_feixe_molas`) e Grampo de mola (`itm_grampo_mola`)

- Texto: "Feixe de molas: conferir o aperto dos grampos."
- Segurança: sim, por fixação (CHK-05).
- Página: [Grampo para Feixe de Molas e Suspensão](https://cmsmolas.com.br/grampo), CMS Molas (fabricante e distribuidor de molas).
- Trecho lido: "Verifique o torque de aperto do grampo de feixe a cada revisão"
- Observação: A página manda conferir a cada revisão. Nenhum valor de torque entrou.

**`inspection.item.pivo_suspensao`**: Pivô de suspensão (`itm_pivo_suspensao`)

- Texto: "Confere se meus pivôs estão com folga: com a roda fora do chão, ela não pode ter jogo."
- Segurança: não (segue a marcação do item, que é falsa).
- Página: [Ruídos na suspensão: como identificar e resolver 5 problemas comuns](https://blog.mmcofap.com.br/2025/07/07/ruidos-na-suspensao-como-identificar-e-resolver-5-problemas-comuns), Cofap (fabricante de autopeças).
- Trecho lido: "Para verificar o estado dos pivôs, levante o carro e cheque se há folga nas rodas."

Este sistema tem 28 itens em ficha de suspensão. 4 têm inspeção própria; os outros 24 usam a inspeção padrão da ficha.

Foi procurada página para Amortecedor (`itm_amortecedor`), sem achar uma que servisse pelo critério de fonte. Fica na inspeção padrão da ficha.

### Inspeções de saída por terreno

2 linhas de `terrains.json` apontam para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Pedra** (`ter_pedra`), Suspensão dianteira (`cmp_suspensao_dianteira`): `inspection.terrain.pedra_reaperto_dianteira`

- Texto: "Suspensão dianteira: mandar reapertar. Em terreno acidentado, a trepidação solta as peças mais fácil do que no asfalto."
- Segurança: sim, por fixação (CHK-05).
- Página: [Veículos off-road precisam de cuidados especiais](https://jornaldocarro.estadao.com.br/oficina-mobilidade/veiculos-off-road-precisam-de-cuidados-especiais/), Jornal do Carro, Estadão (imprensa automotiva, conteúdo de responsabilidade do anunciante).
- Ressalva sobre a página: fonte limítrofe: a página é marcada como conteúdo de responsabilidade do anunciante.
- Trecho lido: "Também é importante fazer reapertos na suspensão do veículo 4×4 com certa frequência. Andar em terrenos acidentados, que causam muita trepidação, faz com que essas peças móveis se soltem com maior facilidade do que no asfalto."

**Pedra** (`ter_pedra`), Suspensão traseira (`cmp_suspensao_traseira`): `inspection.terrain.pedra_reaperto_traseira`

- Texto: "Suspensão traseira: mandar reapertar. Em terreno acidentado, a trepidação solta as peças mais fácil do que no asfalto."
- Segurança: sim, por fixação (CHK-05).
- Página: [Veículos off-road precisam de cuidados especiais](https://jornaldocarro.estadao.com.br/oficina-mobilidade/veiculos-off-road-precisam-de-cuidados-especiais/), Jornal do Carro, Estadão (imprensa automotiva, conteúdo de responsabilidade do anunciante).
- Ressalva sobre a página: fonte limítrofe: a página é marcada como conteúdo de responsabilidade do anunciante.
- Trecho lido: "Também é importante fazer reapertos na suspensão do veículo 4×4 com certa frequência. Andar em terrenos acidentados, que causam muita trepidação, faz com que essas peças móveis se soltem com maior facilidade do que no asfalto."

### Inspeções de volta por ocorrência

4 linhas de `occurrences.json` apontam para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Lama pesada** (`occ_lama_pesada`), Suspensão dianteira (`cmp_suspensao_dianteira`): `inspection.post_trip.lama_amortecedores_dianteiros`

- Texto: "Passei por lama pesada: tira o barro dos meus amortecedores dianteiros. Barro acumulado esconde vazamento."
- Segurança: não.
- Página: [Revisão pós-férias: por que é tão importante?](https://bovenau.com.br/blog/revisao-pos-ferias-por-que-e-tao-importante), Bovenau (fabricante de macacos e ferramentas).
- Trecho lido: "Uma vez que o barro fica acumulado nos amortecedores, ele pode mascarar pequenos vazamentos e dificultar a detecção de alguns defeitos, bem como provocar ruídos e vibrações nas rodas."

**Lama pesada** (`occ_lama_pesada`), Suspensão traseira (`cmp_suspensao_traseira`): `inspection.post_trip.lama_amortecedores_traseiros`

- Texto: "Passei por lama pesada: tira o barro dos meus amortecedores traseiros. Barro acumulado esconde vazamento."
- Segurança: não.
- Página: [Revisão pós-férias: por que é tão importante?](https://bovenau.com.br/blog/revisao-pos-ferias-por-que-e-tao-importante), Bovenau (fabricante de macacos e ferramentas).
- Trecho lido: "Uma vez que o barro fica acumulado nos amortecedores, ele pode mascarar pequenos vazamentos e dificultar a detecção de alguns defeitos, bem como provocar ruídos e vibrações nas rodas."

**Impacto por baixo** (`occ_impacto_por_baixo`), Suspensão dianteira (`cmp_suspensao_dianteira`): `inspection.post_trip.impacto_suspensao_dianteira`

- Texto: "Bati por baixo: procura dano nos componentes da minha suspensão dianteira."
- Segurança: não.
- Página: [Seu 4x4 está pronto para encarar a para a próxima trilha?](https://militecbrasil.com.br/blog/4x4-encarar-proxima-trilha), Militec Brasil (blog de marca de aditivo).
- Ressalva sobre a página: fonte limítrofe: blog de marca; a página cita o próprio produto em outras frases, que não foram usadas.
- Trecho lido: "Inspeção visual: procure por vazamentos, mangueiras soltas ou danos em componentes da suspensão e direção."
- Observação: A página trata da inspeção depois da trilha em geral, não só depois de impacto.

**Impacto por baixo** (`occ_impacto_por_baixo`), Suspensão traseira (`cmp_suspensao_traseira`): `inspection.post_trip.impacto_suspensao_traseira`

- Texto: "Bati por baixo: procura dano nos componentes da minha suspensão traseira."
- Segurança: não.
- Página: [Seu 4x4 está pronto para encarar a para a próxima trilha?](https://militecbrasil.com.br/blog/4x4-encarar-proxima-trilha), Militec Brasil (blog de marca de aditivo).
- Ressalva sobre a página: fonte limítrofe: blog de marca; a página cita o próprio produto em outras frases, que não foram usadas.
- Trecho lido: "Inspeção visual: procure por vazamentos, mangueiras soltas ou danos em componentes da suspensão e direção."
- Observação: A página trata da inspeção depois da trilha em geral, não só depois de impacto.

### Intervalos e inspeções com segurança

Além dos itens novos listados acima, estas linhas tratam de tema de segurança. O agente não aprovou nenhuma: ficam para o responsável aprovar na C5 (BAS-08).

- Inspeção antes da viagem de `itm_feixe_molas` (Feixe de molas): `inspection.item.grampo_mola`.
- Inspeção antes da viagem de `itm_grampo_mola` (Grampo de mola): `inspection.item.grampo_mola`.
- Inspeção de saída, pedra (`ter_pedra`), Suspensão dianteira: `inspection.terrain.pedra_reaperto_dianteira`.
- Inspeção de saída, pedra (`ter_pedra`), Suspensão traseira: `inspection.terrain.pedra_reaperto_traseira`.

### O que ficou de fora

- Altura de lift, carga de mola e curso de amortecedor como dado do dicionário: são campos do registro, preenchidos pelo dono.
- Suspensão a ar completa, com compressor e válvulas: só a mola a ar (bolsa) entrou.

### Pontos para a revisão do responsável

- "Barra Panhard" leva um nome próprio (o do inventor da peça), que é o nome técnico corrente; não é marca. Vale conferir se fica como nome do item.
- Termos em inglês do nicho que entram como sinônimo: "four link" e "4 link" (braços de quatro pontos), "sway bar disconnect" (desconector da barra estabilizadora), "coilover" (nome do item, sem equivalente corrente em português).
- Os sinônimos "lift de 2 polegadas" e "lift de 3 polegadas" (kit lift) trazem uma medida no texto. Entram só como termo de busca; a altura de verdade vai no campo do registro.
- Nenhum item de suspensão leva segurança: BAS-08 não lista suspensão entre os temas.
- A linha do amortecedor vem de matéria de 2005, que fala em troca preventiva "em torno" de 40 mil km. Vale decidir se fica.
- As linhas de grampo de mola seguem a regra de fixação do checklist (CHK-05) e levam segurança; bucha e pivô seguem a marcação do item, que é falsa.
