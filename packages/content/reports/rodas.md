# Baseline, sistema: rodas

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

## O que foi coberto

8 itens e 53 sinônimos.

Componentes do sistema em `components.json`: Rodas e pneus (`cmp_rodas_pneus`).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_pneu` | Pneu | pneu (`tire`) | Rodas e pneus (`cmp_rodas_pneus`) | segurança | 11 |
| `itm_estepe` | Estepe | pneu (`tire`) | Rodas e pneus (`cmp_rodas_pneus`) | segurança | 6 |
| `itm_rodizio_pneus` | Rodízio de pneus | pneu (`tire`) | Rodas e pneus (`cmp_rodas_pneus`) | serviço simples | 6 |
| `itm_reparo_pneu` | Reparo de pneu | pneu (`tire`) | Rodas e pneus (`cmp_rodas_pneus`) | segurança | 7 |
| `itm_calibragem_pneus` | Calibragem dos pneus | serviço (`service`) | Rodas e pneus (`cmp_rodas_pneus`) | serviço simples | 6 |
| `itm_alinhamento` | Alinhamento | serviço (`service`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 7 |
| `itm_balanceamento` | Balanceamento | serviço (`service`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 5 |
| `itm_roda` | Roda | acessório (`accessory`) | Rodas e pneus (`cmp_rodas_pneus`) | - | 5 |

A amostra cobre pneu, estepe, reparo de pneu, roda e os serviços de rodízio, calibragem, alinhamento e balanceamento. Pneu, estepe e reparo levam a marcação de segurança (BAS-08). Rodízio e calibragem são serviços simples (PRD, seção 11).

## Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Pneu é tema de segurança (BAS-08). As páginas abertas citam prazos de rodízio, de calibragem e de alinhamento; nenhum foi registrado. A baseline não guarda capacidade, torque nem dado de fábrica de veículo nenhum; o manual do veículo manda.

## Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F2 | AutoPapo | Cinco peças que você precisa trocar a cada manutenção do carro | https://autopapo.com.br/noticia/cinco-pecas-trocar-sempre/ |
| F3 | Portal do Trânsito | Quer aumentar a vida útil dos pneus? Veja dicas de manutenção | https://www.portaldotransito.com.br/noticias/mobilidade-e-tecnologia/seguranca/quer-aumentar-a-vida-util-dos-pneus-veja-dicas-de-manutencao/ |
| F4 | Portal do Trânsito | Alinhamento e balanceamento dos pneus: quais são os benefícios | https://www.portaldotransito.com.br/noticias/alinhamento-e-balanceamento-dos-pneus-quais-sao-os-beneficios/ |
| F5 | Olhar Digital | Tipos de pneus para SUV: qual a diferença entre AT, HT, MT? | https://olhardigital.com.br/2025/03/10/carros-e-tecnologia/tipos-de-pneus-para-suv-qual-a-diferenca-entre-at-ht-mt/ |
| F6 | AutoPapo | Pneu: todos os tipos para nunca mais errar! | https://autopapo.com.br/pneu-todos-os-tipos/ |
| F7 | Webmotors | Confira como e quando é necessário fazer o rodízio dos pneus | https://www.webmotors.com.br/wm1/dicas/confira-como-quando-rodizio-pneus |
| F8 | King4x4 (blog de loja) | O que é Overland 4x4? Guia de Equipamentos e Como Começar | https://www.king4x4.com.br/blog/o-que-e-overland-4x4-guia-completo-equipamentos-e-como-comecar |
| F9 | AutoPapo | Manutenção de carro: veja 5 itens normalmente esquecidos | https://autopapo.com.br/noticia/5-itens-manutencao-carro-esquecidos/ |

## Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 22 de 46 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Pneu** (`itm_pneu`)

- Em página aberta: Pneu [F1, F2, F3, F4, F5, F6, F7, F8]; jogo de pneus [F4]; troca de pneus [F2, F8]; pneu novo [F2]; pneu AT (abreviação) [F5]; pneu MT (abreviação) [F5]; pneu HT (abreviação) [F5].
- Uso corrente, sem página conferida: pneu lameiro (gíria); pneu all terrain; pneu mud terrain.
- Variações de escrita: pineu; peneu.

**Estepe** (`itm_estepe`)

- Em página aberta: Estepe [F1, F3, F7].
- Uso corrente, sem página conferida: pneu reserva; pneu sobressalente; roda reserva.
- Variações de escrita: step; stepe; estepi.

**Rodízio de pneus** (`itm_rodizio_pneus`)

- Em página aberta: Rodízio de pneus [F3, F7]; rodízio [F2, F3, F4, F7]; troca de posição dos pneus [F7].
- Uso corrente, sem página conferida: rodízio das rodas; revezamento de pneus.
- Variações de escrita: rodisio de pneus; rodizio de pineus.

**Reparo de pneu** (`itm_reparo_pneu`)

- Em página aberta: conserto de pneu [F6].
- Uso corrente, sem página conferida: Reparo de pneu; remendo de pneu; pneu furado; vulcanização; macarrão no pneu (gíria).
- Variações de escrita: reparo de pineu; remendo de peneu.

**Calibragem dos pneus** (`itm_calibragem_pneus`)

- Em página aberta: Calibragem dos pneus [F3]; calibragem [F1, F3, F4, F7]; pressão dos pneus [F2].
- Uso corrente, sem página conferida: calibrar os pneus; encher os pneus.
- Variações de escrita: calibrajem; calibragem dos pineus.

**Alinhamento** (`itm_alinhamento`)

- Em página aberta: Alinhamento [F1, F3, F4, F7]; alinhamento de direção [F3].
- Uso corrente, sem página conferida: geometria; alinhar as rodas; alinhamento 3D; alinhamento e cambagem.
- Variações de escrita: alinhameto; alinhamentu.

**Balanceamento** (`itm_balanceamento`)

- Em página aberta: Balanceamento [F3, F4, F7]; balanceamento das rodas [F7]; balanceamento de pneus [F4].
- Uso corrente, sem página conferida: balancear as rodas.
- Variações de escrita: balanciamento; balançamento.

**Roda** (`itm_roda`)

- Em página aberta: Roda [F1, F2, F3, F4, F5, F6, F7, F9]; aro [F4].
- Uso corrente, sem página conferida: jogo de rodas; roda de liga leve; roda de ferro; roda de aço.

## O que ficou de fora

- Pressão de calibragem: é dado do veículo e do pneu, nunca da baseline.
- Qualquer prazo de rodízio, alinhamento ou balanceamento citado nas páginas.

## Pontos para a revisão do responsável

- O rodízio está na ficha de pneu e a calibragem na ficha de serviço. Como os dois são serviço simples, a ficha não muda o que é pedido (só item, data e natureza).
- Alinhamento e balanceamento têm "Rodas e pneus" como componente padrão. A alternativa para o alinhamento seria a direção ou a suspensão.
- "Pneu AT", "pneu MT" e "pneu HT" entram como abreviação; "pneu lameiro", como gíria.
- "Pneu furado" e "macarrão no pneu" apontam para o reparo de pneu.

## O que fica para a C2b

- Itens ainda não levantados: válvula e bico do pneu, porca e parafuso de roda, espaçador e alargador de roda, roda com trava de talão, sensor de pressão, câmara de ar, capa de estepe.
- Inspeções e intervalos, com fonte e aprovação do responsável.
