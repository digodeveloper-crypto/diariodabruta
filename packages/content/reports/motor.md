# Baseline, sistema: motor

Levantamento da baseline (BAS-01) em duas levas, as duas feitas em 01/12/2026. A primeira (tarefa C2a) trouxe uma amostra de itens com sinônimos. A segunda (tarefa C2b) completa o sistema. A primeira leva está aqui como foi entregue; o que veio depois dela está na segunda.

## Resumo do sistema

30 itens e 191 sinônimos: 6 itens da primeira leva e 24 da segunda. Média de 6,4 sinônimos por item; o item com menos sinônimos tem 5.

Componentes do sistema em `components.json`: Motor (`cmp_motor`).

Nenhum item deste sistema leva a marcação de segurança.

Na segunda leva entraram também, para os itens e componentes deste sistema: 4 intervalos com fonte, 0 inspeções específicas antes da viagem, 2 inspeções de saída por terreno e 4 inspeções de volta por ocorrência. A página e o trecho lido de cada linha estão na segunda leva.

## Primeira leva (C2a)

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

### O que foi coberto

6 itens e 32 sinônimos.

Componentes do sistema em `components.json`: Motor (`cmp_motor`).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_oleo_motor` | Óleo do motor | fluido (`fluid`) | Motor (`cmp_motor`) | - | 5 |
| `itm_filtro_oleo` | Filtro de óleo | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 5 |
| `itm_correia_dentada` | Correia dentada | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 6 |
| `itm_correia_acessorios` | Correia de acessórios | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 6 |
| `itm_tensor_correia` | Tensor da correia | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 5 |
| `itm_vela_ignicao` | Vela de ignição | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 5 |

A amostra cobre a lubrificação (óleo e filtro), o sincronismo (correia dentada e tensor), a correia de acessórios e a vela de ignição. São os itens de troca periódica mais lançados.

### Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

### Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F2 | AutoPapo | Cinco peças que você precisa trocar a cada manutenção do carro | https://autopapo.com.br/noticia/cinco-pecas-trocar-sempre/ |
| F3 | Dana Brasil | Quais são as falhas mais comuns nos veículos Diesel? | https://dana.com.br/dana-informa/quais-sao-as-falhas-mais-comuns-em-veiculos-diesel |
| F4 | Mecânica Online | Manutenção dos filtros é fundamental para o bom funcionamento dos motores diesel | https://mecanicaonline.com.br/2007/08/manutencao-dos-filtros-e-fundamental-para-o-bom-funcionamento-dos-motores-diesel/ |

### Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 6 de 30 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Óleo do motor** (`itm_oleo_motor`)

- Em página aberta: Óleo do motor [F1]; troca de óleo [F1, F2]; óleo lubrificante [F1, F2, F3].
- Uso corrente, sem página conferida: óleo do cárter; lubrificante do motor.
- Variações de escrita: olio do motor.

**Filtro de óleo** (`itm_filtro_oleo`)

- Em página aberta: Filtro de óleo [F1, F2, F4].
- Uso corrente, sem página conferida: filtro de óleo do motor; filtro do lubrificante; elemento do filtro de óleo; filtro de óleo lubrificante.
- Variações de escrita: filtro de olio.

**Correia dentada** (`itm_correia_dentada`)

- Em página aberta: Correia dentada [F1, F2].
- Uso corrente, sem página conferida: correia de distribuição; correia do comando; kit de correia dentada; correia de sincronismo.
- Variações de escrita: correia dentado; corrêa dentada.

**Correia de acessórios** (`itm_correia_acessorios`)

- Em página aberta: correia do alternador [F1].
- Uso corrente, sem página conferida: Correia de acessórios; correia auxiliar; correia de serviço; correia do ar-condicionado; correia estriada.
- Variações de escrita: correia de acesorios.

**Tensor da correia** (`itm_tensor_correia`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Tensor da correia; tensionador; esticador da correia; rolamento tensor; polia tensora.
- Variações de escrita: tencionador.

**Vela de ignição** (`itm_vela_ignicao`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Vela de ignição; jogo de velas; vela do motor; troca de velas.
- Variações de escrita: vela de iguinição; vela de ignissão.

### O que ficou de fora

- Nomes comerciais de perfil de correia: são marcas, e marca não entra como sinônimo.
- Qualquer intervalo de troca de óleo, filtro ou correia: as páginas abertas citam prazos de exemplo, que não são faixa geral com fonte de fabricante de componente. Ficam para a C2b, com fonte anotada.
- Viscosidade e especificação de óleo: são campos que a pessoa preenche; a baseline não sugere valor.

### Pontos para a revisão do responsável

- "Correia de acessórios" reúne a correia do alternador e a do ar-condicionado em um item só. Conferir se é melhor separar.
- "Troca de óleo", sem dizer de onde, aponta para o óleo do motor.
- A vela de ignição e os termos do tensor não aparecem em nenhuma página aberta; são uso corrente.

A lista do que ficava para a segunda leva saiu deste relatório: o que foi levantado está abaixo, e o que continuou de fora está em "O que ficou de fora".

## Segunda leva (C2b)

### Itens novos

24 itens novos, com 153 sinônimos.

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_corrente_comando` | Corrente de comando | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 6 |
| `itm_junta_cabecote` | Junta do cabeçote | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 6 |
| `itm_junta_tampa_valvulas` | Junta da tampa de válvulas | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 6 |
| `itm_retentor_virabrequim` | Retentor do virabrequim | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 7 |
| `itm_retentor_valvula` | Retentor de válvula | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 6 |
| `itm_coxim_motor` | Coxim do motor | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 6 |
| `itm_bomba_oleo` | Bomba de óleo | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 6 |
| `itm_vela_aquecedora` | Vela aquecedora | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 7 |
| `itm_cabo_vela` | Cabo de vela | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 6 |
| `itm_bobina_ignicao` | Bobina de ignição | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 7 |
| `itm_polia_virabrequim` | Polia do virabrequim | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 6 |
| `itm_tucho` | Tucho de válvula | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 6 |
| `itm_cabecote` | Cabeçote | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 6 |
| `itm_carter` | Cárter | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 6 |
| `itm_vareta_oleo` | Vareta de óleo | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 6 |
| `itm_sensor_rotacao` | Sensor de rotação | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 7 |
| `itm_sensor_pressao_oleo` | Sensor de pressão do óleo | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 7 |
| `itm_regulagem_valvulas` | Regulagem de válvulas | serviço (`service`) | Motor (`cmp_motor`) | - | 6 |
| `itm_retifica_motor` | Retífica do motor | serviço (`service`) | Motor (`cmp_motor`) | - | 7 |
| `itm_descarbonizacao` | Descarbonização | serviço (`service`) | Motor (`cmp_motor`) | - | 6 |
| `itm_lavagem_motor` | Lavagem do motor | serviço (`service`) | Motor (`cmp_motor`) | - | 6 |
| `itm_modulo_injecao` | Módulo de injeção | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 7 |
| `itm_remapeamento` | Remapeamento | acessório (`accessory`) | Motor (`cmp_motor`) | - | 7 |
| `itm_respiro_motor` | Respiro do motor | peça de desgaste (`wear_part`) | Motor (`cmp_motor`) | - | 7 |

### Sinônimos acrescentados a itens da primeira leva

6 sinônimos acrescentados a 2 itens. Nenhum sinônimo da primeira leva foi tirado ou mudado.

| Código | Nome | Antes | Acrescentados | Agora |
| --- | --- | --- | --- | --- |
| `itm_oleo_motor` | Óleo do motor | 5 | 4 | 9 |
| `itm_correia_dentada` | Correia dentada | 6 | 2 | 8 |

### Linhas novas com segurança

Nenhuma linha nova deste sistema leva segurança.

### Fontes da segunda leva

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou em nome, sinônimo ou regra. As páginas da primeira leva mantêm o número que tinham; as novas seguem a contagem. Das 34 páginas novas, 5 são tópicos de fórum do nicho (BAS-07). Título de tópico de fórum ou de matéria pode citar modelo de veículo: é só a citação da fonte.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F5 | AutoPapo | Manutenção de carro: veja 5 itens normalmente esquecidos | https://autopapo.com.br/noticia/5-itens-manutencao-carro-esquecidos/ |
| F6 | Oficina Brasil | Parte 1 - Sistema de arrefecimento: funcionamento e componentes | https://oficinabrasil.com.br/noticia/tecnicas/parte-1-sistema-de-arrefecimento-funcionamento-e-componentes |
| F7 | Revista O Mecânico | Para não deixar ferver | https://omecanico.com.br/para-nao-deixar-ferver/ |
| F8 | Guia do Auto | Junta homocinética: 5 sinais de defeito | https://guiadoauto.com.br/homocinetica-cubo-roda-semieixo/ |
| F9 | Revista O Mecânico | Embreagem na medida | https://omecanico.com.br/embreagem-na-medida/ |
| F10 | Injesan | Bobina de Ignição: Por Que Esse Componente é Essencial para a Pa... | https://injesan.com.br/blog/blog-p/pecas-motor/bobina-de-ignicao-por-que-esse-componente-e-essencial-para-a-partida-e-o-desempenho-do-motor |
| F11 | Fórum 4x4 Brasil | Retifica Motor Ranger 2.8 Diesel Power Stroker - Página 6 | https://www.4x4brasil.com.br/forum/ford/58905-retifica-motor-ranger-2-8-diesel-power-stroker-6.html |
| F12 | Pergunte ao Mecânico | Junta do carter vazando óleo: causas e soluções | https://pergunteaomecanico.com.br/junta-carter-vazando-oleo |
| F13 | Revista O Mecânico | Motor: Regulagem básica de válvulas em motores leves e pesados - Revista O Mecânico | https://omecanico.com.br/262-motor-regulagem-de-valvulas |
| F14 | Tork One | Piggyback ou Remap? (Explicando Tudo) - Tork One - Soluções em Performance Automotiva | https://torkone.com.br/piggyback-ou-remap |
| F15 | Revista O Mecânico | Motor - 20 dicas para troca correta da bomba de óleo | https://omecanico.com.br/motor-20-dicas-para-troca-correta-da-bomba-de-oleo |
| F16 | Carros Tech | Para que serve a vela do carro: função, componentes e código | https://carrostech.com.br/para-que-serve-a-vela-do-carro |
| F17 | Fórum 4x4 Brasil | Borra de óleo no motor. | https://4x4brasil.com.br/forum/forum-geral-4x4-brasil/10375-borra-de-oleo-no-motor.html |
| F18 | I Love Car | Transmissão Do Carro Guia Prático Para Identificar Marchas Arranhando E Trancos - I Love Car | https://ilovecar.com.br/transmissao-do-carro-guia-pratico-para-identificar-marchas-arranhando-e-trancos |
| F19 | Revista O Mecânico | Manutenção do diferencial das picapes - Revista O Mecânico | https://omecanico.com.br/manutencao-do-diferencial-das-picapes |
| F20 | Fórum 4x4 Brasil | Kit lift p/ Cherokee Sport [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-24642-p-3.html |
| F21 | Fórum 4x4 Brasil | "Body Lift"/Calço na Pajero TR4 [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-35498-p-3.html |
| F22 | Fórum 4x4 Brasil | Suspensão do jipe | https://www.4x4brasil.com.br/forum/jeep-willys/39464-suspensao-do-jipe.html |
| F23 | Consulta de Placa | Direção hidráulica ou elétrica: como funciona cada uma e o que falha (2026) - Guia Completo - Consulta de Placa | https://consultadeplaca.net/blog/direcao-hidraulica-ou-eletrica |
| F24 | Revista O Mecânico | Confira dicas de manutenção dos freios ABS | https://omecanico.com.br/mantendo-o-abs-em-ordem |
| F25 | Revista O Mecânico | Motor diesel precisa de refrigeração | https://omecanico.com.br/motor-diesel-precisa-de-refrigeracao/ |
| F26 | Revista O Mecânico | Líquido de arrefecimento: Troca correta está nos detalhes | https://omecanico.com.br/troca-correta-esta-nos-detalhes/ |
| F27 | Chiptronic (blog) | Carro fervendo: saiba o que significa e como resolver o problema | https://chiptronic.com.br/blog/carro-fervendo-saiba-o-que-significa-e-como-resolver-o-problema |
| F28 | Doutor Multas (blog) | Radiador de Óleo: Como Funciona e Quais Cuidados Você Deve Ter | https://doutormultas.com.br/radiador-oleo-como-funciona-cuidados/ |
| F29 | Oficina Brasil | Como funciona o sistema de injeção direta Common-Rail | https://oficinabrasil.com.br/noticia/materia-exclusiva/como-funciona-o-sistema-de-injecao-direta-common-rail |
| F30 | Oficina Brasil | Válvula reguladora de pressão de combustível (MProp) em sistemas Diesel Common Rail | https://oficinabrasil.com.br/noticia/tecnicas/valvula-reguladora-de-pressao-de-combustivel-mprop-em-sistemas-diesel-common-rail |
| F31 | Oficina Brasil | Desenvolvimento e aplicação do sistema de injeção eletrônica nos motores do ciclo OTTO | https://oficinabrasil.com.br/noticia/consultor-ob/desenvolvimento-e-aplicacao-do-sistema-de-injecao-eletronica-nos-motores-do-ciclo-otto |
| F32 | Oficina Brasil | Afinal de contas, o que faz um sensor MAP e quais os sintomas de defeito? | https://oficinabrasil.com.br/noticia/consultor-ob/afinal-de-contas-o-que-faz-um-sensor-map-e-quais-os-sintomas-de-defeito |
| F33 | Oficina Brasil | Carbonização de motores diesel é um dos motivos comuns da manutenção nas oficinas | https://oficinabrasil.com.br/noticia/reparador-diesel/carbonizacao-de-motores-diesel-e-um-dos-motivos-comuns-da-manutencao-nas-oficinas |
| F34 | AutoPapo | A limpeza do TBI é realmente necessária? | https://autopapo.com.br/blog-do-boris/limpeza-do-tbi-necessaria/ |
| F35 | Oficina Brasil | Turbina com geometria variável (TGV) - conhecendo o sistema de controle para diagnosticar | https://oficinabrasil.com.br/noticia/consultor-ob/turbina-com-geometria-variavel-tgv-conhecendo-o-sistema-de-controle-para-diagnosticar |
| F36 | Oficina Brasil | Regeneração do filtro DPF do motor 2.0 TDI da Picape Amarok | https://oficinabrasil.com.br/noticia/volkswagen/Regeneracao-do-filtro-DPF-do-motor-20-TDI-da-Picape-Amarok- |
| F37 | Oficina Brasil | Ford Ranger equipada com motor 3.2 Duratorq de 5 cilindros injeta diesel no escapamento | https://oficinabrasil.com.br/noticia/reparador-diesel/ford-ranger-equipada-com-motor-3-2-duratorq-de-5-cilindros-injeta-diesel-no-escapamento |
| F38 | Qual Melhor Comprar | Qual Melhor Protetor de Cárter Para 4x4: Como Escolher | https://qualmelhorcomprar.com.br/qual-melhor-protetor-de-carter-para-4x4 |

### Termos e de onde vieram

O método é o da primeira leva: cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app. Termo de mais de uma palavra foi procurado em todas as páginas lidas; termo de uma palavra só, apenas nas páginas do próprio sistema. Os achados de uma palavra só e os achados em página de outro sistema foram lidos um a um, e o que aparecia com outro sentido, em menu de site ou em anúncio foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Nesta leva, 53 de 135 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta. Os outros 82 são uso corrente.

**Corrente de comando** (`itm_corrente_comando`)

- Uso corrente, sem página conferida: Corrente de comando; corrente de distribuição; kit de corrente de comando; corrente do comando de válvulas; corrente sincronizadora.
- Variações de escrita: corente de comando; corrente de comamdo.

**Junta do cabeçote** (`itm_junta_cabecote`)

- Em página aberta: Junta do cabeçote [F5, F7, F11, F26, F27, F28, F34]; junta queimada [F11].
- Uso corrente, sem página conferida: junta do motor; troca da junta do cabeçote; jogo de juntas do motor.
- Variações de escrita: junta do cabesote; junta do cabeçoti.

**Junta da tampa de válvulas** (`itm_junta_tampa_valvulas`)

- Em página aberta: Junta da tampa de válvulas [F12].
- Uso corrente, sem página conferida: junta da tampa do cabeçote; junta da tampa do motor; borracha da tampa de válvulas; vazamento na tampa de válvulas.
- Variações de escrita: junta da tanpa de válvulas; junta da tampa de valvla.

**Retentor do virabrequim** (`itm_retentor_virabrequim`)

- Em página aberta: Retentor do virabrequim [F12, F15]; retentor do volante [F9, F12].
- Uso corrente, sem página conferida: retentor dianteiro do motor; retentor traseiro do motor; retentor da polia; retentor do motor.
- Variações de escrita: retentor do vibraquim; retentor do virabrequin.

**Retentor de válvula** (`itm_retentor_valvula`)

- Em página aberta: Retentor de válvula [F12].
- Uso corrente, sem página conferida: borrachinha de válvula; vedador de válvula; retentor da haste de válvula; jogo de retentores de válvula.
- Variações de escrita: retentor de valvla; retemtor de válvula.

**Coxim do motor** (`itm_coxim_motor`)

- Em página aberta: Coxim do motor [F9, F18, F20, F21, F33]; calço do motor [F22].
- Uso corrente, sem página conferida: suporte do motor; coxim hidráulico do motor; coxim dianteiro do motor.
- Variações de escrita: cochim do motor; coxin do motor.

**Bomba de óleo** (`itm_bomba_oleo`)

- Em página aberta: Bomba de óleo [F12, F15, F17, F18]; bomba de óleo do motor [F15]; pescador de óleo [F15, F38].
- Uso corrente, sem página conferida: bomba de lubrificação; bomba do óleo lubrificante.
- Variações de escrita: bonba de óleo; bomba de olio.

**Vela aquecedora** (`itm_vela_aquecedora`)

- Em página aberta: Vela aquecedora [F16, F37]; vela incandescente [F36]; glow plug [F16].
- Uso corrente, sem página conferida: vela de aquecimento; vela do diesel; jogo de velas aquecedoras.
- Variações de escrita: vela aquesedora; vela aquecedoura.

**Cabo de vela** (`itm_cabo_vela`)

- Em página aberta: Cabo de vela [F10, F19, F21, F34]; cabo de ignição [F16].
- Uso corrente, sem página conferida: jogo de cabos de vela; fio de vela; cabo supressivo.
- Variações de escrita: cabu de vela; cabo de vela de iguinição.

**Bobina de ignição** (`itm_bobina_ignicao`)

- Em página aberta: Bobina de ignição [F10, F16, F31, F34]; bobina [F10, F16]; bobina caneta [F10].
- Uso corrente, sem página conferida: bobina do motor; bobina de vela; jogo de bobinas.
- Variações de escrita: bubina de ignição; bobina de iguinição.

**Polia do virabrequim** (`itm_polia_virabrequim`)

- Uso corrente, sem página conferida: Polia do virabrequim; polia do motor; polia damper; polia harmônica; polia antivibração.
- Variações de escrita: polia do vibraquim; pulia do virabrequim.

**Tucho de válvula** (`itm_tucho`)

- Em página aberta: tucho [F13]; tucho hidráulico [F13].
- Uso corrente, sem página conferida: Tucho de válvula; tuchos do motor; batida de tucho.
- Variações de escrita: tuxo; tucho idráulico.

**Cabeçote** (`itm_cabecote`)

- Em página aberta: Cabeçote [F10, F11, F12, F13, F15, F16, F17]; cabeçote do motor [F7, F10, F11, F13, F16].
- Uso corrente, sem página conferida: retífica do cabeçote; plaina do cabeçote; cabeçote trincado.
- Variações de escrita: cabesote; cabeçoti.

**Cárter** (`itm_carter`)

- Em página aberta: Cárter [F2, F11, F12, F15, F17]; cárter do motor [F12, F38]; cárter de óleo [F15]; bujão do cárter [F2, F12]; tampa do cárter [F17].
- Variações de escrita: cater; kárter.

**Vareta de óleo** (`itm_vareta_oleo`)

- Uso corrente, sem página conferida: Vareta de óleo; vareta do nível de óleo; vareta do motor; vareta medidora de óleo; vareta de nível.
- Variações de escrita: vareta de olio; varreta de óleo.

**Sensor de rotação** (`itm_sensor_rotacao`)

- Em página aberta: Sensor de rotação [F10, F24, F29, F31]; sensor de fase [F10, F29, F31]; sensor CKP (abreviação) [F10].
- Uso corrente, sem página conferida: sensor de rotação do motor; sensor do virabrequim; sensor do comando.
- Variações de escrita: sensor de rotassão; sençor de rotação.

**Sensor de pressão do óleo** (`itm_sensor_pressao_oleo`)

- Em página aberta: interruptor de óleo [F15].
- Uso corrente, sem página conferida: Sensor de pressão do óleo; cebolinha do óleo; interruptor de pressão do óleo; sensor de óleo; luz do óleo acesa.
- Variações de escrita: sensor de preção do óleo; cebolinha do olio.

**Regulagem de válvulas** (`itm_regulagem_valvulas`)

- Em página aberta: Regulagem de válvulas [F13]; regular as válvulas [F13]; folga de válvulas [F13].
- Uso corrente, sem página conferida: ajuste de válvulas; regulagem do cabeçote.
- Variações de escrita: regulajem de válvulas; regulagem de valvla.

**Retífica do motor** (`itm_retifica_motor`)

- Em página aberta: Retífica do motor [F11, F15]; retífica [F11, F15, F17]; retífica completa [F11]; fazer o motor [F10, F11, F25].
- Uso corrente, sem página conferida: motor retificado; retífica parcial.
- Variações de escrita: retífica do motro; retifica do mortor.

**Descarbonização** (`itm_descarbonizacao`)

- Uso corrente, sem página conferida: Descarbonização; descarbonização do motor; limpeza de carbonização; limpeza do motor por dentro; descarbonizar.
- Variações de escrita: descarbonizassão; descabonização.

**Lavagem do motor** (`itm_lavagem_motor`)

- Em página aberta: Lavagem do motor [F10]; lavar o motor [F5, F10].
- Uso corrente, sem página conferida: limpeza do cofre do motor; lavagem a seco do motor; lavagem do cofre.
- Variações de escrita: lavajem do motor; lavagen do motor.

**Módulo de injeção** (`itm_modulo_injecao`)

- Em página aberta: Módulo de injeção [F10]; central de injeção [F6, F32]; ECU (abreviação) [F10, F14, F15, F16]; módulo do motor [F30, F35]; reparo de módulo [F27].
- Uso corrente, sem página conferida: centralina.
- Variações de escrita: módolo de injeção; módulo de injessão.

**Remapeamento** (`itm_remapeamento`)

- Em página aberta: Remapeamento [F14]; remap [F14]; chip de potência [F14]; piggyback [F14].
- Uso corrente, sem página conferida: reprogramação da central; reprogramação do módulo.
- Variações de escrita: remape; remapiamento.

**Óleo do motor** (`itm_oleo_motor`), sinônimos acrescentados

- Em página aberta: óleo mineral [F17]; trocar o óleo [F1, F8, F12, F17, F37, F38].
- Uso corrente, sem página conferida: óleo do motor sintético; óleo semissintético.

**Correia dentada** (`itm_correia_dentada`), sinônimos acrescentados

- Em página aberta: correia do motor [F23].
- Uso corrente, sem página conferida: troca da correia dentada.

**Respiro do motor** (`itm_respiro_motor`)

- Uso corrente, sem página conferida: Respiro do motor; válvula PCV; respiro do cárter; antichama; separador de óleo; mangueira do respiro do motor.
- Variações de escrita: respiro do mortor; resspiro do motor.

### Intervalos

Intervalo genérico só entra com fonte (BAS-02). Cada linha abaixo vem de uma página aberta e lida em 01/12/2026, com o trecho que sustenta o número. Vale uma página por linha, sem misturar números de páginas diferentes. Quando a página dá uma faixa, entrou o menor valor, e a faixa inteira fica anotada aqui. Nenhuma linha depende de modelo de veículo, e o manual do veículo sempre manda. O campo `approved_by` ficou vazio em todas as linhas: é do responsável. O critério completo e o fator de uso severo estão em `estrutura.md`.

4 linhas em `intervals.json` para itens deste sistema. Os outros itens ficam sem intervalo.

**Correia dentada** (`itm_correia_dentada`): 50.000 km ou 36 meses

- Página: [Correta manutenção da correia dentada evita maiores problemas (Portal da Autopeça, Sincopeças-SP)](https://portaldaautopeca.com.br/noticias/local/correta-manutencao-da-correia-dentada-evita-maiores-problemas/).
- Trecho lido: "Geralmente, é aconselhável substituí-la preventivamente entre três a cinco anos, ou cerca de 50 mil km, conforme indicado na maioria dos manuais."
- Faixa na página: três a cinco anos, ou cerca de 50 mil km.
- Observação: A página dá o tempo em faixa (três a cinco anos); entrou o menor valor, 36 meses.
- Outras páginas lidas sobre o tema: [Revista O Mecânico](https://omecanico.com.br/motor-girando-em-perfeita-sincronia): 50 mil km; [Quatro Rodas](https://quatrorodas.abril.com.br/auto-servico/correia-dentada-do-motor-do-carro-tem-validade-especialista-responde): cerca de 50.000 km; cinco anos; [Autoesporte](https://autoesporte.globo.com/servicos/manutencao-de-automoveis/noticia/2024/06/quais-pecas-do-carro-e-preciso-trocar-com-mais-frequencia.ghtml): 60 mil a 100 mil quilômetros.

**Filtro de óleo** (`itm_filtro_oleo`): 10.000 km

- Página: [Qual a função do filtro de combustível e quando devo trocá-lo? (Tecfil)](https://www.tecfil.com.br/qual-a-funcao-do-filtro-de-combustivel-e-quando-devo-troca-lo/).
- Trecho lido: "A troca desse filtro deve ser feita, geralmente, a cada 10 mil ou 15 mil quilômetros. Outra medida a ser adotada pelos motoristas é que, a cada troca do óleo do motor, pode ser feita a troca do filtro de óleo também."
- Faixa na página: 10 mil ou 15 mil km.
- Observação: O artigo é sobre o filtro de combustível, mas o trecho está na parte que trata do filtro de óleo. A mesma página lembra que o filtro pode ser trocado a cada troca de óleo.
- Outras páginas lidas sobre o tema: [Tecfil (fabricante de filtros)](https://tecfil.com.br/saiba-tudo-sobre-os-filtros-automotivos): a cada troca de óleo; [Quatro Rodas](https://quatrorodas.abril.com.br/materia/mitos-e-verdades-sobre-a-troca-de-oleo): junto com cada troca de óleo.

**Óleo do motor** (`itm_oleo_motor`): 10.000 km ou 12 meses

- Página: [5 dicas para o motor do seu carro durar mais tempo (Autoesporte)](https://autoesporte.globo.com/servicos/manutencao-de-automoveis/noticia/2024/04/5-dicas-para-o-motor-do-seu-carro-durar-mais-tempo.ghtml).
- Trecho lido: "Em geral a troca é recomendada a cada 10.000 quilômetros rodados ou doze meses, porém, existe variação de acordo com a marca, modelo e motor"
- Outras páginas lidas sobre o tema: [RM Lub (distribuidora de lubrificantes)](https://rmlub.com.br/qual-o-tempo-ou-quilometragem-ideal-para-fazer-a-troca-de-oleo-do-motor/): 5.000 km (mineral); 7.500 km (semissintético); 10.000 km (sintético); 6 meses (mineral); 12 meses (semissintético e sintético); [Quatro Rodas](https://quatrorodas.abril.com.br/materia/mitos-e-verdades-sobre-a-troca-de-oleo): um ano.

**Vela de ignição** (`itm_vela_ignicao`): 30.000 km

- Página: [Vela de ignição: Como aumentar a vida útil do componente? (Oficina Brasil)](https://oficinabrasil.com.br/noticia/pitstop/vela-de-ignicao-como-aumentar-a-vida-util-do-componente).
- Trecho lido: "Segundo Hiromori Mori, consultor de Assistência Técnica da NGK, a vida útil da vela é determinada pela montadora, podendo variar de 30 mil km (velas convencionais) a 100 mil km (velas de iridium), em alguns modelos."
- Faixa na página: 30 mil km (convencional) a 100 mil km (irídio).
- Observação: A página separa por tipo de vela; entrou o menor valor, o da vela convencional.
- Outras páginas lidas sobre o tema: [Garagem360](https://garagem360.com.br/?p=4676): cerca de 100 mil km (irídio/platina); aproximadamente 40 mil km (níquel/ítrio); [Mecânica Online](https://mecanicaonline.com.br/?p=137232): avaliar após 20 mil Km; [Motonline](https://motonline.com.br/noticia/condicoes-do-transito-podem-determinar-o-tempo-de-vida-util-da-vela-de-ignicao/): revisão a cada 10 mil quilômetros; anualmente; [AutoPapo](https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/): 15 mil a 100 mil km.

#### Temas procurados que ficaram sem linha

- Correia de acessórios (`itm_correia_acessorios`): as páginas lidas dão só a frequência de inspeção ([Revista Carro](https://revistacarro.com.br/correia-de-acessorios-movimento-constante/amp/), [Revista O Mecânico](https://omecanico.com.br/?p=34479)), a durabilidade anunciada de um produto ([Portal da Autopeça (comunicado de fabricante de correias)](https://portaldaautopeca.com.br/noticias/local/gates-do-brasil-apresenta-a-nova-correia-micro-v/)) ou mandam trocar junto com a correia dentada ([AutoPapo](https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/)); [Mecânica Online](https://mecanicaonline.com.br/2016/09/zen-revela-cuidados-com-alternador-e-polias) trata das polias do alternador. Nenhuma dá um intervalo geral de troca.
- Tensor da correia (`itm_tensor_correia`): as páginas de correias lidas não dão prazo próprio para o tensor.
- Vela aquecedora (`itm_vela_aquecedora`): as páginas lidas falam em vida útil por ciclos de aquecimento, sem prazo em km nem em tempo ([Revista O Mecânico](https://omecanico.com.br/magneti-marelli-destaca-importancia-das-velas-aquecedoras-no-inverno), [Revista O Mecânico](https://omecanico.com.br/confira-cinco-mas-praticas-com-as-velas-aquecedoras/), [Mecânica Online](https://mecanicaonline.com.br/2019/05/outono-pede-atencao-com-vela-aquecedora-de-motores-diesel)).

Para os itens que não aparecem acima não foi procurado intervalo: são peças trocadas quando gastam ou quebram, ou serviços feitos quando há necessidade. Sem fonte, o campo fica vazio (BAS-02).

### Inspeções antes da viagem

Cada tipo de ficha tem uma inspeção padrão, que vale para todo item sem linha própria. Inspeção específica só entra com fonte (BAS-04): a página sustenta o que conferir, e o momento de conferir vem do checklist. Os textos estão em `packages/texts/baseline.json`, sem número, sem marca e sem especificação: texto neutro nas linhas de segurança, voz do carro nas outras.

Este sistema tem 1 item em ficha de acessório. Ele não tem inspeção própria e usa a inspeção padrão da ficha.

### Inspeções de saída por terreno

2 linhas de `terrains.json` apontam para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Serra** (`ter_serra`), Motor (`cmp_motor`): `inspection.terrain.serra_correia_dentada`

- Texto: "Se eu uso correia dentada, confere se a troca dela está em dia."
- Segurança: não.
- Página: [Saiba o que cada tipo de estrada exige do seu carro](https://g1.globo.com/carros/oficina-do-g1/noticia/2013/12/saiba-o-que-cada-tipo-de-estrada-exige-do-seu-carro.html), G1, Oficina do G1 (imprensa).
- Ressalva sobre a página: página de 2013.
- Trecho lido: "E fique atento para a hora de trocar a correia dentada: via de regra, quando a ela quebra, principalmente com o motor em alto giro, o prejuízo é grande."
- Observação: A página dá prazos em anos e em km para a correia; nenhum número entrou.

**Asfalto longo** (`ter_asfalto_longo`), Motor (`cmp_motor`): `inspection.terrain.asfalto_oleo_motor`

- Texto: "Com o motor frio, confere o nível do meu óleo do motor."
- Segurança: não.
- Página: [Revisão para viagens longas: checklist antes da estrada](https://blog.fras-le.com/revisao-para-viagens-longas), Fras-le (fabricante de materiais de fricção).
- Trecho lido: "nível de óleo do motor e do fluido de arrefecimento (sempre com o motor frio);"

### Inspeções de volta por ocorrência

4 linhas de `occurrences.json` apontam para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Travessia de água** (`occ_travessia_agua`), Motor (`cmp_motor`): `inspection.post_trip.agua_oleo_motor`

- Texto: "Passei por água: confere o nível e o aspecto do meu óleo do motor. Óleo esbranquiçado é sinal de água."
- Segurança: não.
- Página: [4×4 não é submarino](https://autoentusiastas.com.br/2020/03/4x4-nao-e-submarino), Autoentusiastas (imprensa automotiva).
- Trecho lido: "Verifique o nível e o aspecto do óleo do motor se não está esbranquiçado devido ao contato com a água."
- Outras páginas lidas sobre o mesmo ponto: https://canaltech.com.br/carros/entrou-com-o-carro-na-enchente-veja-o-que-e-preciso-verificar
- Observação: Na página, a frase está no roteiro do que fazer quando o motor apaga dentro da água.

**Areia** (`occ_areia`), Motor (`cmp_motor`): `inspection.post_trip.areia_correias`

- Texto: "Andei na areia: areia e sal encurtam a vida das minhas correias. Manda conferir."
- Segurança: não.
- Página: [Carro na praia: 8 dicas para evitar danos causados pela maresia](https://viemar.com/blog/voce-motorista/carro-na-praia-8-dicas-para-evitar-danos-causados-pela-maresia), Viemar (fabricante de autopeças).
- Trecho lido: "Também as correias e rolamentos sofrem com a presença da areia e do sal, que podem diminuir a vida útil dos componentes."

**Impacto por baixo** (`occ_impacto_por_baixo`), Motor (`cmp_motor`): `inspection.post_trip.impacto_carter`

- Texto: "Bati por baixo: procura vazamento de óleo no meu cárter. Trinca por pancada vaza, e sem óleo o motor pode fundir."
- Segurança: não.
- Página: [De olho na parte debaixo](https://www.gazetadopovo.com.br/automoveis/de-olho-na-parte-debaixo-apj2p9rglu61k9zmjoxhqaqmm/), Gazeta do Povo (imprensa).
- Ressalva sobre a página: página de 2007.
- Trecho lido: "o cárter torna-se vulnerável e uma eventual trinca causada por pancada pode provocar um vazamento e, em conseqüência, até o motor pode chegar a fundir"
- Outras páginas lidas sobre o mesmo ponto: https://militecbrasil.com.br/blog/4x4-encarar-proxima-trilha

**Superaquecimento** (`occ_superaquecimento`), Motor (`cmp_motor`): `inspection.post_trip.superaquecimento_oleo`

- Texto: "Esquentei demais: confere o nível do meu óleo do motor. Óleo baixo também me faz esquentar."
- Segurança: não.
- Página: [Motor do carro superaquecendo, o que pode ser?](https://moovelub.com/mobil/conteudos/guia-do-oleo/carros/bos-inesperados/motor-do-carro-superaquecendo-o-que-pode-ser), Moove (distribuidor de lubrificantes).
- Ressalva sobre a página: a página cita marca de lubrificante em outras frases, que não foram usadas.
- Trecho lido: "Se o carro estiver com baixo nível de óleo no motor, o atrito excessivo das peças pode ser o responsável pelo aumento de calor acima do limite."

### Intervalos e inspeções com segurança

Nenhum intervalo e nenhuma inspeção deste sistema trata de tema de segurança.

### O que ficou de fora

- Peças internas do motor como itens separados (pistão, anel, biela, bronzina, comando de válvulas): ficam cobertas por "Retífica do motor" e entram pelo uso, se aparecerem.
- Capacidade de óleo, torque de aperto e qualquer especificação de motor: dependem do veículo (BAS-03).

### Pontos para a revisão do responsável

- "Fazer o motor" aponta para a retífica do motor.
- "Remapeamento" entra na ficha de acessório (é uma alteração instalada no carro), com "remap", "chip de potência" e "piggyback" como sinônimos.
- Sensores e módulo de injeção entram na ficha de peça de desgaste, por ser a ficha de peça trocada; não há ficha de peça eletrônica.
- Termos em inglês ou sigla que entram como sinônimo: "glow plug" (vela aquecedora), "ECU" e "centralina" (módulo de injeção), "sensor CKP" (sensor de rotação).
- Os sinônimos novos do óleo do motor ("sintético", "semissintético", "mineral") só ajudam a busca a achar o item; não são especificação nem recomendação.
- A linha do filtro de óleo vem de um trecho sobre o filtro de óleo dentro de um artigo sobre o filtro de combustível. Vale conferir a escolha.
- Correia dentada e vela de ignição entraram pelo menor valor da faixa. Vale decidir se o menor valor é a regra para faixa.
