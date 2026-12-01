# Baseline, sistema: recuperação

Levantamento da baseline (BAS-01) em duas levas, as duas feitas em 01/12/2026. A primeira (tarefa C2a) trouxe uma amostra de itens com sinônimos. A segunda (tarefa C2b) completa o sistema. A primeira leva está aqui como foi entregue; o que veio depois dela está na segunda.

## Resumo do sistema

39 itens e 272 sinônimos: 11 itens da primeira leva e 28 da segunda. Média de 7,0 sinônimos por item; o item com menos sinônimos tem 6.

Componentes do sistema em `components.json`: Recuperação e segurança (`cmp_recuperacao`).

Itens com segurança: 15 de 39 (12 entraram na segunda leva e estão listados mais abaixo, para a aprovação do responsável).

Na segunda leva entraram também, para os itens e componentes deste sistema: 1 intervalo com fonte, 16 inspeções específicas antes da viagem, 0 inspeções de saída por terreno e 0 inspeções de volta por ocorrência. A página e o trecho lido de cada linha estão na segunda leva.

## Primeira leva (C2a)

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

### O que foi coberto

11 itens e 74 sinônimos.

Componentes do sistema em `components.json`: Recuperação e segurança (`cmp_recuperacao`).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_guincho` | Guincho | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | segurança | 7 |
| `itm_cabo_guincho` | Cabo do guincho | peça de desgaste (`wear_part`) | Recuperação e segurança (`cmp_recuperacao`) | segurança | 7 |
| `itm_cinta_reboque` | Cinta de reboque | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | segurança, validade | 8 |
| `itm_manilha` | Manilha | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | validade | 6 |
| `itm_macaco` | Macaco | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | validade | 6 |
| `itm_extintor` | Extintor | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | validade | 6 |
| `itm_kit_primeiros_socorros` | Kit de primeiros socorros | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | validade | 7 |
| `itm_prancha_desatolagem` | Prancha de desatolagem | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | - | 7 |
| `itm_compressor_ar` | Compressor de ar | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | - | 7 |
| `itm_patesca` | Patesca | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | - | 7 |
| `itm_cabo_chupeta` | Cabo de chupeta | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | - | 6 |

A amostra cobre guincho, cabo do guincho, cinta, manilha, patesca, prancha de desatolagem, macaco, compressor de ar, cabo de chupeta, extintor e kit de primeiros socorros. Guincho, cabo e cinta levam a marcação de segurança (BAS-08). Extintor, kit de primeiros socorros, cinta, manilha e macaco são itens com validade (PRD, seção 11).

### Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Cinta e guincho são tema de segurança (BAS-08). A marcação de validade diz só que o registro pede uma data de validade; nenhum prazo foi registrado. A baseline não guarda capacidade, torque nem dado de fábrica de veículo nenhum; o manual do veículo manda.

### Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | Autoentusiastas | Má ideia: ir para a trilha sem preparação | https://autoentusiastas.com.br/2016/05/uma-ideia-para-trilha-sem-estar-preparado/ |
| F2 | King4x4 (blog de loja) | O que é Overland 4x4? Guia de Equipamentos e Como Começar | https://www.king4x4.com.br/blog/o-que-e-overland-4x4-guia-completo-equipamentos-e-como-comecar |
| F3 | King4x4 (blog de loja) | 15 Acessórios Indispensáveis para Montar Overland | https://www.king4x4.com.br/blog/acessorios-para-overland-lista-completa |
| F4 | Been Brasil | Checklist para sua primeira viagem Overland | https://www.beenbrasil.com.br/post/checklist-para-sua-primeira-viagem-overland |
| F5 | LegisWeb | Resolução CONTRAN Nº 556 DE 17/09/2015 | https://www.legisweb.com.br/legislacao/?id=303509 |
| F6 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |

A Resolução CONTRAN 556/2015 foi lida em um portal de legislação, que avisa que ela foi revogada pela Resolução CONTRAN 919/2022. O texto da 919 está em PDF no portal do governo, que não abriu. A 556 serviu só para conferir os termos "extintor de incêndio" e "ABC"; nenhuma regra nem prazo dela foi registrado.

### Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 23 de 63 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Guincho** (`itm_guincho`)

- Em página aberta: Guincho [F1, F2, F3]; guincho elétrico [F1, F2].
- Uso corrente, sem página conferida: guincho mecânico; guincho hidráulico; winch; guincho dianteiro.
- Variações de escrita: guinxo; gincho.

**Cabo do guincho** (`itm_cabo_guincho`)

- Em página aberta: Cabo do guincho [F1]; cabo sintético [F1]; cabo de aço [F1].
- Uso corrente, sem página conferida: cabo de aço do guincho; corda do guincho; cabo sintético do guincho.
- Variações de escrita: cabo do guinxo; cabo do gincho.

**Cinta de reboque** (`itm_cinta_reboque`)

- Em página aberta: Cinta de reboque [F1, F2, F3, F4]; cinta [F1, F2, F3, F4].
- Uso corrente, sem página conferida: cinta de resgate; cinta de arrasto; fita de reboque; cinta cinética; cinta de ancoragem.
- Variações de escrita: sinta de reboque; cinta de reboqui.

**Manilha** (`itm_manilha`)

- Em página aberta: Manilha [F1, F2, F3].
- Uso corrente, sem página conferida: manilha de reboque; manilha de aço; manilha sintética; manilha de resgate.
- Variações de escrita: manília; manila.

**Macaco** (`itm_macaco`)

- Em página aberta: Macaco [F1, F4].
- Uso corrente, sem página conferida: macaco hidráulico; macaco jacaré; macaco sanfona; macaco garrafa.
- Variações de escrita: macaquo; makaco.

**Extintor** (`itm_extintor`)

- Em página aberta: Extintor [F5]; extintor de incêndio [F5].
- Uso corrente, sem página conferida: extintor ABC; extintor veicular; extintor do carro.
- Variações de escrita: estintor; ixtintor.

**Kit de primeiros socorros** (`itm_kit_primeiros_socorros`)

- Em página aberta: Kit de primeiros socorros [F4]; primeiros socorros [F2, F4].
- Uso corrente, sem página conferida: estojo de primeiros socorros; caixa de primeiros socorros; kit socorro; farmacinha (gíria).
- Variações de escrita: kit de primeros socorros; kit de primeiros socoros.

**Prancha de desatolagem** (`itm_prancha_desatolagem`)

- Em página aberta: prancha de desatolamento [F1]; prancha [F1, F2].
- Uso corrente, sem página conferida: Prancha de desatolagem; esteira de desatolar; prancha de areia; prancha de resgate.
- Variações de escrita: prancha de dezatolagem; pranxa de desatolagem.

**Compressor de ar** (`itm_compressor_ar`)

- Em página aberta: Compressor de ar [F2, F3, F4, F6]; compressor [F2, F3, F4]; bomba de encher pneu [F1].
- Uso corrente, sem página conferida: compressor 12v; mini compressor; compressor portátil.
- Variações de escrita: compresor de ar; conpressor de ar.

**Patesca** (`itm_patesca`)

- Em página aberta: Patesca [F1]; roldana [F1].
- Uso corrente, sem página conferida: polia de resgate; moitão; snatch block; polia do guincho.
- Variações de escrita: pateska; pateca.

**Cabo de chupeta** (`itm_cabo_chupeta`)

- Em página aberta: Cabo de chupeta [F1]; chupeta [F1]; cabo de transferência de carga [F1].
- Uso corrente, sem página conferida: cabo auxiliar de partida; cabo para chupeta.
- Variações de escrita: cabo de xupeta; cabo de chupeita.

### O que ficou de fora

- O nome comercial pelo qual o macaco de alavanca alto é conhecido: é marca.
- Um termo parecido com manilha que não foi conferido em página nenhuma ficou fora.
- Carga de trabalho de cinta, manilha e guincho: é dado do fabricante do equipamento.
- Prazo de validade de extintor, cinta e kit: sem fonte vigente conferida, fica vazio.

### Pontos para a revisão do responsável

- Só os temas de BAS-08 (cintas e guincho) levam a marcação de segurança. Manilha e patesca trabalham junto com eles e não levam; conferir.
- "Cabo de aço" e "cabo sintético", sozinhos, apontam para o cabo do guincho.
- "Chupeta" aponta para o cabo de chupeta; "farmacinha" entra como gíria do kit de primeiros socorros.
- O componente se chama "Recuperação e segurança", para caber extintor e primeiros socorros.

A lista do que ficava para a segunda leva saiu deste relatório: o que foi levantado está abaixo, e o que continuou de fora está em "O que ficou de fora".

## Segunda leva (C2b)

### Itens novos

28 itens novos, com 188 sinônimos.

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_pa_trilha` | Pá | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | - | 7 |
| `itm_luvas` | Luvas de trabalho | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | - | 7 |
| `itm_ancora_solo` | Âncora de solo | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | - | 7 |
| `itm_extensao_cinta` | Extensão de cinta | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | segurança, validade | 6 |
| `itm_cinta_arvore` | Cinta de árvore | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | segurança, validade | 7 |
| `itm_cinta_catraca` | Cinta de catraca | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | segurança, validade | 8 |
| `itm_corda_cinetica` | Corda cinética | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | segurança, validade | 7 |
| `itm_cambao` | Cambão | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | - | 6 |
| `itm_corrente_reboque` | Corrente de reboque | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | - | 7 |
| `itm_triangulo` | Triângulo de sinalização | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | - | 6 |
| `itm_lanterna` | Lanterna | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | - | 6 |
| `itm_manta_cabo` | Manta do cabo de guincho | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | segurança | 7 |
| `itm_macaco_alavanca` | Macaco de alavanca alto | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | validade | 7 |
| `itm_macaco_inflavel` | Macaco inflável | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | validade | 6 |
| `itm_base_macaco` | Base de macaco | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | - | 6 |
| `itm_gancho_guincho` | Gancho do guincho | peça de desgaste (`wear_part`) | Recuperação e segurança (`cmp_recuperacao`) | segurança | 6 |
| `itm_guia_cabo` | Guia-cabo do guincho | peça de desgaste (`wear_part`) | Recuperação e segurança (`cmp_recuperacao`) | segurança | 8 |
| `itm_controle_guincho` | Controle do guincho | peça de desgaste (`wear_part`) | Recuperação e segurança (`cmp_recuperacao`) | segurança | 6 |
| `itm_solenoide_guincho` | Solenoide do guincho | peça de desgaste (`wear_part`) | Recuperação e segurança (`cmp_recuperacao`) | segurança | 6 |
| `itm_revisao_guincho` | Revisão do guincho | serviço (`service`) | Recuperação e segurança (`cmp_recuperacao`) | segurança | 7 |
| `itm_base_guincho` | Base de guincho | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | segurança | 7 |
| `itm_guincho_manual` | Guincho manual de alavanca | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | segurança | 7 |
| `itm_ponto_ancoragem` | Ponto de ancoragem | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | - | 8 |
| `itm_colete_refletivo` | Colete refletivo | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | - | 6 |
| `itm_kit_ferramentas` | Kit de ferramentas | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | - | 7 |
| `itm_chave_roda` | Chave de roda | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | - | 6 |
| `itm_ferramentas_corte` | Ferramentas de corte | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | - | 7 |
| `itm_comunicador_satelite` | Comunicador por satélite | acessório (`accessory`) | Recuperação e segurança (`cmp_recuperacao`) | - | 7 |

### Sinônimos acrescentados a itens da primeira leva

10 sinônimos acrescentados a 4 itens. Nenhum sinônimo da primeira leva foi tirado ou mudado.

| Código | Nome | Antes | Acrescentados | Agora |
| --- | --- | --- | --- | --- |
| `itm_guincho` | Guincho | 7 | 2 | 9 |
| `itm_manilha` | Manilha | 6 | 3 | 9 |
| `itm_extintor` | Extintor | 6 | 3 | 9 |
| `itm_prancha_desatolagem` | Prancha de desatolagem | 7 | 2 | 9 |

### Linhas novas com segurança

O esquema de `items.json` não tem o campo `approved_by`, e o agente não aprova nada. Estas são as linhas novas com segurança verdadeiro, para o responsável aprovar na C5 (BAS-08):

- `itm_extensao_cinta`: Extensão de cinta.
- `itm_cinta_arvore`: Cinta de árvore.
- `itm_cinta_catraca`: Cinta de catraca.
- `itm_corda_cinetica`: Corda cinética.
- `itm_manta_cabo`: Manta do cabo de guincho.
- `itm_gancho_guincho`: Gancho do guincho.
- `itm_guia_cabo`: Guia-cabo do guincho.
- `itm_controle_guincho`: Controle do guincho.
- `itm_solenoide_guincho`: Solenoide do guincho.
- `itm_revisao_guincho`: Revisão do guincho.
- `itm_base_guincho`: Base de guincho.
- `itm_guincho_manual`: Guincho manual de alavanca.

### Fontes da segunda leva

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou em nome, sinônimo ou regra. As páginas da primeira leva mantêm o número que tinham; as novas seguem a contagem. Das 18 páginas novas, 4 são tópicos de fórum do nicho (BAS-07). Título de tópico de fórum ou de matéria pode citar modelo de veículo: é só a citação da fonte.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F7 | Fórum 4x4 Brasil | Caixa de Transferência: troca dos o'rings do pino intermediário - DIY. [Arquivo] - 4x4 Brasil - Portal Off-Road - Fórum | https://www.4x4brasil.com.br/forum/archive/index.php/t-99158.html |
| F8 | Fórum 4x4 Brasil | Manutenção no Cardan [Arquivo] - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-6698.html |
| F9 | Fórum 4x4 Brasil | CUIDADO, SEU EIXO SEMI-FLUTUANTE PODE MATAR [Arquivo] - Página 3 - 4x4 Brasil - Portal Off-Road - Fórum 4x4 | https://www.4x4brasil.com.br/forum/archive/index.php/t-1915-p-3.html |
| F10 | Griffe Pneus | Manutenção preventiva de pneus: checklist e frequência | https://griffepneus.com.br/dicas-pneus/8-dicas-essenciais-sobre-manutencao-preventiva-de-pneus |
| F11 | Chaim Pneus | Kit de reparo ou estepe: o que levar no porta-malas - Blog Chaim Pneus | https://chaimpneus.com/blog/kit-reparo-ou-estepe |
| F12 | Comprecar | Como fazer higienização do carro passo a passo | https://www.comprecar.com.br/blog/2020/04/23/como-higienizar-o-carro-para-evitar-a-covid-19 |
| F13 | Autoentusiastas | OFF-ROAD "ISOLADO" – OU ANTES SÓ DO QUE MAL ACOMPANHADO | https://autoentusiastas.com.br/2020/05/off-road-isolado-ou-antes-so-do-que-mal-acompanhado/ |
| F14 | Mundo dos Reviews | Prancha de Desatolagem: Resgate na Areia e Lama Sozinho | https://mundodosreviews.com.br/prancha-de-desatolagem-resgate-na-areia-e-lama-sozinho/ |
| F15 | Mundo dos Reviews | Cinta de Reboque 5 Toneladas: Resgate Off-Road Seguro | https://mundodosreviews.com.br/?p=42900 |
| F16 | Qual Melhor Comprar | Qual Melhor Guincho Elétrico Para Off Road? Guia de Capacidade | https://qualmelhorcomprar.com.br/qual-melhor-guincho-eletrico-para-off-road |
| F17 | Pedal Commander | Acessórios essenciais para off-road e um dia melhor na trilha | https://pedalcommander.com/pt-br/blogs/backyard/essential-off-road-accessories |
| F18 | Guincho RJ | Reboque para Veículos 4x4 Off Road: Aventura Extrema! | https://guinchorj.com/blog/reboque-veiculos-4x4-off-road-aventura/ |
| F19 | Saga Jeep | Como iniciar no mundo 4x4 | https://sagajeep.com.br/blog/como-iniciar-no-mundo-4x4 |
| F20 | Pedal Commander | Maximize sua aventura de overlanding com estes itens essenciais | https://pedalcommander.com/pt-br/blogs/garage/maximize-your-overlanding-adventure-with-must-have-essentials |
| F21 | Tendaro | O que levar para acampar? 7 itens essenciais para acampamento | https://www.tendaro.com.br/vai-acampar-7-itens-essenciais-para-o-acampamento-perfeito/ |
| F22 | Mala de Aventuras | O que levar para acampar: guia para não passar perrengues | https://www.maladeaventuras.com/o-que-levar-para-acampar/ |
| F23 | Catraca Livre | Um dia no camping: 11 coisas que você precisa saber | https://catracalivre.com.br/viagem-livre/um-dia-no-camping-11-coisas-que-voce-precisa-saber/ |
| F24 | Fórum MaCamp | Flip-Pac camper nacional para nossas picapes - Fórum MaCamp | https://macamp.com.br/forum/topico/flip-pac-camper-nacional-para-nossas-picapes/page/8/ |

### Termos e de onde vieram

O método é o da primeira leva: cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app. Termo de mais de uma palavra foi procurado em todas as páginas lidas; termo de uma palavra só, apenas nas páginas do próprio sistema. Os achados de uma palavra só e os achados em página de outro sistema foram lidos um a um, e o que aparecia com outro sentido, em menu de site ou em anúncio foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Nesta leva, 41 de 170 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta. Os outros 129 são uso corrente.

**Pá** (`itm_pa_trilha`)

- Em página aberta: Pá [F1, F2, F14, F17, F19]; pá dobrável [F14]; pá de bico [F14].
- Uso corrente, sem página conferida: pá de trilha; pá cavadeira; pá de resgate.
- Variações de escrita: paa; pah.

**Luvas de trabalho** (`itm_luvas`)

- Em página aberta: Luvas de trabalho [F17]; luvas [F1, F13, F14, F15, F16, F17, F18, F19]; luva de raspa [F9]; luvas de proteção [F15, F16, F18].
- Uso corrente, sem página conferida: luvas de guincho; luva de couro.
- Variações de escrita: luvas de trabaio; luva de trabalio.

**Âncora de solo** (`itm_ancora_solo`)

- Em página aberta: estepe enterrado [F13].
- Uso corrente, sem página conferida: Âncora de solo; âncora de areia; âncora de terra; ancoragem de solo; âncora para guincho.
- Variações de escrita: ancora de sollo; âmcora de solo.

**Extensão de cinta** (`itm_extensao_cinta`)

- Em página aberta: extensão do guincho [F15].
- Uso corrente, sem página conferida: Extensão de cinta; cinta de extensão; cinta de extensão do guincho; prolongador de cinta.
- Variações de escrita: estensão de cinta; extenção de cinta.

**Cinta de árvore** (`itm_cinta_arvore`)

- Em página aberta: Cinta de árvore [F1, F18]; cinta protetora de árvore [F16]; tree saver [F18].
- Uso corrente, sem página conferida: protetor de árvore; cinta de ancoragem em árvore; cinta de tronco.
- Variações de escrita: cinta de árvori; sinta de árvore.

**Cinta de catraca** (`itm_cinta_catraca`)

- Em página aberta: catraca [F15]; cinta com catraca [F15]; cinta de amarrar carga [F15].
- Uso corrente, sem página conferida: Cinta de catraca; cinta de amarração; cinta de carga; fita de amarração.
- Variações de escrita: cinta de catraka; sinta de catraca.

**Corda cinética** (`itm_corda_cinetica`)

- Em página aberta: corda de reboque [F15].
- Uso corrente, sem página conferida: Corda cinética; corda de resgate; corda elástica de resgate; kinetic rope; corda cinética de nylon.
- Variações de escrita: corda sinética; corda cinetika.

**Cambão** (`itm_cambao`)

- Uso corrente, sem página conferida: Cambão; cambão de reboque; barra de reboque; barra rígida de reboque; cambão rígido.
- Variações de escrita: canbão; cambam.

**Corrente de reboque** (`itm_corrente_reboque`)

- Em página aberta: corrente [F18].
- Uso corrente, sem página conferida: Corrente de reboque; corrente de aço; corrente de resgate; corrente de arrasto; corrente com gancho.
- Variações de escrita: corente de reboque; corrente de reboqui.

**Triângulo de sinalização** (`itm_triangulo`)

- Em página aberta: Triângulo de sinalização [F15]; triângulo [F15, F18].
- Uso corrente, sem página conferida: triângulo de segurança; triângulo refletivo; sinalização de emergência.
- Variações de escrita: triâmgulo; triangolo de sinalização.

**Lanterna** (`itm_lanterna`)

- Em página aberta: Lanterna [F1, F3, F4, F14, F17, F18, F19]; lanterna de mão [F22]; lanterna de cabeça [F3, F14, F17, F21, F22, F23]; lanterna recarregável [F22].
- Uso corrente, sem página conferida: lanterna tática.
- Variações de escrita: lamterna; lanterrna.

**Manta do cabo de guincho** (`itm_manta_cabo`)

- Em página aberta: amortecedor de cabo [F16].
- Uso corrente, sem página conferida: Manta do cabo de guincho; manta de segurança do guincho; abafador de cabo; peso do cabo de guincho; manta amortecedora.
- Variações de escrita: manta do cabo de gincho; mamta do cabo de guincho.

**Macaco de alavanca alto** (`itm_macaco_alavanca`)

- Uso corrente, sem página conferida: Macaco de alavanca alto; farm jack; macaco de fazenda; macaco de trilha; macaco de cremalheira; macaco alto.
- Variações de escrita: macaco de alavamca alto; makaco de alavanca.

**Macaco inflável** (`itm_macaco_inflavel`)

- Uso corrente, sem página conferida: Macaco inflável; macaco de escapamento; macaco de ar; bolsa de elevação; almofada inflável de elevação.
- Variações de escrita: macaco imflável; makaco inflável.

**Base de macaco** (`itm_base_macaco`)

- Uso corrente, sem página conferida: Base de macaco; base para macaco; sapata do macaco; base de apoio do macaco; prancha de apoio do macaco.
- Variações de escrita: base de makaco; baze de macaco.

**Gancho do guincho** (`itm_gancho_guincho`)

- Uso corrente, sem página conferida: Gancho do guincho; gancho do cabo de guincho; gancho com trava; gancho de resgate; olhal do cabo de guincho.
- Variações de escrita: gancho do gincho; gamcho do guincho.

**Guia-cabo do guincho** (`itm_guia_cabo`)

- Uso corrente, sem página conferida: Guia-cabo do guincho; guia de cabo; guia de roletes; roletes do guincho; hawse; guia de alumínio do guincho; boca do guincho.
- Variações de escrita: guia-cabo do gincho; gia de cabo.

**Controle do guincho** (`itm_controle_guincho`)

- Uso corrente, sem página conferida: Controle do guincho; controle remoto do guincho; controle sem fio do guincho; controle com fio do guincho; botoeira do guincho.
- Variações de escrita: controle do gincho; comtrole do guincho.

**Solenoide do guincho** (`itm_solenoide_guincho`)

- Em página aberta: Solenoide do guincho [F16].
- Uso corrente, sem página conferida: caixa de solenoides; contator do guincho; relé do guincho; caixa de comando do guincho.
- Variações de escrita: solenoide do gincho; selenoide do guincho.

**Revisão do guincho** (`itm_revisao_guincho`)

- Uso corrente, sem página conferida: Revisão do guincho; manutenção do guincho; guincho revisado; engraxar o guincho; troca do motor do guincho; limpeza do guincho.
- Variações de escrita: revisão do gincho; revizão do guincho.

**Base de guincho** (`itm_base_guincho`)

- Uso corrente, sem página conferida: Base de guincho; suporte de guincho; berço do guincho; chapa do guincho; base para guincho; guincho removível.
- Variações de escrita: base de gincho; baze de guincho.

**Guincho manual de alavanca** (`itm_guincho_manual`)

- Uso corrente, sem página conferida: Guincho manual de alavanca; guincho manual; talha de alavanca; guincho de alavanca; talha manual; catraca de puxar.
- Variações de escrita: gincho manual; guincho manuau.

**Ponto de ancoragem** (`itm_ponto_ancoragem`)

- Em página aberta: Ponto de ancoragem [F1, F3, F13, F15, F16, F18].
- Uso corrente, sem página conferida: gancho de reboque; olhal de reboque; ponto de reboque; gancho dianteiro; olhal de ancoragem; ponto de resgate.
- Variações de escrita: ponto de ancorajem; pomto de ancoragem.

**Colete refletivo** (`itm_colete_refletivo`)

- Uso corrente, sem página conferida: Colete refletivo; colete de sinalização; colete refletor; colete de segurança; colete fluorescente.
- Variações de escrita: colete refretivo; coleti refletivo.

**Kit de ferramentas** (`itm_kit_ferramentas`)

- Em página aberta: Kit de ferramentas [F2, F20]; ferramentas [F2, F4, F16, F18, F19]; caixa de ferramentas [F7, F18, F24]; jogo de chaves [F1].
- Uso corrente, sem página conferida: jogo de ferramentas; maleta de ferramentas.
- Variações de escrita: kit de feramentas; kit de ferramemtas.

**Chave de roda** (`itm_chave_roda`)

- Em página aberta: Chave de roda [F4, F8, F10, F11, F12].
- Uso corrente, sem página conferida: chave de roda cruz; chave em cruz; chave L; chave de roda telescópica.
- Variações de escrita: xave de roda; chave de rouda.

**Ferramentas de corte** (`itm_ferramentas_corte`)

- Em página aberta: Ferramentas de corte [F19]; facão [F1, F19]; machado [F1, F19].
- Uso corrente, sem página conferida: machadinha; serrote; serra de poda.
- Variações de escrita: facam; maxado.

**Comunicador por satélite** (`itm_comunicador_satelite`)

- Em página aberta: telefone via satélite [F20]; rastreador por satélite [F13].
- Uso corrente, sem página conferida: Comunicador por satélite; comunicador satelital; localizador de emergência; mensageiro por satélite.
- Variações de escrita: comunicador por satélit; telefone via satelete.

**Guincho** (`itm_guincho`), sinônimos acrescentados

- Em página aberta: guincho 12v [F16].
- Uso corrente, sem página conferida: guincho de cabo sintético.

**Extintor** (`itm_extintor`), sinônimos acrescentados

- Uso corrente, sem página conferida: extintor de pó; extintor vencido; recarga do extintor.

**Manilha** (`itm_manilha`), sinônimos acrescentados

- Em página aberta: manilha soft [F14]; soft shackle [F14].
- Uso corrente, sem página conferida: manilha de corda.

**Prancha de desatolagem** (`itm_prancha_desatolagem`), sinônimos acrescentados

- Em página aberta: prancha de tração [F14, F17]; rampa de desatolagem [F24].

### Intervalos

Intervalo genérico só entra com fonte (BAS-02). Cada linha abaixo vem de uma página aberta e lida em 01/12/2026, com o trecho que sustenta o número. Vale uma página por linha, sem misturar números de páginas diferentes. Quando a página dá uma faixa, entrou o menor valor, e a faixa inteira fica anotada aqui. Nenhuma linha depende de modelo de veículo, e o manual do veículo sempre manda. O campo `approved_by` ficou vazio em todas as linhas: é do responsável. O critério completo e o fator de uso severo estão em `estrutura.md`.

1 linha em `intervals.json` para itens deste sistema. Os outros itens ficam sem intervalo.

**Revisão do guincho** (`itm_revisao_guincho`): 12 meses

- Página: [Como Devem Ser Mantidos Os Guinchos Elétricos? Garanta O Desempenho Máximo E A Fiabilidade (Garlway Machinery)](https://pt.garlway.com/faqs/how-should-electric-winches-be-maintained).
- Trecho lido: "Lubrificação Anual das Engrenagens As engrenagens internas do guincho necessitam de lubrificação para funcionar suavemente e prevenir o desgaste. Isto deve ser feito pelo menos uma vez por ano."
- Observação: Página em português de fabricante estrangeiro, com texto de tradução automática. A linha é a periodicidade da revisão do guincho.
- Outras páginas lidas sobre o tema: [Voitto Crane, fabricante de guinchos e talhas](https://voittocrane.com/pt/blogue/como-utilizar-um-guincho-eletrico): três a seis meses (lubrificação do cabo); anualmente (ligações); [Voitto Crane, fabricante de guinchos e talhas](https://voittocrane.com/pt/blogue/o-que-e-um-guincho-eletrico-2): 3 meses ou 50 horas (contexto industrial); [Hangzhou Giant Lift, fabricante de guinchos](https://pt.g-lift.cn/news/industry-news/what-are-some-common-malfunctions-of-electric-winches.html): a cada 12 meses.
- Segurança: o item é tema de segurança (BAS-08); a linha espera a aprovação do responsável.

#### Temas procurados que ficaram sem linha

- Extintor (`itm_extintor`): a validade é de cinco anos contados da fabricação (Resolução CONTRAN 919/2022, lida em [Legisweb (texto da Resolução CONTRAN 919/2022)](https://www.legisweb.com.br/legislacao/?legislacao=429754); também [IPEM-PR (Instituto de Pesos e Medidas do Paraná)](https://www.ipem.pr.gov.br/Noticia/Extintor-de-Incendio-Veicular), [Portal do Trânsito](https://portaldotransito.com.br/noticias/conscientizacao/tira-duvidas/afinal-em-quais-veiculos-e-obrigatorio-o-extintor-de-incendio), [UOL Carros](https://uol.com.br/carros/noticias/redacao/2025/07/11/extintor-de-incendio-se-voce-instalar-no-carro-cuidado-com-risco-de-multa.htm), [Olhar Digital](https://olhardigital.com.br/curiosidades/2026/09/03/o-extintor-de-carro-que-esta-debaixo-do-banco-pode-estar-vencido-e-voce-nem-sabe-a-validade-e-de-5-anos-para-po-abc-mas-o-ponteiro-do-manometro-na-faixa-verde-nao-garante-que-a-carga-ainda-sai-o-te), [Inmetro (gov.br)](https://www.gov.br/inmetro/pt-br/acesso-a-informacao/perguntas-frequentes/avaliacao-da-conformidade/extintores-de-incendio/qual-o-prazo-para-recarga-e-manutencao-de-extintor-de-incendio)). Conta da fabricação, não da instalação, e o item já tem lembrete de validade próprio. A página de um órgão estadual de trânsito veio vazia e não conta como lida.
- Kit de primeiros socorros (`itm_kit_primeiros_socorros`): as páginas que pedem conferência a cada seis meses são de imprensa geral, de blog de fornecedor e de conteúdo patrocinado ([Jovem Pan](https://jovempan.com.br/brasil/guia-tecnico-10-itens-essenciais-para-ter-no-carro-em-viagens-de-verao), [Constamed, blog de fornecedor de material de saúde](https://blog.constamed.com.br/saude/kit-de-primeiros-socorros-o-essencial-para-casa-carro-e-viagens/), [G1 (conteúdo patrocinado por rede de farmácias)](https://g1.globo.com/sp/campinas-regiao/especial-publicitario/rede-drogal/noticia/2025/06/06/kit-primeiros-socorros-completo-como-montar-o-seu.ghtml)); nenhuma é de fabricante, entidade do setor ou imprensa técnica. O item tem lembrete de validade próprio.
- Cintas e manilhas: as páginas lidas não dão data fixa e mandam inspecionar antes de cada uso ([King 4x4, blog de loja de acessórios 4x4](https://www.king4x4.com.br/blog/cinta-de-reboque-guia-completo), [iRopes, fabricante de cordas](https://iropes.com/pt/blog/insights-4/master-4x4-recovery-with-heavy-duty-kinetic-rope-672), [Tecnotextil, fabricante de cintas têxteis (cartilha de inspeção de cintas de elevação)](https://www.tecnotextil.com.br/cartilhas/cartilha-de-inspecao-e-manuseio/condicoes-gerais-de-seguranca/), [Acrocabo, fabricante de cabos e cintas (cintas de elevação)](https://acrocabo.com.br/blog/protecao-e-medidas-de-seguranca-para-cintas-de-elevacao)); isso entrou como inspeção antes da viagem. O prazo de dois anos aparece só em página de produto de loja ([Gama 4x4, loja de acessórios 4x4 (página de produto)](https://gama4x4.com.br/kit-resgate-para-automovel-com-ferramenta-multi-funcoes-cinta-reboque-2-anilhas-reboque-compressor-de-ar-para-pneus.html)).
- Cabo do guincho (`itm_cabo_guincho`): o prazo de troca aparece só em blog de loja ([Dandaro 4x4, blog de loja de acessórios 4x4](https://blog.dandaro4x4.com.br/cabo-de-aco-para-guincho-eletrico/)); as páginas de fabricante de guinchos e talhas tratam de lubrificação e de uso industrial ([Voitto Crane, fabricante de guinchos e talhas](https://voittocrane.com/pt/blogue/como-utilizar-um-guincho-eletrico), [Voitto Crane, fabricante de guinchos e talhas](https://voittocrane.com/pt/blogue/o-que-e-um-guincho-eletrico-2)).

Para os itens que não aparecem acima não foi procurado intervalo: são peças trocadas quando gastam ou quebram, ou serviços feitos quando há necessidade. Sem fonte, o campo fica vazio (BAS-02).

### Inspeções antes da viagem

Cada tipo de ficha tem uma inspeção padrão, que vale para todo item sem linha própria. Inspeção específica só entra com fonte (BAS-04): a página sustenta o que conferir, e o momento de conferir vem do checklist. Os textos estão em `packages/texts/baseline.json`, sem número, sem marca e sem especificação: texto neutro nas linhas de segurança, voz do carro nas outras.

16 linhas específicas em `inspections.json` para itens deste sistema, com 13 textos.

**`inspection.item.base_guincho`**: Base de guincho (`itm_base_guincho`)

- Texto: "Base de guincho: conferir se os parafusos que prendem o guincho à base estão apertados."
- Segurança: sim, por guincho (BAS-08) e fixação (CHK-05).
- Página: [O Que Você Deve Verificar Duas Vezes Antes De Iniciar O Guincho? Um Checklist De Segurança Pré-Puxada Para Cada Recuperação](https://pt.garlway.com/faqs/what-should-you-double-check-before-starting-the-winch), Garlway Machinery (fabricante de guinchos, página em português de fabricante estrangeiro).
- Trecho lido: "Confirme se os parafusos que prendem o guincho à sua placa de montagem ou para-choque estão apertados. Um guincho solto pode se separar do veículo sob carga."

**`inspection.item.cabo_guincho`**: Cabo do guincho (`itm_cabo_guincho`)

- Texto: "Cabo do guincho: se é de aço, usar luva grossa e procurar fio quebrado, dobra ou ponto achatado. Se é corda sintética, procurar abrasão, corte ou marca de calor."
- Segurança: sim, por guincho (BAS-08).
- Página: [O Que Você Deve Verificar Duas Vezes Antes De Iniciar O Guincho? Um Checklist De Segurança Pré-Puxada Para Cada Recuperação](https://pt.garlway.com/faqs/what-should-you-double-check-before-starting-the-winch), Garlway Machinery (fabricante de guinchos, página em português de fabricante estrangeiro).
- Trecho lido: "Para cabo de aço, use luvas grossas e verifique se há fios quebrados (rebarbas), dobras ou pontos achatados. Para corda sintética, procure por abrasão significativa, cortes ou sinais de danos por calor (vitrificação), que a enfraquecem severamente."

**`inspection.item.chave_roda`**: Chave de roda (`itm_chave_roda`)

- Texto: "Confere se a chave de roda está comigo e em bom estado."
- Segurança: não.
- Página: [Revisão para viagens longas: checklist antes da estrada](https://blog.fras-le.com/revisao-para-viagens-longas), Fras-le (fabricante de materiais de fricção).
- Trecho lido: "garantir que macaco, chave de roda e triângulo estão no carro e em bom estado."
- Outras páginas lidas sobre o mesmo ponto: https://detran.es.gov.br/motorista-verifique-seu-carro-antes-de-viajar

**`inspection.item.cinta_recuperacao`**: Cinta de árvore (`itm_cinta_arvore`), Cinta de reboque (`itm_cinta_reboque`) e Extensão de cinta (`itm_extensao_cinta`)

- Texto: "Cinta: conferir se tem fio desfiado ou rasgo."
- Segurança: sim, por cintas (BAS-08).
- Página: [O Que Você Deve Verificar Duas Vezes Antes De Iniciar O Guincho? Um Checklist De Segurança Pré-Puxada Para Cada Recuperação](https://pt.garlway.com/faqs/what-should-you-double-check-before-starting-the-winch), Garlway Machinery (fabricante de guinchos, página em português de fabricante estrangeiro).
- Trecho lido: "Procure por qualquer desfiamento ou rasgos em protetores de tronco de árvore ou cintas de recuperação."

**`inspection.item.cinta_catraca`**: Cinta de catraca (`itm_cinta_catraca`)

- Texto: "Cinta de catraca: conferir se tem corte ou outra lesão. Cinta machucada não se usa."
- Segurança: sim, por cintas (BAS-08).
- Página: [Cuidados com as cintas](https://www.gvalle.com.br/cuidados-com-as-cintas/), Gvalle (fabricante de cintas).
- Trecho lido: "As cintas de amarração e elevação de cargas tem duração máxima de 6 meses a intempéries naturais. Caso a cinta sofra qualquer tipo de lesão, cortes, respingos químicos e outros, esta deverá ser descartada imediatamente."
- Observação: O prazo de 6 meses que a página dá não foi usado.

**`inspection.item.extintor`**: Extintor (`itm_extintor`)

- Texto: "Confere se o extintor está dentro da validade."
- Segurança: não.
- Página: [Motorista, verifique seu carro antes de viajar](https://detran.es.gov.br/motorista-verifique-seu-carro-antes-de-viajar), Detran-ES (órgão público de trânsito).
- Trecho lido: "condutor deve conferir se o extintor de incêndio, geralmente localizado abaixo do banco do carona dianteiro, está dentro do prazo de validade."
- Outras páginas lidas sobre o mesmo ponto: https://olhardigital.com.br/curiosidades/2026/09/03/o-extintor-de-carro-que-esta-debaixo-do-banco-pode-estar-vencido-e-voce-nem-sabe-a-validade-e-de-5-anos-para-po-abc-mas-o-ponteiro-do-manometro-na-faixa-verde-nao-garante-que-a-carga-ainda-sai-o-te

**`inspection.item.gancho_guincho`**: Gancho do guincho (`itm_gancho_guincho`)

- Texto: "Gancho do guincho: conferir se tem rachadura ou deformação e se a trava de segurança funciona."
- Segurança: sim, por guincho (BAS-08).
- Página: [O Que Você Deve Verificar Duas Vezes Antes De Iniciar O Guincho? Um Checklist De Segurança Pré-Puxada Para Cada Recuperação](https://pt.garlway.com/faqs/what-should-you-double-check-before-starting-the-winch), Garlway Machinery (fabricante de guinchos, página em português de fabricante estrangeiro).
- Trecho lido: "Verifique seu gancho quanto a rachaduras ou deformações e certifique-se de que a trava de segurança funcione corretamente."

**`inspection.item.guincho_cabos_eletricos`**: Guincho (`itm_guincho`) e Solenoide do guincho (`itm_solenoide_guincho`)

- Texto: "Guincho: conferir se os cabos que vão da bateria ao solenoide e ao motor do guincho estão firmes e sem corrosão."
- Segurança: sim, por guincho (BAS-08).
- Página: [O Que Você Deve Verificar Duas Vezes Antes De Iniciar O Guincho? Um Checklist De Segurança Pré-Puxada Para Cada Recuperação](https://pt.garlway.com/faqs/what-should-you-double-check-before-starting-the-winch), Garlway Machinery (fabricante de guinchos, página em português de fabricante estrangeiro).
- Trecho lido: "Verifique se os cabos que vão da bateria ao solenoide e motor do guincho estão seguros e livres de corrosão."

**`inspection.item.guincho_fixacao`**: Guincho (`itm_guincho`)

- Texto: "Guincho: conferir se os parafusos de fixação estão apertados e se a alavanca da embreagem engata e desengata sem esforço."
- Segurança: sim, por guincho (BAS-08) e fixação (CHK-05).
- Página: [O Que Você Deve Verificar Duas Vezes Antes De Iniciar O Guincho? Um Checklist De Segurança Pré-Puxada Para Cada Recuperação](https://pt.garlway.com/faqs/what-should-you-double-check-before-starting-the-winch), Garlway Machinery (fabricante de guinchos, página em português de fabricante estrangeiro).
- Trecho lido: "Confirme se os parafusos que prendem o guincho à sua placa de montagem ou para-choque estão apertados. Um guincho solto pode se separar do veículo sob carga. Além disso, verifique se a alavanca da embreagem engata e desengata suavemente."

**`inspection.item.macaco`**: Macaco (`itm_macaco`)

- Texto: "Confere se o macaco está comigo e em bom estado."
- Segurança: não.
- Página: [Revisão para viagens longas: checklist antes da estrada](https://blog.fras-le.com/revisao-para-viagens-longas), Fras-le (fabricante de materiais de fricção).
- Trecho lido: "garantir que macaco, chave de roda e triângulo estão no carro e em bom estado."
- Outras páginas lidas sobre o mesmo ponto: https://detran.es.gov.br/motorista-verifique-seu-carro-antes-de-viajar

**`inspection.item.macaco_alavanca`**: Macaco de alavanca alto (`itm_macaco_alavanca`)

- Texto: "Confere se o macaco de alavanca tem peça quebrada, trinca ou desgaste, principalmente onde metal encosta em metal."
- Segurança: não.
- Página: [Troubleshooting](https://hi-lift.com/resources/troubleshooting), Hi-Lift Jack Co. (fabricante de macacos, página em inglês).
- Trecho lido: "Check your jack for any broken parts that may prohibit it from functioning properly. Inspect for cracks, worn parts, especially in areas that are subject to metal on metal contact."

**`inspection.item.manilha`**: Manilha (`itm_manilha`)

- Texto: "Confere o corpo e o pino da manilha: sem corte, trinca, deformação nem corrosão, e com a rosca em bom estado."
- Segurança: não (segue a marcação do item, que é falsa).
- Página: [A segurança das manilhas na movimentação de cargas](https://revistaadnormas.com.br/2026/04/14/a-seguranca-das-manilhas-na-movimentacao-de-cargas), Revista AdNormas (revista técnica).
- Trechos lidos: "Todas as marcações devem estar legíveis e as roscas do pino e do corpo não podem estar danificadas." / "O corpo e o pino não podem estar danificados e devem estar livres de cortes, goivas, trincas visíveis, deformações e corrosão."
- Observação: A página trata de manilhas na movimentação de cargas.

**`inspection.item.triangulo`**: Triângulo de sinalização (`itm_triangulo`)

- Texto: "Confere se o triângulo está comigo e em bom estado."
- Segurança: não.
- Página: [Revisão para viagens longas: checklist antes da estrada](https://blog.fras-le.com/revisao-para-viagens-longas), Fras-le (fabricante de materiais de fricção).
- Trecho lido: "garantir que macaco, chave de roda e triângulo estão no carro e em bom estado."
- Outras páginas lidas sobre o mesmo ponto: https://detran.es.gov.br/motorista-verifique-seu-carro-antes-de-viajar

Este sistema tem 33 itens em ficha de acessório. 12 têm inspeção própria; os outros 21 usam a inspeção padrão da ficha.

Foi procurada página para Kit de primeiros socorros (`itm_kit_primeiros_socorros`), Corda cinética (`itm_corda_cinetica`), Guincho manual de alavanca (`itm_guincho_manual`), Manta do cabo de guincho (`itm_manta_cabo`), Patesca (`itm_patesca`), Ponto de ancoragem (`itm_ponto_ancoragem`), Macaco inflável (`itm_macaco_inflavel`) e Compressor de ar (`itm_compressor_ar`), sem achar uma que servisse pelo critério de fonte. Ficam na inspeção padrão da ficha.

### Inspeções de saída por terreno

Nenhum terreno aponta para componente deste sistema.

### Inspeções de volta por ocorrência

Nenhuma ocorrência aponta para componente deste sistema.

### Intervalos e inspeções com segurança

Além dos itens novos listados acima, estas linhas tratam de tema de segurança. O agente não aprovou nenhuma: ficam para o responsável aprovar na C5 (BAS-08).

- Intervalo de `itm_revisao_guincho` (Revisão do guincho): 12 meses.
- Inspeção antes da viagem de `itm_base_guincho` (Base de guincho): `inspection.item.base_guincho`.
- Inspeção antes da viagem de `itm_cabo_guincho` (Cabo do guincho): `inspection.item.cabo_guincho`.
- Inspeção antes da viagem de `itm_cinta_arvore` (Cinta de árvore): `inspection.item.cinta_recuperacao`.
- Inspeção antes da viagem de `itm_cinta_reboque` (Cinta de reboque): `inspection.item.cinta_recuperacao`.
- Inspeção antes da viagem de `itm_extensao_cinta` (Extensão de cinta): `inspection.item.cinta_recuperacao`.
- Inspeção antes da viagem de `itm_cinta_catraca` (Cinta de catraca): `inspection.item.cinta_catraca`.
- Inspeção antes da viagem de `itm_gancho_guincho` (Gancho do guincho): `inspection.item.gancho_guincho`.
- Inspeção antes da viagem de `itm_guincho` (Guincho): `inspection.item.guincho_cabos_eletricos`.
- Inspeção antes da viagem de `itm_solenoide_guincho` (Solenoide do guincho): `inspection.item.guincho_cabos_eletricos`.
- Inspeção antes da viagem de `itm_guincho` (Guincho): `inspection.item.guincho_fixacao`.

### O que ficou de fora

- Capacidade de carga de cinta, manilha, corda e guincho: é dado do fabricante do equipamento e campo do registro (BAS-03).
- Técnica de resgate (como ancorar, como puxar): não é conteúdo do dicionário.

### Pontos para a revisão do responsável

- Segurança entrou em tudo o que é cinta ou parte do guincho (BAS-08): extensão de cinta, cinta de árvore, cinta de catraca, corda cinética, manta do cabo, gancho, guia-cabo, controle, solenoide, revisão do guincho, base de guincho e guincho manual de alavanca.
- Casos de fronteira que levaram segurança e valem conferência: cinta de catraca (é amarração de carga, não resgate), manta do cabo de guincho, base de guincho e guincho manual de alavanca.
- Equipamento que carrega peso e ficou SEM segurança, por não ser cinta nem guincho: corrente de reboque, cambão, ponto de ancoragem, âncora de solo, os macacos, e também manilha e patesca (critério da primeira leva).
- Validade (data de fabricação ou de troca) entrou nas cintas, na corda cinética e nos macacos, no mesmo critério da primeira leva.
- Termos em inglês que entram como sinônimo: "tree saver" (cinta de árvore), "kinetic rope" (corda cinética), "farm jack" (macaco de alavanca alto), "hawse" (guia-cabo), "soft shackle" (manilha).
- "Catraca", sozinho, aponta para a cinta de catraca; "corrente", para a corrente de reboque; "triângulo", para o triângulo de sinalização.
- "Ferramentas de corte" junta facão, machado e serrote em um item só.
- A linha da manilha segue a marcação do item, que é falsa; a página usada trata de manilhas na movimentação de cargas. Vale decidir se manilha passa a ser tema de segurança.
- A linha da cinta de catraca vem de página sobre amarração e elevação de cargas.
- As linhas do guincho e a revisão do guincho vêm de página em português de fabricante estrangeiro; a do macaco de alavanca, de página em inglês do fabricante.
