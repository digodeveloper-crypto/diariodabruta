# Baseline, sistema: interior

Levantamento da baseline (BAS-01) em duas levas, as duas feitas em 01/12/2026. A primeira (tarefa C2a) trouxe uma amostra de itens com sinônimos. A segunda (tarefa C2b) completa o sistema. A primeira leva está aqui como foi entregue; o que veio depois dela está na segunda.

## Resumo do sistema

30 itens e 196 sinônimos: 5 itens da primeira leva e 25 da segunda. Média de 6,5 sinônimos por item; o item com menos sinônimos tem 5.

Componentes do sistema em `components.json`: Interior (`cmp_interior`).

Nenhum item deste sistema leva a marcação de segurança.

Na segunda leva entraram também, para os itens e componentes deste sistema: 2 intervalos com fonte, 0 inspeções específicas antes da viagem, 1 inspeção de saída por terreno e 0 inspeções de volta por ocorrência. A página e o trecho lido de cada linha estão na segunda leva.

## Primeira leva (C2a)

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

### O que foi coberto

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

### Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

### Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F2 | AutoPapo | Cinco peças que você precisa trocar a cada manutenção do carro | https://autopapo.com.br/noticia/cinco-pecas-trocar-sempre/ |
| F3 | AutoPapo | Filtro de cabine: tiramos as principais dúvidas para você respirar melhor | https://autopapo.com.br/noticia/filtro-cabine-principais-duvidas/ |
| F4 | AutoPapo | Manutenção de carro: veja 5 itens normalmente esquecidos | https://autopapo.com.br/noticia/5-itens-manutencao-carro-esquecidos/ |

### Termos e de onde vieram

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

### O que ficou de fora

- Um nome comercial de processo de higienização: é marca.
- Intervalo de troca do filtro de cabine: a página cita um prazo de exemplo; não foi registrado.

### Pontos para a revisão do responsável

- Tapete e capa de banco não aparecem em nenhuma página aberta; são uso corrente.
- A central multimídia usa a ficha elétrica, com "Interior" como componente padrão.
- "Rádio do carro" aponta para a central multimídia; "rádio comunicador", para o rádio PX.

A lista do que ficava para a segunda leva saiu deste relatório: o que foi levantado está abaixo, e o que continuou de fora está em "O que ficou de fora".

## Segunda leva (C2b)

### Itens novos

25 itens novos, com 164 sinônimos.

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_gas_ar_condicionado` | Carga de gás do ar-condicionado | serviço (`service`) | Interior (`cmp_interior`) | - | 7 |
| `itm_compressor_ar_condicionado` | Compressor do ar-condicionado | peça de desgaste (`wear_part`) | Interior (`cmp_interior`) | - | 6 |
| `itm_condensador` | Condensador do ar-condicionado | peça de desgaste (`wear_part`) | Interior (`cmp_interior`) | - | 6 |
| `itm_evaporador` | Evaporador do ar-condicionado | peça de desgaste (`wear_part`) | Interior (`cmp_interior`) | - | 6 |
| `itm_ventilador_interno` | Ventilador interno | peça de desgaste (`wear_part`) | Interior (`cmp_interior`) | - | 7 |
| `itm_banco` | Banco | acessório (`accessory`) | Interior (`cmp_interior`) | - | 8 |
| `itm_cinto_seguranca` | Cinto de segurança | peça de desgaste (`wear_part`) | Interior (`cmp_interior`) | - | 7 |
| `itm_airbag` | Airbag | peça de desgaste (`wear_part`) | Interior (`cmp_interior`) | - | 7 |
| `itm_volante` | Volante | acessório (`accessory`) | Interior (`cmp_interior`) | - | 6 |
| `itm_isolamento_acustico` | Isolamento acústico | acessório (`accessory`) | Interior (`cmp_interior`) | - | 7 |
| `itm_camera_re` | Câmera de ré | elétrica (`electrical`) | Interior (`cmp_interior`) | - | 6 |
| `itm_sensor_estacionamento` | Sensor de estacionamento | elétrica (`electrical`) | Interior (`cmp_interior`) | - | 6 |
| `itm_console_teto` | Console de teto | acessório (`accessory`) | Interior (`cmp_interior`) | - | 6 |
| `itm_forro_teto` | Forro de teto | peça de desgaste (`wear_part`) | Interior (`cmp_interior`) | - | 6 |
| `itm_carpete` | Carpete | peça de desgaste (`wear_part`) | Interior (`cmp_interior`) | - | 7 |
| `itm_painel_instrumentos` | Painel de instrumentos | peça de desgaste (`wear_part`) | Interior (`cmp_interior`) | - | 7 |
| `itm_instrumento_auxiliar` | Instrumento auxiliar | elétrica (`electrical`) | Interior (`cmp_interior`) | - | 7 |
| `itm_camera_bordo` | Câmera de bordo | elétrica (`electrical`) | Interior (`cmp_interior`) | - | 7 |
| `itm_suporte_celular` | Suporte de celular | acessório (`accessory`) | Interior (`cmp_interior`) | - | 6 |
| `itm_apoio_braco` | Apoio de braço | acessório (`accessory`) | Interior (`cmp_interior`) | - | 6 |
| `itm_cofre` | Cofre veicular | acessório (`accessory`) | Interior (`cmp_interior`) | - | 6 |
| `itm_rede_teto` | Rede de teto | acessório (`accessory`) | Interior (`cmp_interior`) | - | 7 |
| `itm_organizador_encosto` | Organizador de encosto | acessório (`accessory`) | Interior (`cmp_interior`) | - | 7 |
| `itm_aquecedor_estacionario` | Aquecedor estacionário | elétrica (`electrical`) | Interior (`cmp_interior`) | - | 6 |
| `itm_higienizacao_interna` | Higienização interna | serviço (`service`) | Interior (`cmp_interior`) | - | 7 |

### Sinônimos acrescentados a itens da primeira leva

4 sinônimos acrescentados a 2 itens. Nenhum sinônimo da primeira leva foi tirado ou mudado.

| Código | Nome | Antes | Acrescentados | Agora |
| --- | --- | --- | --- | --- |
| `itm_capa_banco` | Capa de banco | 5 | 2 | 7 |
| `itm_multimidia` | Central multimídia | 7 | 2 | 9 |

### Linhas novas com segurança

Nenhuma linha nova deste sistema leva segurança.

### Fontes da segunda leva

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou em nome, sinônimo ou regra. As páginas da primeira leva mantêm o número que tinham; as novas seguem a contagem. Das 22 páginas novas, 5 são tópicos de fórum do nicho (BAS-07). Título de tópico de fórum ou de matéria pode citar modelo de veículo: é só a citação da fonte.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F5 | Fórum 4x4 Brasil | Retifica Motor Ranger 2.8 Diesel Power Stroker - Página 6 | https://www.4x4brasil.com.br/forum/ford/58905-retifica-motor-ranger-2-8-diesel-power-stroker-6.html |
| F6 | Revista O Mecânico | Motor - 20 dicas para troca correta da bomba de óleo | https://omecanico.com.br/motor-20-dicas-para-troca-correta-da-bomba-de-oleo |
| F7 | Fórum 4x4 Brasil | Borra de óleo no motor. | https://4x4brasil.com.br/forum/forum-geral-4x4-brasil/10375-borra-de-oleo-no-motor.html |
| F8 | Fórum 4x4 Brasil | CUIDADO, SEU EIXO SEMI-FLUTUANTE PODE MATAR [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-1915-p-3.html |
| F9 | Fórum 4x4 Brasil | Kit lift p/ Cherokee Sport [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-24642-p-3.html |
| F10 | Fórum 4x4 Brasil | "Body Lift"/Calço na Pajero TR4 [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-35498-p-3.html |
| F11 | Revista O Mecânico | Manutenção dos freios dianteiros do Renault Kwid - Revista O Mecânico | https://omecanico.com.br/manutencao-dos-freios-dianteiros-do-renault-kwid |
| F12 | Portal do Trânsito | Segurança: empresa cria checklist para obter diagnóstico do sistema de freios - Portal do Trânsito, Mobilidade & Sustent | https://portaldotransito.com.br/noticias/seguranca-empresa-cria-checklist-para-obter-diagnostico-do-sistema-de-freios |
| F13 | Oficina Brasil | Substituição do radiador de ar quente do Fiat Palio Economy é trabalhosa mas necessária | https://oficinabrasil.com.br/noticia/consultor-ob/substituicao-do-radiador-de-ar-quente-do-fiat-palio-economy-e-trabalhosa-mas-necessaria |
| F14 | Oficina Brasil | Manutenção no sistema de injeção diesel da Ford Ranger equipada com motor 3.2 Duratorq | https://oficinabrasil.com.br/noticia/reparador-diesel/manutencao-no-sistema-de-injecao-diesel-da-ford-ranger-equipada-com-motor-3-2-duratorq |
| F15 | AutoPapo | Marcador de combustível: confira os defeitos mais comuns | https://autopapo.com.br/noticia/marcador-de-combustivel-com-defeito/ |
| F16 | Oficina Brasil | Carbonização de motores diesel é um dos motivos comuns da manutenção nas oficinas | https://oficinabrasil.com.br/noticia/reparador-diesel/carbonizacao-de-motores-diesel-e-um-dos-motivos-comuns-da-manutencao-nas-oficinas |
| F17 | Oficina Brasil | Regeneração do filtro DPF do motor 2.0 TDI da Picape Amarok | https://oficinabrasil.com.br/noticia/volkswagen/Regeneracao-do-filtro-DPF-do-motor-20-TDI-da-Picape-Amarok- |
| F18 | Autopapo | Modificações em carros: o que é permitido (ou não) pela lei | https://autopapo.com.br/noticia/carros-modificados-o-que-a-lei-permite/ |
| F19 | Comprecar | Como fazer higienização do carro passo a passo | https://www.comprecar.com.br/blog/2020/04/23/como-higienizar-o-carro-para-evitar-a-covid-19 |
| F20 | Autopapo | Ar-condicionado precisa 'só' de recarga de gás? Solução não é tão simples | https://autopapo.com.br/noticia/recarga-de-gas-ar-condicionado-vazamento/ |
| F21 | Oficina Brasil | Troca técnica de compressor de ar-condicionado seguindo rigorosamente todos os procedimentos | https://oficinabrasil.com.br/noticia/tecnicas/troca-tecnica-de-compressor-de-ar-condicionado-seguindo-rigorosamente-todos-os-procedimentos |
| F22 | Autopapo | Luz do airbag: pode ser problema simples ou pode sair caro | https://autopapo.com.br/noticia/luz-do-airbag-acesa/ |
| F23 | Portal do Trânsito | Entenda por que o cinto de segurança de dois pontos não é o ideal | https://www.portaldotransito.com.br/noticias/mobilidade-e-tecnologia/seguranca/entenda-por-que-o-cinto-de-seguranca-de-dois-pontos-nao-e-o-ideal/ |
| F24 | Mundo dos Reviews | Manta Acústica Automotiva: Como Reduzir Ruído Externo | https://mundodosreviews.com.br/manta-acustica-automotiva-como-reduzir-ruido-externo/ |
| F25 | Mecânica Online | Consumidor brasileiro aponta câmera de ré como item importante | https://mecanicaonline.com.br/?p=68174 |
| F26 | Portal do Trânsito | Dashcams: saiba o que é e qual a sua relação com a segurança | https://www.portaldotransito.com.br/noticias/mobilidade-e-tecnologia/seguranca/dashcams-saiba-o-que-e-e-qual-a-sua-relacao-com-a-seguranca/ |

### Termos e de onde vieram

O método é o da primeira leva: cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app. Termo de mais de uma palavra foi procurado em todas as páginas lidas; termo de uma palavra só, apenas nas páginas do próprio sistema. Os achados de uma palavra só e os achados em página de outro sistema foram lidos um a um, e o que aparecia com outro sentido, em menu de site ou em anúncio foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Nesta leva, 38 de 143 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta. Os outros 105 são uso corrente.

**Carga de gás do ar-condicionado** (`itm_gas_ar_condicionado`)

- Em página aberta: Carga de gás do ar-condicionado [F20]; gás do ar-condicionado [F20]; carga de gás [F20]; recarga de gás do ar [F20]; gás do ar [F20].
- Uso corrente, sem página conferida: recarga do ar-condicionado.
- Variações de escrita: gás do ar condissionado; carga de gaz do ar-condicionado.

**Compressor do ar-condicionado** (`itm_compressor_ar_condicionado`)

- Em página aberta: Compressor do ar-condicionado [F1, F5, F20, F21].
- Uso corrente, sem página conferida: compressor do AC; compressor do ar-condicionado automotivo; embreagem do compressor do ar-condicionado; polia do compressor do ar.
- Variações de escrita: compressor do ar condissionado; conpressor do ar-condicionado.

**Condensador do ar-condicionado** (`itm_condensador`)

- Em página aberta: condensador [F20, F21].
- Uso corrente, sem página conferida: Condensador do ar-condicionado; condensador do ar; radiador do ar-condicionado; serpentina do ar-condicionado.
- Variações de escrita: condençador; condensado do ar-condicionado.

**Evaporador do ar-condicionado** (`itm_evaporador`)

- Em página aberta: evaporador [F20, F21]; caixa evaporadora [F21]; evaporadora [F21].
- Uso corrente, sem página conferida: Evaporador do ar-condicionado; serpentina do evaporador.
- Variações de escrita: evaporado do ar-condicionado; evaporador do ar condissionado.

**Ventilador interno** (`itm_ventilador_interno`)

- Uso corrente, sem página conferida: Ventilador interno; motor do ventilador interno; ventilação interna; resistência do ventilador; motor da caixa de ar; soprador.
- Variações de escrita: ventilador imterno; ventilado interno.

**Banco** (`itm_banco`)

- Em página aberta: Banco [F19, F23, F25]; banco do motorista [F7].
- Uso corrente, sem página conferida: banco esportivo; banco concha; troca de bancos; reforma dos bancos; estofamento.
- Variações de escrita: bamco; banko.

**Cinto de segurança** (`itm_cinto_seguranca`)

- Em página aberta: Cinto de segurança [F1, F8, F18, F23]; cinto [F1, F19, F23]; cinto de três pontos [F23].
- Uso corrente, sem página conferida: cinto retrátil; fecho do cinto; cinto de quatro pontos.
- Variações de escrita: cinto de seguransa; sinto de segurança.

**Airbag** (`itm_airbag`)

- Em página aberta: Airbag [F22, F23, F25]; luz do airbag acesa [F22]; cinta do airbag [F22].
- Uso corrente, sem página conferida: bolsa do airbag; air bag; módulo do airbag.
- Variações de escrita: erbag; airbeg.

**Volante** (`itm_volante`)

- Em página aberta: Volante [F19, F22, F23, F25].
- Uso corrente, sem página conferida: volante esportivo; capa de volante; volante de couro; revestimento do volante.
- Variações de escrita: volamte; volanti.

**Isolamento acústico** (`itm_isolamento_acustico`)

- Em página aberta: Isolamento acústico [F24]; manta acústica [F24]; manta asfáltica [F24]; tratamento acústico [F24].
- Uso corrente, sem página conferida: isolamento termoacústico; forração acústica.
- Variações de escrita: izolamento acústico; isolamento acustiko.

**Câmera de ré** (`itm_camera_re`)

- Em página aberta: Câmera de ré [F25].
- Uso corrente, sem página conferida: câmera traseira; câmera de estacionamento; câmera de marcha à ré; câmera 360.
- Variações de escrita: câmara de ré; camera de reh.

**Sensor de estacionamento** (`itm_sensor_estacionamento`)

- Em página aberta: Sensor de estacionamento [F25]; sensor de ré [F25]; sensor de estacionamento dianteiro [F25].
- Uso corrente, sem página conferida: sensor de ré traseiro; sensor de distância.
- Variações de escrita: sensor de estacionameto; sençor de estacionamento.

**Console de teto** (`itm_console_teto`)

- Uso corrente, sem página conferida: Console de teto; console superior; console de teto para rádio; porta-objetos de teto; console de teto com iluminação.
- Variações de escrita: console de tetu; consoli de teto.

**Forro de teto** (`itm_forro_teto`)

- Uso corrente, sem página conferida: Forro de teto; forração do teto; troca do forro; forro descolando; tecido do teto.
- Variações de escrita: forro de tetu; foro de teto.

**Carpete** (`itm_carpete`)

- Em página aberta: Carpete [F19, F24]; carpete do assoalho [F9].
- Uso corrente, sem página conferida: forração do assoalho; assoalho; carpete moldado; piso de vinil.
- Variações de escrita: carpeti; carpet.

**Painel de instrumentos** (`itm_painel_instrumentos`)

- Em página aberta: Painel de instrumentos [F6, F11, F12, F13, F14, F15, F16, F17]; painel [F1, F20, F22].
- Uso corrente, sem página conferida: cluster; velocímetro; conserto do painel; mostrador.
- Variações de escrita: painel de instrumemtos; painéu de instrumentos.

**Instrumento auxiliar** (`itm_instrumento_auxiliar`)

- Uso corrente, sem página conferida: Instrumento auxiliar; relógio auxiliar; manômetro auxiliar; instrumentos de coluna; termômetro de óleo; relógio de temperatura.
- Variações de escrita: instrumento ausiliar; instrumemto auxiliar.

**Câmera de bordo** (`itm_camera_bordo`)

- Em página aberta: dashcam [F26]; câmera veicular [F26]; câmera de painel [F26].
- Uso corrente, sem página conferida: Câmera de bordo; dash cam; gravador de bordo.
- Variações de escrita: dashcan; desh cam.

**Suporte de celular** (`itm_suporte_celular`)

- Uso corrente, sem página conferida: Suporte de celular; suporte de telefone; suporte veicular de celular; suporte de tablet; suporte de GPS.
- Variações de escrita: suporte de selular; suporte de celula.

**Apoio de braço** (`itm_apoio_braco`)

- Em página aberta: console central [F10, F13, F19].
- Uso corrente, sem página conferida: Apoio de braço; descansa-braço; apoio de braço central; encosto de braço.
- Variações de escrita: apoio de brasso; apoiu de braço.

**Cofre veicular** (`itm_cofre`)

- Uso corrente, sem página conferida: Cofre veicular; cofre; cofre de console; cofre embaixo do banco; caixa de segurança.
- Variações de escrita: cofri veicular; cofre veicula.

**Rede de teto** (`itm_rede_teto`)

- Uso corrente, sem página conferida: Rede de teto; rede porta-objetos; rede elástica de teto; rede de carga interna; rede de bagagem; organizador de teto.
- Variações de escrita: rede de tetu; redi de teto.

**Organizador de encosto** (`itm_organizador_encosto`)

- Uso corrente, sem página conferida: Organizador de encosto; painel molle; organizador de banco; painel molle de encosto; porta-treco do banco; bolsa de encosto.
- Variações de escrita: organisador de encosto; organizado de encosto.

**Aquecedor estacionário** (`itm_aquecedor_estacionario`)

- Uso corrente, sem página conferida: Aquecedor estacionário; aquecedor a diesel; aquecedor de cabine; calefação estacionária; aquecedor de ar a diesel.
- Variações de escrita: aquesedor estacionário; aquecedor estasionário.

**Higienização interna** (`itm_higienizacao_interna`)

- Em página aberta: Higienização interna [F19]; higienização dos bancos [F19]; oxi-sanitização [F19].
- Uso corrente, sem página conferida: limpeza interna; lavagem dos bancos; limpeza de estofados.
- Variações de escrita: higienisação interna; igienização interna.

**Central multimídia** (`itm_multimidia`), sinônimos acrescentados

- Uso corrente, sem página conferida: multimídia com GPS; central multimídia com câmera.

**Capa de banco** (`itm_capa_banco`), sinônimos acrescentados

- Uso corrente, sem página conferida: capa de banco de neoprene; capa de banco de lona.

### Intervalos

Intervalo genérico só entra com fonte (BAS-02). Cada linha abaixo vem de uma página aberta e lida em 01/12/2026, com o trecho que sustenta o número. Vale uma página por linha, sem misturar números de páginas diferentes. Quando a página dá uma faixa, entrou o menor valor, e a faixa inteira fica anotada aqui. Nenhuma linha depende de modelo de veículo, e o manual do veículo sempre manda. O campo `approved_by` ficou vazio em todas as linhas: é do responsável. O critério completo e o fator de uso severo estão em `estrutura.md`.

2 linhas em `intervals.json` para itens deste sistema. Os outros itens ficam sem intervalo.

**Filtro de cabine** (`itm_filtro_cabine`): 15.000 km ou 12 meses

- Página: [Precisa trocar o filtro do ar-condicionado do carro? (Autoesporte)](https://autoesporte.globo.com/servicos/noticia/2020/10/precisa-trocar-o-filtro-do-ar-condicionado-do-carro.ghtml).
- Trecho lido: "Para circulação em condições normais, é recomendado que sua troca seja realizada no máximo uma vez ao ano ou a cada 15 mil quilômetros"
- Outras páginas lidas sobre o tema: [Revista iCarros, iCarros](https://icarros.com.br/noticias/geral/beneficios-de-manter-o-ar-condicionado-do-carro-limpo/31456.html): 10.000 a 15.000 km; [Tecfil (fabricante de filtros)](https://tecfil.com.br/qual-a-funcao-do-filtro-de-combustivel-e-quando-devo-troca-lo/): 20 mil quilômetros (checagem); [Valvoline (fabricante de lubrificantes)](https://valvolineglobal.com.br/saiba-qual-a-importancia-de-trocar-o-filtro-de-ar-do-seu-carro): 20 mil a 40 mil quilômetros; uma vez ao ano (alguns profissionais).

**Higienização do ar-condicionado** (`itm_higienizacao_ar`): 6 meses

- Página: [Higienização do ar-condicionado: como, quando e por que fazer (Tecfil)](https://tecfil.com.br/higienizacao-do-ar-condicionado-como-quando-e-por-que-fazer).
- Trecho lido: "O recomendado é que se faça a limpeza do aparelho a cada seis meses, e a sua manutenção a cada 30 mil quilômetros rodados, mas o carro pode dar alguns sinais de que está na hora de trocá-lo"
- Observação: A página dá seis meses para a limpeza e 30 mil km para a manutenção do aparelho; entrou só o prazo da limpeza.
- Outras páginas lidas sobre o tema: [Quatro Rodas](https://quatrorodas.abril.com.br/auto-servico/ar-condicionado-carro-manutencao-prazo-diagnostico/): 10 mil km; seis meses; [Webmotors](https://webmotors.com.br/wm1/servicos-e-manutencao/ar-condicionado-encarar-verao): seis meses (ideal), ao menos uma vez por ano; [Autoesporte](https://autoesporte.globo.com/servicos/manutencao-de-automoveis/noticia/2026/04/filtro-do-ar-condicionado-como-funciona-quando-deve-ser-trocado.ghtml): 10.000 a 15.000 km; 6 meses; [Bosch Car Service, rede de oficinas de fabricante de autopeças (página em português de Portugal)](https://boschcarservice.com/pt/pt/servi%C3%A7os/climatiza%C3%A7%C3%A3o/ar-condicionado): pelo menos uma vez por ano; filtro a cada 15.000 a 20.000 km ou 12 meses.

#### Temas procurados que ficaram sem linha

- Carga de gás do ar-condicionado (`itm_gas_ar_condicionado`): a única frase lida é aproximada ("mais ou menos a cada dois ou três anos", [Tecfil (fabricante de filtros)](https://tecfil.com.br/manutencao-do-ar-condicionado-automotivo)); [Mecânica Online](https://mecanicaonline.com.br/2025/10/manutencao-correta-do-compressor-e-crucial-para-durabilidade-do-sistema-de-ar-condicionado) trata do filtro secador, que não é item do dicionário.

Para os itens que não aparecem acima não foi procurado intervalo: são peças trocadas quando gastam ou quebram, ou serviços feitos quando há necessidade. Sem fonte, o campo fica vazio (BAS-02).

### Inspeções antes da viagem

Cada tipo de ficha tem uma inspeção padrão, que vale para todo item sem linha própria. Inspeção específica só entra com fonte (BAS-04): a página sustenta o que conferir, e o momento de conferir vem do checklist. Os textos estão em `packages/texts/baseline.json`, sem número, sem marca e sem especificação: texto neutro nas linhas de segurança, voz do carro nas outras.

Este sistema tem 17 itens em ficha de acessório e elétrica. Nenhum tem inspeção própria: todos usam a inspeção padrão da ficha.

### Inspeções de saída por terreno

1 linha de `terrains.json` aponta para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Poeira** (`ter_poeira`), Interior (`cmp_interior`): `inspection.terrain.poeira_filtro_cabine`

- Texto: "Confere também meu filtro de cabine: é ele que segura a poeira antes de ela chegar em quem vai comigo."
- Segurança: não.
- Página: [Cuidado na estrada de terra? Motor e pulmão](https://autopapo.com.br/blog-do-boris/cuidado-na-estrada-de-terra/), AutoPapo (imprensa automotiva).
- Trecho lido: "Outro filtro a ser verificado é o chamado “de cabine”, que evita a entrada desta poeira para o habitáculo de passageiros."
- Outras páginas lidas sobre o mesmo ponto: https://sindirepabrasil.org.br/sonolencia-e-vidros-embacados-falta-de-manutencao-do-filtro-de-ar-do-carro-pode-aumentar-riscos-nas-estradas/

### Inspeções de volta por ocorrência

Nenhuma ocorrência aponta para componente deste sistema.

### Intervalos e inspeções com segurança

Nenhum intervalo e nenhuma inspeção deste sistema trata de tema de segurança.

### O que ficou de fora

- Tipo e quantidade de gás do ar-condicionado: dependem do veículo (BAS-03).

### Pontos para a revisão do responsável

- Cinto de segurança e airbag NÃO levam a marcação de segurança: o critério da baseline é o de BAS-08 (freios, direção, pneus, cintas e guincho). Vale decidir se entram.
- "Painel molle" (organizador de encosto) vem do nome de um padrão de fixação de equipamento, de uso corrente no nicho; não é marca de produto. Vale conferir se fica.
- "Dashcam" aponta para a câmera de bordo; "cluster", para o painel de instrumentos.
- "Painel", sozinho, aponta para o painel de instrumentos; "cofre", para o cofre veicular; "condensador" e "evaporador", para os do ar-condicionado.
