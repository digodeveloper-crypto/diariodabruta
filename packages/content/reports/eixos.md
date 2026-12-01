# Baseline, sistema: eixos

Levantamento da baseline (BAS-01) em duas levas, as duas feitas em 01/12/2026. A primeira (tarefa C2a) trouxe uma amostra de itens com sinônimos. A segunda (tarefa C2b) completa o sistema. A primeira leva está aqui como foi entregue; o que veio depois dela está na segunda.

## Resumo do sistema

24 itens e 157 sinônimos: 7 itens da primeira leva e 17 da segunda. Média de 6,5 sinônimos por item; o item com menos sinônimos tem 4.

Componentes do sistema em `components.json`: Diferencial dianteiro (`cmp_diferencial_dianteiro`), Diferencial traseiro (`cmp_diferencial_traseiro`), Semieixos e cubos de roda (`cmp_semieixos_cubos`).

Nenhum item deste sistema leva a marcação de segurança.

Na segunda leva entraram também, para os itens e componentes deste sistema: 1 intervalo com fonte, 0 inspeções específicas antes da viagem, 0 inspeções de saída por terreno e 4 inspeções de volta por ocorrência. A página e o trecho lido de cada linha estão na segunda leva.

## Primeira leva (C2a)

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

### O que foi coberto

7 itens e 40 sinônimos.

Componentes do sistema em `components.json`: Diferencial dianteiro (`cmp_diferencial_dianteiro`); Diferencial traseiro (`cmp_diferencial_traseiro`); Semieixos e cubos de roda (`cmp_semieixos_cubos`).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_oleo_diferencial` | Óleo do diferencial | fluido (`fluid`) | nenhum | - | 6 |
| `itm_bloqueio_diferencial` | Bloqueio de diferencial | acessório (`accessory`) | nenhum | - | 8 |
| `itm_relacao_diferencial` | Relação de diferencial | acessório (`accessory`) | nenhum | - | 6 |
| `itm_homocinetica` | Junta homocinética | peça de desgaste (`wear_part`) | Semieixos e cubos de roda (`cmp_semieixos_cubos`) | - | 5 |
| `itm_coifa_homocinetica` | Coifa da homocinética | peça de desgaste (`wear_part`) | Semieixos e cubos de roda (`cmp_semieixos_cubos`) | - | 5 |
| `itm_rolamento_roda` | Rolamento de roda | peça de desgaste (`wear_part`) | Semieixos e cubos de roda (`cmp_semieixos_cubos`) | - | 6 |
| `itm_roda_livre` | Roda livre | peça de desgaste (`wear_part`) | Semieixos e cubos de roda (`cmp_semieixos_cubos`) | - | 4 |

A amostra cobre o óleo do diferencial, o bloqueio, a relação, a homocinética com a coifa, o rolamento de roda e a roda livre. O óleo, o bloqueio e a relação não têm componente padrão: o veículo tem diferencial dianteiro e traseiro, e é a pessoa quem diz qual.

### Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

### Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | King4x4 | Bloqueio de Diferencial para 4x4: O Que É e Como Funciona? | https://www.king4x4.com.br/blog/bloqueio-de-diferencial-para-4x4 |
| F2 | Dana Brasil | Cuidados no reparo do eixo diferencial | https://dana.com.br/dana-informa/cuidados-no-reparo-do-eixo-diferencial |
| F3 | Planeta Off-Road | O que faz um verdadeiro 4×4 | https://planetaoffroad.com/index.php/1998/07/31/o-que-faz-um-verdadeiro-4x4/ |
| F4 | Guia do Auto | Junta homocinética: 5 sinais de defeito | https://guiadoauto.com.br/homocinetica-cubo-roda-semieixo/ |

### Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 16 de 36 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Óleo do diferencial** (`itm_oleo_diferencial`)

- Em página aberta: Óleo do diferencial [F1]; óleo do eixo [F2].
- Uso corrente, sem página conferida: óleo do diferencial traseiro; óleo do diferencial dianteiro; óleo dif (abreviação).
- Variações de escrita: óleo do diferensial; óleo do deferencial.

**Bloqueio de diferencial** (`itm_bloqueio_diferencial`)

- Em página aberta: Bloqueio de diferencial [F1, F3]; bloqueio [F1, F2, F3]; locker [F1]; bloqueio pneumático [F1].
- Uso corrente, sem página conferida: blocante; diferencial blocante; bloqueio traseiro; bloqueio elétrico.
- Variações de escrita: bloqueio de diferensial.

**Relação de diferencial** (`itm_relacao_diferencial`)

- Em página aberta: coroa e pinhão [F2].
- Uso corrente, sem página conferida: Relação de diferencial; relação curta; relação longa; troca de relação.
- Variações de escrita: relasão de diferencial; coroa e pião.

**Junta homocinética** (`itm_homocinetica`)

- Em página aberta: Junta homocinética [F4]; homocinética [F4].
- Uso corrente, sem página conferida: junta do semieixo; junta de transmissão.
- Variações de escrita: homosinética; omocinética.

**Coifa da homocinética** (`itm_coifa_homocinetica`)

- Em página aberta: Coifa da homocinética [F4]; coifa [F4].
- Uso corrente, sem página conferida: guarda-pó da homocinética; borracha da homocinética; coifa do semieixo.
- Variações de escrita: coifa da homosinética.

**Rolamento de roda** (`itm_rolamento_roda`)

- Em página aberta: Rolamento de roda [F4]; rolamento do cubo [F4]; cubo de roda [F2, F4].
- Uso corrente, sem página conferida: rolamento dianteiro; rolamento traseiro.
- Variações de escrita: rolameto de roda; rolemento de roda.

**Roda livre** (`itm_roda_livre`)

- Em página aberta: Roda livre [F3]; roda livre manual [F3].
- Uso corrente, sem página conferida: cubo de roda livre; roda livre automática.
- Variações de escrita: roda libre.

### O que ficou de fora

- O nome comercial de um bloqueio pneumático conhecido: é marca.
- Um apelido do óleo do diferencial que não foi conferido ("óleo da bola") ficou fora.
- O valor da relação (por exemplo, quantos dentes) não é dado da baseline: a pessoa escreve no campo `spec` da ficha de acessório.

### Pontos para a revisão do responsável

- A relação de diferencial está na ficha de acessório porque a spec (seção 5.1) cita "relação de diferencial, bloqueio" como exemplos do campo `spec` dessa ficha. A alternativa seria peça de desgaste.
- "Cubo de roda" aponta para o rolamento de roda. Em muitos veículos as duas peças vêm juntas, mas são peças diferentes; conferir.
- "Blocante" e "locker" apontam para o bloqueio de diferencial.

A lista do que ficava para a segunda leva saiu deste relatório: o que foi levantado está abaixo, e o que continuou de fora está em "O que ficou de fora".

## Segunda leva (C2b)

### Itens novos

17 itens novos, com 111 sinônimos.

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_semieixo` | Semieixo | peça de desgaste (`wear_part`) | Semieixos e cubos de roda (`cmp_semieixos_cubos`) | - | 7 |
| `itm_ponta_eixo` | Ponta de eixo | peça de desgaste (`wear_part`) | Semieixos e cubos de roda (`cmp_semieixos_cubos`) | - | 6 |
| `itm_trizeta` | Trizeta | peça de desgaste (`wear_part`) | Semieixos e cubos de roda (`cmp_semieixos_cubos`) | - | 7 |
| `itm_retentor_semieixo` | Retentor do semieixo | peça de desgaste (`wear_part`) | Semieixos e cubos de roda (`cmp_semieixos_cubos`) | - | 7 |
| `itm_atuador_roda_livre` | Atuador da roda livre | peça de desgaste (`wear_part`) | Semieixos e cubos de roda (`cmp_semieixos_cubos`) | - | 6 |
| `itm_graxa_rolamento_roda` | Graxa dos rolamentos de roda | serviço (`service`) | Semieixos e cubos de roda (`cmp_semieixos_cubos`) | - | 6 |
| `itm_pino_mestre` | Pino mestre | peça de desgaste (`wear_part`) | Semieixos e cubos de roda (`cmp_semieixos_cubos`) | - | 7 |
| `itm_retentor_pinhao` | Retentor do pinhão | peça de desgaste (`wear_part`) | - | - | 6 |
| `itm_respiro_diferencial` | Respiro do diferencial | acessório (`accessory`) | - | - | 8 |
| `itm_rolamento_diferencial` | Rolamento do diferencial | peça de desgaste (`wear_part`) | - | - | 6 |
| `itm_capa_diferencial` | Capa do diferencial | acessório (`accessory`) | - | - | 6 |
| `itm_junta_tampa_diferencial` | Junta da tampa do diferencial | peça de desgaste (`wear_part`) | - | - | 6 |
| `itm_bujao_diferencial` | Bujão do diferencial | peça de desgaste (`wear_part`) | - | - | 6 |
| `itm_caixa_satelite` | Caixa satélite | peça de desgaste (`wear_part`) | - | - | 6 |
| `itm_diferencial_autoblocante` | Diferencial autoblocante | acessório (`accessory`) | - | - | 7 |
| `itm_eixo_rigido` | Eixo rígido | peça de desgaste (`wear_part`) | - | - | 7 |
| `itm_revisao_diferencial` | Revisão do diferencial | serviço (`service`) | - | - | 7 |

Item sem componente padrão serve a mais de um componente (dianteiro e traseiro, por exemplo); o dono escolhe no registro.

### Sinônimos acrescentados a itens da primeira leva

6 sinônimos acrescentados a 2 itens. Nenhum sinônimo da primeira leva foi tirado ou mudado.

| Código | Nome | Antes | Acrescentados | Agora |
| --- | --- | --- | --- | --- |
| `itm_oleo_diferencial` | Óleo do diferencial | 6 | 3 | 9 |
| `itm_bloqueio_diferencial` | Bloqueio de diferencial | 8 | 3 | 11 |

### Linhas novas com segurança

Nenhuma linha nova deste sistema leva segurança.

### Fontes da segunda leva

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou em nome, sinônimo ou regra. As páginas da primeira leva mantêm o número que tinham; as novas seguem a contagem. Das 20 páginas novas, 8 são tópicos de fórum do nicho (BAS-07). Título de tópico de fórum ou de matéria pode citar modelo de veículo: é só a citação da fonte.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F5 | Portal do Trânsito | Alinhamento e balanceamento dos pneus: quais são os benefícios | https://www.portaldotransito.com.br/noticias/alinhamento-e-balanceamento-dos-pneus-quais-sao-os-beneficios/ |
| F6 | Revista O Mecânico | Embreagem na medida | https://omecanico.com.br/embreagem-na-medida/ |
| F7 | I Love Car | Transmissão Do Carro Guia Prático Para Identificar Marchas Arranhando E Trancos - I Love Car | https://ilovecar.com.br/transmissao-do-carro-guia-pratico-para-identificar-marchas-arranhando-e-trancos |
| F8 | Fórum 4x4 Brasil | Caixa de Transferência: troca dos o'rings do pino intermediário - DIY. [Arquivo] - 4x4 Brasil - Portal Off-Road - Fórum | https://www.4x4brasil.com.br/forum/archive/index.php/t-99158.html |
| F9 | Fórum 4x4 Brasil | Manutenção no Cardan [Arquivo] - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-6698.html |
| F10 | Revista O Mecânico | Manutenção do diferencial das picapes - Revista O Mecânico | https://omecanico.com.br/manutencao-do-diferencial-das-picapes |
| F11 | Fórum 4x4 Brasil | CUIDADO, SEU EIXO SEMI-FLUTUANTE PODE MATAR [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-1915-p-3.html |
| F12 | Cofap Blog | Tulipa e trizeta: entenda a importância das peças ao sistema de transmissão | https://blog.mmcofap.com.br/2022/08/24/tulipa-e-trizeta-entenda-a-importancia-das-pecas-ao-sistema-de-transmissao/ |
| F13 | Fórum 4x4 Brasil | Diferencial Eaton True Track....experiências!!! [Arquivo] - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-79448.html |
| F14 | Fórum 4x4 Brasil | Ponto fraco Dana44 willys dianteiro-CRUZETAS E SEMI EIXOS [Arquivo] - Página 2 - 4x4 Brasil - Portal Off-Road - Fórum 4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-6007-p-2.html |
| F15 | Fórum 4x4 Brasil | S4T + Dana 30 em trilhas [Arquivo] - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-39077.html |
| F16 | Dana Brasil | Cuidados no reparo do eixo diferencial - Dana Brasil | https://dana.com.br/cuidados-no-reparo-do-eixo-diferencial |
| F17 | Blogaragem | O que é semieixo e como ele funciona? Tudo sobre a peça | https://blogaragem.com.br/o-que-e-como-funciona-o-semieixo/ |
| F18 | Fórum 4x4 Brasil | Kit lift p/ Cherokee Sport [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-24642-p-3.html |
| F19 | CMS Molas | Suspensão para Pickup e Caminhonete - CMS Molas | https://cmsmolas.com.br/pickup/ |
| F20 | Fórum 4x4 Brasil | Modificar sistema molejos em Hilux 95. [Arquivo] - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-51122.html |
| F21 | CMS Molas | Calço de Mola - Calço para Molejo - CMS Molas | https://cmsmolas.com.br/calco |
| F22 | Ampri | Manutenção preventiva: quando trocar os componentes da direção? | https://ampri.com.br/guia-manutencao-preventiva |
| F23 | Revista O Mecânico | Manutenção dos freios dianteiros do Renault Kwid - Revista O Mecânico | https://omecanico.com.br/manutencao-dos-freios-dianteiros-do-renault-kwid |
| F24 | Revista Reparação Automotiva | Diagnóstico e manutenção do sistema de freios do Fiat Argo | https://reparacaoautomotiva.com.br/2021/07/21/diagnostico-e-manutencao-do-sistema-de-freios-do-fiat-argo |

### Termos e de onde vieram

O método é o da primeira leva: cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app. Termo de mais de uma palavra foi procurado em todas as páginas lidas; termo de uma palavra só, apenas nas páginas do próprio sistema. Os achados de uma palavra só e os achados em página de outro sistema foram lidos um a um, e o que aparecia com outro sentido, em menu de site ou em anúncio foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Nesta leva, 34 de 100 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta. Os outros 66 são uso corrente.

**Semieixo** (`itm_semieixo`)

- Em página aberta: Semieixo [F1, F2, F4, F10, F11, F12, F14, F15, F16, F17]; semi-eixo [F2, F6, F7, F8, F11, F13, F14, F15, F16, F18]; semieixo traseiro [F11].
- Uso corrente, sem página conferida: semieixo dianteiro; semiárvore; eixo da roda.
- Variações de escrita: semiexo; semieicho.

**Ponta de eixo** (`itm_ponta_eixo`)

- Em página aberta: Ponta de eixo [F10, F11, F13, F14, F15]; ponta de eixo dianteira [F14]; manga de eixo [F11, F14, F15, F22, F23, F24]; ponta de eixo traseira [F14].
- Uso corrente, sem página conferida: montante da roda.
- Variações de escrita: ponta de eicho; pomta de eixo.

**Trizeta** (`itm_trizeta`)

- Em página aberta: Trizeta [F4, F12, F17]; tulipa [F4, F12, F17]; junta tripoide [F4, F12]; junta deslizante [F4, F7].
- Uso corrente, sem página conferida: trizeta do semieixo; junta interna do semieixo.
- Variações de escrita: triseta; trizeita.

**Retentor do semieixo** (`itm_retentor_semieixo`)

- Em página aberta: Retentor do semieixo [F10]; retentor do cubo [F11].
- Uso corrente, sem página conferida: retentor de roda; retentor do eixo traseiro; retentor da ponta de eixo; vazamento de óleo na roda.
- Variações de escrita: retentor do semiexo; retemtor do semieixo.

**Atuador da roda livre** (`itm_atuador_roda_livre`)

- Uso corrente, sem página conferida: Atuador da roda livre; atuador do cubo de roda; roda livre a vácuo; solenoide da roda livre; válvula da roda livre.
- Variações de escrita: atuador da roda libre; atuador da rodalivre.

**Graxa dos rolamentos de roda** (`itm_graxa_rolamento_roda`)

- Uso corrente, sem página conferida: Graxa dos rolamentos de roda; engraxar os rolamentos; lubrificação dos cubos; graxa do cubo; troca de graxa dos rolamentos.
- Variações de escrita: gracha dos rolamentos de roda; graxa dos rolametos de roda.

**Pino mestre** (`itm_pino_mestre`)

- Em página aberta: Pino mestre [F14]; pino rei [F5, F19, F21]; rolamento do pino mestre [F14].
- Uso corrente, sem página conferida: king pin; reparo do pino mestre; embuchamento do pino mestre.
- Variações de escrita: pino mestri; pinu mestre.

**Retentor do pinhão** (`itm_retentor_pinhao`)

- Em página aberta: Retentor do pinhão [F9, F14]; retentor do diferencial [F8].
- Uso corrente, sem página conferida: retentor da entrada do diferencial; vazamento no pinhão; retentor do pinhão do diferencial.
- Variações de escrita: retentor do pião; retentor do pinião.

**Respiro do diferencial** (`itm_respiro_diferencial`)

- Uso corrente, sem página conferida: Respiro do diferencial; respiro do eixo; suspiro do diferencial; respiro elevado do diferencial; kit de respiro dos eixos; extensão do respiro; válvula de respiro do diferencial.
- Variações de escrita: respiro do diferensial; respiro do deferencial.

**Rolamento do diferencial** (`itm_rolamento_diferencial`)

- Em página aberta: Rolamento do diferencial [F7]; rolamento do pinhão [F2, F10, F14, F16, F18].
- Uso corrente, sem página conferida: rolamento da coroa; kit de rolamentos do diferencial; rolamento da caixa satélite.
- Variações de escrita: rolamento do diferensial; rolameto do diferencial.

**Capa do diferencial** (`itm_capa_diferencial`)

- Em página aberta: Capa do diferencial [F10]; tampa do diferencial [F10].
- Uso corrente, sem página conferida: tampa do diferencial reforçada; protetor da tampa do diferencial; protetor do diferencial.
- Variações de escrita: capa do diferensial; tampa do deferencial.

**Junta da tampa do diferencial** (`itm_junta_tampa_diferencial`)

- Uso corrente, sem página conferida: Junta da tampa do diferencial; junta do diferencial; vedação da tampa do diferencial; cola da tampa do diferencial; vazamento na tampa do diferencial.
- Variações de escrita: junta do diferensial; junta do deferencial.

**Bujão do diferencial** (`itm_bujao_diferencial`)

- Em página aberta: Bujão do diferencial [F9].
- Uso corrente, sem página conferida: bujão de dreno do diferencial; bujão de enchimento do diferencial; bujão magnético do diferencial; tampão do diferencial.
- Variações de escrita: bujão do diferensial; bujam do diferencial.

**Caixa satélite** (`itm_caixa_satelite`)

- Em página aberta: Caixa satélite [F2, F10, F11, F14, F15, F16, F18]; satélites e planetárias [F10, F15]; engrenagens satélites [F2, F16].
- Uso corrente, sem página conferida: planetária do diferencial; satélite do diferencial.
- Variações de escrita: caicha satélite; caixa satelete.

**Diferencial autoblocante** (`itm_diferencial_autoblocante`)

- Em página aberta: Diferencial autoblocante [F13]; autoblocante [F13]; LSD (abreviação) [F13].
- Uso corrente, sem página conferida: diferencial de deslizamento limitado; blocante automático; autoblocante traseiro.
- Variações de escrita: auto blocante; altoblocante.

**Eixo rígido** (`itm_eixo_rigido`)

- Em página aberta: Eixo rígido [F17, F18, F20].
- Uso corrente, sem página conferida: eixo rígido completo; eixo traseiro completo; troca do eixo; eixo dianteiro rígido; carcaça do eixo.
- Variações de escrita: eixo rijido; eicho rígido.

**Revisão do diferencial** (`itm_revisao_diferencial`)

- Uso corrente, sem página conferida: Revisão do diferencial; reparo do diferencial; abrir o diferencial; diferencial roncando; regulagem do diferencial; diferencial revisado.
- Variações de escrita: revisão do diferensial; revizão do diferencial.

**Óleo do diferencial** (`itm_oleo_diferencial`), sinônimos acrescentados

- Em página aberta: troca do óleo do diferencial [F1, F15]; óleo 75W-90 [F8].
- Uso corrente, sem página conferida: óleo de engrenagem.

**Bloqueio de diferencial** (`itm_bloqueio_diferencial`), sinônimos acrescentados

- Em página aberta: bloqueio dianteiro [F15]; bloqueio de 100% [F13, F14].
- Uso corrente, sem página conferida: diferencial bloqueado.

### Intervalos

Intervalo genérico só entra com fonte (BAS-02). Cada linha abaixo vem de uma página aberta e lida em 01/12/2026, com o trecho que sustenta o número. Vale uma página por linha, sem misturar números de páginas diferentes. Quando a página dá uma faixa, entrou o menor valor, e a faixa inteira fica anotada aqui. Nenhuma linha depende de modelo de veículo, e o manual do veículo sempre manda. O campo `approved_by` ficou vazio em todas as linhas: é do responsável. O critério completo e o fator de uso severo estão em `estrutura.md`.

1 linha em `intervals.json` para itens deste sistema. Os outros itens ficam sem intervalo.

**Óleo do diferencial** (`itm_oleo_diferencial`): 30.000 km

- Página: [Atenção aos intervalos e cuidados na troca do óleo do diferencial (Dana Brasil)](https://dana.com.br/atencao-aos-intervalos-e-cuidados-na-troca-do-oleo-do-diferencial).
- Trecho lido: "A troca do óleo do diferencial deve ser feita de acordo com as recomendações do fabricante do veículo. Em geral, o intervalo de troca varia entre 30.000 e 50.000 quilômetros."
- Faixa na página: 30.000 a 50.000 km.
- Outras páginas lidas sobre o tema: [Portal do Trânsito](https://portaldotransito.com.br/noticias/saiba-por-que-caminhonetes-e-suvs-que-trafegam-em-locais-alagados-precisam-trocar-o-oleo-do-eixo-diferencial-2): 50.000 km; [Dana Brasil (fabricante de eixos e cardans)](https://dana.com.br/quando-fazer-a-manutencao-da-transmissao-em-caminhoes): 50.000 km.

#### Temas procurados que ficaram sem linha

- Rolamento de roda (`itm_rolamento_roda`) e graxa dos rolamentos de roda (`itm_graxa_rolamento_roda`): as páginas lidas dão frequência de inspeção, não de troca nem de engraxamento ([Revista O Mecânico](https://omecanico.com.br/qual-e-o-momento-certo-para-trocar-os-rolamentos-de-rodas-do-carro/), [Revista O Mecânico](https://omecanico.com.br/rodando-livre-por-ruas-e-estradas/)); a página que fala em trocar a graxa trata de caminhões e ônibus ([Revista O Mecânico](https://omecanico.com.br/rolamento-de-roda-em-caminhoes/)).
- Roda livre (`itm_roda_livre`): as páginas lidas falam do hábito de ligar a tração uma vez por mês ([Filtrobom, blog, com texto de fabricante de lubrificantes](https://filtrobom.com.br/blog/manutencao-e-troca-preventiva-dos-fluidos-diferenciais), [Estadão, Jornal do Carro](https://www.estadao.com.br/jornal-do-carro/tracao-4x4-deve-ser-usada-regularmente/)), que não é manutenção; a que dá prazos é página de produto de loja, para modelos específicos ([Gama 4x4, loja de acessórios 4x4 (página de produto para modelos específicos)](https://gama4x4.com.br/roda-livre-avm-961-automatica-para-nissan-frontier-xterra-d21-pathfinder-e-d22.html)).

Para os itens que não aparecem acima não foi procurado intervalo: são peças trocadas quando gastam ou quebram, ou serviços feitos quando há necessidade. Sem fonte, o campo fica vazio (BAS-02).

### Inspeções antes da viagem

Cada tipo de ficha tem uma inspeção padrão, que vale para todo item sem linha própria. Inspeção específica só entra com fonte (BAS-04): a página sustenta o que conferir, e o momento de conferir vem do checklist. Os textos estão em `packages/texts/baseline.json`, sem número, sem marca e sem especificação: texto neutro nas linhas de segurança, voz do carro nas outras.

Este sistema tem 5 itens em ficha de acessório. Nenhum tem inspeção própria: todos usam a inspeção padrão da ficha.

### Inspeções de saída por terreno

Nenhum terreno aponta para componente deste sistema.

### Inspeções de volta por ocorrência

4 linhas de `occurrences.json` apontam para componente deste sistema. O esquema do arquivo não tem campo de fonte: a página de cada linha fica registrada só aqui.

**Travessia de água** (`occ_travessia_agua`), Diferencial dianteiro (`cmp_diferencial_dianteiro`): `inspection.post_trip.agua_diferencial_dianteiro`

- Texto: "Passei por água: confere se entrou água no óleo do meu diferencial dianteiro. Se entrou, o óleo precisa ser trocado."
- Segurança: não.
- Página: [Substituição da vedação nos eixos diferenciais](https://dana.com.br/substituicao-da-vedacao-nos-eixos-diferenciais), Dana Brasil (fabricante de eixos).
- Trecho lido: "Em função do sistema de respiro do diferencial, pode haver entrada de água no diferencial ao passar por grandes áreas alagadas e será necessário a substituição do óleo do diferencial."
- Outras páginas lidas sobre o mesmo ponto: https://autoentusiastas.com.br/2020/03/4x4-nao-e-submarino ; https://militecbrasil.com.br/blog/4x4-encarar-proxima-trilha ; https://portaldareparacao.com.br/saiba-por-que-caminhonetes-e-suvs-que-trafegam-em-locais-alagados-precisam-trocar-o-oleo-eixo-diferencial/ ; https://dana.com.br/a-importancia-da-qualidade-do-lubrificante-nos-eixos-diferenciais

**Travessia de água** (`occ_travessia_agua`), Diferencial traseiro (`cmp_diferencial_traseiro`): `inspection.post_trip.agua_diferencial_traseiro`

- Texto: "Passei por água: confere se entrou água no óleo do meu diferencial traseiro. Se entrou, o óleo precisa ser trocado."
- Segurança: não.
- Página: [Substituição da vedação nos eixos diferenciais](https://dana.com.br/substituicao-da-vedacao-nos-eixos-diferenciais), Dana Brasil (fabricante de eixos).
- Trecho lido: "Em função do sistema de respiro do diferencial, pode haver entrada de água no diferencial ao passar por grandes áreas alagadas e será necessário a substituição do óleo do diferencial."
- Outras páginas lidas sobre o mesmo ponto: https://autoentusiastas.com.br/2020/03/4x4-nao-e-submarino ; https://militecbrasil.com.br/blog/4x4-encarar-proxima-trilha ; https://portaldareparacao.com.br/saiba-por-que-caminhonetes-e-suvs-que-trafegam-em-locais-alagados-precisam-trocar-o-oleo-eixo-diferencial/ ; https://dana.com.br/a-importancia-da-qualidade-do-lubrificante-nos-eixos-diferenciais

**Travessia de água** (`occ_travessia_agua`), Semieixos e cubos de roda (`cmp_semieixos_cubos`): `inspection.post_trip.agua_rolamentos`

- Texto: "Passei por água: manda examinar meus rolamentos de roda, atrás de sujeira e corrosão."
- Segurança: não.
- Página: [Entrou com o carro na enchente? Veja o que é preciso verificar](https://canaltech.com.br/carros/entrou-com-o-carro-na-enchente-veja-o-que-e-preciso-verificar), Canaltech (imprensa).
- Ressalva sobre a página: a página fala de enchente, não de travessia em trilha.
- Trecho lido: "Freios, rolamentos e componentes da suspensão também precisam ser examinados para identificar sujeira, corrosão ou danos provocados pela água e pelos detritos."

**Areia** (`occ_areia`), Semieixos e cubos de roda (`cmp_semieixos_cubos`): `inspection.post_trip.areia_rolamentos`

- Texto: "Andei na areia: areia e sal encurtam a vida dos meus rolamentos de roda. Manda conferir."
- Segurança: não.
- Página: [Carro na praia: 8 dicas para evitar danos causados pela maresia](https://viemar.com/blog/voce-motorista/carro-na-praia-8-dicas-para-evitar-danos-causados-pela-maresia), Viemar (fabricante de autopeças).
- Trecho lido: "Também as correias e rolamentos sofrem com a presença da areia e do sal, que podem diminuir a vida útil dos componentes."

### Intervalos e inspeções com segurança

Nenhum intervalo e nenhuma inspeção deste sistema trata de tema de segurança.

### O que ficou de fora

- Relação de coroa e pinhão em números (4.10, 4.88 e parecidas): é dado do veículo e do registro, não do dicionário.
- Peças internas do diferencial além de rolamento, caixa satélite e retentor do pinhão: ficam cobertas por "Revisão do diferencial".

### Pontos para a revisão do responsável

- "King pin" e "pino rei" apontam para o pino mestre; "LSD" entra como abreviação do diferencial autoblocante.
- O sinônimo "óleo 75W-90" (óleo do diferencial) traz uma viscosidade no texto. Entra só como termo de busca; o app não sugere viscosidade. Vale decidir se fica.
- "Bloqueio de 100%" entra como sinônimo do bloqueio de diferencial.
- O óleo do diferencial entrou pelo menor valor da faixa (30.000 a 50.000 km).
