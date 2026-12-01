# Baseline, sistema: eixos

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

## O que foi coberto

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

## Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

## Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | King4x4 | Bloqueio de Diferencial para 4x4: O Que É e Como Funciona? | https://www.king4x4.com.br/blog/bloqueio-de-diferencial-para-4x4 |
| F2 | Dana Brasil | Cuidados no reparo do eixo diferencial | https://dana.com.br/dana-informa/cuidados-no-reparo-do-eixo-diferencial |
| F3 | Planeta Off-Road | O que faz um verdadeiro 4×4 | https://planetaoffroad.com/index.php/1998/07/31/o-que-faz-um-verdadeiro-4x4/ |
| F4 | Guia do Auto | Junta homocinética: 5 sinais de defeito | https://guiadoauto.com.br/homocinetica-cubo-roda-semieixo/ |

## Termos e de onde vieram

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

## O que ficou de fora

- O nome comercial de um bloqueio pneumático conhecido: é marca.
- Um apelido do óleo do diferencial que não foi conferido ("óleo da bola") ficou fora.
- O valor da relação (por exemplo, quantos dentes) não é dado da baseline: a pessoa escreve no campo `spec` da ficha de acessório.

## Pontos para a revisão do responsável

- A relação de diferencial está na ficha de acessório porque a spec (seção 5.1) cita "relação de diferencial, bloqueio" como exemplos do campo `spec` dessa ficha. A alternativa seria peça de desgaste.
- "Cubo de roda" aponta para o rolamento de roda. Em muitos veículos as duas peças vêm juntas, mas são peças diferentes; conferir.
- "Blocante" e "locker" apontam para o bloqueio de diferencial.

## O que fica para a C2b

- Itens ainda não levantados: semieixo, ponta de eixo, retentor do pinhão, retentor do semieixo, respiro do diferencial, rolamentos do diferencial, capa do diferencial, eixo rígido completo.
- Intervalos com fonte.
