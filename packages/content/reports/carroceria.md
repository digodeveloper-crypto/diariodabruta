# Baseline, sistema: carroceria

Levantamento da baseline (BAS-01) em duas levas, as duas feitas em 01/12/2026. A primeira (tarefa C2a) trouxe uma amostra de itens com sinônimos. A segunda (tarefa C2b) completa o sistema. A primeira leva está aqui como foi entregue; o que veio depois dela está na segunda.

## Resumo do sistema

42 itens e 279 sinônimos: 12 itens da primeira leva e 30 da segunda. Média de 6,6 sinônimos por item; o item com menos sinônimos tem 5.

Componentes do sistema em `components.json`: Carroceria (`cmp_carroceria`).

Nenhum item deste sistema leva a marcação de segurança.

Na segunda leva entraram também, para os itens e componentes deste sistema: 1 intervalo com fonte, 5 inspeções específicas antes da viagem, 1 inspeção de saída por terreno e 2 inspeções de volta por ocorrência. A página e o trecho lido de cada linha estão na segunda leva.

## Primeira leva (C2a)

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

### O que foi coberto

12 itens e 77 sinônimos.

Componentes do sistema em `components.json`: Carroceria (`cmp_carroceria`).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_para_choque_impulsao` | Para-choque de impulsão | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_quebra_mato` | Quebra-mato | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 5 |
| `itm_protetor_carter` | Protetor de cárter | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_estribo` | Estribo | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_rock_slider` | Rock slider | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_santo_antonio` | Santo-antônio | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_capota_maritima` | Capota marítima | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_protetor_cacamba` | Protetor de caçamba | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_rack_teto` | Rack de teto | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 8 |
| `itm_engate_reboque` | Engate de reboque | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_palheta_limpador` | Palheta do limpador | peça de desgaste (`wear_part`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_lavagem_tecnica` | Lavagem técnica | serviço (`service`) | Carroceria (`cmp_carroceria`) | serviço simples | 7 |

A amostra cobre proteções (para-choque de impulsão, quebra-mato, protetor de cárter, rock slider), acessórios de picape (estribo, santo-antônio, capota marítima, protetor de caçamba, engate), o rack de teto, a palheta do limpador e a lavagem técnica, que é serviço simples (PRD, seção 11).

### Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

### Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | Casa das Capotas (blog de loja) | Acessórios para picape: quais instalar primeiro? | https://blog.casadascapotas.com.br/acessorios-para-picape-instalar-primeiro/ |
| F2 | Keko (blog de fabricante) | Acessórios para Picape 2026: tendências, uso e legalidade | https://blog.keko.com.br/acessorios-para-picape/ |
| F3 | Olhar Digital | Santo Antônio de picape: para que serve e qual a origem do nome | https://olhardigital.com.br/2025/03/23/carros-e-tecnologia/santo-antonio-de-picape-para-que-serve-e-qual-a-origem-do-nome/ |
| F4 | King4x4 (blog de loja) | O que é Overland 4x4? Guia de Equipamentos e Como Começar | https://www.king4x4.com.br/blog/o-que-e-overland-4x4-guia-completo-equipamentos-e-como-comecar |
| F5 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F6 | AutoPapo | Manutenção de carro: veja 5 itens normalmente esquecidos | https://autopapo.com.br/noticia/5-itens-manutencao-carro-esquecidos/ |

Duas das páginas são blog de loja e de fabricante de acessórios. Serviram só para conferir como o público chama os acessórios; nenhum produto nem marca delas entrou.

### Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 15 de 63 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Para-choque de impulsão** (`itm_para_choque_impulsao`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Para-choque de impulsão; overbumper; impulsão; para-choque dianteiro de aço.
- Variações de escrita: parachoque de impulsão; para-choque de impulção; over bumper.

**Quebra-mato** (`itm_quebra_mato`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Quebra-mato; bull bar; protetor frontal.
- Variações de escrita: quebramato; quebra-matu; qebra mato.

**Protetor de cárter** (`itm_protetor_carter`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Protetor de cárter; peito de aço; protetor do motor; chapa de proteção; skid plate; protetor de cárter de aço.
- Variações de escrita: protetor de cater.

**Estribo** (`itm_estribo`)

- Em página aberta: Estribo [F1, F2]; estribo lateral [F1, F2].
- Uso corrente, sem página conferida: estribo tubular; estribo de alumínio; degrau lateral.
- Variações de escrita: estrivo; istribo.

**Rock slider** (`itm_rock_slider`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Rock slider; slider; protetor de soleira; protetor lateral; rock rail.
- Variações de escrita: rock slaider; roque slider; rockslider.

**Santo-antônio** (`itm_santo_antonio`)

- Em página aberta: Santo-antônio [F1, F2, F3]; roll bar [F3].
- Uso corrente, sem página conferida: barra de proteção da caçamba; arco de proteção; santo antônio duplo; sto antonio (abreviação).
- Variações de escrita: santantonio; santo antonho.

**Capota marítima** (`itm_capota_maritima`)

- Em página aberta: Capota marítima [F1, F2].
- Uso corrente, sem página conferida: lona marítima; capota da caçamba; lona da caçamba; capota de lona.
- Variações de escrita: capota maritma; capota marítina.

**Protetor de caçamba** (`itm_protetor_cacamba`)

- Em página aberta: Protetor de caçamba [F1, F2].
- Uso corrente, sem página conferida: revestimento da caçamba; forro da caçamba; bedliner; liner da caçamba.
- Variações de escrita: protetor de cassamba; protetor de caçanba.

**Rack de teto** (`itm_rack_teto`)

- Em página aberta: Rack de teto [F4]; bagageiro [F1, F4]; rack [F1, F2, F3, F4].
- Uso corrente, sem página conferida: bagageiro de teto; barras de teto; longarina de teto; travessas de teto.
- Variações de escrita: rak de teto; raque de teto.

**Engate de reboque** (`itm_engate_reboque`)

- Em página aberta: Engate de reboque [F1, F2]; engate [F1, F2].
- Uso corrente, sem página conferida: engate traseiro; bola de reboque; engate removível.
- Variações de escrita: engate de reboqui; emgate de reboque.

**Palheta do limpador** (`itm_palheta_limpador`)

- Em página aberta: Palheta do limpador [F5, F6]; palheta [F5, F6]; limpador de para-brisa [F5, F6]; palheta traseira [F6].
- Uso corrente, sem página conferida: palheta do para-brisa; borracha do limpador.
- Variações de escrita: paleta do limpador; palheta do linpador.

**Lavagem técnica** (`itm_lavagem_tecnica`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Lavagem técnica; lavagem por baixo; lavagem de chassi; lavagem pós-trilha; lavagem completa; lavagem detalhada.
- Variações de escrita: lavajem técnica; lavagen tecnica.

### O que ficou de fora

- Um apelido do quebra-mato que não foi conferido em página nenhuma ("mata-cachorro") ficou fora.
- Capacidade de carga de rack, de engate e de estribo: é dado do fabricante do acessório e do veículo.

### Pontos para a revisão do responsável

- Para-choque de impulsão, quebra-mato, protetor de cárter, rock slider e lavagem técnica não aparecem em nenhuma página aberta; são uso corrente do nicho.
- O protetor de cárter está na carroceria. A alternativa seria o motor.
- "Peito de aço" e "skid plate" apontam para o protetor de cárter; "bagageiro", para o rack de teto.
- A legalidade de quebra-mato e de para-choque de impulsão não é assunto da baseline; nada foi registrado.

A lista do que ficava para a segunda leva saiu deste relatório: o que foi levantado está abaixo, e o que continuou de fora está em "O que ficou de fora".

## Segunda leva (C2b)

### Itens novos

30 itens novos, com 198 sinônimos.

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_para_choque_traseiro` | Para-choque traseiro | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_alargador_paralama` | Alargador de para-lama | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_para_barro` | Para-barro | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_capota_rigida` | Capota rígida | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_suporte_estepe` | Suporte de estepe | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_escada` | Escada traseira | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_pelicula` | Película | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_protecao_pintura` | Proteção de pintura | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_polimento` | Polimento | serviço (`service`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_borracha_porta` | Borracha de porta | peça de desgaste (`wear_part`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_vidro` | Vidro | peça de desgaste (`wear_part`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_para_brisa` | Para-brisa | peça de desgaste (`wear_part`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_retrovisor` | Retrovisor | peça de desgaste (`wear_part`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_maquina_vidro` | Máquina de vidro | peça de desgaste (`wear_part`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_fechadura` | Fechadura | peça de desgaste (`wear_part`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_amortecedor_tampa` | Amortecedor da tampa traseira | peça de desgaste (`wear_part`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_tampa_cacamba` | Tampa da caçamba | peça de desgaste (`wear_part`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_grade_frontal` | Grade frontal | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_funilaria` | Funilaria e pintura | serviço (`service`) | Carroceria (`cmp_carroceria`) | - | 8 |
| `itm_tratamento_ferrugem` | Tratamento de ferrugem | serviço (`service`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_reforco_chassi` | Reforço de chassi | serviço (`service`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_protetor_cambio` | Protetor de câmbio | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_extensor_cacamba` | Extensor de caçamba | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_caixa_ferramentas_cacamba` | Caixa de ferramentas da caçamba | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_suporte_bicicleta` | Suporte de bicicleta | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_rack_cacamba` | Rack de caçamba | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_calha_chuva` | Calha de chuva | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_bau_teto` | Baú de teto | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_reservatorio_limpador` | Reservatório do limpador | peça de desgaste (`wear_part`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_motor_limpador` | Motor do limpador | peça de desgaste (`wear_part`) | Carroceria (`cmp_carroceria`) | - | 6 |

### Sinônimos acrescentados a itens da primeira leva

4 sinônimos acrescentados a 2 itens. Nenhum sinônimo da primeira leva foi tirado ou mudado.

| Código | Nome | Antes | Acrescentados | Agora |
| --- | --- | --- | --- | --- |
| `itm_protetor_carter` | Protetor de cárter | 6 | 2 | 8 |
| `itm_rack_teto` | Rack de teto | 8 | 2 | 10 |

### Linhas novas com segurança

Nenhuma linha nova deste sistema leva segurança.

### Fontes da segunda leva

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou em nome, sinônimo ou regra. As páginas da primeira leva mantêm o número que tinham; as novas seguem a contagem. Das 24 páginas novas, 4 são tópicos de fórum do nicho (BAS-07). Título de tópico de fórum ou de matéria pode citar modelo de veículo: é só a citação da fonte.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F7 | Portal do Trânsito | Dia do Motorista: saiba o que deve ser revisado na elétrica do carro | https://www.portaldotransito.com.br/noticias/dia-do-motorista-saiba-o-que-deve-ser-revisado-na-eletrica-do-carro/ |
| F8 | Mecanie | Embreagem - O que é, para que serve, onde fica e sintomas | https://artigos.mecanie.com.br/embreagem |
| F9 | Lisboa Car | Troca de Embreagem Porto Alegre - Garantia de 90 Dias | https://lisboacar.com.br/post/troca-de-embreagem-porto-alegre |
| F10 | Fórum 4x4 Brasil | Caixa de Transferência: troca dos o'rings do pino intermediário - DIY. [Arquivo] - 4x4 Brasil - Portal Off-Road - Fórum | https://www.4x4brasil.com.br/forum/archive/index.php/t-99158.html |
| F11 | Fórum 4x4 Brasil | Kit lift p/ Cherokee Sport [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-24642-p-3.html |
| F12 | Fórum 4x4 Brasil | "Body Lift"/Calço na Pajero TR4 [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-35498-p-3.html |
| F13 | Blogaragem | Bieleta ruim: como identificar e resolver esse problema | https://blogaragem.com.br/bieleta-ruim |
| F14 | Revista Reparação Automotiva | Diagnóstico e manutenção do sistema de freios do Fiat Argo | https://reparacaoautomotiva.com.br/2021/07/21/diagnostico-e-manutencao-do-sistema-de-freios-do-fiat-argo |
| F15 | Chiptronic (blog) | Carro fervendo: saiba o que significa e como resolver o problema | https://chiptronic.com.br/blog/carro-fervendo-saiba-o-que-significa-e-como-resolver-o-problema |
| F16 | Oficina Brasil | Substituição do radiador de ar quente do Fiat Palio Economy é trabalhosa mas necessária | https://oficinabrasil.com.br/noticia/consultor-ob/substituicao-do-radiador-de-ar-quente-do-fiat-palio-economy-e-trabalhosa-mas-necessaria |
| F17 | Autopapo | Extensor de caçamba para picapes é permitido por lei? | https://autopapo.com.br/noticia/extensor-de-cacamba-legislacao/ |
| F18 | Jovem Pan | Qual a diferença exata entre polimento, cristalização e vitrificação da pintura do carro? | https://jovempan.com.br/noticias/veiculos/qual-a-diferenca-exata-entre-polimento-cristalizacao-e-vitrificacao-da-pintura-do-carro.html |
| F19 | Autopapo | Vale a pena aplicar PPF no carro? Respondemos as principais dúvidas | https://autopapo.com.br/noticia/aplicacao-de-ppf-em-carros/ |
| F20 | Autopapo | Modificações em carros: o que é permitido (ou não) pela lei | https://autopapo.com.br/noticia/carros-modificados-o-que-a-lei-permite/ |
| F21 | Autopapo (Blog do Boris) | Calha de chuva para carros: vale a pena? | https://autopapo.com.br/blog-do-boris/calha-de-chuva-para-carros-vale-a-pena/ |
| F22 | Blog Zapay | Funilaria Automotiva: Serviços, Valores, Cuidados e mais | https://blog.usezapay.com.br/veiculo/funilaria-automotiva |
| F23 | Doutor Multas | Retrovisor: Guia Completo | https://doutormultas.com.br/retrovisor/ |
| F24 | Qual Melhor Comprar | Qual Melhor Protetor de Cárter Para 4x4: Como Escolher | https://qualmelhorcomprar.com.br/qual-melhor-protetor-de-carter-para-4x4 |
| F25 | Comprecar | Como fazer higienização do carro passo a passo | https://www.comprecar.com.br/blog/2020/04/23/como-higienizar-o-carro-para-evitar-a-covid-19 |
| F26 | Mecânica Online | Consumidor brasileiro aponta câmera de ré como item importante | https://mecanicaonline.com.br/?p=68174 |
| F27 | Portal do Trânsito | Dashcams: saiba o que é e qual a sua relação com a segurança | https://www.portaldotransito.com.br/noticias/mobilidade-e-tecnologia/seguranca/dashcams-saiba-o-que-e-e-qual-a-sua-relacao-com-a-seguranca/ |
| F28 | Pedal Commander | Acessórios essenciais para off-road e um dia melhor na trilha | https://pedalcommander.com/pt-br/blogs/backyard/essential-off-road-accessories |
| F29 | Tendaro | O que levar para acampar? 7 itens essenciais para acampamento | https://www.tendaro.com.br/vai-acampar-7-itens-essenciais-para-o-acampamento-perfeito/ |
| F30 | Fórum MaCamp | Flip-Pac camper nacional para nossas picapes - Fórum MaCamp | https://macamp.com.br/forum/topico/flip-pac-camper-nacional-para-nossas-picapes/page/8/ |

### Termos e de onde vieram

O método é o da primeira leva: cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app. Termo de mais de uma palavra foi procurado em todas as páginas lidas; termo de uma palavra só, apenas nas páginas do próprio sistema. Os achados de uma palavra só e os achados em página de outro sistema foram lidos um a um, e o que aparecia com outro sentido, em menu de site ou em anúncio foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Nesta leva, 48 de 172 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta. Os outros 124 são uso corrente.

**Para-choque traseiro** (`itm_para_choque_traseiro`)

- Em página aberta: Para-choque traseiro [F12, F17]; parachoque traseiro [F11].
- Uso corrente, sem página conferida: para-choque traseiro de aço; para-choque traseiro off-road; para-choque traseiro com suporte de estepe.
- Variações de escrita: para-choque trazeiro; parachoque trazero.

**Alargador de para-lama** (`itm_alargador_paralama`)

- Em página aberta: Alargador de para-lama [F11].
- Uso corrente, sem página conferida: alargador de paralama; fender flare; alargador; overfender; moldura de para-lama.
- Variações de escrita: alargado de para-lama; alargador de para-lhama.

**Para-barro** (`itm_para_barro`)

- Uso corrente, sem página conferida: Para-barro; parabarro; lameira; apara-barro; aparabarro; para-lama de borracha.
- Variações de escrita: para-baro; para barru.

**Capota rígida** (`itm_capota_rigida`)

- Em página aberta: Capota rígida [F1, F2]; capota de fibra [F30].
- Uso corrente, sem página conferida: capota de aço; hard top; capota de fibra da caçamba; canopy.
- Variações de escrita: capota rijida; capota rígda.

**Suporte de estepe** (`itm_suporte_estepe`)

- Em página aberta: porta-estepe [F30].
- Uso corrente, sem página conferida: Suporte de estepe; suporte de estepe traseiro; suporte de estepe na caçamba; suporte basculante de estepe.
- Variações de escrita: suporte de stepe; suporte de estepi.

**Escada traseira** (`itm_escada`)

- Uso corrente, sem página conferida: Escada traseira; escada de teto; escada do rack; escada lateral; escada de acesso ao teto.
- Variações de escrita: escada trazeira; iscada traseira.

**Película** (`itm_pelicula`)

- Em página aberta: Película [F20, F24].
- Uso corrente, sem página conferida: película de vidro; película solar; película escurecedora; película de controle solar; película antivandalismo.
- Variações de escrita: pelícola; pelíkula.

**Proteção de pintura** (`itm_protecao_pintura`)

- Em página aberta: Proteção de pintura [F19]; película de proteção de pintura [F19]; PPF (abreviação) [F19]; vitrificação [F18, F19]; envelopamento [F19, F20, F22].
- Uso corrente, sem página conferida: coating cerâmico.
- Variações de escrita: protessão de pintura; vitrificassão.

**Polimento** (`itm_polimento`)

- Em página aberta: Polimento [F18, F19, F22]; polimento da pintura [F18]; polimento técnico [F18]; cristalização [F18]; espelhamento [F18].
- Uso corrente, sem página conferida: enceramento.
- Variações de escrita: polimeto; pulimento.

**Borracha de porta** (`itm_borracha_porta`)

- Em página aberta: Borracha de porta [F25]; borracha de vedação [F14].
- Uso corrente, sem página conferida: guarnição da porta; borracha da tampa traseira; pestana; canaleta do vidro.
- Variações de escrita: borraxa de porta; borracha de polta.

**Vidro** (`itm_vidro`)

- Em página aberta: Vidro [F1, F2, F6, F18, F20, F21, F23]; vidro lateral [F20, F30]; vidro traseiro [F1, F2, F6, F10, F23].
- Uso corrente, sem página conferida: vidro da porta; troca de vidro; vigia.
- Variações de escrita: vidru; vridro.

**Para-brisa** (`itm_para_brisa`)

- Em página aberta: Para-brisa [F5, F6, F13, F16, F18, F20, F21, F25, F27, F28]; parabrisa [F5, F21, F23]; vidro dianteiro [F20, F21].
- Uso corrente, sem página conferida: troca do para-brisa; para-brisa trincado; reparo de para-brisa.
- Variações de escrita: para-briza; parabriza.

**Retrovisor** (`itm_retrovisor`)

- Em página aberta: Retrovisor [F17, F19, F23]; espelho retrovisor [F23, F26]; retrovisor externo [F26]; espelho lateral [F23].
- Uso corrente, sem página conferida: lente do retrovisor; capa do retrovisor.
- Variações de escrita: retrovizor; retovisor.

**Máquina de vidro** (`itm_maquina_vidro`)

- Em página aberta: vidro elétrico [F7, F9].
- Uso corrente, sem página conferida: Máquina de vidro; máquina do vidro elétrico; motor do vidro elétrico; levantador de vidro.
- Variações de escrita: máquina de vidru; máquina de vridro.

**Fechadura** (`itm_fechadura`)

- Em página aberta: trava elétrica [F2, F7, F9].
- Uso corrente, sem página conferida: Fechadura; fechadura da porta; trinco da porta; fechadura da tampa traseira; maçaneta.
- Variações de escrita: fexadura; fechadula.

**Amortecedor da tampa traseira** (`itm_amortecedor_tampa`)

- Uso corrente, sem página conferida: Amortecedor da tampa traseira; amortecedor da tampa da caçamba; amortecedor do capô; mola a gás; amortecedor da tampa do porta-malas; pistão da tampa.
- Variações de escrita: amortecedor da tanpa traseira; amortecedor da tampa trazeira.

**Tampa da caçamba** (`itm_tampa_cacamba`)

- Em página aberta: tampa traseira [F17].
- Uso corrente, sem página conferida: Tampa da caçamba; tampa traseira da caçamba; trava da tampa da caçamba; cabo da tampa traseira.
- Variações de escrita: tampa da cassamba; tanpa da caçamba.

**Grade frontal** (`itm_grade_frontal`)

- Em página aberta: grade dianteira [F15].
- Uso corrente, sem página conferida: Grade frontal; grade do radiador; grade do para-choque; grade personalizada.
- Variações de escrita: grade fromtal; gradi frontal.

**Funilaria e pintura** (`itm_funilaria`)

- Em página aberta: Funilaria e pintura [F8, F9]; funilaria [F22, F24]; pintura [F1, F18, F19, F20, F22, F24]; martelinho de ouro [F9, F22].
- Uso corrente, sem página conferida: lanternagem; retoque de pintura; chapeação.
- Variações de escrita: fonilaria; funilaria e pimtura.

**Tratamento de ferrugem** (`itm_tratamento_ferrugem`)

- Em página aberta: Tratamento de ferrugem [F22]; antiferrugem [F24].
- Uso corrente, sem página conferida: tratamento anticorrosivo; proteção anticorrosiva do chassi; emborrachamento do chassi; pintura do chassi.
- Variações de escrita: tratamento de ferrujem; tratameto de ferrugem.

**Reforço de chassi** (`itm_reforco_chassi`)

- Em página aberta: alinhamento de chassi [F22].
- Uso corrente, sem página conferida: Reforço de chassi; chassi reforçado; solda no chassi; chassi trincado; longarina trincada.
- Variações de escrita: reforso de chassi; reforço de xassi.

**Protetor de câmbio** (`itm_protetor_cambio`)

- Uso corrente, sem página conferida: Protetor de câmbio; protetor da caixa de câmbio; protetor da caixa de transferência; chapa de proteção do câmbio; skid do câmbio; protetor de transmissão.
- Variações de escrita: protetor de canbio; protetô de câmbio.

**Extensor de caçamba** (`itm_extensor_cacamba`)

- Em página aberta: Extensor de caçamba [F17]; prolongador de caçamba [F17]; divisor de caçamba [F1].
- Uso corrente, sem página conferida: grade da caçamba; bed extender.
- Variações de escrita: extensor de cassamba; estensor de caçamba.

**Caixa de ferramentas da caçamba** (`itm_caixa_ferramentas_cacamba`)

- Em página aberta: caixa de caçamba [F1].
- Uso corrente, sem página conferida: Caixa de ferramentas da caçamba; baú da caçamba; caixa de alumínio da caçamba; baú de alumínio.
- Variações de escrita: caixa de feramentas da caçamba; baú da cassamba.

**Suporte de bicicleta** (`itm_suporte_bicicleta`)

- Em página aberta: Suporte de bicicleta [F2].
- Uso corrente, sem página conferida: suporte de bike; rack de bicicleta; suporte de bike de engate; suporte de bike de teto.
- Variações de escrita: suporte de bicicreta; suporte de biscicleta.

**Rack de caçamba** (`itm_rack_cacamba`)

- Em página aberta: Rack de caçamba [F29].
- Uso corrente, sem página conferida: bed rack; estrutura de caçamba; rack overland; gaiola da caçamba.
- Variações de escrita: rack de cassamba; rak de caçamba.

**Calha de chuva** (`itm_calha_chuva`)

- Em página aberta: Calha de chuva [F20, F21].
- Uso corrente, sem página conferida: defletor de chuva; calha de porta; defletor de janela; calha dos vidros.
- Variações de escrita: calha de xuva; caia de chuva.

**Baú de teto** (`itm_bau_teto`)

- Em página aberta: caixa de teto [F1].
- Uso corrente, sem página conferida: Baú de teto; maleiro de teto; bagageiro fechado de teto; box de teto.
- Variações de escrita: baú de tetu; bahú de teto.

**Reservatório do limpador** (`itm_reservatorio_limpador`)

- Uso corrente, sem página conferida: Reservatório do limpador; reservatório de água do para-brisa; bomba do esguicho; esguicho do para-brisa; lavador de para-brisa; bico do esguicho.
- Variações de escrita: resevatório do limpador; reservatório do limpado.

**Motor do limpador** (`itm_motor_limpador`)

- Uso corrente, sem página conferida: Motor do limpador; motor do limpador de para-brisa; braço do limpador; mecanismo do limpador; haste do limpador.
- Variações de escrita: motor do limpado; mortor do limpador.

**Protetor de cárter** (`itm_protetor_carter`), sinônimos acrescentados

- Uso corrente, sem página conferida: protetor de cárter de alumínio; chapa do cárter.

**Rack de teto** (`itm_rack_teto`), sinônimos acrescentados

- Uso corrente, sem página conferida: rack de teto plataforma; rack de alumínio.

### Intervalos

Intervalo genérico só entra com fonte (BAS-02). Cada linha abaixo vem de uma página aberta e lida em 01/12/2026, com o trecho que sustenta o número. Vale uma página por linha, sem misturar números de páginas diferentes. Quando a página dá uma faixa, entrou o menor valor, e a faixa inteira fica anotada aqui. Nenhuma linha depende de modelo de veículo, e o manual do veículo sempre manda. O campo `approved_by` ficou vazio em todas as linhas: é do responsável. O critério completo e o fator de uso severo estão em `estrutura.md`.

1 linha em `intervals.json` para itens deste sistema. Os outros itens ficam sem intervalo.

**Palheta do limpador** (`itm_palheta_limpador`): 12 meses

- Página: [Bosch dá dicas de manutenção de palhetas (Revista O Mecânico)](https://omecanico.com.br/bosch-da-dicas-de-manutencao-de-palhetas).
- Trecho lido: "Desta maneira, a empresa recomenda a substituição das palhetas pelo menos uma vez por ano ou quando constarem no pára-brisa a formação de faixas e riscos, ruído ou trepidação, formação de névoa e falhas na limpeza."
- Observação: O título cita o fabricante ouvido pela revista: é a citação da fonte.
- Outras páginas lidas sobre o tema: [Mecânica Online](https://mecanicaonline.com.br/?p=156192): 12 meses; [Garagem360](https://garagem360.com.br/saiba-qual-e-o-momento-certo-para-trocar-as-palhetas-do-para-brisa): ao menos uma vez no ano.

Para os itens que não aparecem acima não foi procurado intervalo: são peças trocadas quando gastam ou quebram, ou serviços feitos quando há necessidade. Sem fonte, o campo fica vazio (BAS-02).

### Inspeções antes da viagem

Cada tipo de ficha tem uma inspeção padrão, que vale para todo item sem linha própria. Inspeção específica só entra com fonte (BAS-04): a página sustenta o que conferir, e o momento de conferir vem do checklist. Os textos estão em `packages/texts/baseline.json`, sem número, sem marca e sem especificação: texto neutro nas linhas de segurança, voz do carro nas outras.

5 linhas específicas em `inspections.json` para itens deste sistema, com 5 textos.

**`inspection.item.capota_maritima`**: Capota marítima (`itm_capota_maritima`)

- Texto: "Capota marítima: conferir travas, presilhas, tensores, borrachas e encaixes."
- Segurança: sim, por fixação (CHK-05).
- Página: [Cuidados Para Aumentar A Vida útil Da Sua Capota Marítima](https://www.flashcover.com.br/cuidados-para-aumentar-a-vida-util-da-sua-capota-maritima/), Flash Cover (fabricante de capotas).
- Trecho lido: "Sistema de travas, presilhas, tensores, borrachas e encaixes precisam estar em boas condições para garantir o funcionamento adequado da capota."

**`inspection.item.engate_bola`**: Engate de reboque (`itm_engate_reboque`)

- Texto: "Engate de reboque: conferir o aperto da bola, e se ela está gasta, amassada ou com folga."
- Segurança: sim, por fixação (CHK-05).
- Página: [Rabicho, bola e ponteira: as peças do engate](https://reboquesuniao.com.br/blog/pecas-do-engate-rabicho-bola-ponteira), Reboques União (fabricante de engates).
- Trecho lido: "Bola: confira o aperto antes de engatar a carretinha. Troque se estiver gasta, amassada ou com folga."

**`inspection.item.engate_luzes`**: Engate de reboque (`itm_engate_reboque`)

- Texto: "Se for levar reboque, testa todas as luzes dele com meus faróis e lanternas ligados, com o pisca-alerta e pisando no freio."
- Segurança: não.
- Página: [Principais erros ao instalar engates automotivos e como evitá-los](https://fortcarretaseengates.com.br/dicas/principais-erros-instalar-engates-automotivos), Fort Carretas e Engates (fabricante de engates).
- Trecho lido: "Teste completo: verifique todas as luzes da carreta, inclusive com faróis e lanternas do carro ligados, pisca alerta e frenagens fortes."
- Outras páginas lidas sobre o mesmo ponto: https://reboquesuniao.com.br/blog/pecas-do-engate-rabicho-bola-ponteira

**`inspection.item.protetor_carter`**: Protetor de cárter (`itm_protetor_carter`)

- Texto: "Protetor de cárter: conferir se está firme e sem dano."
- Segurança: sim, por fixação (CHK-05).
- Página: [Seu 4x4 está pronto para encarar a para a próxima trilha?](https://militecbrasil.com.br/blog/4x4-encarar-proxima-trilha), Militec Brasil (blog de marca de aditivo).
- Ressalva sobre a página: fonte limítrofe: blog de marca; a página cita o próprio produto em outras frases, que não foram usadas.
- Trecho lido: "Proteções: inspecione protetores de cárter e diferenciais para garantir que estão firmes e sem danos."

**`inspection.item.rack_teto`**: Rack de teto (`itm_rack_teto`)

- Texto: "Rack de teto: conferir se os parafusos de fixação estão bem apertados, e conferir de novo depois de alguns quilômetros."
- Segurança: sim, por fixação (CHK-05).
- Página: [Bagageiro - Quando o topete atrapalha](https://vrum.com.br/noticias/bagageiro-quando-o-topete-atrapalha), Vrum (imprensa automotiva).
- Trecho lido: "Depois de percorrer alguns quilômetros, o motorista deve verificar novamente se os parafusos de fixação estão bem apertados."

Este sistema tem 26 itens em ficha de acessório. 4 têm inspeção própria; os outros 22 usam a inspeção padrão da ficha.

Foi procurada página para Estribo (`itm_estribo`) e Capota rígida (`itm_capota_rigida`), sem achar uma que servisse pelo critério de fonte. Ficam na inspeção padrão da ficha.

### Inspeções de saída por terreno

1 linha de `terrains.json` aponta para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Asfalto longo** (`ter_asfalto_longo`), Carroceria (`cmp_carroceria`): `inspection.terrain.asfalto_limpador`

- Texto: "Confere se as palhetas do meu limpador varrem bem o vidro e enche o reservatório do lavador."
- Segurança: não.
- Página: [Seu carro está preparado para pegar estrada? Confira esse checklist](https://vrum.com.br/noticias/seu-carro-esta-preparado-para-pegar-estrada-confira-esse-checklist), Vrum (imprensa automotiva).
- Trecho lido: "conferir se as palhetas do limpador de para-brisa estão 'varrendo' bem o vidro. Não se esqueça de encher o reservatório de água para lavar os vidros."
- Outras páginas lidas sobre o mesmo ponto: https://blog.fras-le.com/revisao-para-viagens-longas

### Inspeções de volta por ocorrência

2 linhas de `occurrences.json` apontam para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Lama pesada** (`occ_lama_pesada`), Carroceria (`cmp_carroceria`): `inspection.post_trip.lama_lavagem`

- Texto: "Passei por lama pesada: lava meu chassi e meu motor. Lama parada segura umidade e dá corrosão."
- Segurança: não.
- Página: [Seu 4x4 está pronto para encarar a para a próxima trilha?](https://militecbrasil.com.br/blog/4x4-encarar-proxima-trilha), Militec Brasil (blog de marca de aditivo).
- Ressalva sobre a página: fonte limítrofe: blog de marca; a página cita o próprio produto em outras frases, que não foram usadas.
- Trecho lido: "Limpeza: lave o chassi e o motor para remover lama, sal e detritos que podem reter umidade e causar corrosão."
- Outras páginas lidas sobre o mesmo ponto: https://jornaldocarro.estadao.com.br/oficina-mobilidade/veiculos-off-road-precisam-de-cuidados-especiais/ ; https://www.agazeta.com.br/colunas/ricardo-barbosa/5-dicas-de-manutencao-para-a-sua-picape-rodar-bem-em-qualquer-tipo-de-estrada-0824

**Areia** (`occ_areia`), Carroceria (`cmp_carroceria`): `inspection.post_trip.areia_lavagem`

- Texto: "Andei na areia: me enxágua bem e lava minha parte de baixo, para tirar os resíduos."
- Segurança: não.
- Página: [Carro na praia: 8 dicas para evitar danos causados pela maresia](https://viemar.com/blog/voce-motorista/carro-na-praia-8-dicas-para-evitar-danos-causados-pela-maresia), Viemar (fabricante de autopeças).
- Trecho lido: "Assim, enxaguar bem o veículo para remover resíduos, lavar regularmente a parte inferior do carro e realizar manutenções preventivas ajudam a minimizar eventuais danos."

### Intervalos e inspeções com segurança

Além dos itens novos listados acima, estas linhas tratam de tema de segurança. O agente não aprovou nenhuma: ficam para o responsável aprovar na C5 (BAS-08).

- Inspeção antes da viagem de `itm_capota_maritima` (Capota marítima): `inspection.item.capota_maritima`.
- Inspeção antes da viagem de `itm_engate_reboque` (Engate de reboque): `inspection.item.engate_bola`.
- Inspeção antes da viagem de `itm_protetor_carter` (Protetor de cárter): `inspection.item.protetor_carter`.
- Inspeção antes da viagem de `itm_rack_teto` (Rack de teto): `inspection.item.rack_teto`.

### O que ficou de fora

- Peso e capacidade de carga de rack, engate e para-choque: são dado do fabricante do acessório e campo do registro.
- Regra legal sobre película, para-choque, quebra-mato e extensor de caçamba: não é conteúdo do dicionário.

### Pontos para a revisão do responsável

- Termos em inglês que entram como sinônimo: "fender flare" e "overfender" (alargador de para-lama), "hard top" e "canopy" (capota rígida), "bed rack" (rack de caçamba), "bed extender" (extensor de caçamba), "PPF" (proteção de pintura).
- "Martelinho de ouro" aponta para funilaria e pintura.
- "Vidro elétrico" aponta para a máquina de vidro; "trava elétrica" e "maçaneta", para a fechadura.
- "Protetor de câmbio" (chapa de proteção) ficou na carroceria, com o protetor de cárter. O protetor de tanque ficou no sistema de combustível.
- Nenhum item deste sistema leva segurança. O engate de reboque e o suporte de estepe são fixações que carregam peso; BAS-08 não os lista.
- As linhas de rack de teto, protetor de cárter, engate e capota marítima levam segurança pela regra de fixação do checklist (CHK-05), não por BAS-08. Vale confirmar o critério.
- A linha do protetor de cárter vem de blog de marca de aditivo; as frases que citam o produto não foram usadas.
