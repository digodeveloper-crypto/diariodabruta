# Baseline, sistema: elétrica

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

## O que foi coberto

12 itens e 67 sinônimos.

Componentes do sistema em `components.json`: Sistema elétrico (`cmp_eletrica`).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_bateria` | Bateria | peça de desgaste (`wear_part`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_alternador` | Alternador | peça de desgaste (`wear_part`) | Sistema elétrico (`cmp_eletrica`) | - | 5 |
| `itm_motor_partida` | Motor de partida | peça de desgaste (`wear_part`) | Sistema elétrico (`cmp_eletrica`) | - | 5 |
| `itm_farol_auxiliar` | Farol auxiliar | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_barra_led` | Barra de LED | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_tomada_12v` | Tomada 12 V | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 5 |
| `itm_tomada_usb` | Tomada USB | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 4 |
| `itm_bateria_auxiliar` | Bateria auxiliar | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 7 |
| `itm_radio_px` | Rádio PX | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 5 |
| `itm_fusivel` | Fusível | peça de desgaste (`wear_part`) | Sistema elétrico (`cmp_eletrica`) | - | 5 |
| `itm_inversor` | Inversor de tensão | elétrica (`electrical`) | Sistema elétrico (`cmp_eletrica`) | - | 6 |
| `itm_lampada_farol` | Lâmpada do farol | peça de desgaste (`wear_part`) | Sistema elétrico (`cmp_eletrica`) | - | 7 |

A amostra cobre bateria, alternador, motor de partida, fusível, lâmpada do farol e os acessórios elétricos mais lançados: farol auxiliar, barra de LED, tomadas, bateria auxiliar, rádio PX e inversor. Os acessórios usam a ficha elétrica, que pede de onde vem a energia, o fusível e como foi ligado.

## Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

## Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F2 | Portal do Trânsito | Dia do Motorista: saiba o que deve ser revisado na elétrica do carro | https://www.portaldotransito.com.br/noticias/dia-do-motorista-saiba-o-que-deve-ser-revisado-na-eletrica-do-carro/ |
| F3 | Revista O Mecânico | Bateria Automotiva em veículos leves | https://omecanico.com.br/bateria-automotiva-em-veiculos-leves/ |
| F4 | Autoentusiastas | Má ideia: ir para a trilha sem preparação | https://autoentusiastas.com.br/2016/05/uma-ideia-para-trilha-sem-estar-preparado/ |
| F5 | King4x4 (blog de loja) | O que é Overland 4x4? Guia de Equipamentos e Como Começar | https://www.king4x4.com.br/blog/o-que-e-overland-4x4-guia-completo-equipamentos-e-como-comecar |
| F6 | King4x4 (blog de loja) | 15 Acessórios Indispensáveis para Montar Overland | https://www.king4x4.com.br/blog/acessorios-para-overland-lista-completa |

## Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 13 de 62 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Bateria** (`itm_bateria`)

- Em página aberta: Bateria [F1, F2, F3, F4, F5, F6]; bateria principal [F2]; bateria do carro [F6]; bateria automotiva [F3].
- Uso corrente, sem página conferida: bateria de partida.
- Variações de escrita: bateira; batiria.

**Alternador** (`itm_alternador`)

- Em página aberta: Alternador [F1, F2, F3, F4].
- Uso corrente, sem página conferida: gerador; alternador de maior amperagem; revisão do alternador.
- Variações de escrita: auternador; alternadro.

**Motor de partida** (`itm_motor_partida`)

- Em página aberta: Motor de partida [F1, F3, F4]; partida [F1, F3, F4].
- Uso corrente, sem página conferida: motor de arranque; arranque; automático de partida.
- Variações de escrita: motor de patida.

**Farol auxiliar** (`itm_farol_auxiliar`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Farol auxiliar; farol de milha; milha; faróis de longo alcance; farol de LED auxiliar.
- Variações de escrita: farol de milia; farou auxiliar.

**Barra de LED** (`itm_barra_led`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Barra de LED; barra de luz; led bar; lightbar; barra de LED auxiliar.
- Variações de escrita: bara de led; barra de lede.

**Tomada 12 V** (`itm_tomada_12v`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Tomada 12 V; acendedor; tomada de acendedor; tomada auxiliar; acendedor de cigarro; tomada doze volts.

**Tomada USB** (`itm_tomada_usb`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Tomada USB; carregador USB; porta USB; entrada USB; saída USB.

**Bateria auxiliar** (`itm_bateria_auxiliar`)

- Em página aberta: Bateria auxiliar [F5].
- Uso corrente, sem página conferida: segunda bateria; bateria estacionária; bateria secundária; bateria extra; dual battery.
- Variações de escrita: bateria ausiliar; bateira auxiliar.

**Rádio PX** (`itm_radio_px`)

- Em página aberta: PX (abreviação) [F4]; rádio de comunicação [F4].
- Uso corrente, sem página conferida: Rádio PX; rádio amador; rádio comunicador; rádio faixa do cidadão.

**Fusível** (`itm_fusivel`)

- Em página aberta: Fusível [F3].
- Uso corrente, sem página conferida: fusível queimado; fusível lâmina; troca de fusível.
- Variações de escrita: fuzível; fusivil.

**Inversor de tensão** (`itm_inversor`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Inversor de tensão; inversor; inversor de energia; inversor 12v 110v; inversor de voltagem.
- Variações de escrita: inverçor; inversor de tenção.

**Lâmpada do farol** (`itm_lampada_farol`)

- Em página aberta: Lâmpada do farol [F2]; lâmpada [F2].
- Uso corrente, sem página conferida: lâmpada queimada; farol queimado; lâmpada de LED; lâmpada do farol baixo.
- Variações de escrita: lampida do farol; lâmpada do farou.

## O que ficou de fora

- Um nome comercial de lâmpada de LED muito usado: é marca.
- Um tipo de rádio que não foi conferido em página nenhuma ficou fora.
- Bitola de fio e amperagem de fusível: a pessoa preenche; a baseline não sugere valor.

## Pontos para a revisão do responsável

- Farol auxiliar, barra de LED, tomada 12 V, tomada USB e inversor não aparecem em nenhuma página aberta; são uso corrente.
- "Gerador" aponta para o alternador, que é uso antigo. No nicho, a palavra também serve para gerador portátil; conferir.
- "Rádio amador" aponta para o rádio PX, como muita gente fala, embora o radioamadorismo seja outro serviço; conferir.
- "Acendedor" aponta para a tomada 12 V.
- "Partida" e "arranque", sozinhos, apontam para o motor de partida; "automático de partida" também, embora seja uma peça dele.
- A central multimídia está no sistema interior, com a ficha elétrica.

## O que fica para a C2b

- Itens ainda não levantados: chave geral, relé, chicote, painel de interruptores, isolador e carregador de bateria auxiliar, painel solar, buzina, luz de ré e de trabalho, sensores, cabos e terminais de bateria.
- Inspeções específicas e intervalos com fonte.
