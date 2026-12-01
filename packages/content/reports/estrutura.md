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

## O que fica para a C2b

- Completar os itens até o mínimo da seção 11 do PRD (400), com sinônimos.
- Levantar `brands.json`, `products.json`, `intervals.json`, `inspections.json`, `terrains.json`, `occurrences.json`, `coherence.json` e `blocklist.json`.
- Buscar vocabulário em fórum, grupo e comentário do nicho (BAS-07), se houver acesso.
- Conferir a regra vigente do extintor e os prazos legais que faltam.
