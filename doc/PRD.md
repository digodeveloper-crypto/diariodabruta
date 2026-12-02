# PRD: Diário da Bruta (versão 1)

Nov 30, 2026 · @Rodrigo Saran

## 1. Resumo

O Diário da Bruta é um app de celular, para Android e iPhone, com versão web, que funciona como a gaveta do veículo 4x4: guarda toda a manutenção e todos os upgrades, lembra o dono do que está para vencer e prepara o carro para a expedição.

A aposta central é que o dono de 4x4 cuida muito do carro e registra mal. O histórico fica espalhado em notas fiscais, conversas de WhatsApp, planilhas e memória.

- **Para o dono:** saber o que foi feito, com qual produto, quando e com quantos km, e ser avisado antes de vencer.
- **Para a viagem:** um checklist do veículo montado a partir dos dados reais daquele carro.
- **Para o futuro:** um histórico que acompanha o veículo e pode passar ao próximo dono.

A versão 1 é entregue em três etapas, mais o lançamento:

1. **A gaveta:** garagem, registros com fichas, upgrades, lembretes e busca.
2. **O lançamento inteligente:** dicionário que cresce sozinho e checklist pré-expedição.
3. **Gente em volta do carro:** confirmação da oficina, motoristas convidados, transferência e relatório de venda.

Este PRD diz o que construir e por quê. A spec diz como. Tudo o que depende de Google Play e Apple fica por último, e o lançamento público só acontece com as duas plataformas prontas.

## 2. Problema e brecha

Quem tem 4x4 faz mais manutenção e mais modificação que o dono de carro comum, e não tem onde guardar isso de forma útil.

**Dores do dono**

- Não lembra quando trocou o óleo dos diferenciais, da caixa de transferência ou do câmbio, nem qual produto usou.
- Instala upgrades e, meses depois, não sabe a marca, a medida ou onde passa o fio.
- Sai para a expedição sem saber o que vence no meio do caminho.
- Na venda, não consegue mostrar o que foi feito no carro.

**Concorrência**

Os produtos abaixo cobrem partes do problema. Um levantamento mais fundo, feito no mesmo dia, está na aba Concorrentes e diferenciais: o mercado é mais ocupado do que esta tabela mostra, mas ninguém encontrado junta manutenção pensada para 4x4, em português, com checklist de expedição montado dos dados do carro.

| Produto | O que faz | O que falta |
| --- | --- | --- |
| [Auto ModList](https://apps.apple.com/bm/app/auto-modlist/id1217688757) | Registra modificações, peças e serviços; gera página pública do build. | Em inglês; sem lembretes por componente nem checklist de viagem. |
| [Provauto](https://apps.apple.com/app/provauto/id6758861021) | Linha do tempo de mods, manutenção, reparos e fotos. | Em inglês, só iPhone, app novo e pequeno. |
| [The Pit Log](https://apps.apple.com/app/id6761210335) | Log de serviços e log separado de modificações. | Em inglês, só iPhone. |
| [Drivvo](https://apps.apple.com/BR/app/id1206041425) | Custos, abastecimento e manutenção; brasileiro. | Genérico: nada de upgrades, componentes de 4x4 ou expedição. |

**A brecha**

Nenhum produto pensa como jipeiro: componentes de 4x4, uso severo, upgrades com suas medidas, elétrica adicionada e preparo do veículo para a trilha, em português e com as marcas vendidas no Brasil.

A busca foi rápida e pode não ter encontrado todos os concorrentes. Em fóruns de overlanding, muita gente relata usar planilha ou bloco de notas, o que sugere que a dor existe e segue mal resolvida.

## 3. Público e personas

O público são donos de veículos 4x4 no Brasil que usam o carro em trilha, expedição ou trabalho pesado: picapes, jipes e utilitários. A maioria tem um veículo só.

As personas abaixo servem para testar os fluxos. Os dados delas aparecem nos protótipos e nos testes.

| Persona | Quem é | O que quer | O que testa |
| --- | --- | --- | --- |
| Rafael | Dono de picape com lift, faz a manutenção em casa. | Controle e lembretes. Não tem nota de oficina, só de peças. | Registro manual, serviço feito pelo dono com evidência, upgrades. |
| Carla | Leva tudo à preparadora e não quer digitar. | Que o histórico se preencha quase sozinho. | Foto da nota como comprovante, confirmação da oficina. |
| Marcos | Vai vender o jipe. | Mostrar que o carro foi bem cuidado. | Relatório de venda e transferência. |
| Juliana | Comprou o carro do Marcos e não tinha o app. | Receber o histórico e continuar dali. | Aceite de transferência, pedido posterior, junção de históricos. |
| Seu Antônio | Dono de oficina, sem tempo para sistema. | Cliente voltando. | Confirmação por link, sem conta. |
| Bia | Esposa do Rafael, dirige o mesmo carro. | Ver os lembretes e lançar um serviço. | Motorista convidado. |

**Fora do público na versão 1**

- Frotas e empresas.
- Carros de passeio sem uso fora de estrada. O app funciona para eles, mas nada é desenhado pensando neles.

## 4. Princípios

Estes princípios decidem os casos que o documento não previu. Em conflito, vale o de número menor.

1. **É a gaveta do carro.** Organização e lembrete vêm primeiro. Venda, oficina e comunidade são extras.
2. **O grátis tem que ser bom.** A pessoa precisa sentir que não fica mais sem o app antes de ver qualquer oferta de plano pago.
3. **O histórico nunca fica refém.** Quem não paga, ou cancela, continua lendo e lançando tudo manualmente.
4. **Coringa: serve para qualquer veículo.** Os campos essenciais descrevem o produto ou o serviço, nunca o modelo do carro. Não existe base de dados por modelo.
5. **O essencial é obrigatório.** "Óleo 3 litros" não basta: o app pede marca e tipo. "Lift" não basta: pede a altura.
6. **Sem burocracia.** Poucos campos obrigatórios, autocompletar, "repetir o último" e "completar depois".
7. **IA na entrada, regra fixa no resto.** A IA entra só no termo que o dicionário não conhece e na pergunta sobre o carro. Lançamento, lembretes, cálculos e alertas são regras previsíveis.
8. **Nada gravado sem conferência.** Tudo o que a IA extrai aparece para o usuário confirmar.
9. **O app organiza e lembra; não substitui o manual.** Nenhuma recomendação técnica sobre qual produto usar.
10. **Fato conferido ou fato fora.** Intervalos e especificações só entram com fonte anotada.
11. **Mostrar a evidência, sem julgar.** O app não presume que o registro é verdadeiro nem falso: mostra quanta evidência ele tem.
12. **O que é do carro acompanha o carro; o que é da pessoa fica com a pessoa.**

## 5. Escopo da versão 1 e etapas

A versão 1 é construída em três etapas testáveis e um lançamento. Ao fim de cada etapa o trabalho para e aguarda validação humana.

| Etapa | Versão | O que entrega | Onde roda |
| --- | --- | --- | --- |
| 1. A gaveta | 0.1.0 | Conta, garagem, registros com fichas, upgrades, mapa elétrico, lembretes de manutenção e de documentos, conferência mensal, busca, uso sem sinal, dicionário com a baseline. | Web no Cloud Run e app Android instalado por arquivo. |
| 2. Lançamento inteligente | 0.2.0 | Dicionário automático, pergunta sobre o carro, checklist pré-expedição e revisão pós-viagem. | Igual à etapa 1. |
| 3. Gente em volta do carro | 0.3.0 | Confirmação da oficina por link, motoristas convidados, transferência, relatório de venda. | Igual à etapa 1. |
| Lançamento | 1.0.0 | iPhone, publicação no Google Play e na App Store, planos e cobrança, notificações das lojas, domínio próprio. | Lojas e diariodabruta.com.br. |

O levantamento da baseline do dicionário (seção 11) começa antes da etapa 1, porque as fichas dependem dele.

**Fora da versão 1**

- Base de dados por modelo de veículo (capacidades, fluidos e intervalos de fábrica).
- Validação oficial de nota fiscal pela chave de acesso.
- Lançamento por foto, voz ou texto livre lido por IA, e leitura do código de barras ou QR da nota (cortados em 01/12/2026, D-086). Todo lançamento é por formulário, item a item.
- Leitura do CRLV e transferência automática por prova de posse.
- Conta de oficina, lançamento feito pela oficina e lista pública de oficinas.
- Diário de expedições, rotas e GPS.
- Lista de bagagem e de camping. Isso é do Campinguim.
- Leitura de km por OBD.
- Controle de abastecimento e consumo.
- Chat livre com IA e recomendação de produto.
- Comunidade, feed e perfil público.
- Outros idiomas.

Os que têm caminho previsto estão na seção 23, com o que precisaria acontecer para entrarem. Os demais não têm plano.

## 6. Garagem e veículo (etapa 1)

O cadastro do veículo leva menos de um minuto e já devolve algo útil no primeiro dia.

**Jornada de teste**

Rafael cria a conta, cadastra a picape como "A Bruta", informa 84.200 km, marca os upgrades que já tem (lift de 2", pneus, tomada 12V na caçamba) e lança as duas últimas trocas de óleo de que se lembra, com data aproximada. O app mostra o que está perto de vencer e o que ele ainda não informou.

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| GAR-01 | O usuário cria conta com Google ou com e-mail. | Sem conta não há garagem. A conta pode ser excluída pelo próprio usuário (PRV-04). |
| GAR-02 | O veículo é identificado pela placa. | Campos obrigatórios: placa, marca, modelo, ano e km atual. Opcionais: motor, combustível, câmbio, foto e chassi. A placa não é única no sistema: cada conta cadastra o seu veículo, e duas contas só se ligam pela transferência (seção 15). Placa no padrão antigo e no Mercosul é tratada como a mesma. Veículo sem emplacamento é aceito sem placa. |
| GAR-03 | O usuário escolhe como o app chama o carro. | Opções: "A Bruta", "O Bruto" ou apelido livre. A escolha vale em todos os textos, lembretes e no checklist. Pode ser trocada a qualquer momento. |
| GAR-04 | Marca, modelo e ano são texto com sugestão, sem base técnica por trás. | Nenhuma regra do app muda conforme o modelo. |
| GAR-05 | O veículo nasce com a lista padrão de componentes. | A lista vem da baseline (seção 11). O usuário esconde o que não tem e adiciona o que falta, como um segundo diferencial traseiro. |
| GAR-06 | Primeiro uso: o usuário cadastra o que lembrar. | O app pergunta pelos upgrades instalados e pelas últimas trocas. Data e km podem ser marcados como estimados. Nada é obrigatório além de GAR-02. Campo essencial que o dono não sabe aceita "não sei" (REG-02), e o primeiro uso não gera lembrete de completar. |
| GAR-07 | O que não foi informado aparece como lacuna, sem bloquear. | Cada componente sem registro mostra "sem registro" e um atalho para informar. |
| GAR-08 | O app devolve valor no primeiro dia. | Com registros, a tela inicial mostra o próximo vencimento. Sem nenhum, mostra as 3 lacunas mais importantes e uma ação. |
| GAR-09 | A conta gratuita tem 1 veículo ativo. | Veículos adicionais são do plano pago (seção 16). Durante o desenvolvimento, sem limite. |
| GAR-10 | O veículo pode ser arquivado. | Arquivado, sai da tela inicial e para de gerar lembretes. O histórico continua consultável. Ao arquivar, o dono informa o motivo: vendido, roubado, perda total ou guardado. O veículo pode ser reativado se houver vaga no plano. Arquivado como vendido continua podendo ser solicitado (TRF-02). Com motivo roubado ou perda total, o app usa tom sério, sem a voz do carro. |

**Motoristas convidados (etapa 3)**

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| GAR-11 | O dono convida outras pessoas para o veículo. | Convite por link de uso único, válido por 7 dias. O convidado precisa de conta, e o dono vê quem entrou. |
| GAR-12 | Há dois papéis: dono e convidado. | O convidado lança, consulta e recebe lembretes. Só o dono edita o veículo, convida, remove, transfere, arquiva e exclui. O convidado não vê valores pagos nem notas fiscais, edita só os próprios registros, e os lançamentos inteligentes dele usam a cota do dono. Ele pode escrever observação nos próprios registros, visível a ele e ao dono, e pode adiar lembrete, marcar item do checklist e confirmar o km. |
| GAR-13 | Cada registro mostra quem lançou. | Nome do autor visível no registro. |
| GAR-14 | Convidar é recurso do plano pago do dono. | O convidado não precisa de plano pago para participar. |

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| GAR-15 | Os registros pertencem ao veículo. | Convidado que sai, é removido ou exclui a conta deixa os registros no carro, com o autor como "ex-motorista". Ele é avisado ao ser removido. Lançamentos que ele fez sem sinal antes da remoção ainda entram por até 7 dias, marcados. |
| GAR-16 | Participar do carro de outra pessoa não ocupa vaga. | O veículo em que alguém é convidado não conta no limite de veículos dele. |
| GAR-17 | A conta tem recuperação e troca de e-mail. | Recuperação de senha por e-mail, troca de e-mail com confirmação nos dois endereços e encerramento de sessão em aparelho perdido. Google e e-mail do mesmo endereço são a mesma conta. |

## 7. Registros e fichas (etapa 1)

Cada registro usa uma ficha, e cada ficha tem poucos campos essenciais que o app não deixa em branco. É o que diferencia a gaveta de um bloco de notas.

**Jornada de teste**

Rafael troca o óleo do diferencial traseiro. Digita "óleo diferencial", o app sugere o item, abre a ficha de fluido e pede marca, viscosidade e especificação. Ele não sabe a especificação de cabeça, salva como incompleto com a foto do rótulo e completa à noite.

**Campos comuns a todo registro**

Natureza (instalação, troca, inspeção, reparo ou remoção), data, km, item, local ou componente, quem fez (o dono, uma oficina ou outra pessoa), observação, fotos e nota fiscal. Valor pago é opcional e privado.

**Os sete tipos de ficha**

| Tipo | Serve para | Campos essenciais | Opcionais |
| --- | --- | --- | --- |
| Fluido | Óleos, fluido de freio, arrefecimento, graxa. | Componente, marca, viscosidade ou tipo, especificação. | Linha do produto, volume, se trocou filtro. |
| Peça de desgaste | Filtros, pastilhas, correias, velas, bateria, rolamentos. | Componente, marca, modelo ou código da peça. | Posição, garantia até, capacidade (bateria). |
| Pneu | Troca, rodízio e reparo de pneus. | Medida completa, marca, modelo, tipo de uso (AT, MT, HT), quantidade. | Data de fabricação, posição, se inclui estepe. |
| Suspensão | Lift, molas, amortecedores, buchas, barras. | O que foi feito, marca, e altura quando for lift. | Tipo de lift, peças trocadas, altura medida antes e depois. |
| Elétrico | Tomadas, faróis, rádio, bateria auxiliar, inversor. | Local, origem da energia, fusível (amperagem e onde fica), ligação direta ou pós-chave. | Marca e modelo, bitola do fio. |
| Acessório | Guincho, snorkel, proteções, bagageiro, geladeira, barraca de teto. | Local, marca, modelo. | Capacidade, especificação, peso, garantia, validade e ligação elétrica (origem e fusível). |
| Serviço | Alinhamento, revisão, reparo, diagnóstico e o que não couber nos outros. | Descrição do que foi feito, componente. | Peças usadas. |

A lista fechada de campos por tipo é entrega da baseline (seção 11) e pode ajustar esta tabela.

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| REG-01 | O usuário começa digitando o item, e o app propõe a ficha. | Com a baseline carregada, a sugestão aparece sem internet e sem IA. |
| REG-02 | Campo essencial vazio impede o registro de ficar completo. | O app pergunta o que falta, um campo por vez, com opções para tocar. Todo campo essencial aceita "não sei", que fecha o registro com a marca "não informado" e não volta a ser cobrado. |
| REG-03 | Existe "completar depois". | O registro é salvo como incompleto, aparece numa lista própria e gera um único lembrete em 24 horas, exceto no primeiro uso. Lembretes de manutenção já contam a partir dele. |
| REG-04 | Existe "repetir o último". | Para o mesmo item e componente, o app oferece os dados do registro anterior em um toque. |
| REG-05 | Marcas e produtos têm autocompletar. | As sugestões vêm do dicionário. Texto livre é sempre aceito. |
| REG-06 | Volume e outros dados que dependem do modelo são opcionais. | Nenhuma ficha exige capacidade em litros. |
| REG-07 | O app confere o que é universal. | Avisa, sem bloquear: km menor que o do registro anterior, data futura, registro igual ao último. |
| REG-08 | Data e km podem ser marcados como estimados. | O registro mostra a marcação e ela aparece no relatório. |
| REG-09 | Todo registro guarda a data em que foi criado e as edições feitas. | A data de criação não pode ser alterada. Toda edição fica no histórico do registro. Registro editado mais de 24 horas depois de criado mostra "editado". |
| REG-10 | O usuário cria tipos de item próprios. | Um item novo usa uma das sete fichas. Na etapa 1 ele fica só na garagem do usuário. |
| REG-11 | A busca encontra qualquer registro. | Busca por item, marca, componente, oficina e texto da observação, sem internet. |
| REG-12 | O histórico é visto por linha do tempo e por componente. | Em cada componente: último registro, próximo vencimento e o histórico completo. |
| REG-13 | Registro pode ser excluído pelo autor ou pelo dono. | A exclusão pede confirmação e fica anotada no histórico de edições do veículo, sem o conteúdo. O registro vai para uma lixeira por 30 dias, de onde pode ser restaurado. |

**Natureza, visita e extras**

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| REG-14 | A natureza define o que o registro faz. | Instalação e remoção atualizam a lista de upgrades. Instalação, troca e reparo iniciam ou zeram o lembrete do item. Inspeção registra a conferência sem zerar a troca e pede só os campos comuns. |
| REG-15 | Registros da mesma ida à oficina formam uma visita. | Uma nota com vários itens gera uma visita com um registro por item, com a mesma data, km, oficina e nota. A visita é confirmada pela oficina com um link só (OFI-01). |
| REG-16 | Um registro pode pedir retorno. | Campo opcional "conferir de novo em", por km ou por dias. Gera lembrete próprio, como "reapertar em 500 km". |
| REG-17 | Garantia de peça vira lembrete. | Data de fim da garantia informada gera aviso 30 dias antes. |
| REG-18 | O dono vê quanto gastou. | Total por ano e por componente, a partir dos valores informados. Privado: nunca em relatório, transferência ou visão do convidado. |
| REG-19 | Serviços simples não pedem ficha completa. | Itens que o dicionário marca como serviço simples, como rodízio de pneus e reaperto, usam só os campos comuns. |
| REG-20 | Conflito entre aparelhos não apaga nada. | Edições no mesmo registro feitas sem sinal em dois aparelhos: vale, por campo, a que chegou por último ao servidor, e a outra fica no histórico do registro. O relógio do aparelho não decide. Exclusão contra edição: o registro vai à lixeira com a edição preservada. |

## 8. Lembretes e quilometragem (etapa 1)

O lembrete certo, na hora certa, é o que fixa o app. Poucos e certeiros: aviso demais vira ruído.

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| LEM-01 | Cada item de manutenção tem intervalo por km, por tempo, ou pelos dois. | Vale o que vencer primeiro. |
| LEM-02 | O intervalo inicial é uma sugestão genérica da baseline. | A tela mostra a origem ("sugestão geral") e o aviso de que o manual do veículo manda. Item sem sugestão com fonte nasce sem intervalo, e o app pede ao usuário. |
| LEM-03 | O usuário ajusta qualquer intervalo. | O ajuste vale para aquele veículo e fica marcado como "definido por você". |
| LEM-04 | Existe modo de uso severo por veículo. | Ligado, os intervalos por km e por tempo são reduzidos por um fator, ajustável por veículo. O fator inicial vem da baseline, com fonte. |
| LEM-05 | O app estima o km atual pelo ritmo de uso. | A estimativa usa os km dos registros anteriores. A tela sempre diz quando o número é estimado. |
| LEM-06 | O app pede o km real só quando precisa. | Pede confirmação quando a estimativa está a menos de 15% do intervalo de um vencimento e a última leitura real tem mais de 30 dias. Nunca mais de um pedido por semana. |
| LEM-07 | Todo registro atualiza o km. | A leitura real é a do registro com a data de serviço mais recente e km não estimado. Registro retroativo ou estimado nunca rebaixa o km atual. |
| LEM-08 | O aviso tem três momentos. | "Vence em breve" (por km, faltando 10% do intervalo; por tempo, faltando 30 dias ou 10% do intervalo, o que for menor), "vencido" e um reforço único 30 dias depois. Daí em diante o item fica só na tela inicial. |
| LEM-09 | Avisos do mesmo veículo são agrupados. | No máximo uma notificação por veículo por dia. |
| LEM-10 | O lembrete fala na voz do carro. | Exemplo: "Faz 38 mil km que ninguém olha meu diferencial traseiro." Usa o apelido escolhido (GAR-03). |
| LEM-11 | O usuário cria lembretes próprios. | Por data ou por km, ligados a um item ou soltos. Exemplo: "revisar conexões da tomada da caçamba todo ano". |
| LEM-12 | Upgrades e acessórios não geram lembrete por padrão. | Só geram se a baseline definir inspeção periódica com fonte, ou se o usuário criar. |
| LEM-13 | Lembrete pode ser adiado ou silenciado. | Adiar por km ou por dias. Silenciar um item não apaga o histórico. |
| LEM-14 | A tela inicial responde "o que vence nos próximos X km". | Lista ordenada pelo que vence primeiro, com X escolhido pelo usuário. |

**Documentos, validade e conferência mensal**

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| LEM-15 | Documentos do veículo têm lembrete. | Modelos prontos para licenciamento, IPVA, seguro e CNH. O usuário informa só a data de vencimento. Nenhum documento é guardado nem consultado em órgão público. |
| LEM-16 | Itens com validade avisam antes de vencer. | Extintor, kit de primeiros socorros, cintas e outros itens que o dicionário marca com validade ou inspeção periódica. A data vem do registro do item. |
| LEM-17 | Existe uma conferência mensal de 1 minuto. | Uma vez por mês o app pede km, nível de óleo e estado dos pneus, em três toques. Opcional, pode ser desligada. Atualiza o km real e cria um registro de inspeção. |
| LEM-18 | Componente sem registro não gera aviso. | Aparece como lacuna na tela inicial e no checklist, sem notificação. |
| LEM-19 | Os números desta seção são premissas. | Percentuais e prazos ficam em configuração e são revistos com os dados do teste fechado. |

**Como o aviso chega em cada fase**

- **Durante o desenvolvimento:** notificação local no app Android e e-mail; na web, aviso ao abrir.
- **A partir da 1.0.0:** notificação pelos serviços das lojas nos dois sistemas. O e-mail continua como opção, para a web e para quem não aceitou notificações.

## 9. Lançamento inteligente (etapa 2)

Desde 01/12/2026 (D-086), todo lançamento é por formulário, item a item (seção 7). A foto da nota ou do serviço continua entrando como anexo, sem leitura (seção 14). A IA fica em dois pontos: o termo que o dicionário não conhece (seção 10) e a pergunta sobre o carro. A gaveta em si continua sendo software previsível.

**Jornada de teste**

A jornada da Carla (foto da nota e voz) saiu com o corte da IA no lançamento (D-086). A jornada desta seção é pendência do responsável (D-090).

**Onde a IA entra**

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| IA-01 | Cortado em 01/12/2026 (D-086). | |
| IA-02 | Cortado em 01/12/2026 (D-085, D-086). | |
| IA-03 | Cortado em 01/12/2026 (D-086). | |
| IA-04 | Cortado em 01/12/2026 (D-086). | |
| IA-05 | Cortado em 01/12/2026 (D-086). | |
| IA-06 | Cortado em 01/12/2026 (D-086). O formulário pede o essencial que falta (REG-02). | |
| IA-07 | Cortado em 01/12/2026 (D-086). Sem leitura de foto, voz ou texto livre, não há tela de revisão; o registro só nasce quando o usuário salva o formulário. | |
| IA-08 | Pergunta livre sobre o próprio carro. | "Quando troquei o óleo do diferencial?" e "qual o fusível da tomada da caçamba?" respondem com base só nos registros daquele veículo, com link para o registro. Sem registro que responda, diz "não tenho isso anotado". Precisa de internet. |
| IA-09 | Item desconhecido ganha ficha proposta. | A IA escolhe uma das sete fichas; os campos são os da ficha, que são fechados. Segue o funil do dicionário (seção 10). |

**Onde a IA não entra**

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| IA-10 | Lembretes, cálculo de km e checklist não usam IA em tempo de uso. | São regras fixas, testadas com casos de teste. |
| IA-11 | A IA não recomenda produto nem especificação. | Perguntas como "qual óleo devo usar?" recebem a resposta de que o manual do veículo manda, mais o que já foi usado naquele carro. |
| IA-12 | A IA só responde sobre o veículo do usuário. | Assunto fora do carro recebe recusa curta. Não existe chat aberto. |

**Custo sob controle**

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| IA-13 | O que código comum resolve não vai para a IA. | Busca e filtros são locais. O termo que já está no dicionário não chama a IA. |
| IA-14 | Cortado em 01/12/2026 (D-086). | |
| IA-15 | Cortado em 01/12/2026 (D-086). O modelo maior só servia à leitura do lançamento; no funil, certeza baixa vira pergunta ao usuário (seção 10). | |
| IA-16 | O plano gratuito tem cota mensal de uso da IA. | Texto digitado conta 1 envio só quando precisar da IA: o termo novo que chega ao juiz do funil (seção 10). Termo que já está no dicionário não conta. Chamada que falha não conta. Perguntas livres (IA-08) têm cota própria. Cota inicial de 10 envios por mês (premissa, a revisar com a simulação de custo). O plano pago tem um teto de uso justo. Valores em configuração. A cota foi pensada para o lançamento por IA, cortado em 01/12/2026: quanto ela vale e se o funil continua contando nela é pendência do responsável (D-090). |
| IA-17 | Cortado em 01/12/2026 (D-086). O termo novo sem sinal segue DIC-18. | |
| IA-18 | Cada chamada à IA é medida. | Custo por chamada e por usuário ativo disponível em painel interno. |

**Casos difíceis**

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| IA-19 | Cortado em 01/12/2026 (D-086). | |
| IA-20 | Cortado em 01/12/2026 (D-086). | |
| IA-21 | Cortado em 01/12/2026 (D-086). | |
| IA-22 | Cortado em 01/12/2026 (D-086). | |
| IA-23 | Cortado em 01/12/2026 (D-086). | |
| IA-24 | Cortado em 01/12/2026 (D-086). A visita é agrupada à mão (REG-15). | |

## 10. Dicionário automático (etapas 1 e 2)

O dicionário é o que permite reconhecer "acendedor 12v" sem IA, e é o ativo mais difícil de copiar. Ele nasce com a baseline (seção 11) e cresce sozinho com o uso, sem aprovação humana.

**O que ele contém**

- Tipos de ficha e seus campos.
- Itens, cada um ligado a um tipo de ficha.
- Sinônimos: nomes populares, gírias, abreviações e erros comuns de grafia.
- Componentes e locais do carro.
- Marcas e produtos, como entidades separadas.
- Inspeção pré-viagem e terrenos que afetam cada item (seção 13).

**O funil de entrada de um termo novo**

1. **Normalização por código:** acento, maiúscula, espaço, plural e unidades ("12 v" vira "12V", "75w90" vira "75W-90").
2. **Busca exata** em itens e sinônimos. Achou um só, usa e encerra. Termo ambíguo, que leva a mais de um item, vira pergunta ao usuário.
3. **Busca por semelhança,** por grafia e por significado, que traz os candidatos mais próximos.
4. **IA como juiz,** com uma de quatro saídas: é sinônimo, é variação de um item, é item novo, ou não é item.
5. **Nível de certeza:** com certeza alta, a decisão vale na garagem daquele usuário e vira candidata à base comum (DIC-03). Com certeza baixa, o app pergunta ao usuário entre os candidatos.

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| DIC-01 | Nenhuma inclusão depende de aprovação humana. | Não existe fila de moderação. O responsável acompanha números e pode reverter (DIC-14). |
| DIC-02 | Item novo nasce privado. | Visível só para quem criou, funcionando normalmente para ele. |
| DIC-03 | Item privado vira comum por consenso. | Promoção automática quando 3 contas independentes chegam ao mesmo item. Independente significa: conta com 14 dias ou mais, 3 registros ou mais, aparelho distinto e sem vínculo de convite entre elas. Números em configuração. |
| DIC-04 | Nunca apagar, só apontar. | Unir dois itens transforma um em sinônimo do outro. Os registros dos usuários ficam intactos e a união pode ser desfeita. |
| DIC-05 | Registros guardam o código do item, não o texto. | Renomear ou unir um item não altera nenhum registro. |
| DIC-06 | Os tipos de ficha são fechados. | A IA cria itens, sinônimos, marcas e produtos. Tipo de ficha novo só por mudança neste PRD. |
| DIC-07 | Marca e produto são entidades separadas. | "Motul" é uma marca; "Gear 300 75W-90" é um produto dela. |
| DIC-08 | Dado pessoal nunca entra na base comum. | O funil descarta nomes de pessoas, placas, telefones, endereços e texto de observação. Só o item genérico é candidato. |
| DIC-09 | Correção do usuário é sinal. | Quando usuários trocam com frequência a sugestão A por B, a ligação é refeita na faxina. |
| DIC-10 | Existe uma faxina periódica automática. | Semanal, em lote: une pares muito parecidos que escaparam, rebaixa itens promovidos pelo uso que ficaram pouco usados ou muito corrigidos (itens da baseline nunca são rebaixados), e registra o que fez. |
| DIC-11 | Toda decisão do funil fica registrada. | Termo, candidatos, saída, certeza e modelo usado, para auditoria e para desfazer. |
| DIC-12 | O dicionário comum chega ao aparelho. | O app baixa a versão atual e as atualizações, para reconhecer termos sem internet. |
| DIC-13 | Painel de saúde da base. | Itens criados, promovidos, unidos e rebaixados por semana, taxa de correção e parcela de lançamentos resolvidos sem IA. |

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| DIC-14 | O responsável pode reverter. | Um botão no painel desfaz uma promoção, uma união ou um sinônimo e bloqueia o termo. Reverter não é aprovar: nada espera por ele. |
| DIC-15 | Existe uma lista de bloqueio. | Palavrões, propaganda, telefones e termos ofensivos nunca são promovidos. A lista nasce com a baseline. |
| DIC-16 | Item novo ganha só inspeção genérica. | Item criado pelo funil recebe a inspeção padrão da sua ficha, como "conferir fixação e funcionamento". Intervalo e inspeção específica só entram com fonte e, em tema de segurança, com aprovação do responsável (BAS-08). |
| DIC-17 | Marca digitada como item é entendida. | "Troquei o" seguido de uma marca leva à pergunta de qual item daquela marca. |
| DIC-18 | Termo novo sem sinal não trava o registro. | O registro guarda o texto digitado como item provisório e passa pelo funil quando a conexão volta. |
| DIC-19 | O dicionário guarda regras simples de coerência. | Perguntas do tipo "pneu maior sem lift registrado" (UPG-11) são conteúdo da baseline, não criadas pelo funil. |

**Limite honesto**

Nenhum sistema automático acerta tudo. Vai existir alguma duplicata e alguma união errada. O desenho garante que o erro é pequeno, não destrói dados e se corrige com o uso.

## 11. Levantamento da baseline do dicionário

A baseline é uma entrega do projeto, feita por agentes de IA antes da etapa 1, e precisa ser completíssima: é ela que faz o app parecer inteligente no primeiro dia e reduz o custo de IA dali em diante.

**O que levantar**

| Bloco | Conteúdo | Mínimo |
| --- | --- | --- |
| Fichas | Os sete tipos, com campos essenciais e opcionais, tipo de cada campo e opções de toque. | 7 tipos fechados. |
| Componentes | Lista padrão que serve a qualquer 4x4, com o que é opcional. | 15 componentes. |
| Itens | Tudo o que se troca, instala, revisa ou conserta num 4x4, ligado a ficha e componente. | 400 itens. |
| Sinônimos | Nomes populares, gírias de jipeiro, abreviações e erros comuns de grafia. | 4 por item, em média. |
| Locais | Caçamba, cofre do motor, painel, eixos, teto, para-choques e outros. | 30 locais. |
| Marcas | Marcas vendidas no Brasil, por categoria. | 150 marcas. |
| Produtos | Só as linhas principais de cada marca, com especificações. | 300 produtos. |
| Intervalos | Intervalo genérico por item de manutenção, por km e por tempo, e o fator de uso severo. | Todo item de manutenção tem intervalo com fonte, ou fica vazio. |
| Inspeções | O que conferir antes da viagem em cada item instalado. | Todo item da ficha de acessório, elétrico e suspensão. |
| Terrenos | O que cada terreno afeta e que revisão dispara na volta. | Água, lama, areia, serra, pedra, poeira e asfalto longo. |

Blocos acrescentados na revisão de fluxos:

| Bloco | Conteúdo | Mínimo |
| --- | --- | --- |
| Ocorrências | O que pode acontecer na viagem e que inspeção cada ocorrência dispara na volta. | Travessia de água, lama pesada, areia, impacto por baixo e superaquecimento, ligadas aos terrenos. |
| Documentos | Modelos de lembrete de documento do veículo e do condutor. | Licenciamento, IPVA, seguro e CNH. |
| Itens com validade | Itens de recuperação e segurança com validade ou inspeção periódica. | Extintor, primeiros socorros, cintas, manilhas e macaco. |
| Serviços simples | Itens que usam só os campos comuns. | Rodízio de pneus, calibragem, reaperto e lavagem técnica. |
| Coerência | Regras simples de pergunta entre upgrades. | 20 regras. |
| Bloqueio | Termos que nunca são promovidos à base comum. | Lista inicial. |
| Inspeção padrão por ficha | A inspeção genérica que um item novo recebe. | Uma por tipo de ficha. |

Os mínimos são premissas iniciais e valem como piso, não como meta.

**Regras do levantamento**

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| BAS-01 | Cobertura por varredura. | O levantamento percorre o veículo sistema por sistema (motor, transmissão, eixos, suspensão, direção, freios, rodas, elétrica, arrefecimento, combustível, admissão, escape, carroceria, interior, recuperação, camping embarcado). Cada sistema tem um relatório do que foi coberto. |
| BAS-02 | Fato conferido ou fato fora. | Intervalos, especificações e fatores têm a fonte anotada. A fonte pode ser uma faixa típica publicada por fabricantes de componentes e de lubrificantes, ou comum a manuais de vários veículos, registrada como faixa geral. Sem fonte, o campo fica vazio. Nada é inventado. |
| BAS-03 | Independente de modelo. | Nenhuma capacidade em litros, torque ou dado de fábrica de um veículo específico. |
| BAS-04 | Sem marcas como regra técnica. | Marcas e produtos entram como opções de preenchimento. A baseline não recomenda nem classifica. |
| BAS-05 | Formato pronto para o banco. | Arquivos estruturados, com códigos fixos, no esquema definido na spec. |
| BAS-06 | Sem duplicata na origem. | Um script de normalização, com as regras do passo 1 do funil, roda sobre a baseline antes da entrega: nenhum par de itens ou sinônimos idênticos depois da normalização. |
| BAS-07 | Português do Brasil, como o público fala. | Os sinônimos incluem termos de fóruns, grupos e comentários do nicho. |
| BAS-08 | Temas de segurança têm aprovação humana. | Inspeções e intervalos de freios, direção, pneus, cintas e guincho são revisados pelo responsável antes de entrar. |
| BAS-09 | Revisão única por amostragem. | O responsável revisa uma amostra de cada bloco uma vez, antes da etapa 1. Depois disso, o crescimento é automático. |
| BAS-10 | A baseline é versionada com o código. | Cada versão do app aponta para a versão da baseline que a originou. |

**Teste de cobertura**

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| BAS-11 | Existe uma lista de 200 lançamentos reais de teste. | Frases como "troquei o óleo do diferencial" e "instalei acendedor na caçamba", escritas como o público escreve. Parte vem do responsável e dos comentários do perfil dele. Quem monta a lista não é o agente que montou a baseline. |
| BAS-12 | A baseline reconhece a lista sem IA. | O termo principal de cada frase, digitado no campo de item, traz o item correto entre as 3 primeiras sugestões em pelo menos 90% dos casos, só com normalização e busca. |
| BAS-13 | O que falhar no teste volta para o levantamento. | O teste é repetido até passar. As frases que falharam ficam como casos de teste permanentes. Das 200 frases, 50 ficam reservadas e nunca são usadas no ajuste; nelas a exigência é de 85%. |

## 12. Upgrades, ficha do carro e mapa elétrico (etapa 1)

O app mantém uma fotografia atual do veículo, montada sozinha a partir dos registros: o que está instalado, com que medida, e como foi ligado.

**Jornada de teste**

Rafael instala uma tomada 12V na caçamba. Registra na ficha de elétrico: local caçamba lateral esquerda, energia direto da bateria, fusível de 15 A ao lado da bateria, ligação direta, com três fotos. Meses depois, na trilha, a tomada para. Ele abre o mapa elétrico, sem sinal, e acha o fusível.

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| UPG-01 | Todo item instalado aparece na lista de upgrades. | Registros de natureza instalação (REG-14) entram na lista automaticamente. |
| UPG-02 | Upgrade pode ser removido ou substituído. | Remoção tem data e km. O item sai da ficha atual e continua no histórico. Na substituição, o item novo fica ligado ao antigo. |
| UPG-03 | A ficha do carro mostra o estado atual. | Altura de lift, medida dos pneus, relação de diferencial e bloqueios quando informados, acessórios instalados e o último fluido usado em cada componente. Relação de diferencial e bloqueio entram pela ficha de acessório, no campo de especificação. |
| UPG-04 | A ficha só mostra o que foi informado. | Campo sem dado não aparece. Nada é deduzido do modelo do veículo. |
| UPG-05 | O app soma o peso adicionado. | Soma dos pesos informados nos acessórios. Não compara com a capacidade do veículo, que o app não conhece. |
| UPG-06 | Existe um mapa elétrico. | Lista de tudo o que foi adicionado à elétrica, com local, origem da energia, fusível, tipo de ligação e fotos. Inclui acessórios com ligação elétrica informada, como guincho e geladeira. |
| UPG-07 | O mapa elétrico funciona sem sinal. | Dados e fotos em tamanho reduzido ficam no aparelho. |
| UPG-08 | Fotos são parte do registro do upgrade. | O app sugere foto do item instalado, do caminho do fio e do fusível, sem obrigar. |
| UPG-09 | Cada upgrade pode ter garantia e manual. | Data de fim da garantia gera lembrete opcional. PDF ou foto do manual pode ser anexado. |
| UPG-10 | A ficha do carro pode ser exportada. | PDF com a ficha, a lista de upgrades e o mapa elétrico. Recurso do plano pago. |
| UPG-11 | Coerência entre upgrades é pergunta, não bloqueio. | Regras simples vindas do dicionário, como "pneu maior que o anterior sem lift registrado", viram uma pergunta ao usuário. |

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| UPG-12 | Existe um cartão de calibragem. | O dono anota as pressões que usa por terreno (asfalto, terra, areia, pedra e lama), na dianteira e na traseira. São valores dele: o app não sugere pressão. Disponível sem sinal e dentro do checklist. |

## 13. Checklist pré-expedição e revisão pós-viagem (etapa 2)

O checklist nasce dos dados daquele carro, e não de uma lista genérica por modelo: o que vence durante a viagem, o que o carro tem instalado e o terreno que ele vai enfrentar.

**Jornada de teste**

Rafael vai fazer 1.800 km em 6 dias, com lama e travessia de água. O app avisa que o óleo do motor vence em 600 km, lembra de conferir o cabo do guincho e os respiros dos diferenciais, e aponta que não há registro do óleo da caixa de transferência. Na volta, pergunta o que aconteceu e cria as revisões.

**O que o usuário informa**

Distância total, duração em dias e os terrenos previstos: água, lama, areia, serra, pedra, poeira e asfalto longo.

**Os cinco blocos do checklist**

| Bloco | De onde vem | Exemplo |
| --- | --- | --- |
| Vence durante a viagem | Km atual mais a distância, contra os lembretes por km. | "Óleo do motor vence em 600 km; a viagem tem 1.800. Troque antes." |
| Vence por tempo | Lembretes por data que caem até o fim da viagem, e peças com idade informada. | "Fluido de freio vence no mês que vem." |
| Pelo que o carro tem | Inspeção pré-viagem de cada upgrade instalado, vinda do dicionário. | Guincho: cabo e controle. Lift: reaperto. Tomada da caçamba: testar. |
| Pelo terreno | Inspeções de cada terreno marcado, vindas do dicionário. | Água: respiros dos diferenciais. Areia: filtro de ar e pressão dos pneus. |
| Lacunas | Componentes sem registro que importam para a viagem. | "Sem registro do óleo da transferência. Você sabe quando foi?" |

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| CHK-01 | O checklist é gerado por regra fixa, sem IA em tempo de uso. | Mesma entrada, mesmo resultado. Funciona sem sinal. |
| CHK-02 | Só aparece o que se aplica àquele carro. | Inspeção de guincho só se houver guincho registrado e não removido. |
| CHK-03 | Cada item pode ser marcado como feito. | Marcar um item de manutenção oferece criar o registro correspondente. Marcar uma inspeção cria um registro leve, de natureza inspeção. |
| CHK-04 | O checklist cobre o veículo, não a bagagem. | Nenhum item de camping, comida ou roupa. Ferramentas e itens de recuperação só entram se registrados como acessório do carro. |
| CHK-05 | Itens de segurança vêm primeiro. | Freios, direção, pneus e fixações no topo de cada bloco. |
| CHK-06 | O plano gratuito vê o resumo. | Mostra a contagem por bloco e todos os itens do bloco "vence durante a viagem". Os itens de segurança de todos os blocos também aparecem. O detalhe dos demais é do plano pago ou do passe de expedição (seção 16). |
| CHK-07 | Uma viagem fica salva. | Com datas, distância, terrenos e o checklist marcado. Não há rota, mapa nem diário. A viagem pode ser editada ou cancelada; o checklist é refeito mantendo o que já foi marcado. O cartão de calibragem (UPG-12) fica à mão. |
| CHK-08 | Na volta, o app pergunta o que aconteceu. | Opções de toque: travessia de água, lama pesada, areia, impacto por baixo, superaquecimento, nada disso. Mais o km de chegada. A lista de ocorrências vem do dicionário. O app pergunta no dia seguinte ao fim previsto e mais uma vez depois de 3 dias; sem resposta, encerra a viagem sem revisões. |
| CHK-09 | A resposta gera revisões pós-viagem. | Cada ocorrência cria as inspeções definidas no dicionário, como "checar óleo dos diferenciais" depois de água, com prazo curto. São lembretes de inspeção: concluir um deles cria um registro de inspeção. |
| CHK-10 | Ocorrência severa pode antecipar lembretes. | Só quando o dicionário define, com fonte. O usuário vê o que mudou e pode desfazer. |
| CHK-11 | O checklist fala na voz do carro. | Exemplo: "Antes de me levar para a lama, confere isso aqui." |

## 14. Evidência e oficina (etapas 1 e 3)

O app não presume que o registro é verdadeiro nem falso: mostra quanta evidência ele tem. São três níveis na versão 1.

| Nível | Quando | Etapa |
| --- | --- | --- |
| Declarado | Só o usuário informou. | 1 |
| Com evidência | Tem foto do serviço, da peça, do hodômetro ou da nota fiscal. | 1 |
| Confirmado pela oficina | A oficina confirmou pelo link. | 3 |

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| EVD-01 | Todo registro mostra o seu nível. | Selo discreto no registro e no relatório. |
| EVD-02 | Serviço feito pelo dono chega ao nível "com evidência". | Nota da peça ou foto do serviço bastam. O perfil de quem faz em casa não é penalizado. |
| EVD-03 | Foto tirada pela câmera do app é marcada como tal. | Guarda data e hora da captura. Foto vinda da galeria é aceita e marcada como "da galeria". Localização não é guardada. |
| EVD-04 | O app incentiva a foto do hodômetro em cada serviço. | Sugestão em um toque, nunca obrigatória. |
| EVD-05 | A nota fiscal é guardada como foto ou PDF. | Na versão 1 não há consulta oficial pela chave, e a chave de acesso não é lida nem guardada (D-086). |
| EVD-06 | Cortado em 01/12/2026 (D-086). | |
| EVD-07 | Data de criação e edições são visíveis. | Vale REG-09. O relatório mostra quando cada registro foi criado. |

**Confirmação da oficina (etapa 3)**

A oficina confirma um serviço com um toque, sem conta e sem baixar nada. Em troca, o app devolve o cliente quando a próxima revisão vencer.

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| OFI-01 | O dono envia um link de confirmação. | Gerado a partir da visita (REG-15) ou de um registro avulso, e compartilhado pelo WhatsApp. Vale por 30 dias e é de uso único. |
| OFI-02 | A oficina abre o link no navegador. | Vê os itens da visita, data, km e veículo (marca, modelo e placa). Não vê valores, outros registros nem dados do dono além do primeiro nome. |
| OFI-03 | A oficina confirma ou diz que não reconhece. | Para confirmar, informa nome da oficina e telefone. CNPJ é opcional. A página avisa que o nome e o telefone aparecerão no histórico e no relatório do veículo. Se a oficina não reconhece, o registro fica como está, só o dono vê a resposta, e o link se encerra. |
| OFI-04 | A oficina não edita nem apaga registro. | Pode deixar uma observação curta, que aparece no registro como dela. |
| OFI-05 | Confirmado, o registro sobe de nível. | Selo "confirmado pela oficina", com nome e data. Editar item, data, km ou campo essencial depois derruba o selo; anexar foto ou observação não. |
| OFI-06 | As oficinas usadas ficam na gaveta. | Lista com nome, telefone e o que cada uma fez no carro. O telefone identifica a oficina, mesmo com o nome escrito de formas diferentes. |
| OFI-07 | O lembrete devolve o cliente. | Ao vencer um item, o app mostra a oficina que fez o último serviço, com botão de WhatsApp. |
| OFI-08 | Contato do cliente só passa à oficina com permissão. | A oficina não recebe telefone nem e-mail do dono pelo app. |
| OFI-09 | Selo e destaque não se compram. | Nenhuma oficina paga para confirmar, aparecer ou ter selo. |
| OFI-10 | Existe um material de apresentação para a oficina. | Imagem e texto curto: "você confirma com um toque; quando a revisão vencer, o app manda o cliente de volta". Feito pela Cinema. |

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| OFI-11 | Confirmação feita no aparelho do dono é marcada. | Se o link é aberto na mesma sessão, conta ou aparelho que o gerou, a confirmação fica como "confirmado pelo próprio usuário" e não sobe de nível. |
| OFI-12 | O relatório mostra quem confirmou. | Nome e telefone da oficina aparecem ao lado do selo, para o comprador poder ligar. |
| OFI-13 | Código por SMS ou WhatsApp fica para depois. | Não entra na versão 1, por custo e atrito. Ver seção 23. |

**Limite honesto**

Nenhum nível prova que o serviço foi bem feito. Prova que ele aconteceu, quando, e quem disse isso. O relatório deixa isso claro.

## 15. Transferência e relatório de venda (etapa 3)

A transferência é um extra, simples e opcional: o dono envia, ou o novo dono pede e o antigo libera por e-mail. Não há leitura de documento nem transferência automática na versão 1.

**Jornada de teste**

Marcos vende o jipe e esquece de transferir. Três meses depois, Juliana instala o app e cadastra a placa. O app avisa que existe histórico e ela solicita. Enquanto Marcos não responde, ela usa o app normalmente. Quando ele libera, os dois históricos se juntam em ordem de data.

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| TRF-01 | O dono transfere pelo app. | Informa o e-mail do novo dono, a data e o km da venda. O novo dono recebe um convite e aceita. O convite vale 14 dias e pode ser cancelado antes do aceite. Só a conta com o e-mail convidado aceita; o dono pode reenviar para outro e-mail. A transferência enviada também pode ser desfeita em até 7 dias. |
| TRF-02 | O novo dono pode solicitar. | Ao cadastrar qualquer placa, o app oferece "solicitar o histórico". A resposta é cega: "se houver histórico desta placa, o dono será avisado". Vale para veículo ativo ou arquivado como vendido. Havendo mais de um cadastro com registros para a placa, todos os donos são avisados, e o solicitante vê um resumo (modelo, ano, quantidade e período dos registros) antes de juntar. Histórico já transferido não pode ser liberado a uma segunda pessoa. Nenhum dado é mostrado antes da liberação. |
| TRF-03 | O antigo dono libera por e-mail. | O e-mail avisa do pedido, com placa, modelo e o primeiro nome do solicitante, e leva a uma tela com login. Lá o dono confirma que vendeu o veículo, informa data e km da venda, vê a prévia do que vai (TRF-09) e libera ou recusa. Nenhum botão do e-mail libera sozinho. |
| TRF-04 | Sem resposta, nada trava. | O novo dono começa um histórico próprio para a mesma placa. |
| TRF-05 | O pedido não expira. | Fica pendente até ser liberado, recusado ou cancelado. O antigo dono recebe um lembrete único depois de 30 dias. Recusado, o solicitante é avisado e não pode pedir de novo à mesma conta. O dono pode bloquear e denunciar um pedido, e pode cancelar uma liberação enquanto o comprador não aceitou. Enquanto o pedido estiver aberto, o app procura de novo todo dia por um histórico daquela placa, e o pedido encontra o histórico quando o vendedor cadastrar o veículo. |
| TRF-06 | Liberado depois, os históricos se juntam. | Registros dos dois períodos em ordem de data. Os herdados aparecem como "dono anterior", sem nome. Só passam registros até a data da venda. Uma tela de conciliação aponta o que parece repetido, como o mesmo upgrade lançado pelos dois, e o novo dono escolhe qual manter. |
| TRF-07 | Passa o que é do carro. | Registros, peças, marcas, especificações, km, datas, upgrades, mapa elétrico, fotos técnicas, nível de evidência e selos de oficina. |
| TRF-08 | Fica o que é da pessoa. | Valores pagos, notas fiscais, observações pessoais, lembretes próprios, viagens e motoristas convidados não passam. |
| TRF-09 | O dono pode incluir notas e marcar fotos como privadas. | Escolha feita na tela de transferência, com uma prévia do que vai. |
| TRF-10 | O antigo dono guarda uma cópia. | O veículo sai da garagem ativa, os lembretes param e a cópia fica somente para leitura. Ele pode apagá-la. Num pedido liberado, o comprador tem 14 dias para aceitar, e o histórico só é copiado no aceite. A transferência pode ser desfeita em até 7 dias, contados do aceite. Convidados do veículo perdem o acesso e são avisados. |
| TRF-11 | Registros herdados não podem ser editados. | O novo dono pode ocultar um registro herdado da sua visão, mas não alterar. Remover ou substituir um upgrade herdado é um registro novo, e é permitido. |
| TRF-12 | A regra é aceita no cadastro. | Os termos dizem que o histórico técnico pertence ao veículo e pode seguir com ele quando o dono liberar. |

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| TRF-13 | A cadeia continua com o próximo dono. | Quem recebeu um histórico pode transferi-lo adiante. Cada período aparece como "dono anterior", em ordem. |
| TRF-14 | Conta excluída com pedido pendente. | Antes de excluir, o app oferece liberar o histórico. Excluída a conta, o pedido é encerrado e o solicitante é avisado. |
| TRF-15 | Fotos e observações passam por escolha. | A prévia mostra as fotos uma a uma. Observações nunca passam na versão 1. |
| TRF-16 | O km segue a regra geral. | Depois da junção, vale LEM-07: a leitura real é a de data de serviço mais recente. |
| TRF-17 | Quem recebe um veículo não perde o seu. | Receber um histórico no plano gratuito, já tendo um veículo, não é bloqueado: vale PLN-12. |

**Relatório de venda**

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| REL-01 | O dono gera um relatório do veículo. | PDF e link web com a ficha do carro, os upgrades e o histórico de manutenção. Recurso do plano pago. |
| REL-02 | O link abre sem app e sem conta. | Página leve, pensada para o navegador do celular. |
| REL-03 | O relatório identifica o carro. | Marca, modelo, ano e placa. O dono pode mostrar a placa parcial. |
| REL-04 | O dono escolhe o que mostrar. | Valores nunca aparecem. Fotos entram só as escolhidas. O relatório informa quantos registros foram excluídos nos últimos 12 meses. Registros podem ser omitidos, e o relatório informa "há registros não exibidos". |
| REL-05 | O relatório mostra a evidência. | Nível de cada registro, data de criação, marcação de estimado e de editado, e um resumo: quantos registros em cada nível. |
| REL-06 | O relatório traz o limite honesto. | Texto fixo dizendo que o app registra o que foi informado e não atesta a qualidade do serviço. |
| REL-07 | O link tem validade e pode ser desligado. | Validade de 60 dias, renovável. O dono desliga quando quiser. O link desliga sozinho na transferência. A página não é indexada por buscadores, e o PDF traz um QR code para o link vivo. |
| REL-08 | Nenhum dado pessoal no relatório. | Sem nome completo, telefone, e-mail, endereço ou CPF do dono. Notas fiscais não são anexadas. |

## 16. Planos e cobrança (lançamento)

O grátis guarda e lembra. O pago poupa trabalho e prepara para a trilha. Como quase todo mundo tem um veículo só, o limite fica no que dá valor, e não na quantidade de carros.

| Recurso | Grátis | Pago |
| --- | --- | --- |
| Veículos ativos | 1 | Sem limite |
| Registros manuais, fichas, busca | Sem limite | Sem limite |
| Lembretes por km e data | Sim | Sim |
| Upgrades e mapa elétrico | Sim | Sim |
| Uso sem sinal | Sim | Sim |
| Fotos e documentos guardados | Limite de armazenamento | Limite alto |
| Checklist pré-expedição | Resumo e itens de segurança (CHK-06) | Completo |
| Relatório de venda e exportação em PDF | Não | Sim |
| Motoristas convidados | Não | Sim |
| Confirmação da oficina | Sim | Sim |
| Transferência para o próximo dono | Sim | Sim |

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| PLN-01 | O histórico nunca fica refém. | Quem cancela ou nunca assina lê tudo, lança manualmente, recebe lembretes e exporta os próprios dados (PRV-05). |
| PLN-02 | Há 30 dias de teste com tudo liberado. | Começa quando a pessoa toca pela primeira vez num recurso pago, sem pedir cartão. Ao fim, a conta vira gratuita: nada é apagado e tudo continua em uso manual, com lembretes (PLN-12). |
| PLN-03 | O plano anual é o destaque. | Preço de partida entre R$ 99 e R$ 119 por ano; mensal em torno de R$ 14,90. Valores a confirmar depois da simulação de custo. |
| PLN-04 | Existe um passe de expedição, em teste. | Pagamento único que libera o checklist completo de uma viagem. Entra como experimento no lançamento. |
| PLN-05 | A oferta aparece dentro da ação. | Só nos gatilhos: antes de uma expedição, fim do teste, relatório de venda, exportação em PDF, limite de fotos, convite de motorista e segundo veículo. Nada de pop-up ao abrir o app. |
| PLN-06 | Sempre existe a saída gratuita. | Toda tela de oferta tem a opção de continuar no manual, visível. |
| PLN-07 | O app registra o gatilho de cada assinatura. | Relatório interno de qual recurso levou à compra. |
| PLN-08 | Acima do limite de fotos, nada é apagado. | O usuário gratuito deixa de anexar fotos novas até liberar espaço ou assinar. Os registros continuam. |
| PLN-09 | Limites e preços ficam em configuração. | Mudam sem nova versão do app. |
| PLN-10 | A cobrança segue as regras das lojas. | Assinatura pelos sistemas do Google Play e da App Store. Construída só na 1.0.0. Quem usa só a web assina pelo app; o direito vale por conta, nas três versões. |
| PLN-11 | Antes da 1.0.0, tudo é liberado. | Durante o desenvolvimento e o teste fechado não há cobrança nem limite. Os gatilhos são medidos mesmo assim. |

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| PLN-12 | Voltar ao gratuito não trava nada do que existe. | Veículos e convidados acima do limite continuam funcionando em modo manual, com lembretes. O limite vale só para adicionar veículo, convidado ou anexo. |
| PLN-13 | Cancelamento, reembolso e falha de cobrança seguem as lojas. | O app reflete o estado informado pela loja, mantém o acesso até o fim do período pago e tem restauração de compra. |
| PLN-14 | O teste vale uma vez por pessoa. | Controle por conta e por aparelho, para não renovar teste e cota com um e-mail novo. |

**Outras receitas, depois**

Indicação de produto no lembrete e plano para oficinas ficam para depois da versão 1 (seção 23). Nenhuma delas pode ferir os princípios 9 e 11.

## 17. Plataformas e requisitos gerais

O Diário da Bruta é um app de celular de verdade, com uma versão web ao lado. Um código só gera Android, iPhone e web, na mesma base técnica do Campinguim.

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| PLT-01 | Um código, três saídas. | Android, iPhone e web saem do mesmo repositório. |
| PLT-02 | Desenvolvimento em Android e web. | O app Android é instalado por arquivo, sem Google Play. A web roda no Cloud Run, no endereço padrão do serviço. |
| PLT-03 | Tudo o que depende das lojas fica por último. | Contas de desenvolvedor, publicação, revisão, cobrança e notificações das lojas entram só na 1.0.0. |
| PLT-04 | O lançamento público exige as duas plataformas. | Nenhuma divulgação aberta antes de Android e iPhone publicados. |
| PLT-05 | Dados e login no Supabase; web no Cloud Run. | Como no Campinguim. Detalhes na spec. |
| PLT-06 | A web faz o que o app faz, menos o que depende do aparelho. | Garagem, registros, lembretes na tela, checklist e relatórios funcionam. Notificação nativa é do app. |
| PLT-07 | As páginas públicas são web. | Confirmação da oficina e relatório de venda abrem no navegador, sem app e sem conta. Aceite e liberação de transferência abrem no navegador, com login. |
| PLT-08 | O app funciona sem sinal. | Sem internet: consultar tudo, buscar, lançar manualmente, ver o mapa elétrico, gerar e marcar o checklist. |
| PLT-09 | O que precisa de internet entra na fila. | Fotos, termos novos que esperam o funil (DIC-18) e envios de link são processados quando a conexão volta, com o estado visível. |
| PLT-10 | Dois aparelhos não perdem dados. | Alterações feitas sem sinal em aparelhos diferentes são reconciliadas sem apagar registro. Regras na spec. |
| PLT-11 | Fotos são reduzidas antes do envio. | Tamanho máximo definido na spec. O aparelho guarda miniaturas de todas e o original das mais recentes. |
| PLT-12 | Só português do Brasil na versão 1. | Textos em arquivo próprio, nunca soltos no código, para permitir outros idiomas depois. |
| PLT-13 | Usável com uma mão suja, sob sol. | Alvos de toque de 48 dp ou mais, contraste de 7:1 no modo claro e ação principal no terço inferior da tela. |
| PLT-14 | Abertura rápida. | A tela inicial aparece com os dados locais, sem esperar a rede, em até 2 segundos num aparelho intermediário em modo avião. |
| PLT-15 | Acessibilidade básica. | Textos respeitam o tamanho de fonte do sistema e os botões têm rótulo para leitor de tela. Selos de evidência e de vencimento usam texto e ícone, nunca só cor. |
| PLT-16 | Domínios. | Principal: diariodabruta.com.br. Proteção: diariodabruta.com e diariodobruto.com.br, redirecionando. Usados a partir da 1.0.0. |

## 18. Privacidade e segurança

O app guarda placa, fotos, notas fiscais e a rotina de um veículo. A regra é coletar o mínimo, separar o que é do carro do que é da pessoa e nunca expor um ao tratar do outro.

**Privacidade**

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| PRV-01 | O app coleta o mínimo. | O app pede nome, e-mail e os dados do veículo. Guarda também o que o usuário anexa: fotos, notas fiscais, nome e telefone de oficinas e o e-mail de um comprador. Não pede CPF, endereço, localização nem agenda de contatos. |
| PRV-02 | Localização não é guardada. | Nem em registros, nem em fotos. Os dados de local embutidos nas fotos são removidos no envio. |
| PRV-03 | Notas fiscais são privadas. | Trazem CPF e endereço. Nunca aparecem em página pública, relatório ou link da oficina, e só passam na transferência se o dono marcar. |
| PRV-04 | O usuário apaga a conta e os dados. | Pelo próprio app. A exclusão remove dados pessoais, notas e as fotos que não foram transferidas. Registros e fotos técnicas já transferidos, ou lançados no veículo de outra pessoa, permanecem sem identificação. Cópias de segurança são apagadas no ciclo normal de retenção, descrito na política. |
| PRV-05 | O usuário exporta tudo o que é seu. | Arquivo com registros, upgrades e anexos, disponível em qualquer plano. |
| PRV-06 | O que vai para a IA é o necessário. | O termo novo que chega ao juiz do funil, e a pergunta sobre o carro com os trechos dos registros que a respondem. O fornecedor de IA não pode usar os dados para treinar modelos, por contrato ou configuração. |
| PRV-07 | A base comum do dicionário não tem dado pessoal. | Vale DIC-08. |
| PRV-08 | O consentimento é claro e curto. | No cadastro: para que servem os dados, o que vai para a IA e que o histórico técnico pode seguir com o veículo (TRF-12). |
| PRV-09 | Estatísticas são agregadas. | Dados de uso do dicionário ("produtos mais usados") só saem agregados e sem identificação, com número mínimo de veículos por recorte. |
| PRV-10 | Menores de idade não são público. | O cadastro declara 18 anos ou mais. |

**Segurança**

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| DEF-01 | Toda tabela nasce com segurança por linha ativa. | Na mesma migração que a cria. Um teste automático falha se alguma tabela estiver sem. |
| DEF-02 | Cada pessoa vê só os veículos de que é dona ou convidada. | Teste automático: a conta A não recebe nada do veículo da conta B, nem pela sincronização. |
| DEF-03 | Links públicos são impossíveis de adivinhar e têm validade. | Código aleatório de 128 bits ou mais. Vale para links de oficina, relatório, convite e transferência. Cada link dá acesso a uma única coisa, tem validade e pode ser revogado. |
| DEF-04 | Consultar uma placa não revela nada. | A resposta a TRF-02 é sempre a mesma, exista ou não histórico. Há limite de pedidos por conta. |
| DEF-05 | Chaves e senhas nunca ficam no app nem no repositório. | A chave do fornecedor de IA e a chave de serviço do banco existem só no servidor. |
| DEF-06 | Toda chamada à IA passa pelo servidor. | O app nunca fala direto com o fornecedor. O servidor aplica cota e limite por conta. |
| DEF-07 | Texto vindo do usuário ou dos registros é dado, nunca instrução. | Um texto malicioso num termo, numa pergunta ou num registro não muda o comportamento da IA. Caso de teste na spec. |
| DEF-08 | Arquivos são privados por padrão. | Fotos e notas só abrem com autorização. Fotos de relatório usam endereço temporário. |
| DEF-09 | O banco só muda por migração versionada. | Nenhuma alteração manual de tabela pelo painel. |
| DEF-10 | Backup diário em produção. | Ativo desde o início do teste fechado, com teste de restauração antes dele e de novo antes da 1.0.0. |

**Fora do código**

- Termos de uso e política de privacidade revisados por advogado antes do lançamento público.
- A regra de que o histórico técnico acompanha o veículo precisa dessa revisão, por causa da LGPD.

## 19. Nome, voz e design

O app se chama Diário da Bruta. "Bruta" é como muita gente chama a picape, e "diário" diz para que o app serve. A marca é uma só; por dentro, o app usa o nome que o dono escolheu para o carro.

**Nome e marca**

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| DSG-01 | A marca é Diário da Bruta, separada do Sol 4x4. | O perfil Sol 4x4 é canal de divulgação, não parte do nome. |
| DSG-02 | O título nas lojas explica o produto. | Formato "Diário da Bruta: manutenção 4x4", para aparecer em buscas por manutenção e não por diário pessoal. |
| DSG-03 | O ícone mostra que é sobre veículo. | Reconhecível como 4x4 no tamanho de ícone, sem depender do texto. |
| DSG-04 | Nenhuma marca de terceiros. | O veículo desenhado não reproduz modelo, grade, logotipo ou silhueta identificável de fabricante. Nenhuma marca de peça no visual. |
| DSG-05 | Perfis sociais com variação. | @diariodabruta está ocupado no Instagram e no TikTok. Usar a mesma variação nas duas redes, como @diariodabruta.app. |

**A voz**

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| DSG-06 | O app fala na voz do carro nos lembretes e no checklist. | Primeira pessoa, direta e bem-humorada, com o apelido escolhido (GAR-03). |
| DSG-07 | A voz muda de tom conforme o assunto. | Leve no dia a dia. Séria e sem piada em segurança, erro, cobrança, privacidade e relatório de venda. |
| DSG-08 | O gênero acompanha a escolha. | "A Bruta", "O Bruto" ou apelido: todos os textos concordam. Apelido livre usa frases que não dependem de gênero. |
| DSG-09 | Sem estereótipos. | Nada de piada com gênero, região ou marca de veículo. |
| DSG-10 | Páginas para terceiros têm tom neutro. | Oficina, comprador e novo dono veem texto claro e profissional, sem a voz do carro. |

**Processo de design**

Nenhum código definitivo do app começa antes de a identidade e o protótipo serem escolhidos pelo responsável. A prova técnica pode correr antes, com telas descartáveis. A squad Cinema faz duas entregas, em ordem.

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| DSG-11 | Etapa 1 da Cinema: identidade. | 10 direções de identidade em HTML navegável: logotipo, ícone, paleta, tipografia e a representação da Bruta. Pedido na aba Pedido Cinema 1: identidade. |
| DSG-12 | Etapa 2 da Cinema: protótipos. | 5 protótipos navegáveis com as mesmas telas e os mesmos dados, na identidade escolhida. Pedido na aba Pedido Cinema 2: protótipos. |
| DSG-13 | A escolha é do responsável. | A Cinema recomenda em página separada, no fim. Ninguém escolhe por ele. |
| DSG-14 | O escolhido vira documento. | A Cinema escreve `doc/DESIGN.md` com cores, tipos, componentes, espaçamentos e regras de uso. |
| DSG-15 | Modo claro e modo escuro. | O claro precisa ser legível sob sol forte; o escuro, confortável à noite no acampamento. |

## 20. Modelo de trabalho

O app é construído por uma squad de agentes de IA, com o mesmo modelo do Campinguim: um orquestrador cria as tarefas, um agente executa, o QA aprova ou devolve, e a Cinema cuida do design.

**Papéis**

| Papel | Quem | O que faz |
| --- | --- | --- |
| Responsável pelo produto | Rodrigo | Decide escopo, escolhe identidade e protótipo, valida cada etapa, faz logins e pagamentos. |
| Orquestrador | Fable 5.2, esforço alto | Cria cada tarefa, escolhe modelo e esforço do agente, integra o que o QA aprovou, cria versões. |
| QA | Opus 5.5, esforço alto, sempre ativo | Testa cada entrega contra o PRD e a spec, operando o app de verdade. |
| Agentes | Definidos pelo orquestrador | Constroem uma feature por vez, só nas pastas da tarefa. |
| Cinema | Squad de design | Identidade, protótipos, `doc/DESIGN.md`, telas novas e materiais. |

**Regras do fluxo**

1. O orquestrador cria a tarefa, o agente faz e entrega ao QA. Reprovado volta direto ao agente. Aprovado, o QA avisa o orquestrador.
2. Na terceira reprovação seguida da mesma tarefa, o QA avisa o orquestrador.
3. No máximo 6 painéis além do orquestrador e do QA, contando os da Cinema. Sem vaga, espera.
4. Qualidade vem antes de velocidade. Na dúvida sobre modelo ou esforço, o mais alto.
5. Se o PRD e a spec divergem, vale o PRD, e a divergência é avisada antes de qualquer código.
6. Faltou informação, o agente para e pergunta. Ninguém inventa regra de negócio, conteúdo do dicionário nem texto legal.
7. Ao fim de cada etapa, o trabalho para e aguarda validação humana.

**Ordem do projeto**

1. Identidade escolhida pelo responsável (pedido 1 da Cinema).
2. Protótipo escolhido pelo responsável (pedido 2). A Cinema escreve `doc/DESIGN.md`.
3. Baseline do dicionário levantada e aprovada no teste de cobertura (seção 11). Pode correr em paralelo com 1 e 2.
4. Prova técnica, definida na spec. Pode correr em paralelo com os passos 1 a 3. O repositório e o servidor local montados para ela são definitivos; as telas de prova são descartáveis. O app definitivo só começa depois do design.
5. Etapa 1 (0.1.0), etapa 2 (0.2.0), etapa 3 (0.3.0) e lançamento (1.0.0).

**Controle de versão**

| ID | Regra | Critério de aceite |
| --- | --- | --- |
| GIT-01 | Cada feature é desenvolvida em um ramo próprio, com o ID do requisito no nome. | Exemplo: `feature/REG-03-completar-depois`. |
| GIT-02 | Durante o ciclo entre agente e QA, os commits ficam locais. | Nenhum envio ao remoto antes da aprovação do QA. |
| GIT-03 | Após a aprovação, os commits da feature são reunidos em um só e enviados. | Um commit por feature aprovada, com o ID do requisito na mensagem. |
| GIT-04 | O ramo principal é protegido. | A entrada é feita pelo orquestrador, só com aprovação do QA registrada. |
| GIT-05 | Os testes rodam localmente. A esteira do GitHub roda só quando há uma versão. | A entrada de uma feature no ramo principal não dispara nada no GitHub. |
| GIT-06 | Versões seguem numeração semântica e são criadas pelo orquestrador com aprovação humana. | 0.1.0, 0.2.0 e 0.3.0 ao fim das etapas; 1.0.0 no lançamento. Correções aumentam o último número. |
| GIT-07 | Cada versão tem registro do que mudou. | Um arquivo de mudanças lista as features por ID. |
| GIT-08 | Segredos, arquivos gerados e rascunhos dos agentes não entram no repositório. | Uma verificação automática bloqueia o envio de credenciais. |
| GIT-09 | PRD, spec, pedidos da Cinema e baseline são versionados com o código. | Cada versão do app aponta para a versão dos documentos que a originou. |

**Serviços externos**

O agente configura os serviços e chama o responsável só para login, código de verificação, pagamento, aceite de contrato, verificação de identidade e ações sem volta. O agente nunca digita nem guarda senha.

## 21. Métricas de sucesso

O sucesso da versão 1 é medido por cadastro e uso. As metas numéricas são definidas depois do teste fechado, com dados reais.

| Métrica | O que mede | Como é calculada |
| --- | --- | --- |
| Cadastro de veículo | Quem chega até a gaveta. | Contas que cadastram um veículo, sobre contas criadas. |
| Ativação | Quem começa a usar. | Contas com 3 ou mais registros nos primeiros 7 dias, sem contar os do primeiro uso. |
| Hábito | Se a gaveta virou rotina. | Contas com alguma ação entre o dia 30 e o dia 60: registro, conferência mensal ou consulta. |
| Consulta espontânea | Se a pessoa não fica mais sem. | Contas que abrem o app sem ter recebido notificação, por mês. |
| Lembrete atendido | Se o lembrete funciona. | Lembretes que viram registro em até 30 dias. |
| Registro completo | Se as fichas não viraram burocracia. | Registros completos sobre o total, e incompletos que são completados. |
| Reconhecimento sem IA | Saúde do dicionário e do custo. | Lançamentos resolvidos só com o dicionário. |
| Custo de IA por conta ativa | Sustentabilidade. | Gasto mensal dividido pelas contas ativas. |
| Uso do checklist | Valor para a expedição. | Viagens criadas e itens marcados. |
| Confirmação da oficina | Se o link funciona. | Links confirmados sobre links gerados. |
| Gatilho de assinatura | O que vende. | Assinaturas por gatilho (PLN-07), a partir da 1.0.0. |

**Regras**

- Cada métrica nasce de eventos definidos na spec, sem dado pessoal.
- O painel interno mostra as métricas por semana.

**Sinal para seguir adiante**

A etapa seguinte só começa com a anterior validada pelo responsável. O lançamento público depende de o teste fechado mostrar hábito: gente lançando registros depois do primeiro mês.

## 22. Riscos, decisões e premissas

O maior risco é o app virar mais um lugar onde a pessoa começa a registrar e para. Tudo o que reduz o esforço de lançar e aumenta o valor do primeiro dia ataca esse risco.

| Risco | Efeito | Como reduzir |
| --- | --- | --- |
| Lançar dá trabalho. | A pessoa desiste antes de ver valor. | Fichas curtas, autocompletar, "repetir o último", "completar depois". |
| Baseline fraca. | O app não reconhece termos comuns e o custo de IA sobe. | Teste de cobertura com 90% (BAS-12) antes da etapa 1. |
| Intervalo sugerido errado. | Manutenção atrasada ou confiança perdida. | Só com fonte, sempre rotulado como sugestão geral, com o manual como referência. |
| Custo de IA acima do previsto. | Plano gratuito inviável. | Cota, dicionário antes da IA, medição por conta (IA-13, IA-16, IA-18). |
| Dicionário automático se degrada. | Duplicatas e uniões erradas. | Uniões reversíveis, consenso para promover, faxina e painel (seção 10). |
| Antigo dono ignora o pedido. | O histórico não passa. | Pedido que não expira e junção posterior (TRF-05 e TRF-06). Aceito como limite da versão 1. |
| Oficina não adere. | O terceiro nível de evidência fica vazio. | Confirmação em um toque, sem conta, e retorno de cliente como troca. |
| Regras das lojas mudam o modelo de cobrança. | Retrabalho no lançamento. | Cobrança construída por último, com limites em configuração. |
| iPhone só testado no fim. | Ajustes tardios. | Rodada de ajustes prevista antes da 1.0.0. |
| Nome com uso por terceiros. | Conflito de marca ou de perfis. | Busca no INPI antes do lançamento público. Reserva: Quati por Quatro. |
| LGPD e histórico que acompanha o carro. | Exposição jurídica. | Separação entre dado do carro e dado da pessoa, consentimento e revisão por advogado. |

**Decisões tomadas em 30/11/2026**

- Nome: Diário da Bruta, com apelido do carro escolhido pelo usuário.
- Sem base por modelo; fichas coringa com campos essenciais.
- Dicionário 100% automático, a partir de uma baseline completa.
- Oficina e checklist pré-expedição dentro da versão 1.
- Transferência simples por e-mail, sem leitura de documento.
- Nota fiscal só por foto, sem validação oficial.
- Motoristas convidados, no plano pago.
- Grátis com 1 veículo e limites no que dá valor, não na quantidade de carros.
- App de celular com web ao lado; Supabase e Cloud Run; Android primeiro.
- Lojas e cobrança por último; lançamento só com as duas plataformas.
- Identidade e protótipo em HTML, aprovados pelo responsável antes de qualquer código.
- Sucesso medido por cadastro e uso.

**Decisões da revisão de fluxos, em 30/11/2026**

- A placa não é única; a ligação entre contas só nasce na transferência.
- O antigo dono libera numa tela com login e prévia, com 7 dias para desfazer.
- A consulta de placa tem resposta cega, e veículo arquivado como vendido pode ser solicitado.
- Histórico herdado aparece como "dono anterior", sem nome.
- A oficina confirma por visita. Confirmação feita no aparelho do dono é marcada e não sobe de nível. Código por SMS fica para depois.
- Campo essencial aceita "não sei".
- Registros de convidado ficam no veículo.
- O teste de 30 dias começa no primeiro recurso pago tocado. Voltar ao gratuito não trava nada.
- A cota de IA conta por foto ou áudio enviado; falha não conta. Superada em 01/12/2026: o lançamento por foto e voz saiu (D-086).
- Quem usa só a web assina pelo app.
- Itens de segurança do checklist são gratuitos.
- Item novo criado pela IA ganha só inspeção genérica.
- O responsável tem um botão de reverter no dicionário.
- O relatório de venda mostra a contagem de registros excluídos.
- O e-mail de lembrete continua depois do lançamento, como opção.
- A busca no INPI foi adiada: não trava o pedido de identidade à Cinema e fica para antes do lançamento público.
- Entram na versão 1: lembretes de documento, itens com validade, lembrete de retorno, cartão de calibragem, motivo ao arquivar, conferência mensal, total gasto e garantia de peça.
- Testadores do período fechado serão definidos junto com o plano de lançamento.

**Decisões da revisão da spec, em 30/11/2026**

- A prova técnica pode correr antes do design, como código descartável.
- Toda transferência, enviada ou liberada, pode ser desfeita em 7 dias.
- Só a conta com o e-mail convidado aceita uma transferência.
- Placa com mais de um cadastro: todos os donos com registros são avisados, e o solicitante vê um resumo antes de juntar.
- Texto digitado gasta cota de IA só quando precisar da IA.
- Observações nunca passam na transferência, na versão 1.
- O fator de uso severo é ajustável por veículo.
- Lançamentos sem sinal de convidado removido entram por 7 dias, marcados.
- Instalação também inicia o lembrete de um item.
- Backup ativo desde o teste fechado.

**Decisões da segunda revisão da spec, em 30/11/2026**

- O convidado escreve observação nos próprios registros, visível a ele e ao dono, e nunca transferida.
- Só o dono vê quando a oficina responde que não reconhece.
- Num pedido liberado, os 7 dias para desfazer contam do aceite do comprador, que tem 14 dias para aceitar.
- O convidado pode adiar lembrete, marcar checklist e confirmar km.
- Em conflito entre aparelhos, vale a edição que chegou por último ao servidor.

**Decisões da terceira revisão da spec, em 30/11/2026**

- No desenvolvimento e no teste fechado, a cota de IA é contada, mas não barra ninguém; só um teto diário global protege o custo.
- Só o dono envia o link de confirmação à oficina.
- O antigo dono pode cancelar uma liberação antes do aceite do comprador.
- Um pedido de histórico aberto é procurado de novo todo dia.
- No checklist, um item só pode ser desmarcado depois que a marcação sincronizou.

**Decisões do fechamento da spec, em 30/11/2026**

- O novo dono recebe lembretes de manutenção, validade e garantia a partir do histórico herdado. Retorno e registro incompleto herdados não geram lembrete.
- Garantia só avisa antes de vencer e some depois da data. Item com validade fica como vencido até a troca.
- A procura diária de histórico só avisa o antigo dono que nunca recebeu pedido daquele veículo. Repetir o aviso exige novo pedido do solicitante.
- Cancelar a liberação do histórico não bloqueia um novo pedido.
- A resposta à pergunta de coerência (por exemplo, lift e pneu) não é guardada.
- Registro repetido unido na conciliação não conta como excluído no relatório de venda.
- Quando a oficina pede para sair, o nome, o telefone e o CNPJ dela também são apagados do veículo, inclusive nas cópias feitas por transferência.

**Decisões do split, em 30/11/2026**

- As 12 leituras que o split adotou onde a spec era omissa foram aceitas pelo responsável e estão marcadas no próprio `doc/SPLIT.md`.
- Antes do código, a trilha técnica (baseline e prova técnica) avança sem esperar a escolha da identidade e do protótipo. Da base em diante, nada anda sem as duas escolhas.
- Publicar em produção e marcar versão ao fim de cada etapa só com liberação do responsável.

**Decisões do corte da IA no lançamento, em 01/12/2026 (D-085, D-086)**

- Sai toda a IA no lançamento: foto lida por IA (nota, rótulo, etiqueta de pneu, hodômetro), voz e texto livre. Todo lançamento é por formulário, item a item. A IA fica só no funil do dicionário e na pergunta sobre o carro.
- A foto da nota ou do serviço continua podendo ser anexada ao registro, sem leitura. O nível "com evidência" continua valendo pelo anexo.
- Sai a leitura do código de barras ou QR da nota no aparelho, e com ela a guarda da chave da nota e o aviso de nota repetida em outro veículo. Pode voltar numa versão futura.
- O plano pago perde a linha do lançamento por foto, voz e texto livre, e a oferta por fim da cota de IA no lançamento some.

**Premissas a confirmar**

| Premissa | Valor inicial | Quando confirmar |
| --- | --- | --- |
| Cota gratuita de envios à IA (IA-16) | 10 por mês | Depois da simulação de custo de IA. O valor foi pensado para o lançamento por IA, cortado em 01/12/2026 (D-090). |
| Preço | R$ 99 a R$ 119 por ano; cerca de R$ 14,90 por mês | Antes da 1.0.0. |
| Consenso para promover item | 3 contas | Com dados do teste fechado. |
| Mínimos da baseline | Tabela da seção 11 | Ao fim do levantamento. |
| Limite de fotos no gratuito | A definir | Com o custo real de armazenamento. |
| Login | Google e e-mail | Assumido; mudar se o responsável preferir. |

**Fora da conversa, com o responsável**

- [ ] Registrar diariodabruta.com.br, diariodabruta.com e diariodobruto.com.br.
- [ ] Reservar os perfis no Instagram e no TikTok com a mesma variação.
- [ ] Busca no INPI por "Diário da Bruta", antes do lançamento público.
- [ ] Revisão jurídica dos termos, antes do lançamento público.
- [ ] Decidir a forma de cobrança e se as contas de desenvolvedor das lojas serão de pessoa física ou de empresa (CNPJ), antes da 1.0.0.

## 23. Depois da versão 1

O que ficou de fora está guardado aqui, com o que precisaria acontecer para entrar.

| Ideia | O que é | Entra quando |
| --- | --- | --- |
| Validação de nota fiscal | Consulta oficial pela chave de acesso, criando um nível "nota validada". | Houver CNPJ, custo por consulta conhecido e demanda pelo relatório de venda. |
| Código da nota | Leitura do código de barras ou QR da nota no aparelho, com a guarda da chave e o aviso de nota repetida em outro veículo. | Decisão do responsável; saiu da versão 1 em 01/12/2026 (D-086). |
| Posse por documento | Leitura do CRLV digital para transferir sem depender do antigo dono. | Pedidos ignorados forem frequentes. |
| Conta de oficina | Lançamento direto, página própria, resumo de clientes e lista por região. | Houver volume de confirmações por link. |
| Indicação de produto | Link de compra no lembrete, com o produto que o dono já usa. | Sem ferir os princípios 9 e 11. |
| Base por modelo | Sugestões do que donos do mesmo modelo usam. | O dicionário tiver dados suficientes, sempre agregados. |
| Diário de expedições | Rotas, fotos e ocorrências ligadas ao histórico. | O checklist mostrar uso recorrente. |
| Km automático | Leitura por OBD ou GPS. | Pedidos de km virarem a maior reclamação. |
| Ligação com o Campinguim | Checklist do veículo dentro da viagem de camping. | Os dois apps estiverem no ar. |
| Plano de lançamento | Lista de espera, grupo de teste e divulgação pelo Sol 4x4. | Adiado pelo responsável; definir antes da etapa 3. |
| Outros idiomas | Espanhol primeiro. | Depois do lançamento no Brasil. |

| Ideia | O que é | Entra quando |
| --- | --- | --- |
| Código para a oficina | Confirmação do telefone da oficina por SMS ou WhatsApp. | A marcação de OFI-11 se mostrar insuficiente contra fraude. |
| Compartilhar do WhatsApp | Enviar a nota ou o PDF direto de outro app para o Diário da Bruta. | Depois da etapa 2, se a foto de nota for muito usada. |
| Importar histórico | Colar a planilha ou as anotações e a IA propor os registros. | Depois da etapa 2. |
| QR de transferência | "Quero receber este histórico" a partir do relatório de venda. | Depois da etapa 3. |
| Cartão do build | Imagem do carro e dos upgrades para redes sociais, sem placa. | No lançamento. |
| Retrospectiva, comboio e lista de próximos upgrades | Recursos de engajamento. | Depois do lançamento. |

Sem plano de entrar: controle de abastecimento e consumo, comunidade e feed, chat livre com IA, recomendação de produto e lista de bagagem.
