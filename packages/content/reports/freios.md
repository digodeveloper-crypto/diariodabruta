# Baseline, sistema: freios

Levantamento da baseline (BAS-01) em duas levas, as duas feitas em 01/12/2026. A primeira (tarefa C2a) trouxe uma amostra de itens com sinônimos. A segunda (tarefa C2b) completa o sistema. A primeira leva está aqui como foi entregue; o que veio depois dela está na segunda.

## Resumo do sistema

28 itens e 172 sinônimos: 9 itens da primeira leva e 19 da segunda. Média de 6,1 sinônimos por item; o item com menos sinônimos tem 5.

Componentes do sistema em `components.json`: Freios (`cmp_freios`).

Itens com segurança: 28 de 28 (19 entraram na segunda leva e estão listados mais abaixo, para a aprovação do responsável).

Na segunda leva entraram também, para os itens e componentes deste sistema: 2 intervalos com fonte, 0 inspeções específicas antes da viagem, 3 inspeções de saída por terreno e 3 inspeções de volta por ocorrência. A página e o trecho lido de cada linha estão na segunda leva.

## Primeira leva (C2a)

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

### O que foi coberto

9 itens e 50 sinônimos.

Componentes do sistema em `components.json`: Freios (`cmp_freios`).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_pastilha_freio` | Pastilha de freio | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_disco_freio` | Disco de freio | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_lona_freio` | Lona de freio | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 5 |
| `itm_tambor_freio` | Tambor de freio | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 5 |
| `itm_fluido_freio` | Fluido de freio | fluido (`fluid`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_flexivel_freio` | Flexível de freio | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_pinca_freio` | Pinça de freio | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_cilindro_mestre` | Cilindro mestre | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 5 |
| `itm_cilindro_roda` | Cilindro de roda | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 5 |

A amostra cobre pastilha, disco, lona, tambor, fluido, flexível, pinça, cilindro mestre e cilindro de roda. Todos os itens levam a marcação de segurança (BAS-08).

### Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Freio é tema de segurança: intervalo e inspeção só entram com fonte e com aprovação do responsável (BAS-08). As duas páginas abertas citam prazos de manutenção; nenhum foi registrado. A baseline não guarda capacidade, torque nem dado de fábrica de veículo nenhum; o manual do veículo manda.

### Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Manutenção de carro: veja 5 itens normalmente esquecidos | https://autopapo.com.br/noticia/5-itens-manutencao-carro-esquecidos/ |
| F2 | AutoPapo | Freio de carro: quando trocar pastilhas, fluido e demais itens | https://autopapo.com.br/noticia/freio-de-carro-manutencao-troca-disco-pastilha-fluido |
| F3 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F4 | Portal do Trânsito | Veja os itens do sistema de freio e os prazos de manutenção | https://www.portaldotransito.com.br/noticias/conscientizacao/veja-os-itens-do-sistema-de-freio-e-os-prazos-de-manutencao-2/ |
| F5 | AutoPapo | Cinco peças que você precisa trocar a cada manutenção do carro | https://autopapo.com.br/noticia/cinco-pecas-trocar-sempre/ |

### Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 19 de 44 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Pastilha de freio** (`itm_pastilha_freio`)

- Em página aberta: Pastilha de freio [F1, F2]; pastilha [F1, F2, F3, F4]; jogo de pastilhas [F2].
- Uso corrente, sem página conferida: pastilhas dianteiras; pastilha traseira.
- Variações de escrita: pastinha de freio; pastilia de freio.

**Disco de freio** (`itm_disco_freio`)

- Em página aberta: Disco de freio [F2, F4, F5].
- Uso corrente, sem página conferida: disco dianteiro; disco traseiro; par de discos; disco ventilado.
- Variações de escrita: disco de freiu; disko de freio.

**Lona de freio** (`itm_lona_freio`)

- Em página aberta: Lona de freio [F4]; lona [F1, F2, F3, F4]; lona traseira [F1].
- Uso corrente, sem página conferida: sapata de freio; patim de freio.
- Variações de escrita: lona de freo.

**Tambor de freio** (`itm_tambor_freio`)

- Em página aberta: Tambor de freio [F4]; tambor [F2, F3, F4].
- Uso corrente, sem página conferida: tambor traseiro; campana; panela de freio.
- Variações de escrita: tanbor de freio.

**Fluido de freio** (`itm_fluido_freio`)

- Em página aberta: Fluido de freio [F1, F2, F3, F4]; óleo de freio [F3]; troca do fluido de freio [F4]; DOT 4 [F2]; DOT 3 [F2].
- Uso corrente, sem página conferida: líquido de freio.
- Variações de escrita: fluido de freiu.

**Flexível de freio** (`itm_flexivel_freio`)

- Em página aberta: flexível [F4].
- Uso corrente, sem página conferida: Flexível de freio; mangueira de freio; mangote de freio; flexível de malha de aço.
- Variações de escrita: flecsível de freio; frexível de freio.

**Pinça de freio** (`itm_pinca_freio`)

- Em página aberta: pinça [F2].
- Uso corrente, sem página conferida: Pinça de freio; cáliper; reparo da pinça; pinça dianteira.
- Variações de escrita: pinsa de freio; pinssa de freio.

**Cilindro mestre** (`itm_cilindro_mestre`)

- Em página aberta: Cilindro mestre [F2, F4].
- Uso corrente, sem página conferida: cilindro mestre de freio; bomba de freio; cilindro principal.
- Variações de escrita: cilindro mestri; silindro mestre.

**Cilindro de roda** (`itm_cilindro_roda`)

- Em página aberta: Cilindro de roda [F2]; burrinho de roda [F2].
- Uso corrente, sem página conferida: cilindro de freio traseiro; burrinho de freio.
- Variações de escrita: silindro de roda; cilindo de roda.

### O que ficou de fora

- Qualquer prazo de troca de fluido, pastilha ou disco citado nas páginas.
- Espessura mínima de disco e de pastilha: é dado do fabricante da peça ou do veículo.

### Pontos para a revisão do responsável

- "DOT 3" e "DOT 4" entram só como termo de busca do fluido de freio. São classes de norma, não marcas, e a baseline não recomenda nenhuma.
- "Campana" e "panela de freio" apontam para o tambor; "burrinho de roda" e "burrinho de freio", para o cilindro de roda; "bomba de freio", para o cilindro mestre.

A lista do que ficava para a segunda leva saiu deste relatório: o que foi levantado está abaixo, e o que continuou de fora está em "O que ficou de fora".

## Segunda leva (C2b)

### Itens novos

19 itens novos, com 117 sinônimos.

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_freio_estacionamento` | Freio de estacionamento | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_cabo_freio_mao` | Cabo do freio de mão | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_servo_freio` | Servo-freio | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_sensor_abs` | Sensor do ABS | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 7 |
| `itm_modulo_abs` | Módulo do ABS | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_valvula_equalizadora` | Válvula equalizadora | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_reparo_cilindro_freio` | Reparo do cilindro de freio | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_pino_pinca` | Pino da pinça de freio | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_tubulacao_freio` | Tubulação de freio | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_reservatorio_fluido_freio` | Reservatório do fluido de freio | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_sensor_desgaste_pastilha` | Sensor de desgaste da pastilha | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_interruptor_freio` | Interruptor da luz de freio | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_bomba_vacuo` | Bomba de vácuo | peça de desgaste (`wear_part`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_kit_freio` | Kit de freio | acessório (`accessory`) | Freios (`cmp_freios`) | segurança | 7 |
| `itm_sangria_freio` | Sangria do freio | serviço (`service`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_retifica_disco` | Retífica de disco de freio | serviço (`service`) | Freios (`cmp_freios`) | segurança | 7 |
| `itm_retifica_tambor` | Retífica de tambor | serviço (`service`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_regulagem_freio` | Regulagem do freio | serviço (`service`) | Freios (`cmp_freios`) | segurança | 6 |
| `itm_revisao_freio` | Revisão dos freios | serviço (`service`) | Freios (`cmp_freios`) | segurança | 6 |

### Sinônimos acrescentados a itens da primeira leva

5 sinônimos acrescentados a 2 itens. Nenhum sinônimo da primeira leva foi tirado ou mudado.

| Código | Nome | Antes | Acrescentados | Agora |
| --- | --- | --- | --- | --- |
| `itm_pastilha_freio` | Pastilha de freio | 6 | 3 | 9 |
| `itm_fluido_freio` | Fluido de freio | 6 | 2 | 8 |

### Linhas novas com segurança

O esquema de `items.json` não tem o campo `approved_by`, e o agente não aprova nada. Estas são as linhas novas com segurança verdadeiro, para o responsável aprovar na C5 (BAS-08):

- `itm_freio_estacionamento`: Freio de estacionamento.
- `itm_cabo_freio_mao`: Cabo do freio de mão.
- `itm_servo_freio`: Servo-freio.
- `itm_sensor_abs`: Sensor do ABS.
- `itm_modulo_abs`: Módulo do ABS.
- `itm_valvula_equalizadora`: Válvula equalizadora.
- `itm_reparo_cilindro_freio`: Reparo do cilindro de freio.
- `itm_pino_pinca`: Pino da pinça de freio.
- `itm_tubulacao_freio`: Tubulação de freio.
- `itm_reservatorio_fluido_freio`: Reservatório do fluido de freio.
- `itm_sensor_desgaste_pastilha`: Sensor de desgaste da pastilha.
- `itm_interruptor_freio`: Interruptor da luz de freio.
- `itm_bomba_vacuo`: Bomba de vácuo.
- `itm_kit_freio`: Kit de freio.
- `itm_sangria_freio`: Sangria do freio.
- `itm_retifica_disco`: Retífica de disco de freio.
- `itm_retifica_tambor`: Retífica de tambor.
- `itm_regulagem_freio`: Regulagem do freio.
- `itm_revisao_freio`: Revisão dos freios.

### Fontes da segunda leva

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou em nome, sinônimo ou regra. As páginas da primeira leva mantêm o número que tinham; as novas seguem a contagem. Das 17 páginas novas, 8 são tópicos de fórum do nicho (BAS-07). Título de tópico de fórum ou de matéria pode citar modelo de veículo: é só a citação da fonte.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F6 | Guia do Auto | Junta homocinética: 5 sinais de defeito | https://guiadoauto.com.br/homocinetica-cubo-roda-semieixo/ |
| F7 | I Love Car | Transmissão Do Carro Guia Prático Para Identificar Marchas Arranhando E Trancos - I Love Car | https://ilovecar.com.br/transmissao-do-carro-guia-pratico-para-identificar-marchas-arranhando-e-trancos |
| F8 | Fórum 4x4 Brasil | Caixa de Transferência: troca dos o'rings do pino intermediário - DIY. [Arquivo] - 4x4 Brasil - Portal Off-Road - Fórum | https://www.4x4brasil.com.br/forum/archive/index.php/t-99158.html |
| F9 | Grupo AB | Atuador de embreagem: para que serve, como identificar problemas e quando trocar - Blog Grupo AB | https://grupoab.com.br/blog/manutencao/atuador-de-embreagem |
| F10 | Fórum 4x4 Brasil | CUIDADO, SEU EIXO SEMI-FLUTUANTE PODE MATAR [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-1915-p-3.html |
| F11 | Fórum 4x4 Brasil | Ponto fraco Dana44 willys dianteiro-CRUZETAS E SEMI EIXOS [Arquivo] - Página 2 - 4x4 Brasil - Portal Off-Road - Fórum 4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-6007-p-2.html |
| F12 | Blogaragem | O que é semieixo e como ele funciona? Tudo sobre a peça | https://blogaragem.com.br/o-que-e-como-funciona-o-semieixo/ |
| F13 | Fórum 4x4 Brasil | Kit lift p/ Cherokee Sport [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-24642-p-3.html |
| F14 | Autoforum | Suspensão a Ar - [ Técnica] Suspensão / Rodas / Pneus - AutoForum.com.br - Som automotivo e automóveis | https://autoforum.com.br/topic/150479-suspens%C3%A3o-a-ar |
| F15 | Revista O Mecânico | Confira dicas de manutenção dos freios ABS | https://omecanico.com.br/mantendo-o-abs-em-ordem |
| F16 | Revista O Mecânico | Manutenção dos freios dianteiros do Renault Kwid - Revista O Mecânico | https://omecanico.com.br/manutencao-dos-freios-dianteiros-do-renault-kwid |
| F17 | Fórum 4x4 Brasil | Freio de mão xterra | https://4x4brasil.com.br/forum/nissan/140820-freio-de-mao-xterra.html |
| F18 | Revista Reparação Automotiva | Diagnóstico e manutenção do sistema de freios do Fiat Argo | https://reparacaoautomotiva.com.br/2021/07/21/diagnostico-e-manutencao-do-sistema-de-freios-do-fiat-argo |
| F19 | Portal do Trânsito | Segurança: empresa cria checklist para obter diagnóstico do sistema de freios - Portal do Trânsito, Mobilidade & Sustent | https://portaldotransito.com.br/noticias/seguranca-empresa-cria-checklist-para-obter-diagnostico-do-sistema-de-freios |
| F20 | Fórum 4x4 Brasil | Cilindro Mestre Freio toyota Bandeirantes | https://4x4brasil.com.br/forum/toyota-bandeirante/48312-cilindro-mestre-freio-toyota-bandeirantes.html |
| F21 | Fórum 4x4 Brasil | Pajero Full - Freio perdendo pressão. | https://4x4brasil.com.br/forum/mitsubishi/169498-pajero-full-freio-perdendo-pressao.html |
| F22 | Michelin Brasil | Montagem de pneus no seu carro - Michelin | https://michelin.com.br/auto/conselhos/troca-de-pneus/montagem-de-pneus |

### Termos e de onde vieram

O método é o da primeira leva: cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app. Termo de mais de uma palavra foi procurado em todas as páginas lidas; termo de uma palavra só, apenas nas páginas do próprio sistema. Os achados de uma palavra só e os achados em página de outro sistema foram lidos um a um, e o que aparecia com outro sentido, em menu de site ou em anúncio foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Nesta leva, 36 de 103 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta. Os outros 67 são uso corrente.

**Freio de estacionamento** (`itm_freio_estacionamento`)

- Em página aberta: Freio de estacionamento [F7, F15, F17, F18, F19]; freio de mão [F2, F4, F7, F8, F9, F13, F17, F18, F22]; regulagem do freio de mão [F18]; alavanca do freio de mão [F8].
- Uso corrente, sem página conferida: freio de estacionamento elétrico.
- Variações de escrita: freio de mãu; freio de estacionameto.

**Cabo do freio de mão** (`itm_cabo_freio_mao`)

- Em página aberta: Cabo do freio de mão [F8, F17, F18]; cabo do freio [F8, F17, F18].
- Uso corrente, sem página conferida: cabo do freio de estacionamento; cabo de freio traseiro; cordoalha do freio de mão.
- Variações de escrita: cabu do freio de mão; cabo do freio de mãu.

**Servo-freio** (`itm_servo_freio`)

- Em página aberta: Servo-freio [F4, F18, F19]; hidrovácuo [F15, F20]; servofreio [F16].
- Uso corrente, sem página conferida: booster do freio; cuíca do freio.
- Variações de escrita: servo freiu; idrovácuo.

**Sensor do ABS** (`itm_sensor_abs`)

- Em página aberta: Sensor do ABS [F12, F18]; luz do ABS acesa [F6, F15].
- Uso corrente, sem página conferida: sensor de roda do ABS; sensor de velocidade da roda; sensor ABS dianteiro; sensor ABS traseiro.
- Variações de escrita: sençor do ABS; sensor do abiesse.

**Módulo do ABS** (`itm_modulo_abs`)

- Em página aberta: Módulo do ABS [F15, F16, F21]; central do ABS [F15, F19]; bomba do ABS [F8]; unidade hidráulica do ABS [F15].
- Uso corrente, sem página conferida: unidade do ABS.
- Variações de escrita: módolo do ABS; mudulo do ABS.

**Válvula equalizadora** (`itm_valvula_equalizadora`)

- Em página aberta: Válvula equalizadora [F19].
- Uso corrente, sem página conferida: válvula equalizadora de freio; válvula proporcionadora; corretor de frenagem; válvula sensível à carga.
- Variações de escrita: válvula equalisadora; valvula equalizadoura.

**Reparo do cilindro de freio** (`itm_reparo_cilindro_freio`)

- Em página aberta: reparo do cilindro mestre [F15, F21]; kit de reparo do cilindro [F21].
- Uso corrente, sem página conferida: Reparo do cilindro de freio; reparo do cilindro de roda; borrachas do cilindro de freio.
- Variações de escrita: reparo do silindro de freio; reparo do cilindo de freio.

**Pino da pinça de freio** (`itm_pino_pinca`)

- Em página aberta: pino deslizante da pinça [F16].
- Uso corrente, sem página conferida: Pino da pinça de freio; pino guia da pinça; kit de pinos da pinça; coifa do pino da pinça.
- Variações de escrita: pino da pinsa de freio; pino da pinssa.

**Tubulação de freio** (`itm_tubulacao_freio`)

- Em página aberta: cano de freio [F20]; tubo de freio [F20]; linha de freio [F14].
- Uso corrente, sem página conferida: Tubulação de freio; cano de freio enferrujado.
- Variações de escrita: tubulassão de freio; tubulação de freiu.

**Reservatório do fluido de freio** (`itm_reservatorio_fluido_freio`)

- Em página aberta: Reservatório do fluido de freio [F18].
- Uso corrente, sem página conferida: reservatório do óleo de freio; copo do fluido de freio; tampa do reservatório de freio; reservatório do cilindro mestre.
- Variações de escrita: resevatório do fluido de freio; reservatório do fluido de freiu.

**Sensor de desgaste da pastilha** (`itm_sensor_desgaste_pastilha`)

- Uso corrente, sem página conferida: Sensor de desgaste da pastilha; avisador de pastilha; sensor da pastilha de freio; sensor de pastilha gasta; chicote do sensor de pastilha.
- Variações de escrita: sensor de desgaste da pastinha; sençor de desgaste da pastilha.

**Interruptor da luz de freio** (`itm_interruptor_freio`)

- Uso corrente, sem página conferida: Interruptor da luz de freio; interruptor do pedal de freio; cebolinha do freio; sensor do pedal de freio; interruptor de freio.
- Variações de escrita: interuptor da luz de freio; interruptor da luz de freiu.

**Bomba de vácuo** (`itm_bomba_vacuo`)

- Em página aberta: Bomba de vácuo [F8].
- Uso corrente, sem página conferida: bomba de vácuo do freio; depressor; bomba de vácuo do alternador; bomba de vácuo do diesel.
- Variações de escrita: bonba de vácuo; bomba de vácuu.

**Kit de freio** (`itm_kit_freio`)

- Em página aberta: Kit de freio [F10, F11].
- Uso corrente, sem página conferida: kit de freio maior; big brake kit; upgrade de freio; kit de freio a disco traseiro; conversão para freio a disco.
- Variações de escrita: kit de freiu; quit de freio.

**Sangria do freio** (`itm_sangria_freio`)

- Em página aberta: Sangria do freio [F15, F16]; sangria [F15, F16, F18]; sangrar o freio [F16, F21].
- Uso corrente, sem página conferida: tirar o ar do freio; sangria do sistema de freio.
- Variações de escrita: sangria do freiu; sagria do freio.

**Retífica de disco de freio** (`itm_retifica_disco`)

- Em página aberta: retífica dos discos [F16]; disco retificado [F16]; disco empenado [F15].
- Uso corrente, sem página conferida: Retífica de disco de freio; passar o disco; tornear o disco.
- Variações de escrita: retífica de disko; retifica de disco de freiu.

**Retífica de tambor** (`itm_retifica_tambor`)

- Uso corrente, sem página conferida: Retífica de tambor; passar o tambor; tornear o tambor; tambor retificado; tambor ovalizado.
- Variações de escrita: retífica de tanbor; retifica de tanbor de freio.

**Regulagem do freio** (`itm_regulagem_freio`)

- Em página aberta: Regulagem do freio [F15, F18].
- Uso corrente, sem página conferida: regular o freio traseiro; regulagem das lonas; ajuste do freio a tambor; regulador automático do freio.
- Variações de escrita: regulajem do freio; regulagem do freiu.

**Revisão dos freios** (`itm_revisao_freio`)

- Em página aberta: Revisão dos freios [F20].
- Uso corrente, sem página conferida: revisão do sistema de freio; freio revisado; limpeza dos freios; revisão de freio completa.
- Variações de escrita: revisão dos freius; revizão dos freios.

**Pastilha de freio** (`itm_pastilha_freio`), sinônimos acrescentados

- Em página aberta: troca de pastilhas [F2, F15, F16, F21]; pastilha gasta [F4, F16].
- Uso corrente, sem página conferida: pastilha de cerâmica.

**Fluido de freio** (`itm_fluido_freio`), sinônimos acrescentados

- Em página aberta: DOT 5.1 [F2, F16].
- Uso corrente, sem página conferida: troca do óleo de freio.

### Intervalos

Intervalo genérico só entra com fonte (BAS-02). Cada linha abaixo vem de uma página aberta e lida em 01/12/2026, com o trecho que sustenta o número. Vale uma página por linha, sem misturar números de páginas diferentes. Quando a página dá uma faixa, entrou o menor valor, e a faixa inteira fica anotada aqui. Nenhuma linha depende de modelo de veículo, e o manual do veículo sempre manda. O campo `approved_by` ficou vazio em todas as linhas: é do responsável. O critério completo e o fator de uso severo estão em `estrutura.md`.

2 linhas em `intervals.json` para itens deste sistema. Os outros itens ficam sem intervalo.

**Fluido de freio** (`itm_fluido_freio`): 10.000 km ou 12 meses

- Página: [Cobreq reforça a qualidade dos seus fluidos e apresenta algumas dicas importantes (Oficina Brasil)](https://oficinabrasil.com.br/noticia/pitstop/cobreq-reforca-a-qualidade-dos-seus-fluidos-e-apresenta-algumas-dicas-importantes).
- Trecho lido: "a Cobreq recomenda que a troca do fluido de freio seja feita a cada 10.000km ou um ano"
- Observação: O título cita o fabricante ouvido pela revista: é a citação da fonte.
- Outras páginas lidas sobre o tema: [Motonline](https://motonline.com.br/noticia/conheca-o-fluido-de-freio/): 12 meses; [AutoPapo](https://autopapo.com.br/noticia/freio-de-carro-manutencao-troca-disco-pastilha-fluido): 30 mil km; dois anos (o que ocorrer primeiro); [Revista Carro](https://revistacarro.com.br/quando-devo-trocar-o-fluido-de-freio/): um ou dois anos; [AutoPapo](https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/): seis meses a um ano.
- Segurança: o item é tema de segurança (BAS-08); a linha espera a aprovação do responsável.

**Revisão dos freios** (`itm_revisao_freio`): 5.000 km

- Página: [Freio de carro: veja quando trocar pastilhas, fluido e demais itens (AutoPapo)](https://autopapo.com.br/noticia/freio-de-carro-manutencao-troca-disco-pastilha-fluido).
- Trecho lido: "Se o motorista desconhece o plano de manutenção programada estipulado pelo manual o proprietário, o Cesvi-Brasil aconselha fazer a checagem a cada 5.000 km."
- Observação: A linha é a periodicidade da revisão do sistema de freio, não a troca de pastilha, disco, lona ou tambor, que dependem do desgaste.
- Outras páginas lidas sobre o tema: [Revista O Mecânico](https://omecanico.com.br/saiba-identificar-sinais-de-desgaste-do-sistema-de-freio/): 10.000 km; [Mecânica Online](https://mecanicaonline.com.br/2005/02/a-importancia-das-revisoes-do-sistema-de-freio/): 5.000 km; [AutoPapo](https://autopapo.com.br/blog-do-boris/pastilhas-de-freio-verifique-estado-periodicamente/): 5 mil a 10 mil km; [Cobreq, blog de fabricante de materiais de fricção](https://cobreq.com.br/manutencao-freio-tambor): 20 mil km; [Revista O Mecânico](https://omecanico.com.br/condicoes-de-uso-impactam-diretamente-a-vida-util-do-tambor-de-freio/): 10 mil a 20 mil km.
- Segurança: o item é tema de segurança (BAS-08); a linha espera a aprovação do responsável.

#### Temas procurados que ficaram sem linha

- Pastilha, disco, lona e tambor (`itm_pastilha_freio`, `itm_disco_freio`, `itm_lona_freio`, `itm_tambor_freio`): a troca depende do desgaste. As páginas dão a frequência de inspeção, que entrou em `itm_revisao_freio`.
- Sangria do freio (`itm_sangria_freio`): nenhuma página dá prazo próprio para a sangria; o prazo do fluido está em `itm_fluido_freio`.

Para os itens que não aparecem acima não foi procurado intervalo: são peças trocadas quando gastam ou quebram, ou serviços feitos quando há necessidade. Sem fonte, o campo fica vazio (BAS-02).

### Inspeções antes da viagem

Cada tipo de ficha tem uma inspeção padrão, que vale para todo item sem linha própria. Inspeção específica só entra com fonte (BAS-04): a página sustenta o que conferir, e o momento de conferir vem do checklist. Os textos estão em `packages/texts/baseline.json`, sem número, sem marca e sem especificação: texto neutro nas linhas de segurança, voz do carro nas outras.

Este sistema tem 1 item em ficha de acessório. Ele não tem inspeção própria e usa a inspeção padrão da ficha.

### Inspeções de saída por terreno

3 linhas de `terrains.json` apontam para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Areia** (`ter_areia`), Freios (`cmp_freios`): `inspection.terrain.areia_freios`

- Texto: "Freios: conferir antes de entrar na areia."
- Segurança: sim, por freios (BAS-08).
- Página: [Carro na praia: 8 dicas para evitar danos causados pela maresia](https://viemar.com/blog/voce-motorista/carro-na-praia-8-dicas-para-evitar-danos-causados-pela-maresia), Viemar (fabricante de autopeças).
- Trecho lido: "Antes de sair de férias ou a passeio, faça a verificação regular do seu carro, a fim de garantir que o veículo esteja em boas condições antes de entrar na areia. Verifique os pneus, o sistema de suspensão, direção e freios, motor e parte elétrica."
- Observação: A página só lista os sistemas, sem dizer o que olhar em cada um.

**Serra** (`ter_serra`), Freios (`cmp_freios`): `inspection.terrain.serra_fluido_freio`

- Texto: "Fluido de freio: conferir se a troca está em dia, pelo prazo do manual. Com fluido vencido, a chance de problema de freio na descida aumenta."
- Segurança: sim, por freios (BAS-08).
- Página: [Usar o freio motor é o segredo para descer a serra com segurança](https://autoesporte.globo.com/manutencao/noticia/2021/12/usar-o-freio-motor-e-o-segredo-para-descer-a-serra-com-seguranca.ghtml), Autoesporte (imprensa automotiva).
- Trechos lidos: "Além de verificar todos os componentes, a principal ação é, caso necessário, trocar o fluido de freio." / "Carros que não realizam corretamente a substituição do fluido de acordo com a recomendação dos fabricantes têm mais chances de sofrer com problemas de freio na descida da serra."
- Outras páginas lidas sobre o mesmo ponto: https://www.fras-le.com/pt/noticias/superaquecimento-dos-freios-pode-comprometer-a-seguran%C3%A7a-em-descidas-de-serra-alerta-fras-le/ ; https://autopapo.com.br/noticia/fading-efeito-perigoso-e-evitado-por-meio-do-uso-do-freio-motor

**Asfalto longo** (`ter_asfalto_longo`), Freios (`cmp_freios`): `inspection.terrain.asfalto_freios`

- Texto: "Freios: pedir uma avaliação de discos e pastilhas, tambores e lonas, flexíveis e fluido (nível, prazo e condição)."
- Segurança: sim, por freios (BAS-08).
- Página: [Revisão para viagens longas: checklist antes da estrada](https://blog.fras-le.com/revisao-para-viagens-longas), Fras-le (fabricante de materiais de fricção).
- Trecho lido: "Peça uma avaliação completa de: Sistema de freios discos e pastilhas; tambores, lonas e cilindros; flexíveis e tubulações; fluido de freio (nível, prazo e condição)."
- Outras páginas lidas sobre o mesmo ponto: https://g1.globo.com/carros/oficina-do-g1/noticia/2013/12/saiba-o-que-cada-tipo-de-estrada-exige-do-seu-carro.html

### Inspeções de volta por ocorrência

3 linhas de `occurrences.json` apontam para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Travessia de água** (`occ_travessia_agua`), Freios (`cmp_freios`): `inspection.post_trip.agua_freios`

- Texto: "Freios: depois de travessia de água, pedir uma limpeza logo. O barro que vem junto entra nos freios."
- Segurança: sim, por freios (BAS-08).
- Página: [Limpeza dos freios: quando fazer?](https://cobreq.com.br/limpeza-dos-freios), Cobreq (fabricante de freios).
- Trechos lidos: "Se o veículo ficar em áreas alagadas ou enfrentar condições de lama e barro, esses materiais podem se infiltrar nos componentes de freio." / "Portanto, se o veículo for exposto a enchentes ou lama, é essencial realizar uma limpeza imediata para evitar danos."
- Outras páginas lidas sobre o mesmo ponto: https://autoentusiastas.com.br/2020/03/4x4-nao-e-submarino ; https://canaltech.com.br/carros/entrou-com-o-carro-na-enchente-veja-o-que-e-preciso-verificar

**Lama pesada** (`occ_lama_pesada`), Freios (`cmp_freios`): `inspection.post_trip.lama_freios`

- Texto: "Freios: depois de lama pesada, pedir uma limpeza logo. O barro se acumula nos tambores e entre disco e pastilha."
- Segurança: sim, por freios (BAS-08).
- Página: [Limpeza dos freios: quando fazer?](https://cobreq.com.br/limpeza-dos-freios), Cobreq (fabricante de freios).
- Trechos lidos: "Barro e detritos levados pela enxurrada podem acumular nos tambores de freio e entre discos e pastilhas, prejudicando o funcionamento do sistema" / "Portanto, se o veículo for exposto a enchentes ou lama, é essencial realizar uma limpeza imediata para evitar danos."
- Outras páginas lidas sobre o mesmo ponto: https://cobreq.com.br/como-o-clima-afeta-o-desempenho-do-freio

**Areia** (`occ_areia`), Freios (`cmp_freios`): `inspection.post_trip.areia_freios`

- Texto: "Freios: depois de andar na areia, enxaguar bem a região. A areia se aloja nos freios e gasta as peças antes da hora."
- Segurança: sim, por freios (BAS-08).
- Página: [Carro na praia: 8 dicas para evitar danos causados pela maresia](https://viemar.com/blog/voce-motorista/carro-na-praia-8-dicas-para-evitar-danos-causados-pela-maresia), Viemar (fabricante de autopeças).
- Trechos lidos: "Outro cuidado é que a areia pode se alojar em áreas sensíveis, como freios, causando desgaste prematuro e comprometendo o funcionamento adequado." / "Assim, enxaguar bem o veículo para remover resíduos, lavar regularmente a parte inferior do carro e realizar manutenções preventivas ajudam a minimizar eventuais danos."

### Intervalos e inspeções com segurança

Além dos itens novos listados acima, estas linhas tratam de tema de segurança. O agente não aprovou nenhuma: ficam para o responsável aprovar na C5 (BAS-08).

- Intervalo de `itm_fluido_freio` (Fluido de freio): 10.000 km ou 12 meses.
- Intervalo de `itm_revisao_freio` (Revisão dos freios): 5.000 km.
- Inspeção de saída, areia (`ter_areia`), Freios: `inspection.terrain.areia_freios`.
- Inspeção de saída, serra (`ter_serra`), Freios: `inspection.terrain.serra_fluido_freio`.
- Inspeção de saída, asfalto longo (`ter_asfalto_longo`), Freios: `inspection.terrain.asfalto_freios`.
- Inspeção de volta, travessia de água (`occ_travessia_agua`), Freios: `inspection.post_trip.agua_freios`.
- Inspeção de volta, lama pesada (`occ_lama_pesada`), Freios: `inspection.post_trip.lama_freios`.
- Inspeção de volta, areia (`occ_areia`), Freios: `inspection.post_trip.areia_freios`.

### O que ficou de fora

- Espessura mínima de disco e de pastilha, e a especificação do fluido: dependem do veículo e do fabricante da peça (BAS-03).

### Pontos para a revisão do responsável

- Todos os itens deste sistema levam segurança (BAS-08), inclusive a bomba de vácuo e o interruptor da luz de freio, que só fazem parte do sistema de freio de modo indireto. Vale conferir esses dois.
- "Hidrovácuo", "booster do freio" e "cuíca do freio" apontam para o servo-freio; "big brake kit" aponta para o kit de freio.
- O sinônimo "DOT 5.1" (fluido de freio) é uma classificação de fluido. Entra só como termo de busca, ao lado de "DOT 3" e "DOT 4", que vieram da primeira leva. Vale decidir se ficam.
- "Pastilha de cerâmica" entra como sinônimo da pastilha de freio, só para a busca.
- As duas linhas de intervalo (fluido e revisão do freio) são tema de segurança (BAS-08) e esperam a aprovação do responsável.
- As páginas divergem no fluido de freio: de seis meses a dois anos. A linha segue a página que dá 10.000 km ou um ano.
