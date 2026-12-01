# Baseline, sistema: recuperação

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

## O que foi coberto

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

## Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Cinta e guincho são tema de segurança (BAS-08). A marcação de validade diz só que o registro pede uma data de validade; nenhum prazo foi registrado. A baseline não guarda capacidade, torque nem dado de fábrica de veículo nenhum; o manual do veículo manda.

## Fontes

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

## Termos e de onde vieram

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

## O que ficou de fora

- O nome comercial pelo qual o macaco de alavanca alto é conhecido: é marca.
- Um termo parecido com manilha que não foi conferido em página nenhuma ficou fora.
- Carga de trabalho de cinta, manilha e guincho: é dado do fabricante do equipamento.
- Prazo de validade de extintor, cinta e kit: sem fonte vigente conferida, fica vazio.

## Pontos para a revisão do responsável

- Só os temas de BAS-08 (cintas e guincho) levam a marcação de segurança. Manilha e patesca trabalham junto com eles e não levam; conferir.
- "Cabo de aço" e "cabo sintético", sozinhos, apontam para o cabo do guincho.
- "Chupeta" aponta para o cabo de chupeta; "farmacinha" entra como gíria do kit de primeiros socorros.
- O componente se chama "Recuperação e segurança", para caber extintor e primeiros socorros.

## O que fica para a C2b

- Itens ainda não levantados: pá, luvas, âncora de solo, extensão de cinta, cinta de árvore, cambão, corrente, triângulo, lanterna, manta do cabo, macaco de alavanca alto (com nome genérico).
- Inspeções e intervalos, com fonte e aprovação do responsável; regra vigente do extintor.
