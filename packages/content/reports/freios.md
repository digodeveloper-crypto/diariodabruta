# Baseline, sistema: freios

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

## O que foi coberto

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

## Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Freio é tema de segurança: intervalo e inspeção só entram com fonte e com aprovação do responsável (BAS-08). As duas páginas abertas citam prazos de manutenção; nenhum foi registrado. A baseline não guarda capacidade, torque nem dado de fábrica de veículo nenhum; o manual do veículo manda.

## Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Manutenção de carro: veja 5 itens normalmente esquecidos | https://autopapo.com.br/noticia/5-itens-manutencao-carro-esquecidos/ |
| F2 | AutoPapo | Freio de carro: quando trocar pastilhas, fluido e demais itens | https://autopapo.com.br/noticia/freio-de-carro-manutencao-troca-disco-pastilha-fluido |
| F3 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F4 | Portal do Trânsito | Veja os itens do sistema de freio e os prazos de manutenção | https://www.portaldotransito.com.br/noticias/conscientizacao/veja-os-itens-do-sistema-de-freio-e-os-prazos-de-manutencao-2/ |
| F5 | AutoPapo | Cinco peças que você precisa trocar a cada manutenção do carro | https://autopapo.com.br/noticia/cinco-pecas-trocar-sempre/ |

## Termos e de onde vieram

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

## O que ficou de fora

- Qualquer prazo de troca de fluido, pastilha ou disco citado nas páginas.
- Espessura mínima de disco e de pastilha: é dado do fabricante da peça ou do veículo.

## Pontos para a revisão do responsável

- "DOT 3" e "DOT 4" entram só como termo de busca do fluido de freio. São classes de norma, não marcas, e a baseline não recomenda nenhuma.
- "Campana" e "panela de freio" apontam para o tambor; "burrinho de roda" e "burrinho de freio", para o cilindro de roda; "bomba de freio", para o cilindro mestre.

## O que fica para a C2b

- Itens ainda não levantados: freio de estacionamento e seu cabo, servo-freio, sensor do ABS, válvula equalizadora, reparo do cilindro, sangria do sistema.
- Inspeções e intervalos, com fonte e aprovação do responsável.
