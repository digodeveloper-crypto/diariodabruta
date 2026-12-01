# Baseline, sistema: elétrica

Levantamento da baseline (BAS-01) em duas levas, as duas feitas em 01/12/2026. A primeira (tarefa C2a) trouxe uma amostra de itens com sinônimos. A segunda (tarefa C2b) completa o sistema. A primeira leva está aqui como foi entregue; o que veio depois dela está na segunda.

## Resumo do sistema

41 itens e 272 sinônimos: 12 itens da primeira leva e 29 da segunda. Média de 6,6 sinônimos por item; o item com menos sinônimos tem 4.

Componentes do sistema em `components.json`: Sistema elétrico (`cmp_eletrica`).

Nenhum item deste sistema leva a marcação de segurança.

Na segunda leva entraram também, para os itens e componentes deste sistema: 0 intervalos com fonte, 0 inspeções específicas antes da viagem, 1 inspeção de saída por terreno e 1 inspeção de volta por ocorrência. A página e o trecho lido de cada linha estão na segunda leva.

## Primeira leva (C2a)

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

### O que foi coberto

12 itens e 67 sinônimos.

Componentes do sistema em `components.json`: Sistema elétrico (`cmp_eletrica`).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_bateria` | Bateria | peça de desgaste (`wear_part`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_alternador` | Alternador | peça de desgaste (`wear_part`) | Sistema elétrico (`cmp_eletrica`) | - | 5 |
| `itm_motor_partida` | Motor de partida | peça de desgaste (`wear_part`) | Sistema elétrico (`cmp_eletrica`) | - | 5 |
| `itm_farol_auxiliar` | Farol auxiliar | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_barra_led` | Barra de LED | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_tomada_12v` | Tomada 12 V | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 5 |
| `itm_tomada_usb` | Tomada USB | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 4 |
| `itm_bateria_auxiliar` | Bateria auxiliar | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 7 |
| `itm_radio_px` | Rádio PX | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 5 |
| `itm_fusivel` | Fusível | peça de desgaste (`wear_part`) | Sistema elétrico (`cmp_eletrica`) | - | 5 |
| `itm_inversor` | Inversor de tensão | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_lampada_farol` | Lâmpada do farol | peça de desgaste (`wear_part`) | Sistema elétrico (`cmp_eletrica`) | - | 7 |

A amostra cobre bateria, alternador, motor de partida, fusível, lâmpada do farol e os acessórios elétricos mais lançados: farol auxiliar, barra de LED, tomadas, bateria auxiliar, rádio PX e inversor. Os acessórios usam a ficha elétrica, que pede de onde vem a energia, o fusível e como foi ligado.

### Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

### Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F2 | Portal do Trânsito | Dia do Motorista: saiba o que deve ser revisado na elétrica do carro | https://www.portaldotransito.com.br/noticias/dia-do-motorista-saiba-o-que-deve-ser-revisado-na-eletrica-do-carro/ |
| F3 | Revista O Mecânico | Bateria Automotiva em veículos leves | https://omecanico.com.br/bateria-automotiva-em-veiculos-leves/ |
| F4 | Autoentusiastas | Má ideia: ir para a trilha sem preparação | https://autoentusiastas.com.br/2016/05/uma-ideia-para-trilha-sem-estar-preparado/ |
| F5 | King4x4 (blog de loja) | O que é Overland 4x4? Guia de Equipamentos e Como Começar | https://www.king4x4.com.br/blog/o-que-e-overland-4x4-guia-completo-equipamentos-e-como-comecar |
| F6 | King4x4 (blog de loja) | 15 Acessórios Indispensáveis para Montar Overland | https://www.king4x4.com.br/blog/acessorios-para-overland-lista-completa |

### Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 13 de 62 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Bateria** (`itm_bateria`)

- Em página aberta: Bateria [F1, F2, F3, F4, F5, F6]; bateria principal [F2]; bateria do carro [F6]; bateria automotiva [F3].
- Uso corrente, sem página conferida: bateria de partida.
- Variações de escrita: bateira; batiria.

**Alternador** (`itm_alternador`)

- Em página aberta: Alternador [F1, F2, F3, F4].
- Uso corrente, sem página conferida: gerador; alternador de maior amperagem; revisão do alternador.
- Variações de escrita: auternador; alternadro.

**Motor de partida** (`itm_motor_partida`)

- Em página aberta: Motor de partida [F1, F3, F4]; partida [F1, F3, F4].
- Uso corrente, sem página conferida: motor de arranque; arranque; automático de partida.
- Variações de escrita: motor de patida.

**Farol auxiliar** (`itm_farol_auxiliar`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Farol auxiliar; farol de milha; milha; faróis de longo alcance; farol de LED auxiliar.
- Variações de escrita: farol de milia; farou auxiliar.

**Barra de LED** (`itm_barra_led`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Barra de LED; barra de luz; led bar; lightbar; barra de LED auxiliar.
- Variações de escrita: bara de led; barra de lede.

**Tomada 12 V** (`itm_tomada_12v`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Tomada 12 V; acendedor; tomada de acendedor; tomada auxiliar; acendedor de cigarro; tomada doze volts.

**Tomada USB** (`itm_tomada_usb`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Tomada USB; carregador USB; porta USB; entrada USB; saída USB.

**Bateria auxiliar** (`itm_bateria_auxiliar`)

- Em página aberta: Bateria auxiliar [F5].
- Uso corrente, sem página conferida: segunda bateria; bateria estacionária; bateria secundária; bateria extra; dual battery.
- Variações de escrita: bateria ausiliar; bateira auxiliar.

**Rádio PX** (`itm_radio_px`)

- Em página aberta: PX (abreviação) [F4]; rádio de comunicação [F4].
- Uso corrente, sem página conferida: Rádio PX; rádio amador; rádio comunicador; rádio faixa do cidadão.

**Fusível** (`itm_fusivel`)

- Em página aberta: Fusível [F3].
- Uso corrente, sem página conferida: fusível queimado; fusível lâmina; troca de fusível.
- Variações de escrita: fuzível; fusivil.

**Inversor de tensão** (`itm_inversor`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Inversor de tensão; inversor; inversor de energia; inversor 12v 110v; inversor de voltagem.
- Variações de escrita: inverçor; inversor de tenção.

**Lâmpada do farol** (`itm_lampada_farol`)

- Em página aberta: Lâmpada do farol [F2]; lâmpada [F2].
- Uso corrente, sem página conferida: lâmpada queimada; farol queimado; lâmpada de LED; lâmpada do farol baixo.
- Variações de escrita: lampida do farol; lâmpada do farou.

### O que ficou de fora

- Um nome comercial de lâmpada de LED muito usado: é marca.
- Um tipo de rádio que não foi conferido em página nenhuma ficou fora.
- Bitola de fio e amperagem de fusível: a pessoa preenche; a baseline não sugere valor.

### Pontos para a revisão do responsável

- Farol auxiliar, barra de LED, tomada 12 V, tomada USB e inversor não aparecem em nenhuma página aberta; são uso corrente.
- "Gerador" aponta para o alternador, que é uso antigo. No nicho, a palavra também serve para gerador portátil; conferir.
- "Rádio amador" aponta para o rádio PX, como muita gente fala, embora o radioamadorismo seja outro serviço; conferir.
- "Acendedor" aponta para a tomada 12 V.
- "Partida" e "arranque", sozinhos, apontam para o motor de partida; "automático de partida" também, embora seja uma peça dele.
- A central multimídia está no sistema interior, com a ficha elétrica.

A lista do que ficava para a segunda leva saiu deste relatório: o que foi levantado está abaixo, e o que continuou de fora está em "O que ficou de fora".

## Segunda leva (C2b)

### Itens novos

29 itens novos, com 194 sinônimos.

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_chave_geral` | Chave geral | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_rele` | Relé | peça de desgaste (`wear_part`) | Sistema elétrico (`cmp_eletrica`) | - | 7 |
| `itm_chicote` | Chicote elétrico | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 8 |
| `itm_painel_interruptores` | Painel de interruptores | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 8 |
| `itm_isolador_baterias` | Isolador de baterias | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_carregador_dcdc` | Carregador DC-DC | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_painel_solar` | Painel solar | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 7 |
| `itm_controlador_carga` | Controlador de carga | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 7 |
| `itm_caixa_fusiveis` | Caixa de fusíveis | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_disjuntor` | Disjuntor | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_conector_alta_corrente` | Conector de alta corrente | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 7 |
| `itm_voltimetro` | Voltímetro | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_cabo_bateria` | Cabo de bateria | peça de desgaste (`wear_part`) | Sistema elétrico (`cmp_eletrica`) | - | 7 |
| `itm_terminal_bateria` | Terminal de bateria | peça de desgaste (`wear_part`) | Sistema elétrico (`cmp_eletrica`) | - | 7 |
| `itm_regulador_voltagem` | Regulador de voltagem | peça de desgaste (`wear_part`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_buzina` | Buzina | peça de desgaste (`wear_part`) | Sistema elétrico (`cmp_eletrica`) | - | 7 |
| `itm_farol` | Farol | peça de desgaste (`wear_part`) | Sistema elétrico (`cmp_eletrica`) | - | 8 |
| `itm_lanterna_traseira` | Lanterna traseira | peça de desgaste (`wear_part`) | Sistema elétrico (`cmp_eletrica`) | - | 7 |
| `itm_lampada_sinalizacao` | Lâmpada de sinalização | peça de desgaste (`wear_part`) | Sistema elétrico (`cmp_eletrica`) | - | 7 |
| `itm_farol_neblina` | Farol de neblina | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_luz_re` | Luz de ré auxiliar | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 7 |
| `itm_iluminacao_cacamba` | Iluminação da caçamba | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_sinalizador_luminoso` | Sinalizador luminoso | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_antena` | Antena | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 7 |
| `itm_radio_vhf` | Rádio VHF | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 7 |
| `itm_gps` | GPS | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_rastreador` | Rastreador | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_alarme` | Alarme | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_leitura_falhas` | Leitura de falhas | serviço (`service`) | Sistema elétrico (`cmp_eletrica`) | - | 8 |

### Sinônimos acrescentados a itens da primeira leva

11 sinônimos acrescentados a 4 itens. Nenhum sinônimo da primeira leva foi tirado ou mudado.

| Código | Nome | Antes | Acrescentados | Agora |
| --- | --- | --- | --- | --- |
| `itm_bateria` | Bateria | 6 | 4 | 10 |
| `itm_farol_auxiliar` | Farol auxiliar | 6 | 3 | 9 |
| `itm_barra_led` | Barra de LED | 6 | 2 | 8 |
| `itm_radio_px` | Rádio PX | 5 | 2 | 7 |

### Linhas novas com segurança

Nenhuma linha nova deste sistema leva segurança.

### Fontes da segunda leva

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou em nome, sinônimo ou regra. As páginas da primeira leva mantêm o número que tinham; as novas seguem a contagem. Das 27 páginas novas, 6 são tópicos de fórum do nicho (BAS-07). Título de tópico de fórum ou de matéria pode citar modelo de veículo: é só a citação da fonte.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F7 | AutoPapo | Cinco peças que você precisa trocar a cada manutenção do carro | https://autopapo.com.br/noticia/cinco-pecas-trocar-sempre/ |
| F8 | Injesan | Bobina de Ignição: Por Que Esse Componente é Essencial para a Pa... | https://injesan.com.br/blog/blog-p/pecas-motor/bobina-de-ignicao-por-que-esse-componente-e-essencial-para-a-partida-e-o-desempenho-do-motor |
| F9 | Pergunte ao Mecânico | Junta do carter vazando óleo: causas e soluções | https://pergunteaomecanico.com.br/junta-carter-vazando-oleo |
| F10 | Carros Tech | Para que serve a vela do carro: função, componentes e código | https://carrostech.com.br/para-que-serve-a-vela-do-carro |
| F11 | Lisboa Car | Troca de Embreagem Porto Alegre - Garantia de 90 Dias | https://lisboacar.com.br/post/troca-de-embreagem-porto-alegre |
| F12 | Fórum 4x4 Brasil | Caixa de Transferência: troca dos o'rings do pino intermediário - DIY. [Arquivo] - 4x4 Brasil - Portal Off-Road - Fórum | https://www.4x4brasil.com.br/forum/archive/index.php/t-99158.html |
| F13 | Autobaze | Caixa de direção com folga: diagnóstico e reparo - Blog — AutoBaze | https://autobaze.com.br/blog/caixa-de-direcao-com-folga-diagnostico-e-reparo |
| F14 | Revista O Mecânico | Saiba como realizar a manutenção da direção hidráulica | https://omecanico.com.br/manutencao-da-direcao-hidraulica |
| F15 | Revista O Mecânico | Confira dicas de manutenção dos freios ABS | https://omecanico.com.br/mantendo-o-abs-em-ordem |
| F16 | Fórum 4x4 Brasil | Farol auxiliar TR4 [Arquivo] - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-94592.html |
| F17 | Solar dos Pomares | Melhor Placa Solar para Motorhome: Flexível, Rígida ou Portátil? | https://solardospomares.com.br/melhor-placa-solar-para-motorhome |
| F18 | Eduardo Aquino | Qual DISJUNTOR para Controlador de Carga MPPT? | https://www.eduardoaquino.com.br/qual-disjuntor-para-controlador-de-carga-mppt/ |
| F19 | Fórum 4x4 Brasil | Farol De Milha [Arquivo] - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-23648.html |
| F20 | Loja do PX | Rádio PX para Iniciantes: Guia da Faixa do Cidadão - Loja do PX | https://lojadopx.com.br/guias/px-iniciantes |
| F21 | Bridgestone Brasil | Como testar e substituir uma bateria descarregada - Bridgestone Brasil | https://tires.bridgestone.com.br/pt-br/recursos/cuidado-de-pneus/how-test-replace-dead-car-battery |
| F22 | Fórum 4x4 Brasil | Iluminação - Barras de LED | https://www.4x4brasil.com.br/forum/veiculos-e-preparacao/142756-iluminacao-barras-de-led.html |
| F23 | Fórum 4x4 Brasil | Farol de Milha para Cherokee Sport [Arquivo] - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-19215.html |
| F24 | Oficina Brasil | Substituição do radiador de ar quente do Fiat Palio Economy é trabalhosa mas necessária | https://oficinabrasil.com.br/noticia/consultor-ob/substituicao-do-radiador-de-ar-quente-do-fiat-palio-economy-e-trabalhosa-mas-necessaria |
| F25 | Oficina Brasil | Turbina com geometria variável (TGV) - conhecendo o sistema de controle para diagnosticar | https://oficinabrasil.com.br/noticia/consultor-ob/turbina-com-geometria-variavel-tgv-conhecendo-o-sistema-de-controle-para-diagnosticar |
| F26 | Revista O Mecânico | Pós-Tratamento: Preventiva do sistema Denoxtronic 2.0 | https://omecanico.com.br/preventiva-do-sistema-denoxtronic-2-0/ |
| F27 | Autopapo | Modificações em carros: o que é permitido (ou não) pela lei | https://autopapo.com.br/noticia/carros-modificados-o-que-a-lei-permite/ |
| F28 | Autopapo | Luz do airbag: pode ser problema simples ou pode sair caro | https://autopapo.com.br/noticia/luz-do-airbag-acesa/ |
| F29 | Autoentusiastas | OFF-ROAD "ISOLADO" – OU ANTES SÓ DO QUE MAL ACOMPANHADO | https://autoentusiastas.com.br/2020/05/off-road-isolado-ou-antes-so-do-que-mal-acompanhado/ |
| F30 | Guincho RJ | Reboque para Veículos 4x4 Off Road: Aventura Extrema! | https://guinchorj.com/blog/reboque-veiculos-4x4-off-road-aventura/ |
| F31 | Pedal Commander | Maximize sua aventura de overlanding com estes itens essenciais | https://pedalcommander.com/pt-br/blogs/garage/maximize-your-overlanding-adventure-with-must-have-essentials |
| F32 | Tendaro | O que levar para acampar? 7 itens essenciais para acampamento | https://www.tendaro.com.br/vai-acampar-7-itens-essenciais-para-o-acampamento-perfeito/ |
| F33 | Fórum MaCamp | Flip-Pac camper nacional para nossas picapes - Fórum MaCamp | https://macamp.com.br/forum/topico/flip-pac-camper-nacional-para-nossas-picapes/page/8/ |

### Termos e de onde vieram

O método é o da primeira leva: cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app. Termo de mais de uma palavra foi procurado em todas as páginas lidas; termo de uma palavra só, apenas nas páginas do próprio sistema. Os achados de uma palavra só e os achados em página de outro sistema foram lidos um a um, e o que aparecia com outro sentido, em menu de site ou em anúncio foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Nesta leva, 56 de 176 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta. Os outros 120 são uso corrente.

**Chave geral** (`itm_chave_geral`)

- Uso corrente, sem página conferida: Chave geral; chave geral da bateria; corta-corrente; chave corta-corrente; desligador de bateria.
- Variações de escrita: chave jeral; xave geral.

**Relé** (`itm_rele`)

- Em página aberta: Relé [F16, F19, F22, F23]; relé auxiliar [F19, F22]; relé de farol [F19, F23].
- Uso corrente, sem página conferida: mini relé; relé de 5 pinos; relé queimado.
- Variações de escrita: relei; reler.

**Chicote elétrico** (`itm_chicote`)

- Em página aberta: Chicote elétrico [F26]; chicote [F16, F20, F23]; chicote de farol [F16]; fiação [F16, F17, F18, F23]; instalação elétrica [F18, F23].
- Uso corrente, sem página conferida: chicote com relé; chicote auxiliar.
- Variações de escrita: xicote elétrico; chicoti elétrico.

**Painel de interruptores** (`itm_painel_interruptores`)

- Uso corrente, sem página conferida: Painel de interruptores; painel de botões; painel de chaves; switch panel; central de interruptores; botoeira; interruptor de farol auxiliar.
- Variações de escrita: painel de interuptores; painel de enterruptores.

**Isolador de baterias** (`itm_isolador_baterias`)

- Em página aberta: Isolador de baterias [F33].
- Uso corrente, sem página conferida: relé isolador; separador de baterias; relé de carga inteligente; relé separador de baterias.
- Variações de escrita: izolador de baterias; isolador de bateiras.

**Carregador DC-DC** (`itm_carregador_dcdc`)

- Uso corrente, sem página conferida: Carregador DC-DC; carregador da bateria auxiliar; carregador DCDC; booster de carga; carregador veicular de bateria.
- Variações de escrita: caregador DC-DC; carregador DC-CD.

**Painel solar** (`itm_painel_solar`)

- Em página aberta: Painel solar [F5, F6, F17, F32, F33]; placa solar [F17]; painel solar flexível [F17]; painel solar portátil [F17].
- Uso corrente, sem página conferida: placa fotovoltaica; módulo solar.
- Variações de escrita: painéu solar; plaka solar.

**Controlador de carga** (`itm_controlador_carga`)

- Em página aberta: Controlador de carga [F17, F18]; controlador solar [F18]; controlador MPPT [F17]; controlador de carga solar [F18]; controlador PWM [F17].
- Uso corrente, sem página conferida: regulador de carga.
- Variações de escrita: controlador de calga; controlado de carga.

**Caixa de fusíveis** (`itm_caixa_fusiveis`)

- Em página aberta: Caixa de fusíveis [F3, F14, F16, F24].
- Uso corrente, sem página conferida: porta-fusível; caixa de fusíveis auxiliar; central de fusíveis; caixa de relés e fusíveis.
- Variações de escrita: caixa de fuzíveis; caxa de fusíveis.

**Disjuntor** (`itm_disjuntor`)

- Em página aberta: Disjuntor [F17, F18].
- Uso corrente, sem página conferida: disjuntor automotivo; disjuntor rearmável; fusível rearmável; disjuntor de bateria.
- Variações de escrita: dijuntor; desjuntor.

**Conector de alta corrente** (`itm_conector_alta_corrente`)

- Uso corrente, sem página conferida: Conector de alta corrente; tomada de alta corrente; conector de engate rápido de bateria; plugue de alta corrente; conector do guincho; tomada de 50 ampères.
- Variações de escrita: conector de auta corrente; conecto de alta corrente.

**Voltímetro** (`itm_voltimetro`)

- Em página aberta: Voltímetro [F18].
- Uso corrente, sem página conferida: voltímetro digital; medidor de bateria; monitor de bateria; indicador de tensão da bateria.
- Variações de escrita: voltímitro; vontímetro.

**Cabo de bateria** (`itm_cabo_bateria`)

- Em página aberta: Cabo de bateria [F14, F21]; cabo positivo da bateria [F3]; cabo negativo da bateria [F12, F21].
- Uso corrente, sem página conferida: cabo massa; cabo terra; cabo de aterramento.
- Variações de escrita: cabo de bateira; cabu de bateria.

**Terminal de bateria** (`itm_terminal_bateria`)

- Em página aberta: Terminal de bateria [F21]; conector de bateria [F6, F21]; terminal positivo [F21].
- Uso corrente, sem página conferida: borne da bateria; terminal do polo da bateria; limpeza dos bornes.
- Variações de escrita: terminau de bateria; terminal de batiria.

**Regulador de voltagem** (`itm_regulador_voltagem`)

- Em página aberta: Regulador de voltagem [F23].
- Uso corrente, sem página conferida: regulador de tensão; regulador do alternador; relé regulador; regulador de voltagem do alternador.
- Variações de escrita: regulador de voltajem; regulador de tenção.

**Buzina** (`itm_buzina`)

- Em página aberta: Buzina [F1, F19].
- Uso corrente, sem página conferida: buzina a ar; buzina elétrica; buzina caracol; corneta; buzina marítima.
- Variações de escrita: busina; buzzina.

**Farol** (`itm_farol`)

- Em página aberta: Farol [F1, F2, F16, F19, F21, F22, F23]; farol principal [F16]; farol dianteiro [F21]; farol de LED [F7, F16, F23, F27].
- Uso corrente, sem página conferida: bloco óptico; lente do farol; polimento de farol.
- Variações de escrita: farou; farol diantero.

**Lanterna traseira** (`itm_lanterna_traseira`)

- Em página aberta: Lanterna traseira [F23, F27].
- Uso corrente, sem página conferida: lanterna de freio; lanterna de LED; lente da lanterna; sinaleira; lanterna da caçamba.
- Variações de escrita: lanterna trazeira; lamterna traseira.

**Lâmpada de sinalização** (`itm_lampada_sinalizacao`)

- Uso corrente, sem página conferida: Lâmpada de sinalização; lâmpada de seta; lâmpada de freio; lâmpada de ré; lâmpada da placa; lâmpada do pisca.
- Variações de escrita: lampida de seta; lâmpada de sinalisação.

**Farol de neblina** (`itm_farol_neblina`)

- Em página aberta: Farol de neblina [F12, F16, F19, F23]; neblina [F16, F19, F23].
- Uso corrente, sem página conferida: farol de neblina de LED; luz de neblina; farol auxiliar de neblina.
- Variações de escrita: farol de nebrina; farou de neblina.

**Luz de ré auxiliar** (`itm_luz_re`)

- Uso corrente, sem página conferida: Luz de ré auxiliar; farol de ré; luz de ré de LED; farol de trabalho; luz de trabalho; luz de serviço traseira.
- Variações de escrita: lus de ré auxiliar; luz de ré ausiliar.

**Iluminação da caçamba** (`itm_iluminacao_cacamba`)

- Uso corrente, sem página conferida: Iluminação da caçamba; luz da caçamba; LED da caçamba; fita de LED na caçamba; luz de carga.
- Variações de escrita: iluminação da cassamba; luz da caçanba.

**Sinalizador luminoso** (`itm_sinalizador_luminoso`)

- Uso corrente, sem página conferida: Sinalizador luminoso; luz estroboscópica; strobo; sinalizador rotativo; luz de emergência de teto.
- Variações de escrita: sinalisador luminoso; estrobo.

**Antena** (`itm_antena`)

- Em página aberta: Antena [F20]; antena PX [F20]; antena VHF [F20].
- Uso corrente, sem página conferida: antena do rádio; antena de teto; base de antena.
- Variações de escrita: amtena; antenna.

**Rádio VHF** (`itm_radio_vhf`)

- Em página aberta: Rádio VHF [F4]; rádio dual band [F4]; HT (abreviação) [F20].
- Uso corrente, sem página conferida: rádio VHF/UHF; rádio de trilha; rádio portátil.
- Variações de escrita: rádio VFH; radio vhf uhf dual.

**GPS** (`itm_gps`)

- Em página aberta: GPS [F4, F5, F22]; aparelho de GPS [F29].
- Uso corrente, sem página conferida: navegador GPS; GPS de trilha; GPS off-road; navegador.
- Variações de escrita: gepeesse.

**Rastreador** (`itm_rastreador`)

- Em página aberta: rastreador GPS [F31].
- Uso corrente, sem página conferida: Rastreador; rastreador veicular; bloqueador veicular; localizador.
- Variações de escrita: rastriador; rasteador.

**Alarme** (`itm_alarme`)

- Em página aberta: Alarme [F2, F19]; sirene do alarme [F19].
- Uso corrente, sem página conferida: alarme automotivo; alarme com sirene; controle do alarme.
- Variações de escrita: alarmi; alame.

**Leitura de falhas** (`itm_leitura_falhas`)

- Em página aberta: Leitura de falhas [F11]; passar o scanner [F15, F28]; leitura de códigos de falha [F13]; luz da injeção acesa [F8, F9, F10, F25].
- Uso corrente, sem página conferida: scanner; diagnóstico eletrônico.
- Variações de escrita: escaner; scaner; iscaner.

**Bateria** (`itm_bateria`), sinônimos acrescentados

- Em página aberta: troca da bateria [F3]; bateria descarregada [F8, F21, F30].
- Uso corrente, sem página conferida: bateria de 70 ampères; bateria arriada.

**Barra de LED** (`itm_barra_led`), sinônimos acrescentados

- Uso corrente, sem página conferida: barra de LED de teto; barra de LED no para-choque.

**Farol auxiliar** (`itm_farol_auxiliar`), sinônimos acrescentados

- Em página aberta: farol auxiliar de LED [F22]; farol redondo [F16].
- Uso corrente, sem página conferida: farol auxiliar redondo.

**Rádio PX** (`itm_radio_px`), sinônimos acrescentados

- Em página aberta: faixa do cidadão [F4, F20].
- Uso corrente, sem página conferida: rádio PX 40 canais.

### Intervalos

Intervalo genérico só entra com fonte (BAS-02). Cada linha abaixo vem de uma página aberta e lida em 01/12/2026, com o trecho que sustenta o número. Vale uma página por linha, sem misturar números de páginas diferentes. Quando a página dá uma faixa, entrou o menor valor, e a faixa inteira fica anotada aqui. Nenhuma linha depende de modelo de veículo, e o manual do veículo sempre manda. O campo `approved_by` ficou vazio em todas as linhas: é do responsável. O critério completo e o fator de uso severo estão em `estrutura.md`.

Nenhuma linha de `intervals.json` é de item deste sistema.

#### Temas procurados que ficaram sem linha

- Bateria (`itm_bateria`): as páginas dão só estimativa de vida útil ([Vrum](https://www.vrum.com.br/noticias/bateria-tudo-sobre-esse-componente-importantissimo-para-o-carro/), [CNN Brasil](https://www.cnnbrasil.com.br/auto/saiba-os-sinais-de-que-a-bateria-do-seu-carro-pode-virar-um-problema/), [iCarros](https://www.icarros.com.br/noticias/geral/quando-trocar-a-bateria-do-carro/31443.html)) e um check-up elétrico a cada seis meses ([Revista O Mecânico](https://omecanico.com.br/?p=34083)). Estimativa de vida não é intervalo de troca.

### Inspeções antes da viagem

Cada tipo de ficha tem uma inspeção padrão, que vale para todo item sem linha própria. Inspeção específica só entra com fonte (BAS-04): a página sustenta o que conferir, e o momento de conferir vem do checklist. Os textos estão em `packages/texts/baseline.json`, sem número, sem marca e sem especificação: texto neutro nas linhas de segurança, voz do carro nas outras.

Este sistema tem 27 itens em ficha de elétrica. Nenhum tem inspeção própria: todos usam a inspeção padrão da ficha.

Foi procurada página para Bateria auxiliar (`itm_bateria_auxiliar`), Farol auxiliar (`itm_farol_auxiliar`), Barra de LED (`itm_barra_led`), Rádio PX (`itm_radio_px`), Rádio VHF (`itm_radio_vhf`), Antena (`itm_antena`), Isolador de baterias (`itm_isolador_baterias`) e Carregador DC-DC (`itm_carregador_dcdc`), sem achar uma que servisse pelo critério de fonte. Ficam na inspeção padrão da ficha.

### Inspeções de saída por terreno

1 linha de `terrains.json` aponta para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Asfalto longo** (`ter_asfalto_longo`), Sistema elétrico (`cmp_eletrica`): `inspection.terrain.asfalto_luzes`

- Texto: "Testa todas as minhas luzes: farol, lanterna, luz alta, neblina, seta, freio e ré."
- Segurança: não.
- Página: [Seu carro está preparado para pegar estrada? Confira esse checklist](https://vrum.com.br/noticias/seu-carro-esta-preparado-para-pegar-estrada-confira-esse-checklist), Vrum (imprensa automotiva).
- Trecho lido: "Você pode começar a inspeção checando o funcionamento de todas as luzes de sinalização: faróis, farolete, luz alta, luzes de neblina, setas, luzes de rodagem diurna, luzes de freio e de ré."
- Outras páginas lidas sobre o mesmo ponto: https://blog.fras-le.com/revisao-para-viagens-longas ; https://g1.globo.com/carros/oficina-do-g1/noticia/2013/12/saiba-o-que-cada-tipo-de-estrada-exige-do-seu-carro.html

### Inspeções de volta por ocorrência

1 linha de `occurrences.json` aponta para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Travessia de água** (`occ_travessia_agua`), Sistema elétrico (`cmp_eletrica`): `inspection.post_trip.agua_eletrica`

- Texto: "Passei por água: fica de olho na minha parte elétrica. Luz acesa no painel ou sensor falhando às vezes volta ao normal depois de seco, mas merece atenção."
- Segurança: não.
- Página: [4×4 não é submarino](https://autoentusiastas.com.br/2020/03/4x4-nao-e-submarino), Autoentusiastas (imprensa automotiva).
- Trecho lido: "Fique atento para o comportamento do motor, dos sistemas elétricos e eletrônicos. Muitas vezes, durante travessias alguns “sensores” podem falhar e algumas luzes se acendem. Muitas vezes, tudo volta ao normal depois de seco. Mas, fique atento a isso."
- Outras páginas lidas sobre o mesmo ponto: https://canaltech.com.br/carros/entrou-com-o-carro-na-enchente-veja-o-que-e-preciso-verificar

### Intervalos e inspeções com segurança

Nenhum intervalo e nenhuma inspeção deste sistema trata de tema de segurança.

### O que ficou de fora

- Bitola de fio e valor de fusível por acessório: são campos do registro e dependem da instalação (BAS-03).
- Regras de uso de rádio (licença, canais permitidos): não são conteúdo do dicionário.

### Pontos para a revisão do responsável

- Os sinônimos "bateria de 70 ampères" (bateria), "tomada de 50 ampères" (conector de alta corrente) e "rádio PX 40 canais" (rádio PX) trazem número no texto. Entram só como termo de busca.
- Termos em inglês ou sigla que entram como sinônimo: "switch panel" (painel de interruptores), "strobo" (sinalizador luminoso), "HT" (rádio VHF).
- "Leitura de falhas" (passar o scanner) entra como serviço deste sistema.
- Faróis, lanternas e lâmpadas originais entram como peça de desgaste; iluminação auxiliar entra na ficha elétrica, com alimentação e fusível.
- Nenhum item elétrico ganhou inspeção própria: todos ficam na inspeção padrão da ficha.
