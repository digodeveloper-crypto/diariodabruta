# Baseline: arquivos de estrutura

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Este relatório cobre o que não pertence a um sistema só: as fichas (`sheets.json`), os componentes (`components.json`), os locais de instalação (`locations.json`), os documentos (`documents.json`) e os dois itens sem sistema. Os dezesseis sistemas têm um relatório cada, nesta mesma pasta.

## Resumo da entrega

| Arquivo | Conteúdo | Mínimo da baseline inteira (PRD, seção 11) |
| --- | --- | --- |
| `sheets.json` | 7 fichas | 7 |
| `components.json` | 23 componentes | 15 |
| `locations.json` | 36 locais | 30 |
| `documents.json` | 4 documentos | licenciamento, IPVA, seguro e CNH |
| `items.json` | 121 itens | 400 (a C2a pede 50 ou mais) |
| `synonyms.json` | 731 sinônimos, média de 6,0 por item | média de 4 por item |

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado (BAS-02, BAS-03). Nenhuma marca entrou em nome, sinônimo, opção ou regra (BAS-04). Nenhum par de nome ou sinônimo fica igual depois da normalização (BAS-06); o teste `baseline.test.ts` confere isso e a validação nos esquemas da C1.

## Fichas

As chaves reservadas da spec (seção 5.1) estão todas presentes, com os nomes e as opções de lá. Os campos `component`, `brand`, `product` e `location` são atendidos pelas colunas do registro; entram na ficha para dizer em que ordem aparecem e se são essenciais. Garantia e validade não são campos de ficha: o registro já tem `warranty_until` e `expires_on`.

### Ficha `fluid` (fluido)

Inspeção padrão: `inspection.default.fluid`.

| Campo | Tipo | Essencial | Detalhe | Chave do texto |
| --- | --- | --- | --- | --- |
| `component` | `option` | sim | - | `sheet.field.component` |
| `brand` | `text` | sim | - | `sheet.field.brand` |
| `viscosity` | `text` | sim | - | `sheet.fluid.viscosity` |
| `spec` | `text` | sim | - | `sheet.fluid.spec` |
| `product` | `text` | não | - | `sheet.field.product` |
| `volume` | `measure` | não | unidade: `l` | `sheet.fluid.volume` |
| `filter_changed` | `boolean` | não | - | `sheet.fluid.filter_changed` |

Viscosidade e especificação são essenciais (chaves reservadas). O volume é opcional e nunca essencial: a baseline não guarda capacidade em litros (BAS-03).

### Ficha `wear_part` (peça de desgaste)

Inspeção padrão: `inspection.default.wear_part`.

| Campo | Tipo | Essencial | Detalhe | Chave do texto |
| --- | --- | --- | --- | --- |
| `component` | `option` | sim | - | `sheet.field.component` |
| `brand` | `text` | sim | - | `sheet.field.brand` |
| `product` | `text` | sim | - | `sheet.field.product` |
| `position` | `option` | não | opções: `front`, `rear`, `front_left`, `front_right`, `rear_left`, `rear_right` | `sheet.wear_part.position` |
| `capacity_ah` | `measure` | não | unidade: `ah` | `sheet.wear_part.capacity_ah` |

A posição serve para peça que existe em mais de um canto do veículo. A capacidade em Ah é para bateria.

### Ficha `tire` (pneu)

Inspeção padrão: `inspection.default.tire`.

| Campo | Tipo | Essencial | Detalhe | Chave do texto |
| --- | --- | --- | --- | --- |
| `tire_size` | `text` | sim | - | `sheet.tire.tire_size` |
| `brand` | `text` | sim | - | `sheet.field.brand` |
| `product` | `text` | sim | - | `sheet.field.product` |
| `usage_type` | `option` | sim | opções: `at`, `mt`, `ht` | `sheet.tire.usage_type` |
| `quantity` | `number` | sim | - | `sheet.tire.quantity` |
| `manufacture_date` | `text` | não | - | `sheet.tire.manufacture_date` |
| `position` | `option` | não | opções: `front`, `rear`, `front_left`, `front_right`, `rear_left`, `rear_right` | `sheet.tire.position` |
| `includes_spare` | `boolean` | não | - | `sheet.tire.includes_spare` |

`tire_size` é a chave reservada. O tipo de uso aceita `at`, `mt` e `ht`. A data de fabricação é texto, porque no pneu ela vem como semana e ano.

### Ficha `suspension` (suspensão)

Inspeção padrão: `inspection.default.suspension`.

| Campo | Tipo | Essencial | Detalhe | Chave do texto |
| --- | --- | --- | --- | --- |
| `work_done` | `option` | sim | opções: `lift`, `springs`, `shocks`, `bushings`, `bars`, `other` | `sheet.suspension.work_done` |
| `brand` | `text` | sim | - | `sheet.field.brand` |
| `lift_height` | `measure` | só se `work_done` = `lift` | unidade: `pol` | `sheet.suspension.lift_height` |
| `lift_type` | `text` | não | - | `sheet.suspension.lift_type` |
| `parts_replaced` | `text` | não | - | `sheet.suspension.parts_replaced` |
| `height_before` | `measure` | não | unidade: `cm` | `sheet.suspension.height_before` |
| `height_after` | `measure` | não | unidade: `cm` | `sheet.suspension.height_after` |

`lift_height` é a chave reservada e só é essencial quando `work_done` é `lift`. A unidade é polegada, que é como o nicho fala.

### Ficha `electrical` (elétrica)

Inspeção padrão: `inspection.default.electrical`.

| Campo | Tipo | Essencial | Detalhe | Chave do texto |
| --- | --- | --- | --- | --- |
| `location` | `option` | sim | - | `sheet.field.location` |
| `power_source` | `text` | sim | - | `sheet.electrical.power_source` |
| `fuse_amps` | `measure` | sim | unidade: `a` | `sheet.electrical.fuse_amps` |
| `fuse_location` | `text` | sim | - | `sheet.electrical.fuse_location` |
| `wiring` | `option` | sim | opções: `direct`, `switched` | `sheet.electrical.wiring` |
| `brand` | `text` | não | - | `sheet.field.brand` |
| `product` | `text` | não | - | `sheet.field.product` |
| `wire_gauge` | `text` | não | - | `sheet.electrical.wire_gauge` |

As quatro chaves reservadas do mapa elétrico (`power_source`, `fuse_amps`, `fuse_location`, `wiring`) são essenciais nesta ficha.

### Ficha `accessory` (acessório)

Inspeção padrão: `inspection.default.accessory`.

| Campo | Tipo | Essencial | Detalhe | Chave do texto |
| --- | --- | --- | --- | --- |
| `location` | `option` | sim | - | `sheet.field.location` |
| `brand` | `text` | sim | - | `sheet.field.brand` |
| `product` | `text` | sim | - | `sheet.field.product` |
| `capacity` | `text` | não | - | `sheet.accessory.capacity` |
| `spec` | `text` | não | - | `sheet.accessory.spec` |
| `weight_kg` | `measure` | não | unidade: `kg` | `sheet.accessory.weight_kg` |
| `power_source` | `text` | não | - | `sheet.accessory.power_source` |
| `fuse_amps` | `measure` | não | unidade: `a` | `sheet.accessory.fuse_amps` |
| `fuse_location` | `text` | não | - | `sheet.accessory.fuse_location` |
| `wiring` | `option` | não | opções: `direct`, `switched` | `sheet.accessory.wiring` |

`spec` e `weight_kg` são chaves reservadas. As quatro chaves do mapa elétrico entram como opcionais, para acessório que liga na elétrica.

### Ficha `service` (serviço)

Inspeção padrão: `inspection.default.service`.

| Campo | Tipo | Essencial | Detalhe | Chave do texto |
| --- | --- | --- | --- | --- |
| `description` | `text` | sim | - | `sheet.service.description` |
| `component` | `option` | sim | - | `sheet.field.component` |
| `parts_used` | `text` | não | - | `sheet.service.parts_used` |
| `oil_level` | `option` | não | opções: `ok`, `low`, `not_checked` | `sheet.service.oil_level` |
| `tires_state` | `option` | não | opções: `ok`, `attention`, `not_checked` | `sheet.service.tires_state` |

`oil_level` e `tires_state` são as chaves reservadas da conferência mensal, opcionais, com as opções da spec.

### Textos que estas fichas pedem

As chaves abaixo são citadas em `sheets.json` e ainda não têm texto, porque `packages/texts` está fora das pastas da C2a. Quem cuidar dos textos precisa criar as 45 chaves, nas três formas de apelido onde couber.

`inspection.default.fluid`, `sheet.field.component`, `sheet.field.brand`, `sheet.fluid.viscosity`, `sheet.fluid.spec`, `sheet.field.product`, `sheet.fluid.volume`, `sheet.fluid.filter_changed`, `inspection.default.wear_part`, `sheet.wear_part.position`, `sheet.wear_part.capacity_ah`, `inspection.default.tire`, `sheet.tire.tire_size`, `sheet.tire.usage_type`, `sheet.tire.quantity`, `sheet.tire.manufacture_date`, `sheet.tire.position`, `sheet.tire.includes_spare`, `inspection.default.suspension`, `sheet.suspension.work_done`, `sheet.suspension.lift_height`, `sheet.suspension.lift_type`, `sheet.suspension.parts_replaced`, `sheet.suspension.height_before`, `sheet.suspension.height_after`, `inspection.default.electrical`, `sheet.field.location`, `sheet.electrical.power_source`, `sheet.electrical.fuse_amps`, `sheet.electrical.fuse_location`, `sheet.electrical.wiring`, `sheet.electrical.wire_gauge`, `inspection.default.accessory`, `sheet.accessory.capacity`, `sheet.accessory.spec`, `sheet.accessory.weight_kg`, `sheet.accessory.power_source`, `sheet.accessory.fuse_amps`, `sheet.accessory.fuse_location`, `sheet.accessory.wiring`, `inspection.default.service`, `sheet.service.description`, `sheet.service.parts_used`, `sheet.service.oil_level`, `sheet.service.tires_state`.

O rótulo de cada opção (por exemplo `direct`, `switched`, `ok`, `low`) também precisa de texto; a spec não fixa o formato dessa chave, então ela não foi inventada aqui.

## Componentes

23 componentes, cada um ligado a um dos dezesseis sistemas de BAS-01. Opcional é o componente que nem todo veículo tem.

| Código | Nome | Sistema | Opcional |
| --- | --- | --- | --- |
| `cmp_motor` | Motor | motor | não |
| `cmp_arrefecimento` | Arrefecimento | arrefecimento | não |
| `cmp_combustivel` | Sistema de combustível | combustível | não |
| `cmp_admissao` | Admissão de ar | admissão | não |
| `cmp_turbo` | Turbo e intercooler | admissão | sim |
| `cmp_escape` | Escapamento | escape | não |
| `cmp_embreagem` | Embreagem | transmissão | sim |
| `cmp_cambio` | Câmbio | transmissão | não |
| `cmp_caixa_transferencia` | Caixa de transferência | transmissão | não |
| `cmp_cardans` | Cardans | transmissão | não |
| `cmp_diferencial_dianteiro` | Diferencial dianteiro | eixos | não |
| `cmp_diferencial_traseiro` | Diferencial traseiro | eixos | não |
| `cmp_semieixos_cubos` | Semieixos e cubos de roda | eixos | não |
| `cmp_suspensao_dianteira` | Suspensão dianteira | suspensão | não |
| `cmp_suspensao_traseira` | Suspensão traseira | suspensão | não |
| `cmp_direcao` | Direção | direção | não |
| `cmp_freios` | Freios | freios | não |
| `cmp_rodas_pneus` | Rodas e pneus | rodas | não |
| `cmp_eletrica` | Sistema elétrico | elétrica | não |
| `cmp_carroceria` | Carroceria | carroceria | não |
| `cmp_interior` | Interior | interior | não |
| `cmp_recuperacao` | Recuperação e segurança | recuperação | não |
| `cmp_camping` | Camping embarcado | camping embarcado | sim |

Os dois diferenciais e as duas suspensões são componentes separados, porque o lançamento precisa dizer qual. Por isso os itens de diferencial e de suspensão não têm componente padrão.

## Locais de instalação

36 locais, genéricos, sem depender de modelo de veículo: Cofre do motor; Painel; Console central; Porta-luvas; Cabine; Bancos dianteiros; Sob o banco dianteiro; Banco traseiro; Sob o banco traseiro; Assoalho; Teto interno; Teto; Rack de teto; Capô; Grade dianteira; Para-choque dianteiro; Para-choque traseiro; Para-brisa; Coluna do para-brisa; Retrovisores; Para-lamas dianteiros; Para-lamas traseiros; Portas; Lateral do veículo; Caçamba; Tampa da caçamba; Porta-malas; Tampa traseira; Eixo dianteiro; Eixo traseiro; Chassi; Embaixo do veículo; Caixas de roda; Rodas; Suporte do estepe; Caixa de fusíveis.

São lugares do veículo, não peças. Servem ao campo `location` das fichas elétrica e de acessório.

## Documentos

| Código | Nome | Período em meses | Fonte ou motivo |
| --- | --- | --- | --- |
| `doc_licenciamento` | Licenciamento | 12 | L1: o artigo 130 do Código de Trânsito diz que o veículo "deverá ser licenciado anualmente". |
| `doc_ipva` | IPVA | 12 | L2: o artigo 2º da lei paulista diz que o IPVA é "devido anualmente". O IPVA é imposto estadual; a lei de São Paulo foi a conferida. |
| `doc_seguro` | Seguro | vazio | Vazio: a vigência depende do contrato de cada apólice. |
| `doc_cnh` | CNH | vazio | Vazio: a validade varia com a idade do condutor. |

Fontes legais, abertas e lidas em 01/12/2026:

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| L1 | Modelo Inicial | Artigo 130 - CTB / 1997 (Lei 9.503/1997, Código de Trânsito Brasileiro) | https://modeloinicial.com.br/lei/CTB/codigo-transito-brasileiro/art-130 |
| L2 | Assembleia Legislativa do Estado de São Paulo | Lei nº 13.296, de 23 de dezembro de 2008 | https://www.al.sp.gov.br/repositorio/legislacao/lei/2008/lei-13296-23.12.2008.html |

O artigo 130 foi lido em um portal jurídico que reproduz o Código de Trânsito; o texto oficial fica em https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm, que não foi aberto nesta sessão.

## Itens sem sistema

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_reaperto` | Reaperto | serviço (`service`) | nenhum | serviço simples | 7 |
| `itm_conferencia_mensal` | Conferência mensal | serviço (`service`) | nenhum | serviço simples | 6 |

"Reaperto" e "Conferência mensal" valem para o veículo inteiro, por isso ficam sem sistema e sem componente padrão. Os dois são serviços simples. `itm_conferencia_mensal` é o código reservado da spec (seção 5.1).

### Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

**Reaperto** (`itm_reaperto`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Reaperto; reaperto das rodas; reaperto da suspensão; reapertar os parafusos; reaperto geral; conferir o aperto.
- Variações de escrita: re-aperto; reapertu.

**Conferência mensal** (`itm_conferencia_mensal`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Conferência mensal; conferência do mês; checagem mensal; verificação mensal; conferida mensal.
- Variações de escrita: conferencia mençal; conferênsia mensal.

## Páginas que não abriram

- Um fórum brasileiro de 4x4 bloqueou a leitura automática. Por isso o vocabulário de fórum (BAS-07) desta leva vem de uso corrente conhecido e de blogs do nicho, e não de tópicos lidos.
- Duas páginas de sites de notícias de 4x4 e uma de classificados não abriram ou vieram vazias.
- O PDF da Resolução CONTRAN 919/2022 no portal do governo não abriu.
- Nenhuma dessas páginas é citada como fonte.

## Pontos para a revisão do responsável

- As chaves de texto das fichas ainda não existem em `packages/texts`, que está fora das pastas da C2a.
- As opções de `work_done` (ficha de suspensão), de `position` e de `usage_type` foram propostas aqui; a spec só fixa as opções de `wiring`, `oil_level` e `tires_state`.
- Quais componentes são opcionais: embreagem, turbo e intercooler, camping embarcado.
- O período de 12 meses do IPVA vem da lei de um estado. Seguro e CNH ficaram sem período.
- A marcação de segurança segue só os temas de BAS-08: freios, direção, pneus, cintas e guincho.
- O campo `approved_by` não existe nestes arquivos; inspeções e intervalos, que o exigem em tema de segurança, ficam para a C2b.
- Cerca de dois terços dos sinônimos populares são uso corrente sem página conferida. Vale a revisão por amostragem de BAS-09.

## Segunda leva (C2b)

Levantamento da tarefa C2b (BAS-01), feito em 01/12/2026. A primeira leva deixou quatro pendências; as quatro foram tratadas:

- Os itens passaram de 121 para 449, com sinônimos. O detalhe está no relatório de cada sistema.
- Os oito arquivos que faltavam foram levantados: `brands.json`, `products.json`, `intervals.json`, `inspections.json`, `terrains.json`, `occurrences.json`, `coherence.json` e `blocklist.json`.
- O vocabulário de fórum (BAS-07) entrou: tópicos de três fóruns brasileiros foram abertos e lidos, e aparecem nas tabelas de fontes dos sistemas.
- A regra do extintor foi lida no texto da Resolução CONTRAN 919/2022. O resultado está no relatório de recuperação.

O texto acima, da primeira leva, ficou como estava. Onde ele diz que algo falta, vale o que está escrito daqui para baixo.

### Totais da baseline e os mínimos do PRD

| Bloco (PRD, seção 11) | Arquivo | Entregue | Mínimo do PRD |
| --- | --- | --- | --- |
| Fichas | `sheets.json` | 7 | 7 |
| Componentes | `components.json` | 23 | 15 |
| Itens | `items.json` | 449 | 400 |
| Sinônimos | `synonyms.json` | 2.982, média de 6,6 por item | média de 4 por item |
| Locais | `locations.json` | 36 | 30 |
| Marcas | `brands.json` | 207 | 150 |
| Produtos | `products.json` | 588 | 300 |
| Intervalos | `intervals.json` | 26 linhas, todas com fonte; os outros itens ficam vazios | todo item de manutenção tem intervalo com fonte, ou fica vazio |
| Fator de uso severo | `intervals.json` | nulo: nenhuma página lida sustenta um fator para todo intervalo | com fonte, ou nulo (BAS-02) |
| Inspeções | `inspections.json` | 7 padrão (uma por ficha) e 32 específicas de item, cada uma com a página | todo item de ficha de acessório, elétrica e suspensão |
| Terrenos | `terrains.json` | 7, com 22 inspeções de saída | água, lama, areia, serra, pedra, poeira e asfalto longo |
| Ocorrências | `occurrences.json` | 5, com 33 inspeções de volta | travessia de água, lama pesada, areia, impacto por baixo e superaquecimento, ligadas aos terrenos |
| Documentos | `documents.json` | 4 (sem mudança) | licenciamento, IPVA, seguro e CNH |
| Itens com validade | `items.json` | 11 itens marcados | extintor, primeiros socorros, cintas, manilhas e macaco |
| Serviços simples | `items.json` | 5 itens marcados | rodízio de pneus, calibragem, reaperto e lavagem técnica |
| Coerência | `coherence.json` | 26 regras | 20 regras |
| Bloqueio | `blocklist.json` | 120 termos | lista inicial |
| Inspeção padrão por ficha | `inspections.json` | 7 | uma por tipo de ficha |

Os mínimos são piso, não meta. Os itens se dividem assim por ficha: 204 de peça de desgaste, 127 de acessório, 38 de serviço, 36 de elétrica, 28 de suspensão, 11 de fluido e 5 de pneu. 68 itens têm segurança verdadeiro.

Itens com validade: cinta de reboque, extensão de cinta, cinta de árvore, cinta de catraca, corda cinética, manilha, macaco, macaco de alavanca, macaco inflável, extintor e kit de primeiros socorros. Serviços simples: rodízio de pneus, calibragem dos pneus, lavagem técnica, reaperto e conferência mensal.

Marcas e produtos têm relatório próprio, `marcas-e-produtos.md`, porque marca e produto são ligados ao tipo de ficha e não a um sistema.

### O que tem página conferida e o que é uso corrente

- Nomes e sinônimos: dos 1.919 termos da segunda leva (sem contar variações de escrita), 569 aparecem em página aberta. Os outros 1.350 são uso corrente: vocabulário que o agente conhece do nicho, sem página conferida. Cada relatório de sistema separa os dois grupos, termo por termo. Vale a revisão por amostragem de BAS-09.
- Marcas e produtos: todo nome foi lido na página anotada ao lado dele. Nenhum é uso corrente.
- Intervalos: toda linha tem a página e o trecho lido. Sem página, a linha não existe.
- Fator de uso severo: ficou nulo. As páginas lidas estão na seção do fator, mais abaixo.
- Inspeções específicas, inspeções de saída e inspeções de volta: toda linha tem a página e o trecho lido.
- Inspeções padrão por ficha, regras de coerência e lista de bloqueio: não têm fonte externa. São texto genérico, pergunta sobre o próprio registro e lista de moderação, escritos pelo agente. O PRD não pede fonte para esses blocos.

### Textos

Os textos pedidos pelas chaves dos arquivos estão em `packages/texts/baseline.json`, no formato decidido pelo orquestrador (D-044): chave para texto, em ordem alfabética, com o rótulo de cada opção em `<label_key>.option.<valor>`. A lista "Textos que estas fichas pedem", da primeira leva, está atendida.

| Grupo | Chaves |
| --- | --- |
| Campos de ficha e opções (`sheet.*`) | 69 |
| Inspeção padrão por ficha (`inspection.default.*`) | 7 |
| Inspeção específica de item (`inspection.item.*`) | 28 |
| Inspeção de saída por terreno (`inspection.terrain.*`) | 22 |
| Inspeção de volta por ocorrência (`inspection.post_trip.*`) | 33 |
| Pergunta de coerência (`coherence.*`) | 26 |
| Total | 185 |

- Texto neutro, sem a voz do carro, onde `doc/DESIGN.md` pede (seções 11.1 e 11.2): as 33 inspeções de linha com segurança verdadeiro (1 padrão, 18 de item, 9 de saída por terreno e 5 de volta por ocorrência) e as 26 perguntas de coerência. A inspeção de segurança segue o molde do exemplo do documento, item, dois-pontos e verbo no infinitivo ("Estepe: conferir se está calibrado e em bom estado."). O que cada texto manda conferir não mudou; mudou só a forma.
- As outras 57 inspeções, de linha sem segurança, continuam na voz do carro, em primeira pessoa ("minhas buchas", "passei por água").
- Nenhum texto depende do gênero do apelido, e por isso nenhuma chave precisou das três formas ("A Bruta", "O Bruto" e apelido livre). O formato aceita as três formas quando um texto precisar.
- Nenhum texto de inspeção ou de coerência traz número, marca, produto ou especificação. O teste `packages/texts/baseline.test.ts` confere que toda chave citada tem texto, que nenhuma chave sobra, que nenhum texto de inspeção ou de coerência traz nome de marca ou de produto do dicionário e que nenhum texto de inspeção de segurança ou de coerência está em primeira pessoa.
- Os rótulos das opções de `work_done`, `position` e `usage_type` seguem as opções propostas na primeira leva, que continuam sem decisão do responsável. As opções não foram mudadas.

### Inspeção padrão por ficha

| Ficha | Texto | Segurança |
| --- | --- | --- |
| fluido | "Confere o nível e procura vazamento." | não |
| peça de desgaste | "Confere o estado da peça e se está bem fixada." | não |
| pneu | "Pneus: conferir a pressão e o estado, sem esquecer o estepe." | sim |
| suspensão | "Confere fixações, folgas e vazamento nos amortecedores." | não |
| elétrica | "Confere se liga, se a fiação está presa e sem emenda solta, e se o fusível está no lugar." | não |
| acessório | "Confere se está bem fixado e funcionando." | não |
| serviço | "Confere se o serviço continua em ordem." | não |

A inspeção padrão vale para todo item que não tem linha própria, inclusive item novo criado pelo funil (DIC-16). É por ela que todo item de ficha de acessório, elétrica e suspensão tem inspeção.

### Inspeções específicas: critério

32 linhas de item, em 29 itens, com 28 textos. 22 são de itens de ficha de acessório, 4 de suspensão, 3 de peça de desgaste e 3 de pneu. Cada linha está no relatório do sistema do item, com a página e o trecho lido.

- A página sustenta o que conferir. O momento de conferir (antes da viagem) vem do checklist, não da página.
- Páginas aceitas: fabricante do componente, órgão público, entidade do setor e imprensa técnica ou automotiva. Página de clube, página presa a um modelo de veículo e página de origem incerta ficaram fora.
- Nenhum trecho que cita marca de produto virou texto, e nenhum número (prazo, torque, pressão) entrou.
- Um mesmo texto pode servir a mais de um item quando a página trata dos dois juntos (por exemplo, feixe de molas e grampo de mola).
- Item procurado sem página que servisse fica na inspeção padrão, e aparece no relatório do sistema.

### Terrenos

| Terreno | Inspeções de saída | Componentes | Com segurança |
| --- | --- | --- | --- |
| Água (`ter_agua`) | 2 | admissão de ar | 0 |
| Lama (`ter_lama`) | 1 | arrefecimento | 0 |
| Areia (`ter_areia`) | 3 | rodas e pneus, direção, freios | 3 |
| Serra (`ter_serra`) | 4 | freios, arrefecimento, embreagem, motor | 1 |
| Pedra (`ter_pedra`) | 2 | suspensão dianteira, suspensão traseira | 2 |
| Poeira (`ter_poeira`) | 3 | admissão de ar, interior, sistema de combustível | 0 |
| Asfalto longo (`ter_asfalto_longo`) | 7 | rodas e pneus (2), freios, sistema elétrico, carroceria, arrefecimento, motor | 3 |

- Cada inspeção de saída vem de uma página lida que liga aquele terreno àquele cuidado. A página e o trecho estão no relatório do sistema do componente.
- Água e lama ficaram com poucas linhas: as páginas lidas falam mais do que fazer durante e depois da travessia do que antes de sair. O que é de depois está nas ocorrências.
- Ficaram fora, por falta de página que servisse ou por serem genéricas demais: freios antes da lama, pressão de pneu para areia e para lama (seria recomendação de número), suspensão, motor e elétrica antes da areia, borracha de vedação das portas e pivôs e terminais antes da pedra.

### Ocorrências

| Ocorrência | Terrenos | Inspeções de volta | Com segurança |
| --- | --- | --- | --- |
| Travessia de água (`occ_travessia_agua`) | água | 9 | 1 (freios) |
| Lama pesada (`occ_lama_pesada`) | lama | 6 | 2 (freios, rodas e pneus) |
| Areia (`occ_areia`) | areia | 5 | 1 (freios) |
| Impacto por baixo (`occ_impacto_por_baixo`) | pedra | 7 | 1 (direção) |
| Superaquecimento (`occ_superaquecimento`) | serra, lama | 6 | 0 |

- Cada inspeção de volta vem de página lida, registrada no relatório do sistema do componente.
- Nenhuma ocorrência antecipa lembrete (`advance_reminders` vazio): não apareceu página que desse, em km, quanto antecipar uma troca depois de uma ocorrência. Sem fonte, a linha não existe.
- A ligação com os terrenos segue as páginas lidas: superaquecimento ficou ligado à serra, onde a página lida pede o arrefecimento em ordem antes de subir, e à lama, porque outra página aponta o radiador obstruído por lama como causa.

### Intervalos: critério

26 linhas, todas com página, trecho lido e data da leitura. Cada uma está no relatório do sistema do item, junto com as outras páginas lidas sobre o mesmo tema e com os temas procurados que ficaram sem linha. Foram lidas 155 páginas em 44 temas.

- Uma página por linha. O km e o prazo de uma linha saem da mesma página; números de páginas diferentes não foram misturados.
- Só recomendação geral. Página presa a um modelo de veículo ficou fora (BAS-03).
- Páginas aceitas, pela regra de BAS-02: fabricante de componente ou de lubrificante, entidade do setor e imprensa técnica ou automotiva. Blog de loja ou de oficina, sozinho, não basta.
- Quando a página dá uma faixa, entrou o menor valor, e a faixa inteira está no relatório. Isso vale para 7 linhas: filtro de óleo, filtro de combustível, correia dentada, vela de ignição, óleo do diferencial, graxa do cardan e mangueira do radiador.
- Quando as páginas divergem, a linha segue uma delas, e as outras ficam anotadas ao lado para o responsável poder trocar.
- Para fluido e peça, o intervalo é o de troca. Para serviço (revisão, alinhamento, rodízio, calibragem), é a periodicidade.
- O título e o endereço da fonte são os da página lida e podem trazer o nome de quem publicou. É a citação da fonte, não uma recomendação.
- O campo `approved_by` não foi preenchido em nenhuma linha.

### Fator de uso severo

O fator ficou nulo em `intervals.json`. O app aplica o fator a todos os intervalos da baseline (spec, regra RL4), e nenhuma página lida diz quanto encurtar todos eles. As páginas falam em metade só para o óleo do motor, o filtro de óleo e o filtro de ar. Para os outros intervalos (fluido de freio, correia dentada, amortecedor, graxa do cardan e os demais), a metade seria fato sem fonte (BAS-02).

O que foi lido fica aqui, como proposta para o responsável:

- Página principal: [Você faz uso severo do veículo? Se a resposta é sim, tenha atenção redobrada com o lubrificante do motor](https://institutocombustivellegal.org.br/voce-faz-uso-severo-do-veiculo-se-a-resposta-e-sim-tenha-atencao-redobrada-com-o-lubrificante-do-motor/), Instituto Combustível Legal (entidade do setor de combustíveis).
- Trecho lido, sobre o óleo do motor: "Se o manual apontar a troca a cada dez mil quilômetros, faça isso a cada cinco mil."
- Outras páginas lidas:
  - [Quatro Rodas](https://quatrorodas.abril.com.br/auto-servico/o-que-e-uso-severo-do-carro): filtro de ar a cada 5.000 km em estrada de terra e areia, "metade do habitual".
  - [fabricante de lubrificantes](https://motul.com/pt-BR/carros/entenda-a-diferenca-entre-os-tipos-de-manutencao-para-o-seu-veiculo): "se a revisão é feita a cada 10.000 km, antes disso, com 5.000 km você deve trocar o óleo e o filtro de óleo". A mesma página lista fora de estrada, poeira, reboque e excesso de carga como uso severo.
  - [blog](https://rodagem.com/blog/troca-de-oleo-a-cada-quantos-km): "Um sintético de 10.000 km vira 5.000 km."
  - [blog de oficina](https://nacionalautocenter.com.br/blog/quando-trocar-o-oleo-do-carro): "reduzir o intervalo, normalmente pela metade".
  - [fabricante de lubrificantes](https://valvolineglobal.com.br/manutencao-e-troca-preventiva-dos-fluidos-de-diferenciais/): a troca do fluido do diferencial "deve ser antecipada em uso severo", sem dizer quanto.
- Proposta: se o responsável quiser um fator, as páginas apontam para 0,50. A decisão é dele, porque o número passaria a valer também para os intervalos que as páginas não citam. Enquanto não houver decisão, o fator fica nulo e os lembretes seguem os intervalos como estão.

### Coerência

26 regras, todas no formato fechado da spec (seção 5.1), cada uma com a sua pergunta.

- 21 regras do tipo "entrou uma peça que depende de outra, e a outra não está registrada": acessórios de guincho sem guincho (6), barraca e baú de teto sem rack, avancê sem toldo, bandeja sem geladeira, bomba e pia sem reservatório de água, bomba de transferência sem tanque suplementar, carregador e isolador sem bateria auxiliar, controlador de carga sem painel solar, pré-filtro sem snorkel, rádios sem antena, corretor de cáster e prolongador de bieleta sem lift.
- 2 regras de pneu maior que o anterior: sem lift registrado (o exemplo do PRD, UPG-11) e sem troca de relação de diferencial registrada.
- 3 regras de valor menor que o anterior: pneu, lift e capacidade da bateria.

Toda pergunta é sobre o registro estar completo ("faltou registrar?") ou certo ("é isso mesmo?"), em texto neutro, sem a voz do carro. Nenhuma diz o que o dono deve instalar ou comprar. A regra do pneu maior sem relação de diferencial é a que mais se aproxima de uma sugestão técnica; se o responsável preferir, ela sai sem afetar o mínimo de 20.

### Lista de bloqueio

120 termos: 40 palavrões, 16 termos ofensivos, 44 de propaganda e 20 de telefone e contato (DIC-15).

- A lista foi escrita pelo agente, com termos de uso corrente. Não tem fonte externa.
- Nenhum termo repete outro depois da normalização, e nenhum bloqueia nome ou sinônimo do próprio dicionário. O teste confere os dois pontos.
- O motivo `reverted`, que a spec também aceita, não aparece: ele nasce quando uma união é desfeita, não na lista inicial.
- A lista bloqueia a promoção de um termo ao dicionário. Ela não precisa cobrir toda variação: o funil ainda exige vários usuários para promover um termo.

### Itens sem sistema na segunda leva

- `itm_reaperto` ficou sem intervalo. As quatro páginas lidas falam de um reaperto único das rodas depois da montagem, não de um prazo que se repete. Estão no relatório de rodas.
- `itm_conferencia_mensal` não tem linha de intervalo: a periodicidade dela é regra do app, não da baseline.
- Nenhum dos dois ganhou sinônimo nem inspeção própria nesta leva.

### Documentos

`documents.json` não mudou. O período de 12 meses do IPVA continua vindo da lei de um estado, como a primeira leva anotou; não foi procurada outra fonte.

### Segurança

O agente não aprovou nada e não preencheu `approved_by`. O esquema de `items.json`, de `terrains.json` e de `occurrences.json` não tem esse campo, e nenhum esquema foi mudado. Para a aprovação na C5 (BAS-08), as linhas com segurança verdadeiro estão listadas assim:

- Itens novos: em "Linhas novas com segurança", no relatório de cada sistema. São 47 itens novos, que se somam aos 21 da primeira leva.
- Intervalos: fluido de freio, revisão dos freios, fluido da direção e revisão do guincho.
- Inspeções específicas: 22 linhas, mais a linha padrão da ficha de pneu.
- Inspeções de saída por terreno: 9 linhas (areia: pneus, direção e freios; serra: freios; pedra: suspensão dianteira e traseira; asfalto longo: pneus, alinhamento e freios).
- Inspeções de volta por ocorrência: 5 linhas (freios depois de água, de lama e de areia; rodas depois de lama; direção depois de impacto).
- Intervalos e inspeções aparecem em "Intervalos e inspeções com segurança", no relatório de cada sistema.

Critério usado para a marcação nas inspeções:

- Tema de BAS-08 (freios, direção, pneus, cintas e guincho): a linha segue a marcação do item ou do componente.
- Fixação: a linha que manda conferir aperto ou fixação de algo preso ao carro leva segurança, porque o checklist põe fixações no topo junto com freios, direção e pneus (CHK-05). É o caso de rack, barraca de teto, engate, protetor de cárter, snorkel, capota e grampo de mola.
- Manilha, bucha e pivô de suspensão seguem a marcação do item, que é falsa. Também ficaram sem segurança as linhas de extintor, triângulo, macaco, macaco de alavanca, chave de roda, galão de combustível e a das luzes do engate.

### Decisões técnicas do agente

Ficam aqui para o orquestrador registrar em `doc/decisoes.md`, se concordar. O agente não editou esse arquivo.

1. Intervalo com faixa entra pelo menor valor, uma página por linha, com a faixa e as outras páginas no relatório do sistema.
2. O fator de uso severo fica nulo: as páginas lidas sustentam a metade só para óleo do motor, filtro de óleo e filtro de ar, e o app aplica o fator a todo intervalo.
3. Inspeção leva segurança por tema de BAS-08 ou por fixação (CHK-05). A linha padrão da ficha de pneu leva segurança; as outras linhas padrão, não.
4. Os esquemas de `terrains.json` e `occurrences.json` não têm campo de fonte. A página de cada inspeção de saída e de volta fica registrada só nos relatórios de sistema.
5. `packages/texts` ganhou um `tsconfig.json` e o script de conferência de tipos, para o teste do arquivo de textos passar pela mesma conferência do resto do repositório. Não foi criado carregador, tipo nem API no pacote.

### Páginas que não abriram ou não contaram

- Página com menos de um parágrafo de texto útil, ou que devolveu tela de bloqueio, não conta como lida e não é citada como fonte.
- Dez páginas de marca vieram vazias no download direto e foram relidas por um navegador; estão marcadas em `marcas-e-produtos.md`.

### Pontos para a revisão do responsável

- Faixa vira número pelo menor valor: confirmar a regra, ou escolher outra (ponto médio, maior valor, deixar vazio).
- Fator de uso severo: está nulo. As páginas lidas apontam para 0,50, mas só para óleo do motor, filtro de óleo e filtro de ar; o app aplicaria o número a todo intervalo. Decidir se entra 0,50, com as fontes da seção do fator, ou se continua nulo.
- A linha do filtro de óleo cita uma página cujo título fala do filtro de combustível. O trecho lido está na parte da página que trata do filtro de óleo; o título é o da página.
- Critério de segurança por fixação (CHK-05), além dos temas de BAS-08. Manilha continua com segurança falso no item.
- Linha padrão da ficha de pneu com segurança verdadeiro.
- Regra de coerência do pneu maior sem relação de diferencial: fica ou sai.
- Fontes limítrofes, marcadas uma a uma nos relatórios: blog de marca, portal de notícias gerais, portal de off-road com classificados, conteúdo de responsabilidade do anunciante, páginas antigas (2005, 2007 e 2013), página sobre enchente usada para travessia de água, páginas de fabricante em inglês ou em português de Portugal.
- A página por trás de cada inspeção de saída e de volta existe só nos relatórios, porque os esquemas não têm campo de fonte.
- A linha da barraca de teto trata da fixação no carro, não da barraca como bagagem (CHK-04).
- Terrenos de água e de lama ficaram com poucas inspeções de saída.
- A spec não define o que a ligação entre ocorrência e terreno faz no app. A ligação foi preenchida pelo sentido das páginas lidas.
- Não existe item para o fluido do câmbio automático. A única linha de câmbio vem de página sobre câmbio manual.
- A graxa do cardan, com 8.000 km ou 1 mês, é o intervalo mais curto da baseline.
- As marcas de bateria aparecem só na ficha de peça de desgaste, que é a ficha do item bateria.
- As opções de `work_done`, `position` e `usage_type` continuam como proposta, sem decisão.
- O período do IPVA continua vindo da lei de um estado.
- As 57 inspeções de linha sem segurança continuam na voz do carro. Se o checklist inteiro tiver de ser neutro, e não só os itens de segurança, elas mudam do mesmo jeito.
