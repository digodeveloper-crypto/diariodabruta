# Baseline, sistema: carroceria

Levantamento da tarefa C2a (BAS-01), feito em 01/12/2026. Esta é a primeira leva: uma amostra de itens com sinônimos. O restante do sistema entra na segunda parte do levantamento (C2b).

## O que foi coberto

12 itens e 77 sinônimos.

Componentes do sistema em `components.json`: Carroceria (`cmp_carroceria`).

| Código | Nome | Ficha | Componente padrão | Marcações | Sinônimos |
| --- | --- | --- | --- | --- | --- |
| `itm_para_choque_impulsao` | Para-choque de impulsão | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_quebra_mato` | Quebra-mato | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 5 |
| `itm_protetor_carter` | Protetor de cárter | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_estribo` | Estribo | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_rock_slider` | Rock slider | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_santo_antonio` | Santo-antônio | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_capota_maritima` | Capota marítima | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_protetor_cacamba` | Protetor de caçamba | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_rack_teto` | Rack de teto | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 8 |
| `itm_engate_reboque` | Engate de reboque | acessório (`accessory`) | Carroceria (`cmp_carroceria`) | - | 6 |
| `itm_palheta_limpador` | Palheta do limpador | peça de desgaste (`wear_part`) | Carroceria (`cmp_carroceria`) | - | 7 |
| `itm_lavagem_tecnica` | Lavagem técnica | serviço (`service`) | Carroceria (`cmp_carroceria`) | serviço simples | 7 |

A amostra cobre proteções (para-choque de impulsão, quebra-mato, protetor de cárter, rock slider), acessórios de picape (estribo, santo-antônio, capota marítima, protetor de caçamba, engate), o rack de teto, a palheta do limpador e a lavagem técnica, que é serviço simples (PRD, seção 11).

## Intervalos e especificações

Nenhum intervalo, especificação, capacidade, torque ou fator foi registrado nesta entrega (BAS-02, BAS-03). Os campos ficam vazios até haver fonte anotada.

## Fontes

Páginas abertas e lidas em 01/12/2026. São referência de vocabulário; nada delas vira conteúdo do app, e nenhuma marca citada nelas entrou na baseline.

| Ref. | Publicação | Título da página | Endereço |
| --- | --- | --- | --- |
| F1 | Casa das Capotas (blog de loja) | Acessórios para picape: quais instalar primeiro? | https://blog.casadascapotas.com.br/acessorios-para-picape-instalar-primeiro/ |
| F2 | Keko (blog de fabricante) | Acessórios para Picape 2026: tendências, uso e legalidade | https://blog.keko.com.br/acessorios-para-picape/ |
| F3 | Olhar Digital | Santo Antônio de picape: para que serve e qual a origem do nome | https://olhardigital.com.br/2025/03/23/carros-e-tecnologia/santo-antonio-de-picape-para-que-serve-e-qual-a-origem-do-nome/ |
| F4 | King4x4 (blog de loja) | O que é Overland 4x4? Guia de Equipamentos e Como Começar | https://www.king4x4.com.br/blog/o-que-e-overland-4x4-guia-completo-equipamentos-e-como-comecar |
| F5 | AutoPapo | Calendário ensina a fazer a manutenção preventiva de carros | https://autopapo.com.br/noticia/calendario-de-manutencao-preventiva-de-carros/ |
| F6 | AutoPapo | Manutenção de carro: veja 5 itens normalmente esquecidos | https://autopapo.com.br/noticia/5-itens-manutencao-carro-esquecidos/ |

Duas das páginas são blog de loja e de fabricante de acessórios. Serviram só para conferir como o público chama os acessórios; nenhum produto nem marca delas entrou.

## Termos e de onde vieram

Cada nome e cada sinônimo foi procurado no texto das páginas abertas, depois de passar pela mesma normalização da busca do app (sem acento, sem plural, sem preposição). Onde o termo aparece, a referência da página vem entre colchetes. A procura é por texto: termo de uma palavra só que aparecia na página com outro sentido foi tirado à mão. Termo sem página fica marcado como uso corrente: é vocabulário que o agente conhece do nicho, não um fato conferido, e vale a revisão por amostragem (BAS-09). As variações de escrita são erros comuns de digitação e não têm fonte.

Neste sistema, 15 de 63 termos (nomes e sinônimos, sem contar as variações de escrita) aparecem em página aberta.

**Para-choque de impulsão** (`itm_para_choque_impulsao`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Para-choque de impulsão; overbumper; impulsão; para-choque dianteiro de aço.
- Variações de escrita: parachoque de impulsão; para-choque de impulção; over bumper.

**Quebra-mato** (`itm_quebra_mato`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Quebra-mato; bull bar; protetor frontal.
- Variações de escrita: quebramato; quebra-matu; qebra mato.

**Protetor de cárter** (`itm_protetor_carter`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Protetor de cárter; peito de aço; protetor do motor; chapa de proteção; skid plate; protetor de cárter de aço.
- Variações de escrita: protetor de cater.

**Estribo** (`itm_estribo`)

- Em página aberta: Estribo [F1, F2]; estribo lateral [F1, F2].
- Uso corrente, sem página conferida: estribo tubular; estribo de alumínio; degrau lateral.
- Variações de escrita: estrivo; istribo.

**Rock slider** (`itm_rock_slider`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Rock slider; slider; protetor de soleira; protetor lateral; rock rail.
- Variações de escrita: rock slaider; roque slider; rockslider.

**Santo-antônio** (`itm_santo_antonio`)

- Em página aberta: Santo-antônio [F1, F2, F3]; roll bar [F3].
- Uso corrente, sem página conferida: barra de proteção da caçamba; arco de proteção; santo antônio duplo; sto antonio (abreviação).
- Variações de escrita: santantonio; santo antonho.

**Capota marítima** (`itm_capota_maritima`)

- Em página aberta: Capota marítima [F1, F2].
- Uso corrente, sem página conferida: lona marítima; capota da caçamba; lona da caçamba; capota de lona.
- Variações de escrita: capota maritma; capota marítina.

**Protetor de caçamba** (`itm_protetor_cacamba`)

- Em página aberta: Protetor de caçamba [F1, F2].
- Uso corrente, sem página conferida: revestimento da caçamba; forro da caçamba; bedliner; liner da caçamba.
- Variações de escrita: protetor de cassamba; protetor de caçanba.

**Rack de teto** (`itm_rack_teto`)

- Em página aberta: Rack de teto [F4]; bagageiro [F1, F4]; rack [F1, F2, F3, F4].
- Uso corrente, sem página conferida: bagageiro de teto; barras de teto; longarina de teto; travessas de teto.
- Variações de escrita: rak de teto; raque de teto.

**Engate de reboque** (`itm_engate_reboque`)

- Em página aberta: Engate de reboque [F1, F2]; engate [F1, F2].
- Uso corrente, sem página conferida: engate traseiro; bola de reboque; engate removível.
- Variações de escrita: engate de reboqui; emgate de reboque.

**Palheta do limpador** (`itm_palheta_limpador`)

- Em página aberta: Palheta do limpador [F5, F6]; palheta [F5, F6]; limpador de para-brisa [F5, F6]; palheta traseira [F6].
- Uso corrente, sem página conferida: palheta do para-brisa; borracha do limpador.
- Variações de escrita: paleta do limpador; palheta do linpador.

**Lavagem técnica** (`itm_lavagem_tecnica`)

- Em página aberta: nenhum termo.
- Uso corrente, sem página conferida: Lavagem técnica; lavagem por baixo; lavagem de chassi; lavagem pós-trilha; lavagem completa; lavagem detalhada.
- Variações de escrita: lavajem técnica; lavagen tecnica.

## O que ficou de fora

- Um apelido do quebra-mato que não foi conferido em página nenhuma ("mata-cachorro") ficou fora.
- Capacidade de carga de rack, de engate e de estribo: é dado do fabricante do acessório e do veículo.

## Pontos para a revisão do responsável

- Para-choque de impulsão, quebra-mato, protetor de cárter, rock slider e lavagem técnica não aparecem em nenhuma página aberta; são uso corrente do nicho.
- O protetor de cárter está na carroceria. A alternativa seria o motor.
- "Peito de aço" e "skid plate" apontam para o protetor de cárter; "bagageiro", para o rack de teto.
- A legalidade de quebra-mato e de para-choque de impulsão não é assunto da baseline; nada foi registrado.

## O que fica para a C2b

- Itens ainda não levantados: para-choque traseiro, alargador de para-lama, para-barro, capota rígida, suporte de estepe, escada, película, proteção de pintura, borrachas de porta, faróis e lanternas, vidros.
- Inspeções específicas.
