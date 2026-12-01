# DESIGN: Diário da Bruta

A identidade visual que o app segue. Vale para `apps/mobile` (Android, iPhone e web) e para as páginas de `apps/public`.

- **Origem.** Identidade 01, "Rastro" (D-041), e protótipo 3, "O carro", escolhido pelo Rodrigo em 01/12/2026, como está. Nada dos outros quatro protótipos entra aqui.
- **Para quem.** A B5 monta o tema e o catálogo de componentes só com este documento. Os desenhos que o tema precisa (ícones, pneu, rastro, símbolo, ícone do app e o carro) estão no anexo A.
- **Precedência.** PRD, depois este documento, depois o protótipo. Onde o protótipo não atende o PRD, este documento corrige e diz onde (seção 13). As escolhas que o Rodrigo fez sobre o que divergia entre identidade, protótipo, spec e PRD estão na seção 14, "Decisões do Rodrigo (01/12/2026)", e o corpo do documento já segue todas elas.
- **Unidades.** Medidas em dp (pixel independente de densidade; na web, px de CSS). Tamanhos de letra em sp (crescem com a fonte do sistema). A tela de referência tem 360 × 800 dp.
- **Textos.** Todo texto de interface citado aqui é exemplo. O texto definitivo mora em `packages/texts`, nas três formas de apelido (D-044).

## Sumário

1. Princípios visuais
2. Cores
3. Tipografia
4. Espaço, forma e toque
5. Ícones
6. O carro
7. Componentes
8. Mapa do app e telas
9. Fonte do sistema em 200% e tela de 360 dp
10. Ícone do app e logotipo
11. A voz do carro
12. Regras de uso
13. O que este documento corrige ou acrescenta ao protótipo
14. Decisões do Rodrigo (01/12/2026)
15. Como foi medido
- Anexo A. Desenhos

---

## 1. Princípios visuais

1. **O carro é a tela inicial.** A picape genérica, de perfil e grande, com as peças tocáveis. O mesmo desenho, pequeno e com uma peça acesa, mostra onde fica cada coisa nas telas internas.
2. **Chapado e de alto contraste.** Grafite quase preto, laranja-sinal e branco. Sem textura, sem gradiente, sem foto decorativa.
3. **Uma família de letra, duas larguras.** Archivo larga (125%) grita como letreiro de lataria nos títulos curtos; Archivo normal (100%) faz o texto.
4. **O rastro é o fio.** Os blocos do pneu no chão fazem o divisor, o chão do carro, a barra de progresso do checklist e a marca da aba ativa.
5. **Estado nunca é só cor.** Todo estado tem palavra e ícone (PLT-15).
6. **Uma mão, sol, dedo sujo.** Alvos de 48 dp ou mais, ação principal no terço de baixo, texto de 7:1 no modo claro (PLT-13).
7. **A voz do carro só onde cabe.** Lembrete, checklist e o balão da tela inicial. O resto é texto neutro e claro.

---

## 2. Cores

### 2.1 As três cores da marca

Fixas, iguais nos dois modos. Aparecem na abertura, no ícone, no logotipo, na câmera, na notificação desenhada, no fusível em destaque e nas páginas web.

| Nome | Código | Uso |
| --- | --- | --- |
| `grafite` | `#16181b` | Fundo da abertura, da câmera e do ícone; texto e botão principal no claro; logotipo no claro. |
| `laranja` | `#ff6b1f` | Laranja-sinal: pneu e rastro do símbolo, fio do botão principal, rastro divisor, aba ativa, botão principal no escuro. |
| `branco` | `#f4f4f2` | Texto sobre grafite; logotipo no escuro; letra do ícone. |

Cores fixas de apoio, só nos lugares indicados:

| Nome | Código | Uso |
| --- | --- | --- |
| `papel` | `#ffffff` | Fundo das páginas web e do relatório. |
| `textoDocumento` | `#2b2e33` | Texto do relatório de venda impresso e desenho cinza da picape no relatório e na página da oficina. |
| `bordaCampoWeb` | `#8b9097` | Borda dos campos nas páginas web. |
| `contornoIcone` | `#676d74` | Contorno fino do ícone do app e do pneu do topo sobre fundo escuro (seção 10.4; ponto P4). |

### 2.2 Tokens do tema

Cada token tem um valor no claro e outro no escuro. A B5 cria o tema com estes nomes. Onde o valor difere da identidade 01 ou do protótipo, a última coluna diz o valor antigo e o ponto da seção 14 que trata da mudança.

| Token | Uso | Claro | Escuro | Antes (identidade ou protótipo) |
| --- | --- | --- | --- | --- |
| `fundo` | Fundo da tela, do topo, da barra e do rodapé de ação. | `#ffffff` | `#141619` | |
| `superficie` | Faixas, caixas de apoio, intervalo, sem sinal, botão leve. | `#f0efec` | `#202328` | |
| `cartao` | Fundo de cartão, item de lista, campo, pino. | `#ffffff` | `#202328` | |
| `texto` | Texto principal, contorno do carro cheio, borda de botão secundário e de chip. | `#16181b` | `#f4f4f2` | |
| `textoSuave` | Texto de apoio, rótulos, aba inativa, contorno do carro pequeno. | `#4a4f55` | `#b9bec4` | |
| `linha` | Divisores e bordas de cartão; corpo do carro pequeno; bloco vazio do progresso. Nunca é a única borda de um campo. | `#dedcd7` | `#33373d` | |
| `bordaCampo` | Borda de campo de digitar, em repouso. | `#908978` | `#717987` | Era `linha` (P3). |
| `acao` | Laranja de ação para desenho: peça acesa, fio elétrico, halo e ponto do carro, ícone de destaque, assinatura. Não é cor de texto no claro. | `#b83c06` | `#ff6b1f` | |
| `acaoTexto` | Laranja de ação quando é texto, ou fundo de texto (etiqueta do carro, "Lido da nota"). | `#902f05` | `#ff6b1f` | Era `#b83c06` no claro (P2). |
| `textoSobreAcao` | Texto sobre `acaoTexto`. | `#ffffff` | `#141619` | |
| `principal` | Fundo do botão principal e do botão Lançar. | `#16181b` | `#ff6b1f` | |
| `textoSobrePrincipal` | Texto e ícone do botão principal. | `#ffffff` | `#141619` | |
| `fioPrincipal` | Fio de 5 dp na base do botão principal (6 dp no Lançar). Só no claro. | `#ff6b1f` | nenhum | |
| `principalPressionado` | Fundo do botão principal pressionado. | `#2b2e33` | `#ff8a4c` | Novo (seção 7.2). |
| `pressionado` | Fundo de botão secundário, leve, cartão tocável e linha-botão pressionados. | `#e4e3df` | `#2b2f35` | Novo. |
| `rastro` | Rastro divisor, chão do carro, aba ativa, borda de cima da folha, progresso cheio, onda da voz. | `#ff6b1f` | `#ff6b1f` | |
| `venceEmBreve` | Estado "vence em breve": texto, ícone e borda. | `#754500` | `#ffbe3d` | Era `#8a5200` no claro (P2). |
| `vencido` | Estado "vencido": fundo do selo e do pino, ícone, borda do lembrete; texto de erro. | `#b0102e` | `#ff6f86` | |
| `textoSobreVencido` | Texto e ícone sobre `vencido`. | `#ffffff` | `#141619` | |
| `emDia` | Estado "em dia" e confirmação: texto e ícone. | `#185b31` | `#5fd68a` | Era `#1c6b39` no claro (P2). |
| `incompleto` | "Incompleto", "sem registro" e lacuna: texto, ícone e borda tracejada. | `#4b5058` | `#c3c8ce` | Era `#596069` no claro (P2). |
| `ia` | Fundo de campo preenchido pela leitura de foto, nota ou voz. | `#fff1e6` | `#3a2414` | |
| `iaBorda` | Borda do campo lido e texto "Lido da nota". | `#902f05` | `#ff8a4c` | Era `#b83c06` no claro (P2). |
| `falta` | Fundo do campo essencial que falta. | `#fff6db` | `#3a2f12` | |
| `faltaBorda` | Borda tracejada e título do campo que falta. | `#754500` | `#ffbe3d` | Era `#8a5200` no claro (P2). |
| `sombra` | Sombra do pino, da folha e do botão Lançar. | `rgba(22,24,27,.14)` | `rgba(0,0,0,.5)` | |
| `veu` | Véu atrás da folha. | `rgba(0,0,0,.45)` | `rgba(0,0,0,.45)` | |
| `veuLeve` | Véu atrás da oferta do plano, para o checklist continuar visível. | `rgba(0,0,0,.28)` | `rgba(0,0,0,.28)` | |

O modo segue o sistema do aparelho. Na conta, a pessoa pode fixar claro ou escuro. As páginas web de terceiros (oficina, relatório, transferência, site) são sempre claras, no `papel`.

### 2.3 Contraste dos pares de texto

Contraste pela fórmula do WCAG 2.1. Meta da PLT-13: 7:1 no modo claro. No escuro, a meta é 4,5:1 (o PRD não pede 7:1 à noite), e os pares abaixo de 7:1 estão marcados para ninguém usá-los em texto pequeno de leitura longa.

**Modo claro, com os valores deste documento**

| Texto | Fundo | Onde | Contraste | 7:1 |
| --- | --- | --- | --- | --- |
| `texto` `#16181b` | `fundo`/`cartao` `#ffffff` | Texto principal | 17,79 | sim |
| `texto` | `superficie` `#f0efec` | Faixas e caixas | 15,47 | sim |
| `texto` | `ia` `#fff1e6` | Valor lido da nota | 16,07 | sim |
| `texto` | `falta` `#fff6db` | Pergunta do campo que falta | 16,48 | sim |
| `texto` | `pressionado` `#e4e3df` | Botão secundário pressionado | 13,85 | sim |
| `textoSuave` `#4a4f55` | `fundo`/`cartao` | Rótulos, notas, detalhes | 8,27 | sim |
| `textoSuave` | `superficie` | Nota na faixa | 7,19 | sim |
| `textoSuave` | `ia` | Rótulo do campo lido | 7,47 | sim |
| `textoSuave` | `falta` | Ajuda do campo que falta | 7,66 | sim |
| `venceEmBreve` `#754500` | `fundo`/`cartao` | Selo e pino "vence em breve" | 8,05 | sim |
| `venceEmBreve` | `superficie` | | 7,00 | sim |
| `emDia` `#185b31` | `fundo`/`cartao` | Selo "em dia" | 8,14 | sim |
| `emDia` | `superficie` | | 7,08 | sim |
| `incompleto` `#4b5058` | `fundo`/`cartao` | Selo "incompleto", "sem registro", dado faltando | 8,12 | sim |
| `incompleto` | `superficie` | | 7,06 | sim |
| `textoSobreVencido` `#ffffff` | `vencido` `#b0102e` | Selo e pino "vencido" | 7,10 | sim |
| `vencido` | `fundo`/`cartao` | Texto de erro | 7,10 | sim |
| `faltaBorda` `#754500` | `falta` | Título "Marca · faltando" | 7,46 | sim |
| `iaBorda` `#902f05` | `ia` | "Lido da nota" | 7,31 | sim |
| `acaoTexto` `#902f05` | `fundo`/`cartao` | Texto em laranja de ação | 8,09 | sim |
| `acaoTexto` | `superficie` | | 7,04 | sim |
| `textoSobreAcao` `#ffffff` | `acaoTexto` | Etiqueta "Tomada", "Fusível" sobre o carro | 8,09 | sim |
| `textoSobrePrincipal` `#ffffff` | `principal` `#16181b` | Botão principal | 17,79 | sim |
| `textoSobrePrincipal` | `principalPressionado` `#2b2e33` | Botão principal pressionado | 13,62 | sim |
| `fundo` `#ffffff` | `texto` `#16181b` | Inverso: chip marcado, terreno marcado, número do bloco, selo "Confirmado pela oficina" | 17,79 | sim |
| `branco` `#f4f4f2` | `grafite` `#16181b` | Abertura, câmera, fusível em destaque, aviso curto, faixa "Segurança", topo do site | 16,15 | sim |
| `grafite` | `laranja` `#ff6b1f` | Faixa "Na trilha", botão laranja da abertura, "Baixar o app" | 6,25 | não (P2) |
| `grafite` | `branco` | Botão claro da abertura, cartão da notificação | 16,15 | sim |
| `textoDocumento` `#2b2e33` | `papel` | Relatório impresso | 13,62 | sim |

Valores da identidade 01 que o documento trocou no claro, por decisão do Rodrigo (P2): `#8a5200` dá 6,39; `#1c6b39` dá 6,54; `#596069` dá 6,36; `#b83c06` como texto dá 5,70 (5,15 sobre `ia`); branco sobre `#b83c06` dá 5,70.

O par grafite sobre laranja (6,25) fica abaixo de 7:1. Ele aparece só em texto grande e curto (faixa "Na trilha" em 13 sp de peso 800 e caixa alta; botões de 15 a 19 sp de peso 800). Fica como está, por decisão do Rodrigo (P2).

**Modo escuro**

| Texto | Fundo | Onde | Contraste | Nota |
| --- | --- | --- | --- | --- |
| `texto` `#f4f4f2` | `fundo` `#141619` | Texto principal | 16,46 | |
| `texto` | `superficie`/`cartao` `#202328` | | 14,31 | |
| `texto` | `ia` `#3a2414` | | 13,22 | |
| `texto` | `falta` `#3a2f12` | | 11,95 | |
| `texto` | `pressionado` `#2b2f35` | | 12,22 | |
| `textoSuave` `#b9bec4` | `fundo` | | 9,69 | |
| `textoSuave` | `superficie`/`cartao` | | 8,42 | |
| `textoSuave` | `ia` | | 7,78 | |
| `textoSuave` | `falta` | | 7,04 | |
| `textoSuave` | `pressionado` | | 7,19 | |
| `venceEmBreve` `#ffbe3d` | `fundo` | | 10,95 | |
| `venceEmBreve` | `cartao` | | 9,52 | |
| `emDia` `#5fd68a` | `fundo` | | 9,90 | |
| `emDia` | `cartao` | | 8,61 | |
| `incompleto` `#c3c8ce` | `fundo` | | 10,77 | |
| `incompleto` | `cartao` | | 9,36 | |
| `textoSobreVencido` `#141619` | `vencido` `#ff6f86` | Selo e pino "vencido" | 6,79 | abaixo de 7 |
| `vencido` | `fundo` | Texto de erro | 6,79 | abaixo de 7 |
| `faltaBorda` `#ffbe3d` | `falta` | | 7,95 | |
| `iaBorda` `#ff8a4c` | `ia` | | 6,23 | abaixo de 7 |
| `acaoTexto` `#ff6b1f` | `fundo` | | 6,37 | abaixo de 7 |
| `acaoTexto` | `cartao` | | 5,53 | abaixo de 7 |
| `textoSobreAcao` `#141619` | `acaoTexto` `#ff6b1f` | Etiqueta do carro | 6,37 | abaixo de 7 |
| `textoSobrePrincipal` `#141619` | `principal` `#ff6b1f` | Botão principal | 6,37 | abaixo de 7 |
| `textoSobrePrincipal` | `principalPressionado` `#ff8a4c` | Pressionado | 7,76 | |
| `fundo` `#141619` | `texto` | Inverso | 16,46 | |
| `branco` | `superficie` | Fusível em destaque no escuro | 14,31 | |
| `grafite` | `branco` | Aviso curto no escuro, faixa "Segurança" no escuro | 16,15 | |

Todos os pares do escuro passam de 4,5:1. Nenhum texto de corpo usa `acaoTexto`, `vencido` ou `iaBorda`: eles ficam em selo, rótulo e botão, sempre em peso 700 ou mais.

### 2.4 Contraste do que não é texto

Meta: 3:1 para o que a pessoa precisa ver para usar (borda de campo, caixa de marcar, ícone sozinho, contorno do ícone do app).

| Peça | Cores | Claro | Escuro | Regra |
| --- | --- | --- | --- | --- |
| Borda de campo (`bordaCampo`) | sobre `fundo` / `superficie` / `falta` / `ia` | 3,48 / 3,03 / 3,22 / 3,14 | 4,13 / 3,59 / 3,00 / 3,32 | Passa. |
| `linha` (divisor, borda de cartão) | sobre `fundo` / `cartao` | 1,37 | 1,51 / 1,32 | Só decora. Cartão e item tocáveis se reconhecem pelo texto e pela seta; nunca dependem da linha. |
| Botão secundário, chip, caixa de marcar, rádio (`texto`) | sobre `fundo` | 17,79 | 16,46 | Passa. |
| Ícone de estado (`vencido`, `venceEmBreve`, `emDia`, `incompleto`) | sobre `fundo` | 7,10 / 8,05 / 8,14 / 8,12 | 6,79 / 10,95 / 9,90 / 10,77 | Passa, e sempre vem com palavra. |
| Peça acesa (`acao`) sobre o corpo do carro pequeno (`linha`) | | 4,16 | 4,20 | Passa. |
| Contorno do carro pequeno (`textoSuave`) sobre `fundo` | | 8,27 | 9,69 | Passa. |
| Fio do botão principal (`laranja` sobre `grafite`) | | 6,25 | não existe | Passa. |
| `rastro` sobre `fundo` | aba ativa, divisor | 2,85 | 6,37 | No claro fica abaixo de 3:1. Por isso a aba ativa também muda a cor e o peso do rótulo, e o progresso do checklist tem texto ("7 itens · 2 marcados"). O rastro nunca é o único sinal. |
| Progresso: bloco cheio (`rastro`) contra vazio (`linha`) | | 2,08 | 4,20 | Idem: o texto do resumo é o sinal. |
| Ponto do carro: `acao` contra `vencido` | | 1,25 | 1,07 | Não distingue estado. O estado está no pino, com palavra e ícone. |
| Contorno do ícone (`contornoIcone` `#676d74`) | sobre `#141619` / `#202328` | | 3,47 / 3,01 | Passa (P4). O valor do protótipo, `#5b6067`, dá 2,86 / 2,49. |
| Ícone do app sem contorno (`grafite` sobre fundo escuro) | | | 1,02 / 1,13 | É o ponto fraco da identidade 01. Daí o contorno. |
| Borda de campo web (`#8b9097` sobre `papel`) | | 3,21 | | Passa. |

### 2.5 Regras de cor

1. **Botão principal.** No claro: fundo `grafite`, texto `branco` puro (`#ffffff`), fio `laranja` de 5 dp na base (17,79:1). No escuro: fundo `laranja`, texto `#141619`, sem fio (6,37:1). O laranja de ação da paleta 01, `#b83c06`, não é fundo de botão no claro: com texto branco dá 5,70:1, abaixo dos 7:1 da PLT-13. Medido de novo nesta tarefa; a D2a falava em 17:1, o valor exato é 17,79:1.
2. **Um botão principal por tela.** Ele fica no rodapé de ação ou é o Lançar da barra.
3. **Laranja.** `laranja` é sinal: rastro, fio, aba ativa, pneu do símbolo. `acao` e `acaoTexto` são o laranja que aponta (peça acesa, etiqueta, ícone de destaque). Nenhum dos dois é cor de estado.
4. **Vermelho só para "vencido" e erro.** Nada decorativo é vermelho.
5. **Estado nunca é só cor.** Selo e pino levam ícone e palavra. Lacuna e incompleto levam também borda tracejada.
6. **Campo lido pela IA** fica destacado (`ia` com `iaBorda`) até a pessoa confirmar. Depois de salvo, volta ao normal.
7. **Fundo escuro fixo** (abertura, câmera, notificação desenhada): usa `grafite` e `branco`, nos dois modos.
8. **Páginas de terceiros** usam só `papel`, `grafite`, `textoSuave` do claro, `superficie` do claro e o `laranja` no logotipo, no fio do botão e na borda do topo.

---

## 3. Tipografia

### 3.1 A família

- **Archivo**, de Omnibus-Type, licença SIL Open Font License 1.1 (arquivo `OFL.txt` em `doc/identidade/fontes/archivo/`, sem nome reservado). A licença permite embutir a fonte no app e na web. É a única família.
- Eixo de peso de 100 a 900 e eixo de largura de 62% a 125%. O app usa os pesos 400, 500, 600, 700 e 800 e as larguras 75%, 100%, 112% e 125%.
- O arquivo dos protótipos é um recorte latino em woff2 variável. Para o app, a B5 usa a Archivo completa e gera instâncias fixas para cada combinação usada (por exemplo "Archivo Expanded ExtraBold" para 800 em 125%), porque o React Native não aplica o eixo de largura de fonte variável de forma igual no Android e no iPhone. A web pode usar o arquivo variável com `font-stretch`.
- Algarismos de mesma largura (`tabular-nums`) em todo número: km, datas, contagens, fusível. O odômetro não "dança" quando muda.
- Pilha de reserva: `'Archivo', sans-serif`.

### 3.2 Escala

Tamanhos em sp, para a fonte do sistema em 100%. Altura de linha como fator do tamanho.

| Estilo | Tamanho | Linha | Peso | Largura | Caixa | Onde |
| --- | --- | --- | --- | --- | --- | --- |
| `odometro` | 42 | 1,0 | 800 | 112% | normal, espaçamento −0,01 em | Km da tela inicial. O "km" ao lado: 19 sp, 700, 100%. |
| `fusivel` | 32 | 1,05 | 800 | 100% | | Valor do fusível em destaque (ficha de elétrico). 30 sp no fusível grande do mapa elétrico; 22 sp no pequeno da folha da traseira. |
| `tituloVazio` | 26 | 1,1 | 800 | 125% | alta | Título de estado vazio ("Garagem vazia"). |
| `numeroGrande` | 26 | 1,05 | 800 | 112% | | Próximo vencimento no componente. Título das páginas web (26 sp no celular, 32 no computador; 30 e 40 no site). |
| `tituloSalvo` | 24 | 1,1 | 800 | 112% | | "Visita salva". |
| `nomeCarro` | 23 | 1,05 | 800 | 125% | alta | Apelido no topo da tela inicial; título das abas Histórico e Garagem. |
| `tituloFolha` | 22 | 1,1 | 800 | 112% | | Título de folha e da oferta. |
| `balaoGrande` | 22 | 1,3 | 700 | 100% | | Frase do carro na tela do lembrete. |
| `tituloTela` | 21 | 1,1 | 800 | 112% | | Título do cabeçalho interno. |
| `pergunta` | 20 | 1,25 | 800 | 100% | | Pergunta do campo que falta, pergunta da volta, data na linha do tempo (esta em 112%). |
| `botao` | 19 | 1,15 | 800 | 100% | | Botão principal e secundário; botões da abertura. 17 sp na oferta; 16 sp no botão pequeno. |
| `destaque` | 18 | 1,2 | 700 | 100% | | Valor de dado, nome do item em ficha, sugestão do dicionário, título de folha de item; frase do cartão "Na trilha" (18, 1,3, 700). |
| `balao` | 17 | 1,35 | 600 | 100% | | Frase do balão da tela inicial. |
| `item` | 17 | 1,2 | 700 | 100% | | Título de item de lista, linha-botão, histórico. Texto digitado no campo: 17 sp, 600. |
| `corpo` | 16 | 1,35 | 400 | 100% | | Texto corrido. Itens do checklist: 16 sp, 600, 1,35. |
| `apoio` | 15 | 1,4 | 600 | 100% | | Notas, legenda, segunda linha de dado. Cor `textoSuave`. |
| `detalhe` | 14 | 1,3 | 600 | 100% | | Segunda linha de itens de lista, rótulo da barra (700), nota do rodapé. Cor `textoSuave`. |
| `rotulo` | 13 | 1,2 | 800 | 125% | alta, espaçamento 0,06 em | Título de seção ("O que vence"), faixa "Na trilha", assinatura. |
| `rotuloCampo` | 13 | 1,2 | 700 | 100% | alta, espaçamento 0,04 em | Rótulo de campo e de dado. Os selos usam 13 sp sem caixa alta: 800 no de estado, 700 no de evidência. |
| `micro` | 12 | 1,2 | 800 | 125% | alta, espaçamento 0,05 em | Faixa "Segurança". A marca "estimado" usa 12 sp, 700, 100%, caixa alta, 0,05 em. |
| `pino` | 15 | 1,1 | 800 (nome) e 700 (estado) | 75% | | Pinos do carro e etiquetas de upgrade da ficha (P6). |

Regras:

1. Nada abaixo de 12 sp. Nenhum texto que a pessoa precisa ler fica abaixo de 13 sp.
2. Caixa alta só em rótulos de até quatro palavras, títulos de marca e no apelido do topo. Frases inteiras nunca.
3. A largura de 125% só em textos curtos, em uma linha: rótulo, apelido, título vazio. Texto de leitura é sempre 100%.
4. Itálico não existe. Texto que falta ("não informada") usa a cor `incompleto`; o protótipo tem itálico nesse caso e o app não usa, porque a palavra já diz.
5. O texto é alinhado à esquerda. Centralizado só na abertura, na câmera e no estado vazio.

---

## 4. Espaço, forma e toque

### 4.1 Escala de espaço

`2 · 4 · 6 · 8 · 10 · 12 · 14 · 16 · 18 · 22 · 24 · 30` dp.

| Uso | Valor |
| --- | --- |
| Margem lateral da tela | 16 |
| Margem lateral da tela inicial | 16 (8 do conteúdo que rola mais 8 de cada bloco, para o carro usar 344 dp) |
| Espaço entre blocos na área que rola | 16 (14 na tela inicial) |
| Respiro em cima e embaixo da área que rola | 14 em cima, 24 embaixo |
| Espaço entre itens de lista | 8 |
| Espaço entre rótulo e campo | 4 |
| Espaço entre campos lado a lado | 10 |
| Espaço entre chips | 8 |
| Espaço entre ícone e texto | 6 a 12 (6 em selo e título de seção; 10 em item; 12 em linha-botão) |
| Recheio do cartão | 12 em cima e embaixo, 14 dos lados |
| Recheio do item de lista | 8 em cima e embaixo, 12 dos lados |
| Recheio do rodapé de ação | 10 em cima, 16 dos lados, 14 embaixo; 8 entre botões |
| Recheio da folha | 10 em cima, 16 dos lados, 16 embaixo; 12 entre blocos |

### 4.2 Raios

| Raio | Onde |
| --- | --- |
| 4 | Faixa "Segurança", marca "estimado", etiqueta do carro |
| 5 | Selo de estado |
| 6 | Caixa de marcar, número do bloco do checklist, botão da web do topo |
| 8 | Campo de digitar, campo lido, aviso curto, foto |
| 10 | Botão, pino, botão de fechar folha, botão "Ficha", botão de voltar |
| 12 | Cartão, item de lista, opção, sugestão, terreno, fusível em destaque, botão da abertura |
| 16 | Cartão da notificação, trilho da chave |
| 18 | Cantos de cima da folha; botão Lançar |
| pílula | Chip, selo de evidência |
| círculo | Rádio, microfone, disparo da câmera, pneu do topo e do balão |
| 22,37% | Máscara do ícone do app (o sistema aplica) |

### 4.3 Bordas

| Espessura | Onde |
| --- | --- |
| 1 | Divisor entre linhas do checklist e das listas de marcar |
| 1,5 | Marca "estimado" |
| 2 | Cartão, item, pino, campo, chip, selo de evidência, divisor do topo, da barra e do rodapé |
| 2,5 | Botão secundário, caixa de marcar, rádio, tracejado de lacuna e de campo que falta |
| 3 | Sugestão principal, pergunta da revisão, opção marcada, pino "vence em breve", caixa do campo que falta, topo do bloco do checklist |
| 5 | Borda de cima da folha e da notificação (`rastro`) |
| 6 | Borda esquerda de lembrete, de "sem sinal", de aviso da leitura e do aviso curto |
| 8 | Borda esquerda do fusível em destaque |

Tracejado: traço 9, vão 7 no carro vazio; nos componentes, o tracejado padrão da plataforma em 2,5 dp.

### 4.4 Sombras

O visual é chapado. Sombra só em três peças, sempre dura e curta:

| Peça | Sombra |
| --- | --- |
| Pino do carro | 0 2 0 `sombra` (sem desfoque) |
| Botão Lançar | 0 4 12 `sombra`, mais o fio interno de 6 dp no claro |
| Folha | 0 −8 30 `sombra` |

Nada mais tem sombra (P5).

### 4.5 Toque e alcance

1. **Alvo mínimo de 48 × 48 dp** para tudo o que se toca (PLT-13). A área de toque pode ser maior que o desenho, nunca menor.
2. Alturas usadas: botão 56 (o pequeno, 48); item de lista e linha-botão 64; opção do apelido 64; chip 48; campo 52; botão de voltar e de fechar 48 × 48; aba 60; Lançar 76; pino 60; terreno 76; disparo da câmera 84.
3. **Entre dois alvos**, pelo menos 8 dp de distância ou uma borda comum que não deixe dúvida de qual se tocou.
4. **Ação principal no terço de baixo**: no rodapé de ação, preso acima da barra ou no fim da tela, ou no Lançar. Nunca só no topo.
5. Telas com rodapé de ação escondem a barra de navegação (tela de ficha, de lembrete, de checklist). A tela inicial, o histórico e as telas de aba mostram a barra.

### 4.6 Moldura da tela

```
┌──────────────────────────── 360 ────────────────────────────┐
│ barra de status do sistema                                    │
│ TOPO (tela inicial) ou CABEÇALHO (telas internas)  ~56–64 dp │  borda de baixo 2 dp `linha`
│                                                               │
│ ÁREA QUE ROLA: margem 16, blocos a 16                         │
│                                                               │
│ RODAPÉ DE AÇÃO (telas internas) ou BARRA (abas)    74 dp     │  borda de cima 2 dp `linha`
└───────────────────────────────────────────────────────────────┘
```

Telas internas abrem por cima da aba; voltar leva à aba de onde veio. Folhas sobem de baixo, no máximo 88% da altura, e rolam por dentro.

---

## 5. Ícones

1. **Grade de 24 dp**, traço de 2,2 com pontas e cantos redondos; setas, fechar e marcar em 2,6 a 2,8. Preenchido só em `aviso` e nos ícones de estado da identidade.
2. **Desenho próprio.** Nenhum ícone vem do sistema do celular nem de biblioteca de terceiros. Os desenhos estão no anexo A.
3. **Cor.** O ícone herda a cor do texto ao lado. Ícone de destaque em linha-botão e no título da pergunta usa `acao`.
4. **Tamanhos.** 16 em selo e etiqueta; 18 em título de seção e nota; 20 a 22 em chip, campo e botão pequeno; 24 padrão; 26 em botão, aba e item de lista; 28 no voltar; 30 a 34 em atalho e no Lançar; 40 no fusível e no "eu" da conta; 44 no microfone.
5. **Ícone sozinho** (voltar, fechar) sempre com rótulo para leitor de tela. Ícone ao lado de palavra é decorativo e fica escondido do leitor de tela.

Ícones do app, por grupo:

| Grupo | Ícones |
| --- | --- |
| Navegação | `carro`, `linhaTempo`, `lancar`, `bandeira`, `usuario`, `voltar`, `avancar`, `abaixo`, `fechar`, `menu` |
| Ações | `mais`, `check`, `editar`, `busca`, `filtro`, `compartilhar`, `camera`, `microfone`, `teclado`, `adiar`, `silenciar`, `sino`, `olho`, `olhoFechado`, `cadeado`, `lixeira`, `link`, `enviar` |
| Coisas do carro | `gota`, `raio`, `fusivel`, `bateria`, `tomada`, `local`, `chave`, `oficina`, `nota`, `foto`, `documento`, `hodometro`, `calendario`, `pessoas`, `lift`, `guincho`, `trilha`, `painel`, `caderno`, `conversa` |
| Estados de rede e aviso | `semSinal`, `fila`, `aviso`, `info`, `ok` |
| Estados de manutenção (identidade) | `e-breve` (relógio), `e-vencido` (triângulo cheio), `e-dia` (círculo com marca), `e-incompleto` (círculo tracejado) |
| Evidência | `ev-declarado` (lápis), `ev-evidencia` (foto com marca), `ev-oficina` (oficina com marca) |
| Terrenos | `agua`, `lama`, `areia`, `serra`, `pedra`, `poeira`, `asfalto` |

O pneu da marca (`pneu`, anexo A) também é ícone: rodas e pneus, assinatura do carro, topo da tela inicial.

---

## 6. O carro

O desenho central do protótipo 3. É sempre a mesma picape genérica de cabine dupla, de perfil, frente para a direita, sem grade, farol, emblema ou silhueta de fabricante (DSG-04). A geometria está no anexo A.

### 6.1 As três formas

| Forma | Onde | Como |
| --- | --- | --- |
| **Cheio** | Tela inicial, ficha do carro, cadastro, nova viagem, transferência, site | Corpo, barra do santo-antônio, snorkel, guincho e cardã em `texto`; vidros em `fundo`; rodas (o `pneu`) e lanterna em `laranja`; tomada em `fundo`. |
| **Pequeno com peça acesa** | Folha de peça, ficha, componente, mapa elétrico, lembrete, sugestão, histórico, revisão da volta, leitura da nota | Corpo em `linha` com contorno 2,5 em `textoSuave`; detalhes e rodas em `textoSuave`; a peça acesa em `acao`, com halo (círculo de raio 19, `acao` a 16% e contorno 3,5) e ponto (raio 7, `acao`, contorno 2,5 em `fundo`). Na tomada, aparecem o fio tracejado (traço 7, vão 4, 4 dp, `acao`), a bateria e o fusível. Na suspensão, os arcos sobre as rodas (7 dp, `acao`). |
| **Vazio** | Garagem vazia | Só contorno tracejado (3 dp, traço 9, vão 7) em `textoSuave`; rodas em `linha`; vidros vazados. |

Peças que acendem: `motor`, `diferencial`, `diferenciais` (os dois), `transferencia`, `admissao`, `cacamba`, `tomada`, `pneus`, `suspensao`, `guincho`.

O desenho pequeno tem rótulo para leitor de tela quando informa ("A picape com o diferencial traseiro em destaque"); quando só enfeita, fica escondido.

### 6.2 O palco da tela inicial

Medidas para 360 dp de tela, com fonte em 100%.

- Palco de 344 × 374 dp, centrado. O carro ocupa a largura toda, com o topo a 72 dp do topo do palco (escala 344/404 da caixa `0 14 404 186`).
- O chão é o rastro, a 228 dp do topo, com 12 dp de altura (blocos de 12).
- **Sete pinos**, em três linhas: a de cima (topo 0), a primeira de baixo (topo 244) e a segunda de baixo (topo 314). Cada pino tem 60 dp de altura.

| Pino | Linha | Esquerda | Largura | Ponto no carro (x, y da caixa do carro) | Estado no protótipo | Ao tocar |
| --- | --- | --- | --- | --- | --- | --- |
| Traseira | cima | 0 | 108 | 40, 110 | Informação: "Tomada 12V" | Folha da traseira |
| Admissão de ar | cima | 116 | 114 | 262, 26 | Vencido | Folha da admissão |
| Motor | cima | 238 | 106 | 322, 98 | Vence em breve: "Em 600 km" | Folha do motor |
| Diferencial | baixo 1 | 0 | 100 | 100, 150 | Informação: "A definir" | Tela do componente |
| Transferência | baixo 1 | 108 | 124 | 217, 151 | Sem registro | Folha da transferência |
| Suspensão | baixo 1 | 240 | 104 | 348, 138 | Informação: "Lift de 2"" | Folha da suspensão |
| Rodas e pneus | baixo 2 | 0 | 170 | 122, 188 | Informação: "265/70 R17 AT" | Folha de rodas e pneus |

- **Fio do pino ao ponto:** reta vertical da borda do pino até o ponto, 2,2 dp em `texto`, com um halo de 6 dp em `fundo` por baixo para cruzar o desenho sem sumir. Ponto de raio 6,5 em `acao` (em `vencido` quando o pino está vencido), contorno 3 em `fundo`.
- **Dica** ao lado do pino de rodas: ícone `info` e "Toque numa peça para ver e lançar.", 14 sp, `textoSuave`, na área de 164 × 60 dp a 180 dp da esquerda.
- **Pino:** fundo `cartao`, borda 2 em `linha`, raio 10, recheio 4 × 6, sombra dura. Duas linhas: nome (estilo `pino`, 800) e estado (ícone 17 + texto, estilo `pino`, 700, `textoSuave`).

| Estado do pino | Visual |
| --- | --- |
| Informação | Como acima; o ícone é o da peça (tomada, calendário, lift, pneu). |
| Vence em breve | Borda 3 em `venceEmBreve`; estado em `venceEmBreve` com `e-breve`. |
| Vencido | Fundo e borda `vencido`; nome e estado em `textoSobreVencido`; ícone `e-vencido`. |
| Sem registro | Borda tracejada 2,5 em `incompleto`; estado em `incompleto` com `e-incompleto`. |
| Pressionado | Fundo `pressionado` (no vencido, o próprio `vencido` escurecido pelo véu de 12% de preto). |

Regras do palco:

1. O pino mostra o **pior estado** da zona: vencido, depois vence em breve, depois sem registro, depois informação. Cada componente do veículo pertence a uma zona; a folha da zona lista todos os componentes dela; componente sem zona aparece em "O que vence" e no histórico. O mapa de componente para zona não é deste documento (P9).
2. Cada pino é um botão, com rótulo para leitor de tela "Nome: estado" ("Admissão de ar: vencido").
3. O palco é desenho mais pinos. A mesma informação está na lista "O que vence", logo abaixo; quem não enxerga o desenho não perde nada.
4. Em telas mais largas que 360 dp, o palco cresce na mesma proporção até 432 dp (escala 1,25) e centra. Em 200% de fonte, o palco muda de forma (seção 9.3).

### 6.3 A ficha do carro

Palco de 344 × 300 dp (estende 8 dp para cada lado), com o carro cheio e cinco etiquetas de upgrade de 48 dp de altura: Tomada 12V (cima, 0, 138, ponto 152, 106), Snorkel (cima, 146, 96, ponto 262, 26), Guincho (cima, 250, 94, ponto 394, 133), Lift de 2" (baixo, 0, 150, ponto 50, 136), 265/70 R17 AT (baixo, 168, 176, ponto 300, 194). Linha de cima no topo 4 com o fio saindo a 52; linha de baixo no topo 244. Etiqueta: fundo `cartao`, borda 2 (`texto` quando tocável, `linha` quando não), raio 10, ícone 20, texto estilo `pino` em 800. Só a da tomada é tocável no protótipo (leva à ficha de elétrico).

---

## 7. Componentes

Para cada componente: medidas e estados. Os estados que se aplicam a todos estão em 7.1; cada componente só diz o que muda.

### 7.1 Estados comuns

| Estado | Regra geral |
| --- | --- |
| Normal | Como descrito em cada componente. |
| Pressionado | Fundo `pressionado` (ou `principalPressionado` no botão principal). Sem mudança de tamanho. Volta ao soltar. |
| Foco (teclado, leitor de tela, web) | Contorno de 3 dp em `texto`, afastado 2 dp. Nunca some. |
| Desabilitado | Fundo `superficie`, texto e ícone `textoSuave`, borda tracejada 2 em `textoSuave`, ícone `cadeado` à esquerda e, logo abaixo, uma linha de `apoio` com o motivo ("Só o dono transfere o veículo."). Sem transparência: o texto continua com 7:1. Sem motivo escrito, não se desabilita: esconde-se. |
| Erro | Borda 2,5 em `vencido`; abaixo, ícone `aviso` em `vencido` e a mensagem em `apoio` 600, cor `texto`. Tom neutro, sem a voz do carro. A mensagem diz o que fazer. |
| Vazio | Lista ou bloco sem conteúdo: ícone `ok` (quando vazio é bom) ou `info`, uma frase de `corpo` em `textoSuave`, e a ação para encher, se houver. Nunca uma área em branco. |
| Carregando | O componente mantém o tamanho. Botão: troca o ícone por três blocos do rastro que acendem em sequência (600 ms por ciclo) e o texto pelo gerúndio ("Salvando…"); não aceita segundo toque. Lista vinda da rede: três linhas cinza de `superficie` com a altura do item. Com "reduzir movimento" ligado, os blocos ficam parados e só o texto muda. Dados locais não mostram carregando (PLT-14). |
| Sem sinal | O que funciona sem internet não muda. O que precisa de internet entra na fila (PLT-09): o botão continua ativo e, ao tocar, mostra o aviso curto "Na fila. Sai quando o sinal voltar." e o item aparece na fila de envio com ícone `fila` e "Aguardando sinal para …". O que não pode ir para a fila (pergunta sobre o carro, leitura ao vivo) fica desabilitado com o motivo "Precisa de internet". |

### 7.2 Botões

| Tipo | Medidas | Normal | Pressionado | Desabilitado |
| --- | --- | --- | --- | --- |
| **Principal** | Altura 56, largura total, raio 10, recheio 10 × 18, ícone 26 + 10 de espaço, texto `botao` | Claro: `principal` com fio interno de 5 dp em `fioPrincipal` na base. Escuro: `principal`, sem fio. | `principalPressionado`, fio mantido | Regra 7.1 |
| **Secundário** | Igual ao principal | Fundo transparente, borda 2,5 em `texto`, texto `texto` | `pressionado` | Regra 7.1 |
| **Leve** | Igual | Fundo `superficie`, texto `texto`, sem borda | `pressionado` | Regra 7.1 |
| **Texto** | Altura 48, sem fundo, texto 17 sp sublinhado (afastamento 3) | `texto` | Fundo `pressionado` | `textoSuave` sem sublinhado, com o motivo |
| **Pequeno** | Altura 48, largura do conteúdo, recheio 8 × 14, texto 16 sp, ícone 20 | Qualquer dos tipos acima | Idem | Idem |
| **Atalho** (foto e voz, no lançar) | Dois lado a lado, altura 84, ícone 30 em cima do texto 16 sp | Foto: principal. Voz: secundário. | Idem | Idem |

- Texto do botão é um verbo com o objeto: "Registrar a troca", "Lançar neste componente", "Enviar convite à Juliana". Nunca "OK" ou "Sim".
- Texto longo quebra em duas linhas; o botão cresce (nunca corta).
- Botões da abertura (fundo `grafite`): altura 58, raio 12, texto 19 sp 800. Claro (`branco` com texto `grafite`), laranja (`laranja` com texto `grafite`) e contorno (borda 2,5 `branco`, texto `branco`).
- O botão do Google é texto ("Entrar com Google"), sem o logotipo do Google (DSG-04).

### 7.3 Barra de navegação

- Altura 74, fundo `fundo`, borda de cima 2 em `linha`, recheio 0 × 4 e 6 embaixo. Cinco posições iguais.
- **Abas:** ícone 26 sobre o rótulo 14 sp 700, cor `textoSuave`, altura de toque 60, raio 10. **Ativa:** cor `texto`, 800, e uma barra de 4 dp em `rastro` encostada no topo da barra, com 56% da largura da aba e cantos de baixo de 3. A aba ativa tem o estado "página atual" para o leitor de tela.
- **Lançar,** no centro: 76 de altura, sobe 24 acima da barra, 2 dp de margem dos lados, raio 18, fundo `principal`, ícone `lancar` 34 sobre "Lançar" 15 sp 800 em `textoSobrePrincipal`. No claro, fio interno de 6 dp em `fioPrincipal` e sombra 0 4 12; no escuro, só a sombra. Pressionado: `principalPressionado`.
- Posições (P1): **Carro** (`carro`, abre a tela inicial), **Histórico** (`linhaTempo`), **Lançar**, **Viagens** (`bandeira`), **Conta** (`usuario`, abre a Conta como tela inteira).
- A barra some no teclado aberto e nas telas com rodapé de ação.

### 7.4 Topo da tela inicial

- Fundo `fundo`, borda de baixo 2 em `linha`, recheio 6 em cima, 12 à direita, 8 embaixo, 14 à esquerda.
- Pneu da marca num círculo `grafite` de 42 dp (recheio 4, pneu em `laranja`); no escuro, contorno de 1,5 em `contornoIcone`.
- Apelido em `nomeCarro`, caixa alta; embaixo, "Marca · placa" em 15 sp 600 `textoSuave` (sem placa: só a marca e o modelo).
- À direita, botão "Ficha": altura 48, borda 2 em `texto`, raio 10, ícone `documento` 22 e texto 16 sp 800. Abre a ficha do carro.
- Apelido longo (até 30 caracteres): quebra em até duas linhas; passando disso, reticências e o nome inteiro no rótulo do leitor de tela.

### 7.5 Cabeçalho interno

- Fundo `fundo`, borda de baixo 2 em `linha`. Botão de voltar 48 × 48 com ícone 28 (ou `fechar` quando a tela é uma tarefa que se abandona, como lançar e câmera).
- Duas linhas: sobretítulo em 13 sp 700 caixa alta `textoSuave` (o contexto: "Passo 1 de 2", "Componente", "1.800 km · 6 dias · Água e Lama") e título em `tituloTela`.
- O sobretítulo corta com reticências em uma linha com fonte em 100%; com fonte maior, quebra em até duas linhas (seção 9).

### 7.6 Rodapé de ação

- Preso embaixo, fundo `fundo`, borda de cima 2 em `linha`, recheio 10 × 16 × 14, espaço 8 entre itens.
- Um botão principal e, se houver, um secundário embaixo dele. Uma nota de `detalhe` pode vir em cima do botão ("Fica salvo como incompleto e você recebe um lembrete em 24 horas.").

### 7.7 Campos

| Peça | Medidas e visual |
| --- | --- |
| **Rótulo** | Em cima do campo, `rotuloCampo` em `textoSuave`. Opcional diz "(opcional)" no rótulo. |
| **Campo** | Altura mínima 52, recheio 10 × 12, borda 2 em `bordaCampo`, raio 8, fundo `cartao`, texto 17 sp 600 em `texto`. Dica (vazio) em `textoSuave` 500. Ícone à esquerda 24 com 8 de espaço. |
| Foco | Borda 2,5 em `texto`. |
| **Lido pela IA** | Fundo `ia`, borda `iaBorda`. No rótulo, depois do nome, "Lido da nota" em `iaBorda` 800 sem caixa alta. Fica assim até confirmar. |
| **Faltando** | Fundo `falta`, borda tracejada 2,5 em `faltaBorda`. |
| **Erro** | Regra 7.1. |
| Desabilitado | Regra 7.1; somente leitura (registro herdado, convidado) mostra o valor como dado (7.12), sem caixa de campo. |
| **Busca** | Campo com ícone `busca`; texto 18 sp 700. |
| **Número grande** | Distância e dias: número 30 sp 800 em 112%, unidade ("km", "dias") 16 sp 700 `textoSuave` à direita, dentro do campo. |
| **Placa** | Caixa alta, espaçamento 0,08 em, 800. |
| **Transcrição** | Área de 3 linhas, 19 sp 700, altura mínima 96. |

**Caixa do campo que falta** (ficha de fluido): caixa com recheio 12, borda tracejada 3 em `faltaBorda`, raio 12, fundo `falta`. Dentro: título "Marca · faltando" (ícone `e-incompleto` 18 e `rotuloCampo` 800 em `faltaBorda`); a pergunta em `pergunta`; a ajuda em `apoio` `textoSuave`; o campo (fundo `cartao`); dois botões pequenos secundários lado a lado ("Não sei" e "Foto do rótulo"), cada um com largura total da metade; e uma nota explicando o "Não sei".

### 7.8 Escolhas

| Peça | Medidas | Normal | Marcado | Pressionado |
| --- | --- | --- | --- | --- |
| **Chip** | Altura 48, recheio 6 × 14, borda 2 em `texto`, pílula, texto 15 sp 700 (16 nas grades de chips), ícone 20 | Transparente, texto `texto` | Fundo `texto`, texto `fundo`; ícone `check` antes do texto na volta da viagem | `pressionado` |
| **Filtro** (histórico) | Chip em uma linha que rola na horizontal, sem barra de rolagem, margem 16 nas pontas | | Só um marcado | |
| **Caixa de marcar** | 30 × 30, borda 2,5 em `texto`, raio 6, ícone `check` 22 | Vazia | Fundo `texto`, `check` em `fundo` | Na linha inteira |
| **Linha de marcar** | Altura mínima 52 (56 no checklist), caixa à esquerda, texto `item` ou `corpo` 600; divisor 1 em `linha` | | Texto riscado (2 dp) em `textoSuave` no checklist; em 800 na lista de upgrades | `pressionado` |
| **Opção com rádio** (apelido) | Altura mínima 64, recheio 10 × 12, borda 2 em `linha`, raio 12, rádio de 26 com borda 2,5; título 18 sp 700, exemplo 15 sp `textoSuave` | | Borda 3 em `texto`, faixa interna de 6 dp em `rastro` à esquerda, rádio cheio (miolo a 4 dp da borda) | `pressionado` |
| **Chave** (liga e desliga) | Linha de 64 com texto à esquerda; trilho 56 × 32, borda 2,5 em `texto`, raio 16; bolinha 21 | Trilho `fundo`, bolinha `textoSuave` à esquerda; a segunda linha diz o efeito ("Desligado: as notas fiscais ficam com você") | Trilho `texto`, bolinha `fundo` à direita; a segunda linha muda | `pressionado` na linha |
| **Terreno** | Grade de 3 colunas, espaço 8; cada um com altura 76, ícone 28 sobre o texto 15 sp 700, borda 2 em `linha`, raio 12 | | Fundo e borda `texto`, texto `fundo` | `pressionado` |

Toda escolha tem o estado para leitor de tela (marcado, não marcado, selecionado).

### 7.9 Selos

**Selo de estado.** Raio 5, recheio 3 × 8 (6 à esquerda), ícone 16 + 5, texto 13 sp 800, uma linha.

| Estado | Ícone | Palavra | Visual |
| --- | --- | --- | --- |
| Vencido | `e-vencido` | "Vencido" | Fundo `vencido`, texto `textoSobreVencido` |
| Vence em breve | `e-breve` | "Vence em breve" ou o que falta ("Em 600 km") | Borda 2 e texto em `venceEmBreve` |
| Em dia | `e-dia` | "Em dia" | Borda 2 e texto em `emDia` |
| Incompleto | `e-incompleto` | "Incompleto" | Borda tracejada 2 e texto em `incompleto` |
| Sem registro | `e-incompleto` | "Sem registro" | Igual ao incompleto |

**Selo de evidência.** Pílula, borda 2 em `texto`, recheio 3 × 10 (7 à esquerda), ícone 16 + 5, texto 13 sp 700. Sempre com a palavra; nunca julga, só mostra (princípio 11 do PRD).

| Nível | Ícone | Palavra | Visual |
| --- | --- | --- | --- |
| Declarado | `ev-declarado` | "Declarado" | Borda tracejada |
| Com evidência | `ev-evidencia` | "Com evidência" | Borda contínua |
| Confirmado pela oficina | `ev-oficina` | "Confirmado pela oficina" | Fundo `texto`, texto `fundo` |

**Estimado.** Ao lado do km estimado: ícone `info` 13, "estimado" em `micro` de 700 e 100%, borda 1,5 em `textoSuave`, raio 4, recheio 1 × 5, cor `textoSuave`.

**Segurança.** Faixa antes do texto do item de segurança: "Segurança" em `micro`, recheio 2 × 8, raio 4. Claro: fundo `grafite`, texto `branco`. Escuro: fundo `branco`, texto `grafite`.

### 7.10 Cartões e listas

| Peça | Medidas e visual |
| --- | --- |
| **Cartão** | Fundo `cartao`, borda 2 em `linha`, raio 12, recheio 12 × 14. Cartão de destaque (último registro, revisão criada, sugestão principal) tem borda em `texto`. |
| **Título de seção** | `rotulo` em `textoSuave`, ícone 18 opcional, 8 de espaço embaixo. Pode levar a contagem: "Upgrades · 5". |
| **Item do que vence** | Botão de largura total, altura mínima 64, recheio 8 × 12, borda 2 em `linha`, raio 12. Ícone de estado 26 colorido; nome em `item`; componente em `detalhe`; selo à direita (14 sp). |
| **Lacuna** | Como o item, com borda tracejada em `incompleto`, sem toque no corpo; à direita, botão pequeno secundário "Informar". |
| **Linha-botão** | Largura total, altura mínima 64, divisor de baixo 2 em `linha`; ícone 26 em `acao`, título `item`, segunda linha `detalhe`, `avancar` à direita. Solta: com borda 2 e raio 12, fundo `cartao`. |
| **Item do histórico** | Botão de largura total, recheio 10 × 12, borda 2 (em `texto` na linha do tempo), raio 12. Carro pequeno de 80 com a peça acesa; à direita: componente em 13 sp 800 caixa alta `textoSuave`, item em `item`, detalhe em `detalhe`, selo de evidência. |
| **Data da linha do tempo** | Data em `pergunta` 112% e km em 16 sp 700 `textoSuave`, na mesma linha (quebra se não couber). |
| **Dado** | Rótulo em `rotuloCampo` `textoSuave` sobre o valor em `destaque`. Dois dados lado a lado em duas colunas iguais com 10 de espaço. Valor que falta: "não informada" em `incompleto`. O valor quebra em qualquer ponto se não couber. |
| **Sanfona** | Borda 2 `linha`, raio 12. Cabeçalho de 56: ícone `abaixo` (gira 180° aberto), título 17 sp 700, contagem 14 sp `textoSuave` à direita. Corpo recuado 46 à esquerda, linhas de 16 sp com divisor 1. |
| **Histórico do componente** | Lista com uma barra de 6 dp em `rastro` à esquerda, recuo 16; data e km em 17 sp 700; detalhe em 15 sp `textoSuave`. |
| **Faixa do carro pequeno** | Fundo `superficie`, raio 12, recheio 8 × 10; carro pequeno de 116 com a peça acesa; nome em `destaque`, ficha em 14 sp `textoSuave`. |

Listas vazias seguem a regra 7.1 com estas frases de exemplo: histórico "Nenhum registro ainda. O primeiro lançamento aparece aqui."; o que vence "Nada vencendo agora."; bloco do checklist "Nada vence por data até a volta." (com `ok` em `emDia`).

### 7.11 Folha e aviso curto

**Folha** (sobe de baixo): fundo `fundo`, cantos de cima 18, borda de cima 5 em `rastro`, recheio 10 × 16 × 16, espaço 12, no máximo 88% da altura, rola por dentro. Topo: título em `tituloFolha` e botão fechar 48 × 48 com fundo `superficie` e raio 10. Véu `veu` atrás; tocar no véu fecha. Sobe em 220 ms; com "reduzir movimento", aparece sem animação. O foco do leitor de tela vai para o título ao abrir e volta ao que a abriu ao fechar.

Folha de peça (tela inicial): título com o nome da zona, carro pequeno de 200 com a peça acesa, as linhas da zona (nome em 18 sp 700, detalhe em 15 sp `textoSuave`, selo à direita) e os botões empilhados, com "Lançar aqui" (principal) por último.

**Aviso curto**: 16 dp das bordas, 96 dp acima do fundo, fundo `grafite`, texto `branco` 15 sp 700 (no escuro, fundo `branco` e texto `grafite`), borda esquerda 6 em `laranja`, raio 8, recheio 12 × 14. Fica 2,4 s; anunciado ao leitor de tela. Só confirma o que aconteceu ("Lembrete adiado: 500 km."). Erro nunca vai em aviso curto: vai na tela.

### 7.12 Odômetro

Rótulo "Odômetro" em 13 sp 700 caixa alta `textoSuave` com espaçamento 0,08 em, seguido da marca "estimado" quando for; embaixo, o número em `odometro` e " km" em 19 sp. À direita, embaixo, botão pequeno leve "Atualizar". Km confirmado não leva a marca.

### 7.13 A voz: balão, cartão "Na trilha" e assinatura

| Peça | Medidas e visual |
| --- | --- |
| **Balão** | Pneu em círculo `grafite` de 44 (recheio 5, pneu `laranja`), alinhado a 18 dp do topo, 12 de espaço; frase em caixa com fundo `cartao`, borda 3 em `texto`, raio 14 14 14 2, recheio 12 × 14, `balao`. Bico: triângulo `texto` de 12 × 14 saindo da esquerda, a 10 da base. No escuro, o círculo do pneu ganha contorno 1,5 em `contornoIcone`. |
| **Balão grande** (tela do lembrete) | Frase em `balaoGrande`, recheio 14 × 16; pneu de 52 a 30 do topo. |
| **Cartão "Na trilha"** | Fundo `cartao`, borda 2 em `texto`, raio 10. Faixa de cima `laranja` com "Na trilha" em `rotulo` `grafite` (recheio 7 × 12); a frase em 18 sp 700, 1,3 (recheio 12 12 10); o rastro como divisor (14 de altura, margem 12); a assinatura. |
| **Assinatura** | "— " e o apelido em `rotulo` (800, 125%, caixa alta), cor `texto`, com o pneu de 18 em `acao` depois do nome. Na tela do lembrete, recuada 60 para alinhar com a frase. |

### 7.14 Elétrico

**Fusível em destaque.** Recheio 12 × 14, raio 12, fundo `grafite` (no escuro, `superficie`), texto `branco`, borda esquerda 8 em `laranja`. Ícone `fusivel` 40 em `laranja`; rótulo "Fusível" 13 sp 800 caixa alta; valor em `fusivel`; local em 19 sp 700. Variante pequena (folha da traseira): valor 22 sp, local 16 sp 600 sem caixa alta. Variante grande (mapa elétrico): botão com altura mínima 96, valor 30 sp, `avancar` 26 em `branco`.

**Etiqueta sobre o carro** ("Tomada", "Fusível 15 A"): recheio 2 × 8, raio 4, fundo `acaoTexto`, texto `textoSobreAcao` 13 sp 800; uma haste de 2,5 em `acaoTexto` desce até a peça.

**Linha do mapa elétrico.** Botão de largura total, recheio 12, borda 2 `linha`, raio 12. Ícone da peça em caixa `superficie` de 44 com raio 10; nome em 18 sp 700; linhas com ícone 18 e 15 sp 600 `textoSuave` (local, origem); a linha do fusível em 16 sp 800 `texto`. Ligação não informada: borda tracejada `incompleto`, selo "Incompleto" com o texto e botão "Informar".

### 7.15 Lançar e leitura

| Peça | Medidas e visual |
| --- | --- |
| **Sugestão** | Botão de largura total, altura mínima 64, recheio 8 × 12, borda 2 `linha`, raio 12. À esquerda, carro pequeno de 70 com a peça acesa (ou ícone `gota` centrado em 70); título `destaque`, detalhe 14 sp `textoSuave`; `avancar`. A primeira, mais provável, tem borda 3 em `texto`. "Criar item" tem borda tracejada e ícone `mais`. |
| **Aviso da leitura** | Recheio 10 × 12, raio 10, fundo `ia`, borda esquerda 6 `iaBorda`, ícone `info` 22 em `iaBorda`, texto 16 sp 600: "Nada é salvo antes de você conferir. O que a leitura achou está destacado." |
| **Campo lido** | Recheio 7 × 10, raio 8, rótulo + valor 17 sp. Lido: `ia`/`iaBorda`. Faltou: fundo `falta`, borda tracejada 2,5, "Não veio na nota" em `faltaBorda`. |
| **Pergunta do que faltou** | Caixa com borda 3 `texto`, raio 12, recheio 12; ícone `conversa` 24 em `acao` e a pergunta em 17 sp 700; chips de resposta. |
| **Microfone** | Círculo de 96, fundo `principal`, ícone 44, anel de 10 em `superficie`; "Ouvindo…" 20 sp 700; onda de 21 barras de 6 dp em `rastro`, altura de 14 a 48. Com "reduzir movimento", as barras ficam paradas. |
| **Câmera** | Fundo `grafite`. Moldura de 250 com quatro cantos de 34 × 34 e 5 dp em `laranja`. Dicas em 17 sp 600 `branco`, centradas; "Sem localização: a foto é limpa antes do envio." em 14 sp. Disparo: anel de 84 com borda 5 `branco` e miolo `laranja`. |

### 7.16 Checklist

| Peça | Medidas e visual |
| --- | --- |
| **Resumo** | Progresso em rastro de 150 de largura: um bloco (duas garras de 12 × 12, a 30 de passo) por item; marcado em `rastro`, não marcado em `linha`; rótulo para leitor de tela "2 de 7 marcados". Ao lado: "7 itens · 2 marcados" em 17 sp 700 e a frase do carro em 15 sp 600 `textoSuave`. |
| **Bloco** | Borda de cima 3 em `texto`, recheio 8 em cima. Título 18 sp 800 112% com número em quadrado de 26 (fundo `texto`, número `fundo` 15 sp, raio 6) e a contagem à direita (14 sp 700 `textoSuave`). |
| **Item** | Linha de marcar com altura mínima 56; faixa "Segurança" em cima do texto quando for; embaixo, quem marcou ("Marcado por Bia") ou "Ninguém marcou ainda" em 14 sp 700 `textoSuave`. Item de lacuna leva o botão pequeno "Informar", recuado 42. Segurança vem primeiro no bloco (CHK-05). |
| **Item oculto no plano gratuito** | Contagem com cadeado: "2 itens com detalhe no plano pago", 14 sp 700 `textoSuave`, ícone `cadeado` 16. No exemplo dos protótipos são 4 itens ocultos ao todo (CHK-06): 2 no bloco "pelo que o carro tem", 1 em "pelo terreno" e 1 em "lacunas". |
| **Cartão de calibragem** | Cartão com título de seção (ícone `documento`), texto 16 sp e botão pequeno secundário "Abrir o cartão". |

**Oferta do plano** (dentro do checklist, tom neutro): folha aberta sobre o checklist dessaturado a 60%, com `veuLeve`, no máximo 66% da altura. Título 22 sp 800 112%; a contagem oculta com cadeado; dois quadros lado a lado (recheio 10, borda 2 `linha`, raio 10): rótulo 13 sp 800 caixa alta, preço 18 sp, explicação 14 sp; lista do que libera com `check` em `emDia`; a frase do que continua grátis em 17 sp. Botões: principal ("Testar 30 dias, sem cartão") e secundário com a saída gratuita ("Continuar no manual"), os dois sempre visíveis sem rolar. Preço vem da configuração, nunca fixo no código.

### 7.17 Estados de tela

| Estado | Visual |
| --- | --- |
| **Garagem vazia** | Topo simples "Garagem" com o primeiro nome. No centro: carro vazio de 290, rastro cinza (`linha`) embaixo, título em `tituloVazio`, texto 18 sp `textoSuave`, centrados. Rodapé com "Cadastrar veículo". |
| **Sem sinal** | Faixa no topo da área que rola: recheio 10 × 12, fundo `superficie`, borda esquerda 6 em `textoSuave`, ícone `semSinal` 22, texto 14 sp 600: o que funciona. Abaixo, cartão "Fila de envio · 2" com cada item (ícone `foto` ou `link` 24, nome 16 sp 700, estado 14 sp `textoSuave`) e a nota de que sai sozinho. A barra de status do sistema já mostra a falta de sinal; o app não desenha outra. |
| **Erro de leitura** | Cabeçalho "Não foi possível ler a foto"; a foto ilegível em 200; caixa `superficie` com ícone `aviso` 26 em `textoSuave` e o texto em 17 sp; rodapé com "Lançar à mão" (principal) e "Tirar outra foto" (secundário). Tom neutro. |
| **Arquivado** | Faixa como a de sem sinal, com ícone `cadeado` e o motivo; tudo somente leitura. Roubo e perda total: sem a voz do carro (GAR-10). |
| **Convidado** | O que ele não pode fazer aparece desabilitado com o motivo (7.1). |
| **Registro herdado** | Somente leitura; a faixa diz de quem veio; ação "Ocultar". |
| **Cota esgotada ou limite do plano** | Caixa `superficie` com o motivo e a saída gratuita como botão principal ("Lançar à mão"); a oferta, se houver, é secundária. |

### 7.18 Abertura e notificação

**Abertura.** Fundo `grafite`; rastro em `laranja` a 22% de opacidade, girado −14°, blocos de 40, cruzando a 46% da altura; logotipo empilhado escuro com 78% da largura, a 70 do topo; botões embaixo com 12 de espaço; aceite em 14 sp `branco` a 85%, centrado.

**Notificação** (o sistema desenha; o app manda só o conteúdo): título = apelido ("A Bruta", "O Bruto", "Tatu"); texto = frase do carro; ícone = ícone do app. Sem placa nem valor (spec 10).

### 7.19 Páginas web

Fundo `papel`, texto `grafite`, apoio `#4a4f55`, só modo claro (tom neutro, DSG-10).

| Peça | Medidas e visual |
| --- | --- |
| **Topo** | Fundo `grafite`, borda de baixo 5 em `laranja`, recheio 12 × 16 (14 × 40 no computador); logotipo horizontal escuro de 190 (240 no computador); menu em 15 sp 600 `branco` com área de toque de 48 de altura; botão "Baixar o app" com fundo `laranja`, texto `grafite` 15 sp 800, altura 48, raio 8. No celular, o menu desce para baixo do logotipo e nada some. |
| **Botão** | Altura 56, raio 10, 18 sp 800. Principal: `grafite` com fio `laranja` de 5 na base. Secundário: borda 2,5 `grafite`. Laranja: só no "Baixar o app". |
| **Campo** | Altura 50, borda 2 em `bordaCampoWeb`, raio 8, 17 sp; rótulo 14 sp 700 em cima. |
| **Rótulo e título** | Rótulo `rotulo`; título 26 sp 800 112% (32 no computador; o do site 30 e 40). |
| **Bloco do relatório** | Recheio 16 × 0, divisor 1 `linha`; título 21 sp 800. Item do histórico em caixa de borda 2 `linha` e raio 10, com data à esquerda (150 no computador) e o texto com o selo de evidência. Resumo: número 36 sp 800 112% ao lado do selo. Texto de limite: caixa `superficie` com borda esquerda 6 `grafite`, 16 sp, 1,5. |
| **Capa do relatório** | Logotipo horizontal claro de 210; título 28 sp 800 112%; picape cinza (`textoDocumento`) com 72% da largura até 320; placa parcial e km em 26 sp 800 (32 no computador); borda 3 `grafite` (de baixo no celular, à direita no computador, coluna de 400). |
| **Rodapé do site** | Borda de cima 5 `laranja`; símbolo de 44 em `grafite`; links de 15 sp com 48 de altura de toque. |

Largura: uma coluna até 800; de 800 para cima, duas colunas (oficina e relatório) e quatro cartões no site. Nada rola para o lado em 320 px de CSS.

---

## 8. Mapa do app e telas

### 8.1 As abas (P1)

| Posição | Rótulo | Abre | O que a spec chama de |
| --- | --- | --- | --- |
| 1 | Carro | A tela inicial: topo, palco do carro, odômetro, balão, "O que vence", lacunas, atalho para a ficha | Início |
| 2 | Histórico | Linha do tempo, busca, filtros por componente | Histórico |
| 3 | Lançar | A escolha do item, de qualquer aba, em um toque | Atalho de lançar |
| 4 | Viagens | Nova viagem, checklist, volta | Viagens |
| 5 | Conta | Veículos, motoristas, plano, privacidade, fila de envio, exportar, excluir | Conta |

O conteúdo que a spec chama de aba "Carro" (ficha atual, upgrades, mapa elétrico, cartão de calibragem, oficinas) abre a partir da aba 1: botão "Ficha" no topo, linha "Ficha do carro e upgrades" no fim da tela inicial e as folhas das peças. A Conta abre como tela inteira, não como folha, porque o conteúdo da spec não cabe numa folha (P1).

### 8.2 As telas do protótipo e seus componentes

| Tela | Estrutura |
| --- | --- |
| Abertura e entrada | 7.18; botões da abertura (7.2). |
| Cadastro do veículo | Cabeçalho "Passo 1 de 2"; carro cheio de 250 com a placa numa etiqueta (borda 2 `texto`, raio 5, 15 sp 800 112%); campos; opções de apelido com o exemplo de frase de cada forma; rodapé "Salvar". |
| Primeiro uso | Cabeçalho "Passo 2 de 2"; linhas de marcar dos upgrades; últimas trocas em caixas com "Não lembro" (chip); a lacuna fica tracejada; rodapé "Concluir". |
| Tela inicial | 7.4, palco (6.2), odômetro (7.12), balão (7.13; só com item vencido ou vencendo, 11.1), "O que vence" (7.10), linha-botão para a ficha, barra (7.3). |
| Lançar | Cabeçalho com `fechar`; busca; sugestões (7.15); nota "funcionam sem internet"; rodapé com os dois atalhos (foto principal, voz secundário). |
| Câmera, voz | 7.15. |
| Ficha de fluido | Faixa do carro pequeno; "Essenciais · falta 1 de 4"; campos e a caixa do campo que falta; data e km lado a lado; natureza em chips; quem fez; sanfona dos opcionais; rodapé com nota e "Completar depois". |
| Ficha de elétrico | Carro pequeno com a tomada, etiquetas; fusível em destaque; dados; fotos em coluna com legenda; rodapé "Lançar nesta tomada". |
| Revisão da leitura | Aviso da leitura; miniatura da nota de 92 com oficina e data lidas; um cartão por item com carro pequeno de 84, campos lidos e "Descartar item"; a pergunta; km com foto do hodômetro opcional; rodapé "Confirmar e salvar". |
| Registro salvo | Topo com `fechar` e "Visita salva" (ícone `ok` 34 em `emDia`); faixa do carro; cartão da visita com os itens (`check` em `emDia`, 19 sp), selo de evidência, anexo, autor; pendência tracejada com "Completar"; rodapé "Enviar à oficina para confirmar" e "Voltar ao carro"; folha de envio. |
| Histórico | Topo simples "Histórico" com "A Bruta · 8 registros"; faixa de busca e filtros; linha do tempo; "Informado no primeiro uso · sem data"; barra. |
| Componente | Carro pequeno; cartão do último registro; próximo vencimento e intervalo lado a lado; caixa do intervalo com "O manual do veículo manda." (ícone em `acao`, 18 sp 800) e "Definir intervalo"; histórico do componente; rodapé "Lançar neste componente". |
| Ficha do carro | Palco da ficha (6.3); cartão de dados; upgrades com faixa "Segurança"; linha-botão do último fluido; peso adicionado; rodapé "Mapa elétrico". |
| Mapa elétrico | Carro com etiquetas; fusível grande; faixa "Funciona sem sinal"; linhas do mapa elétrico. |
| Lembrete | Balão grande, assinatura, carro pequeno com a peça, item com selo (fundo `superficie`, borda esquerda 6 `vencido`), "Silenciar este item" (botão texto) com nota; rodapé "Registrar a troca" e "Adiar"; folha de adiar com 4 botões secundários em grade de 2. |
| Nova viagem | Dois números grandes; grade de terrenos; cartão "O checklist usa o que o carro tem" com o carro de 200; rodapé "Gerar o checklist". |
| Checklist | Cartão "Na trilha"; resumo; cinco blocos; cartão de calibragem; nota "Feito por regra fixa"; botão texto do plano gratuito; rodapé "Voltei da viagem". |
| Volta | Pergunta em `pergunta`; chips de ocorrência; km de chegada; cartão da revisão criada (carro de 210 com os dois diferenciais, selo); nota; rodapé "Salvar". |
| Transferência | Tom neutro. Carro cheio de 120 com tipo e placa e "Para: Juliana"; campos; prévia "Vai" (borda `texto`) e "Fica com você" (fundo `superficie`, ícone `cadeado`); chave das notas; linha-botão das fotos; nota de prazos; rodapé "Enviar convite à Juliana". |
| Oferta | 7.16. |
| Oficina, relatório, site | 7.19. |

---

## 9. Fonte do sistema em 200% e tela de 360 dp

### 9.1 O que foi medido

Todas as telas do protótipo 3, a 360 × 800, em claro e escuro, com a fonte em 100% e com todo tamanho de letra dobrado (o pior caso de 200%). Seção 15 diz como.

- **Em 100%, a 360 dp,** nada sai da largura e nada é cortado. Os alvos abaixo de 48 dp estão em 13.
- **Em 200%,** estes problemas aparecem e as regras de 9.2 e 9.3 resolvem:
  1. Os pinos do carro (60 dp de altura fixa) cortam o nome e o estado; os sete pinos ficam ilegíveis.
  2. As etiquetas de upgrade da ficha cortam o texto e duas saem da tela; as etiquetas "Tomada" e "Fusível" do carro se sobrepõem.
  3. Na barra do protótipo, "Viagem" e "Conta" saem da tela.
  4. O botão "Atualizar" do odômetro sai da tela.
  5. Campos lado a lado (marca e modelo, distância e dias) cortam o valor.
  6. O sobretítulo do cabeçalho perde o fim ("1.800 KM · 6 DIAS · ÁGUA…").
  7. O km da data na linha do tempo e o fusível grande do mapa elétrico saem da tela.

O Android 14 em diante aumenta menos as letras que já são grandes; a medição dobrou todas, então o aparelho real fica igual ou melhor que o medido.

### 9.2 Regras gerais

1. **Texto nunca tem altura fixa.** Pino, botão, item, chip e etiqueta têm altura mínima, não altura. Cresce o componente, não se corta o texto.
2. **Texto quebra linha** em vez de cortar. Reticências só no sobretítulo do cabeçalho em 100% e no apelido acima de duas linhas, sempre com o texto inteiro para o leitor de tela.
3. **Lado a lado vira um embaixo do outro.** Com fonte a partir de 130%, ou quando cada coluna ficar com menos de 140 dp, todo par em duas colunas (campos, dados, próximo vencimento e intervalo, adiar, atalhos de foto e voz, planos da oferta) passa a uma coluna.
4. **Linha com texto e botão** (odômetro, lacuna, linha de marcar com "Informar") quebra: o botão desce para baixo do texto, alinhado à esquerda.
5. **Ícone não cresce** com a fonte (fica no tamanho em dp). Alvos de toque continuam com no mínimo 48 dp.
6. **A área que rola leva tudo.** Topo, cabeçalho, barra e rodapé de ação ficam presos; o resto rola. Em 200%, o rodapé de ação com dois botões e nota pode passar de um terço da tela: a nota sobe para a área que rola e o rodapé fica só com os botões.
7. **Folhas** rolam por dentro; o título e o fechar ficam presos em cima.
8. **Números grandes** (odômetro, fusível, distância) quebram entre o número e a unidade quando não couberem.

### 9.3 Regras por componente

| Componente | Em 200% |
| --- | --- |
| **Palco do carro** (P7) | A partir de 130%, o palco muda de forma: o carro fica com a largura da tela, sem os pinos em volta, com os pontos numerados de 1 a 7 (círculo de 24 em `acao`, número em `textoSobreAcao` 13 sp 800, sem crescer). Logo abaixo, a lista "Peças do carro": uma linha-botão por zona, na ordem dos números, com o número, o nome, o estado (selo) e a seta. A lista faz o que o pino fazia (abre a folha ou a tela). |
| **Etiquetas de upgrade e do carro** | A partir de 130%, somem do desenho; os pontos ficam numerados e a lista de upgrades, logo abaixo, mostra o número de cada um. |
| **Barra de navegação** (P8) | O rótulo cresce até 130% e não mais; o ícone fica em 26. O nome inteiro está sempre no rótulo do leitor de tela. Se ainda assim o rótulo não couber, quebra em duas linhas e a barra cresce. |
| **Lançar** | O rótulo segue a barra; o botão cresce para baixo, nunca para cima do conteúdo. |
| **Topo da tela inicial** | O botão "Ficha" fica só com o ícone (48 × 48, rótulo para leitor de tela "Ficha do carro") quando o apelido precisaria de mais de duas linhas. |
| **Cabeçalho interno** | Sobretítulo em até duas linhas; título em até três; o botão de voltar fica alinhado à primeira linha. |
| **Selo** | Quebra a palavra em duas linhas se precisar; o ícone fica na primeira. |
| **Filtros do histórico** | Continuam numa linha que rola de lado (já é assim). |
| **Terrenos** | Passam de 3 para 2 colunas a partir de 130%, e para 1 a partir de 175%. |
| **Odômetro** | Número em linha própria; "Atualizar" desce. |
| **Fusível em destaque** | O valor e o local quebram linha; o ícone fica no topo à esquerda. |
| **Pergunta, oferta, folha** | Rolam por dentro; os botões de saída da oferta ficam presos e sempre visíveis. |

### 9.4 Tela de 360 dp e outras larguras

- 360 dp é a largura de referência e a menor que o app garante. Em 320 dp (aparelho antigo ou web estreita), valem as regras de 130% de 9.2 e 9.3, para nada rolar de lado.
- Acima de 360 dp, o conteúdo ocupa a largura até 600 dp e centra; o palco do carro cresce até 432 dp.
- Na web, o app usa a mesma regra; as páginas de terceiros seguem 7.19.

---

## 10. Ícone do app e logotipo

### 10.1 As versões

| Versão | Caixa | Cores | Onde |
| --- | --- | --- | --- |
| **Ícone do app** | 1024 × 1024, quadrado cheio; o sistema aplica a máscara | Fundo `grafite`; rastro `laranja` subindo em diagonal; pneu `laranja` com a roda `branco` embaixo à esquerda | Ícone da loja e do aparelho, notificação, favicon |
| **Logotipo horizontal, claro** | 760 × 220 | Símbolo `laranja` com a roda `grafite`; "DIÁRIO DA BRUTA" e "MANUTENÇÃO 4X4" em `grafite`; rastro pequeno `laranja` depois do subtítulo | Relatório, documento, fundo claro |
| **Logotipo horizontal, escuro** | 760 × 220 | Símbolo `laranja` com a roda `branco`; letras `branco` | Topo das páginas web, fundo escuro |
| **Logotipo empilhado, claro e escuro** | 400 × 400 | Iguais aos horizontais | Abertura (escuro), loja |
| **Logotipo de uma cor** | 760 × 220 e 400 × 400 | Tudo na cor do texto em volta | Gravação, carimbo, impressão em uma cor |
| **Símbolo** | 220 × 220 | Pneu e rastro numa cor | Rodapé do site, adesivo, marca-d'água |
| **Pneu** | 200 × 200 | Uma cor | Assinatura do carro, topo da tela inicial, balão, ícone de rodas e pneus |

Letras do logotipo: Archivo 800 em 125% ("DIÁRIO DA BRUTA", no horizontal em 58 na caixa 760; no empilhado, "DIÁRIO DA" em 700 e "BRUTA" em 800, 88) e Archivo 600 em 110% com espaçamento largo ("MANUTENÇÃO 4X4"). No app, o logotipo é desenho (SVG com as letras em curva), nunca texto ao vivo: assim não depende da fonte instalada. Desenhos no anexo A.

### 10.2 Respiro

- **Logotipo horizontal:** respiro em volta igual ao raio do pneu do símbolo (72 unidades na caixa 760 × 220; num logotipo de 190 dp de largura, 18 dp).
- **Logotipo empilhado:** o mesmo critério (72 unidades na caixa 400 × 400).
- **Símbolo e pneu:** 1/8 do lado.
- **Ícone do app:** nada encosta no ícone além do que o sistema põe.
- Dentro do respiro não entra texto, borda, foto nem outro desenho. O fundo pode ser qualquer cor lisa da tabela 2.1 que dê contraste (logotipo claro sobre `papel` ou `branco`; escuro sobre `grafite`).

### 10.3 Tamanhos mínimos

| Versão | Mínimo | Por quê |
| --- | --- | --- |
| Logotipo horizontal | 190 dp de largura (topo da web no celular) | Abaixo disso, "MANUTENÇÃO 4X4" fica com menos de 5 dp. Onde a frase precisa ser lida (loja, site), ela também aparece como texto. |
| Logotipo empilhado | 160 dp de largura | |
| Símbolo | 24 dp | |
| Pneu | 16 dp (assinatura: 18) | |
| Ícone do app | 48 dp, testado entre outros ícones (DSG-03) | |

### 10.4 Ícone e pneu sobre fundo escuro

O ícone tem fundo `grafite` e, sobre o fundo do modo escuro (`#141619`, 1,02:1) ou sobre a `superficie` escura (1,13:1), perde a borda. **Regra:** em todo lugar onde o app desenha o ícone ou o círculo grafite do pneu (topo da tela inicial, balão, notificação desenhada, página de conta) sobre fundo escuro, ele leva um contorno de 1,5 dp em `contornoIcone` (`#676d74`, 3,47:1 sobre o fundo e 3,01:1 sobre a superfície), por fora da máscara. Sobre fundo claro, sem contorno. O arquivo do ícone não muda: o contorno é do app, não da marca. No ícone da loja e no do aparelho, quem desenha é o sistema; ali não há contorno.

### 10.5 O que não fazer

- Não mudar as cores fora das versões de 10.1, nem pôr o símbolo em `acao` ou em cor de estado.
- Não esticar, girar, inclinar, pôr sombra, contorno (fora a regra de 10.4), gradiente ou efeito.
- Não separar "DIÁRIO DA" de "BRUTA", não trocar a letra, não escrever o logotipo com outra fonte.
- Não trocar "Bruta" pelo apelido do carro no logotipo nem no nome do app. A marca é uma só: "Diário da Bruta", mesmo para quem escolheu "O Bruto" ou um apelido.
- Não pôr o logotipo sobre foto ou sobre fundo com desenho.
- Não juntar o símbolo a marca de terceiros, de oficina ou de peça.
- Não desenhar o pneu com banda de rodagem ou letras de flanco comerciais (DSG-04).
- Não usar o ícone do app como botão dentro do app.

---

## 11. A voz do carro

### 11.1 Onde fala e onde não fala

| Fala (primeira pessoa, com o apelido) | Não fala (texto neutro) |
| --- | --- |
| Lembrete: notificação e tela do lembrete (DSG-06, LEM-10) | Toda interface de uso: botões, campos, rótulos, avisos curtos |
| Checklist: cartão "Na trilha" e a frase do resumo (CHK-11) | Erro, sem sinal, fila, cota esgotada |
| Tela inicial: balão, só quando há algo vencido ou vencendo (P11) | Segurança: itens de segurança, avisos de segurança, conferência |
| Assinatura que fecha o balão do lembrete e o cartão "Na trilha" | Cobrança: oferta, plano, teste, preço (DSG-07) |
| | Privacidade, consentimento, conta, excluir, exportar |
| | Transferência, convite, pedido de histórico (DSG-10) |
| | Páginas de terceiros: oficina, relatório de venda, site (DSG-10) |
| | Veículo arquivado por roubo ou perda total (GAR-10) |
| | E-mails para terceiros |

A voz aparece em peças próprias (balão, cartão "Na trilha", notificação), nunca misturada a botão ou rótulo. Botão de tela com voz continua neutro: "Registrar a troca", não "Me troca".

### 11.2 O tom

- **Primeira pessoa, direta e leve.** Fala do que é dela: "meu filtro de ar", "minha caixa de transferência".
- **Curta.** Uma frase, no máximo duas. Cabe no balão sem rolar.
- **Informa antes de brincar.** Item e situação primeiro; o humor, se houver, é leve e no fim ("antes da próxima poeira").
- **Fala como gente da trilha, sem caricatura.** "Tá", "pra" e "dá uma olhada" cabem; gíria pesada, palavrão e sotaque escrito, não.
- **Nunca manda comprar nem recomenda produto ou especificação.** O manual manda (princípio 9).
- **Sem estereótipo** de gênero, de região ou de marca de carro (DSG-09). Nada de "ela é vaidosa", "ele é macho".
- **Sério quando o assunto é sério** (DSG-07): segurança, erro, cobrança, privacidade, relatório de venda. Nesses casos não há voz, ou, num lembrete de item de segurança, a voz fica sem humor: "Meus pneus estão com a revisão vencida. Confere antes de rodar." O item de segurança do checklist é sempre texto neutro ("Guincho: conferir o cabo e o controle.").

### 11.3 As três formas de apelido

| Forma (`nickname_kind`) | Nome | Concordância |
| --- | --- | --- |
| `bruta` | "A Bruta" | Feminino: "pronta", "a Bruta", "da Bruta" |
| `bruto` | "O Bruto" | Masculino: "pronto", "o Bruto", "do Bruto" |
| `custom` | O apelido escrito pela pessoa (até 30 caracteres) | **Sem gênero.** Nenhum adjetivo, artigo ou particípio que dependa do gênero. O apelido entra como nome, sem artigo: "Tatu", nunca "o Tatu" ou "a Tatu". |

Regras de escrita:

1. A maior parte das frases já não depende de gênero. Escreva assim sempre que der: "Meu filtro de ar venceu." vale nas três.
2. Quando a frase depende, o texto tem as três formas em `packages/texts` (chaves `bruta`, `bruto`, `custom`, com `{nickname}` onde entra o apelido; D-044).
3. Para a forma `custom`, troque o adjetivo por um estado das coisas: "Tô quase pronta" vira "Quase tudo certo"; "Faltam 5 itens pra eu ficar pronta" vira "Faltam 5 itens pra tudo ficar certo".
4. Fora da voz, o apelido aparece como rótulo, sem preposição contraída: "A Bruta · BRT4X44", "Tatu · BRT4X44". Quando a frase precisa do nome, use a forma que não contrai: "Histórico: Tatu".
5. O nome da marca, "Diário da Bruta", não muda com o apelido.

### 11.4 Exemplos, com os dados dos protótipos

Os exemplos mostram o tom. O texto final é de `packages/texts`.

| Onde | "A Bruta" | "O Bruto" | Apelido livre ("Tatu") |
| --- | --- | --- | --- |
| Balão da tela inicial | Meu filtro de ar venceu e o óleo do motor vence em 600 km. O resto tá anotado. | igual | igual |
| Notificação: título | A Bruta | O Bruto | Tatu |
| Notificação: texto | Meu filtro de ar venceu. Dá uma olhada nele? | igual | igual |
| Tela do lembrete | Meu filtro de ar venceu. Troca ele antes da próxima poeira? | igual | igual |
| Cartão "Na trilha" | Antes de me levar para a lama, confere isso aqui. | igual | igual |
| Resumo do checklist | Faltam 5 itens pra eu ficar pronta. | Faltam 5 itens pra eu ficar pronto. | Faltam 5 itens pra tudo ficar certo. |
| Frase de cadastro (exemplo da forma) | Tô quase pronta pra trilha. | Tô quase pronto pra trilha. | Quase tudo certo pra trilha. |
| Assinatura | — A BRUTA | — O BRUTO | — TATU |
| Lembrete de item de segurança (tom sério; o protótipo não tem este lembrete, é só exemplo de tom com os pneus do Rafael) | Meus pneus estão com a revisão vencida. Confere antes de rodar. | igual | igual |

E onde a voz some (mesmo assunto, texto neutro):

| Onde | Texto |
| --- | --- |
| Item de segurança no checklist | Guincho: conferir o cabo e o controle. |
| Erro de leitura | A nota ficou ilegível, mesmo na segunda tentativa. A foto foi guardada como anexo e este envio não contou na sua cota. |
| Sem sinal | Sem sinal. Consultar, buscar, lançar à mão e o checklist funcionam normalmente. |
| Oferta | No plano gratuito você vê a contagem de cada bloco, tudo o que vence durante a viagem e os itens de segurança. |
| Transferência | O convite vale 14 dias e pode ser cancelado antes do aceite. |
| Página da oficina | Rafael pediu que a oficina confirme este serviço. |
| Relatório de venda | Óleo do diferencial traseiro · 12/08/2026 · 78.600 km · Declarado. |

---

## 12. Regras de uso

**Pode**

- Usar o carro pequeno com a peça acesa em qualquer tela que fale de uma peça.
- Usar o rastro como divisor, chão e progresso.
- Usar caixa alta e largura 125% em rótulos curtos.
- Mostrar o estado com selo em qualquer lista, sempre com ícone e palavra.
- Usar a voz nos lugares de 11.1, com o apelido escolhido.
- Usar `superficie` para agrupar o que é de apoio.

**Não pode**

- Pôr marca, logotipo, personagem, foto de banco ou desenho de terceiros, nem desenho de veículo reconhecível (DSG-04).
- Desenhar o carro com grade, faróis, emblema ou silhueta de fabricante; trocar a picape genérica por um modelo real.
- Usar cor como único sinal de estado ou de escolha.
- Usar o vermelho de `vencido` fora de vencido e erro.
- Usar `laranja` como fundo de texto pequeno no claro, ou `acao` como cor de texto no claro.
- Pôr dois botões principais na mesma tela, ou a ação principal só no topo.
- Fixar altura de componente com texto.
- Criar alvo de toque menor que 48 dp.
- Usar opacidade para desabilitar.
- Escrever texto de interface fora de `packages/texts`.
- Usar a voz em tela de terceiros, de cobrança, de privacidade, de erro ou de segurança.
- Mostrar valor pago, nota fiscal ou dado de outra pessoa em tela de convidado, relatório ou link.
- Mostrar recomendação de produto, especificação ou intervalo sem fonte.
- Usar animação que não serve para nada. As que existem (folha, aviso curto, carregando, onda da voz, sanfona, chave) somem com "reduzir movimento".
- Usar emoji na interface.

---

## 13. O que este documento corrige ou acrescenta ao protótipo

O Rodrigo escolheu o protótipo 3 como está. Estas diferenças vêm do PRD ou de coisas que o protótipo não desenhou. Nenhuma muda a organização, o carro ou a voz.

**Corrigido para cumprir o PRD**

| O protótipo | Este documento | Por quê |
| --- | --- | --- |
| Chips do filtro do histórico e "Não lembro" com 44 dp de altura | 48 dp | PLT-13 |
| Campo de busca com 44 dp dentro de uma caixa de 52 | A caixa de 52 inteira é o alvo | PLT-13 |
| Links do menu e do rodapé do site com 36 a 40 dp | 48 dp de altura de toque | PLT-13 (as páginas web seguem o mesmo critério) |
| Pinos, etiquetas e barra com altura fixa | Altura mínima, regras de 9 | PLT-15 (fonte em 200%) |
| Valor faltando em itálico | Cor `incompleto`, sem itálico | O itálico some em 75% e em 200%; a palavra já diz |

**Acrescentado, porque o protótipo não tinha**

- Estados pressionado, foco, desabilitado, erro, carregando e sem sinal de cada componente (7.1), com `principalPressionado` e `pressionado`.
- O comportamento em fonte de 200% e em outras larguras (seção 9).
- Respiro e tamanhos mínimos do logotipo (10.2 e 10.3); a identidade não os definia.
- Vazio de cada lista (7.10) e os estados de tela que o protótipo não desenhou: arquivado, convidado, registro herdado, cota esgotada (7.17).
- Fonte em instâncias fixas no app (3.1).

**Trocado por decisão do Rodrigo** (seção 14): cores de estado no claro (P2), borda de campo (P3), contorno do ícone (P4), abas (P1), palco e barra em 200% (P7, P8), rótulo "Traseira" (P10), balão só com vencimento (P11).

---

## 14. Decisões do Rodrigo (01/12/2026)

O Rodrigo decidiu os 12 pontos que a Cinema levantou ao escrever este documento. O corpo do documento segue estas decisões.

**P1. Abas.** Escolhido: a barra do protótipo 3, com Carro (a tela inicial), Histórico, Lançar, Viagens e Conta. A ficha, os upgrades, o mapa elétrico, a calibragem e as oficinas abrem a partir da aba Carro; a Conta é tela inteira; o rótulo é "Viagens", como na spec (7.3 e 8.1). Alternativas apresentadas: seis posições (Início, Histórico, Lançar, Carro, Viagens, Conta); as cinco abas da spec com o Lançar flutuando sobre a tela.

**P2. Cores de estado no claro.** Escolhido: escurecer só os tons abaixo de 7:1, para `#754500` (vence em breve e falta), `#185b31` (em dia), `#4b5058` (incompleto) e `#902f05` (`acaoTexto` e `iaBorda`). O laranja de desenho `#b83c06` continua, e o grafite sobre laranja-sinal (6,25:1) fica como está, só em texto grande e curto (2.2 e 2.3). Alternativa apresentada: manter a paleta 01 e aplicar os 7:1 só ao texto principal.

**P3. Borda dos campos.** Escolhido: token `bordaCampo`, `#908978` no claro e `#717987` no escuro, só nos campos (2.2 e 7.7). Alternativas apresentadas: borda em `texto`; manter `linha`.

**P4. Contorno do ícone no escuro.** Escolhido: contorno de 1,5 dp em `#676d74` (10.4). Alternativa apresentada: manter o `#5b6067` do protótipo.

**P5. Sombras.** Escolhido: sombra só no pino, no botão Lançar e na folha, dura e curta (4.4). Alternativa apresentada: nenhuma sombra, só borda.

**P6. Letra condensada.** Escolhido: Archivo em 75% só nos pinos e nas etiquetas de upgrade (3.2). Alternativa apresentada: 100%, com pinos de duas linhas mais altos.

**P7. O carro em fonte grande.** Escolhido: a partir de 130%, pontos numerados no desenho e a lista "Peças do carro" logo abaixo (9.3). Alternativas apresentadas: pinos que crescem, com o carro menor no meio; só a lista "O que vence".

**P8. Barra em fonte grande.** Escolhido: o rótulo cresce até 130% e o nome inteiro fica para o leitor de tela (9.3). Alternativa apresentada: rótulo sem limite, quebrando em duas linhas.

**P9. Sete zonas no desenho, mais de vinte componentes.** Escolhido: cada componente pertence a uma zona; o pino mostra o pior estado da zona; a folha da zona lista todos os componentes dela; componente sem zona aparece em "O que vence" e no histórico (6.2). Quem escreve o mapa de componente para zona é decisão do orquestrador, fora deste documento. Alternativa apresentada: desenho com mais zonas.

**P10. Sempre a picape.** Escolhido: a picape genérica para todos na versão 1, e a zona da caçamba se chama "Traseira" nos textos (6.2). Alternativa apresentada: perguntar a carroceria no cadastro e ter um segundo desenho, o que mudaria a spec.

**P11. A voz na tela inicial.** Escolhido: o balão da tela inicial é a voz de um lembrete; só aparece quando há item vencido ou vencendo, e só fala disso (11.1). Alternativas apresentadas: balão sempre, também para dizer que está tudo em dia; nenhum balão na tela inicial.

**P12. O que veio do protótipo ou foi acrescentado.** Confirmados: o botão principal no claro em grafite com fio laranja (2.5) e o que este documento acrescentou, isto é, os estados dos componentes, o comportamento em 200%, o respiro e os tamanhos mínimos do logotipo (seção 13). Alternativa apresentada: rever cada um.

---

## 15. Como foi medido

- **Contraste:** fórmula de luminância relativa do WCAG 2.1, `(L1 + 0,05) / (L2 + 0,05)`, com cada cor convertida de sRGB. Um script em Python leu os valores dos tokens da identidade 01 e do protótipo 3 e calculou cada par usado nas telas, nos dois modos. Os valores propostos (P2, P3, P4) foram achados escurecendo ou clareando a cor original, sem mudar o matiz, até o par mais fraco chegar à meta. Valores arredondados para duas casas.
- **360 dp e 200%:** Playwright com Chromium abriu `doc/prototipos/p3-o-carro.html` e desenhou cada uma das 28 telas e passagens (as 22 telas, câmera, voz, lembrete aberto e os três estados), mais as oito folhas, a 360 × 800, em claro e escuro. Para o 200%, o script dobrou o tamanho de letra calculado de cada elemento (e a altura de linha, quando em px), sem mudar nenhuma outra medida, como faz a fonte do sistema num app. Em cada desenho, mediu: alvos tocáveis abaixo de 48 dp, texto cortado (largura ou altura do conteúdo maior que a caixa), texto fora da largura da tela e pinos ou etiquetas sobrepostos. Foram 124 desenhos.
- Os scripts e os resultados ficaram fora do repositório e foram apagados ao fim da tarefa.

---

## Anexo A. Desenhos

Tudo desenhado do zero para o Diário da Bruta, sem biblioteca de terceiros. Coordenadas em unidades da caixa de cada desenho.

### A.1 Ícones

Caixa `0 0 24 24`. `T` é `fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"`; `C` é `fill="currentColor"`. Quando o elemento repete `stroke-width`, vale o último.

```
lancar: <path T stroke-width="2.8" d="M12 4.5v15M4.5 12h15"/>
mais: <path T d="M12 6v12M6 12h12"/>
voltar: <path T stroke-width="2.6" d="M14.5 5l-7 7 7 7"/>
avancar: <path T stroke-width="2.6" d="M9.5 5l7 7-7 7"/>
abaixo: <path T stroke-width="2.6" d="M5 9.5l7 7 7-7"/>
fechar: <path T stroke-width="2.6" d="M6 6l12 12M18 6L6 18"/>
check: <path T stroke-width="2.8" d="M4.5 12.5l5 5 10-11"/>
editar: <path T d="M4 20l1-5L15.5 4.5l4 4L9 19z M13 7l4 4"/>
busca: <path T d="M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z M15.3 15.3L20 20"/>
filtro: <path T d="M4 6h16M7 12h10M10 18h4"/>
compartilhar: <path T d="M12 3v12M7.5 7.5L12 3l4.5 4.5 M5 12v8h14v-8"/>
camera: <path T d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle T cx="12" cy="13" r="3.6"/>
microfone: <path T d="M9 4h6v9a3 3 0 0 1-6 0z M5.5 11a6.5 6.5 0 0 0 13 0 M12 17.5V21 M8.5 21h7"/>
teclado: <path T d="M3 6h18v12H3z M7 10h1M11 10h2M16 10h1M7 14h10"/>
adiar: <path T d="M12 7v5l3 2 M20 12a8 8 0 1 1-2.3-5.6 M20 4v4h-4"/>
silenciar: <path T d="M6 16V11a6 6 0 0 1 9.5-4.9 M18 10.5V16H8 M10.5 19.5a1.8 1.8 0 0 0 3 0 M4 4l16 16"/>
sino: <path T d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z M10.3 20.5a2 2 0 0 0 3.4 0"/>
olho: <path T d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle T cx="12" cy="12" r="2.8"/>
olhoFechado: <path T d="M3.5 9.5C6 13 9 14.5 12 14.5s6-1.5 8.5-5 M7 13.3L5.5 16 M12 14.5V17.5 M17 13.3l1.5 2.7"/>
cadeado: <path T d="M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>
lixeira: <path T d="M4 7h16 M9 7V4h6v3 M6.5 7l1 13h9l1-13"/>
link: <path T d="M10 14l4-4 M8.5 11.5l-2 2a3.2 3.2 0 0 0 4.5 4.5l2-2 M15.5 12.5l2-2A3.2 3.2 0 0 0 13 6l-2 2"/>
enviar: <path T d="M3.5 11.5L20 4l-5 16-3.5-6.5z M11.5 13.5L20 4"/>
gota: <path T d="M12 3.5s6 6.6 6 10.5a6 6 0 0 1-12 0c0-3.9 6-10.5 6-10.5z"/>
raio: <path T d="M13.5 2.5L5.5 13.5h6l-1 8 8-11h-6z"/>
fusivel: <path T d="M7 3.5h10v11H7z M9.5 14.5V21 M14.5 14.5V21 M10 7.5l1.5 2.5 1-2 1.5 2.5"/>
bateria: <path T d="M3 8h18v11H3z M6.5 8V5.5h3V8 M14.5 8V5.5h3V8 M6 13.5h3 M15 13.5h3 M16.5 12v3"/>
tomada: <path T d="M5 4h14v16H5z"/><circle T cx="12" cy="12" r="4.2"/><path C d="M10.6 11.2h2.8v1.6h-2.8z"/>
local: <path T d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle T cx="12" cy="12" r="5.5"/>
chave: <path T d="M14.5 3.5a5 5 0 0 0-5 6.3L3.5 15.8a2 2 0 0 0 2.8 2.8l6-6a5 5 0 0 0 6.3-5l-3 3-2.6-.6-.6-2.6z"/>
oficina: <path T d="M3 10l9-6 9 6v10H3z M7 20v-7h10v7 M7 16h10"/>
nota: <path T d="M6 3h9l4 4v14H6z M15 3v4h4 M9 12h7M9 16h7"/>
foto: <path T d="M3 5h18v14H3z M3 16l5-5 4 4 3-3 6 6"/><circle C cx="16.5" cy="9" r="1.6"/>
documento: <path T d="M5 3h14v18H5z M8.5 8h7M8.5 12h7M8.5 16h4"/>
hodometro: <path T d="M3.5 16a8.5 8.5 0 1 1 17 0 M12 16l4-5 M3.5 19.5h17"/>
calendario: <path T d="M4 6h16v14H4z M4 10h16 M8.5 3.5V7 M15.5 3.5V7"/>
bandeira: <path T d="M5 21V4 M5 4h12l-2.5 4L17 12H5"/>
usuario: <circle T cx="12" cy="8" r="4"/><path T d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>
pessoas: <circle T cx="9" cy="8" r="3.4"/><path T d="M2.5 20a6.5 6.5 0 0 1 13 0 M15.5 4.8a3.4 3.4 0 0 1 0 6.6 M18 14a6.5 6.5 0 0 1 3.5 6"/>
linhaTempo: <path T d="M6 3v18 M10 6h10M10 12h10M10 18h7"/><path C d="M4 4.5h4v3H4zM4 10.5h4v3H4zM4 16.5h4v3H4z"/>
painel: <path T d="M3.5 17a8.5 8.5 0 1 1 17 0 M12 17l3.5-6"/><path C d="M10.5 15.5h3v3h-3z"/>
carro: <path T d="M2.5 15v-4h8V7h5l3 4h3v4 M2.5 15h2 M9.5 15h5 M19.5 15h2"/><circle T cx="7" cy="16" r="2.4"/><circle T cx="17" cy="16" r="2.4"/>
conversa: <path T d="M3.5 4.5h17v11h-9l-5 4v-4h-3z M7.5 9h9 M7.5 12h6"/>
trilha: <path C d="M4 3h5l3 6H7zM4 21h5l3-6H7zM13 3h5l3 6h-5zM13 21h5l3-6h-5z"/>
caderno: <path T d="M6 3h13v18H6z M3.5 7h4M3.5 12h4M3.5 17h4 M10 8h6M10 12h6"/>
semSinal: <path T d="M12 21V11 M8.5 7.5a5 5 0 0 1 7 0 M5.5 4.5a9.2 9.2 0 0 1 13 0 M3.5 21L20.5 3"/>
fila: <path T d="M3 13h5l1.5 3h5L16 13h5v7H3z M12 3v8 M8.5 6.5L12 3l3.5 3.5"/>
aviso: <path C fill-rule="evenodd" d="M12 1.5l11 20H1zM10.6 8.5h2.8v6.5h-2.8zM10.6 16.6h2.8v2.8h-2.8z"/>
info: <circle T cx="12" cy="12" r="9"/><path T stroke-width="2.6" d="M12 11v6 M12 7.2v.1"/>
ev-declarado: <path T d="M4 20l1-4.5L15 5.5l3.5 3.5-10 10z M4 20h16"/>
ev-evidencia: <path T d="M3 6h18v13H3z M3 15l5-4 4 3"/><path T stroke-width="2.6" d="M13.5 13.5l2.5 2.5 4.5-5.5"/>
ev-oficina: <path T d="M3 10l9-6 9 6v10H3z"/><path T stroke-width="2.6" d="M8 14l3 3 5.5-6"/>
agua: <path T d="M2.5 9c2.4-2 4.6-2 7 0s4.6 2 7 0 4.6-2 5 0 M2.5 15c2.4-2 4.6-2 7 0s4.6 2 7 0 4.6-2 5 0"/>
lama: <path T d="M3 18c1.5-3 3.5-3 5-1s3.5 2 5 0 3.5-3 8-1 M7 11.5a2 2 0 1 0 0 .1 M14 9.5a2.6 2.6 0 1 0 0 .1"/>
areia: <path C d="M5 15h2v2H5zM10 13h2v2h-2zM15 15h2v2h-2zM7.5 9h2v2h-2zM13 8h2v2h-2zM18 10h2v2h-2z"/><path T d="M2.5 20.5h19"/>
serra: <path T d="M2.5 19.5l6-10 4 6 3-4 6 8z"/>
pedra: <path T d="M3 19l2.5-7 5-3.5 6 1.5 4.5 9z M10.5 8.5l1 5 4-3"/>
poeira: <path T d="M3 9h11a3 3 0 1 0-3-3 M3 14h15a3 3 0 1 1-3 3 M3 19h6"/>
asfalto: <path T d="M8 3L4 21 M16 3l4 18 M12 4v3 M12 10.5v3 M12 17v3"/>
lift: <path T d="M12 3.5v12 M8.5 7L12 3.5 15.5 7 M8.5 12L12 15.5 15.5 12 M4 20h16"/>
guincho: <path T d="M3 7h8v10H3z M7 7v10 M11 12h7v3.5a2.5 2.5 0 0 1-5 0"/>
menu: <path T stroke-width="2.6" d="M4 6.5h16M4 12h16M4 17.5h16"/>
ok: <circle T cx="12" cy="12" r="9"/><path T stroke-width="2.6" d="M7.5 12.5l3 3 6-7"/>
e-breve: <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="3"/><path d="M12 6.5V12l3.5 2.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
e-vencido: <path C fill-rule="evenodd" d="M12 1.5l11 20H1zM10.6 8.5h2.8v6.5h-2.8zM10.6 16.6h2.8v2.8h-2.8z"/>
e-dia: <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="3"/><path d="M7.5 12.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
e-incompleto: <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="4 3"/>
```

### A.2 Marca

O pneu, o rastro e o símbolo saem destas duas construções:

- **Pneu** (centro `cx, cy`, raio `r`, cor `cor`, cor da roda `corRoda`): garras em dois anéis tracejados (raio `0,92r`, traço `0,14r`, comprimento normalizado 100, traço 2,6 e vão 1,566; e raio `0,95r`, traço `0,1r`, traço 2,6 e vão 5,733); borracha em anel de raio `0,73r` e traço `0,3r`; roda de raio `0,45r` com seis furos de raio `0,075r` a `0,27r` do centro, o primeiro em cima. O vão entre borracha e roda deixa ver o fundo.
- **Rastro** (início `x, y`, ângulo, `n` divisas, escala `s`): a cada 84 unidades, duas garras em V, `M x0 −74 h40 l26 64 h−40 z` e `M x0 74 h40 l26 −64 h−40 z`.
- **Símbolo** (caixa 220): rastro em (132, 92), −42°, 4 divisas, escala 0,34, e pneu em (76, 144) de raio 72.
- **Rastro divisor** (faixa de 14 de altura, repetido na horizontal a cada 14): `M0 0h6l5 6H5z M0 14h6l5-6H5z`, em `rastro` (ou `linha` no rastro cinza).
- **Bloco do progresso** (passo de 30): `M x 0 h12 l9 12 H x+9 z M x 28 h12 l9 −12 H x+9 z`.

```
pneu viewBox -100 -100 200 200: <g transform="translate(0 0)"><circle r="88.32" fill="none" stroke="currentColor" stroke-width="13.44" pathLength="100" stroke-dasharray="2.6 1.566"/><circle r="91.2" fill="none" stroke="currentColor" stroke-width="9.6" pathLength="100" stroke-dasharray="2.6 5.733"/><circle r="70.08" fill="none" stroke="currentColor" stroke-width="28.8"/><path fill="currentColor" fill-rule="evenodd" d="M0 -43.2a43.2 43.2 0 1 0 0.01 0zM0.0 -33.1a7.2 7.2 0 1 0 0.01 0zM22.4 -20.2a7.2 7.2 0 1 0 0.01 0zM22.4 5.8a7.2 7.2 0 1 0 0.01 0zM0.0 18.7a7.2 7.2 0 1 0 0.01 0zM-22.4 5.8a7.2 7.2 0 1 0 0.01 0zM-22.4 -20.2a7.2 7.2 0 1 0 0.01 0z"/></g>
rastroH viewBox 0 -80 420 160: <g fill="currentColor" transform="translate(0 0) rotate(0) scale(1)"><path d="M0 -74h40l26 64h-40zM0 74h40l26-64h-40z"/><path d="M84 -74h40l26 64h-40zM84 74h40l26-64h-40z"/><path d="M168 -74h40l26 64h-40zM168 74h40l26-64h-40z"/><path d="M252 -74h40l26 64h-40zM252 74h40l26-64h-40z"/><path d="M336 -74h40l26 64h-40zM336 74h40l26-64h-40z"/></g>
simbolo viewBox 0 0 220 220: <g fill="currentColor" transform="translate(132 92) rotate(-42) scale(0.34)"><path d="M0 -74h40l26 64h-40zM0 74h40l26-64h-40z"/><path d="M84 -74h40l26 64h-40zM84 74h40l26-64h-40z"/><path d="M168 -74h40l26 64h-40zM168 74h40l26-64h-40z"/><path d="M252 -74h40l26 64h-40zM252 74h40l26-64h-40z"/></g><g transform="translate(76 144)"><circle r="66.24" fill="none" stroke="currentColor" stroke-width="10.08" pathLength="100" stroke-dasharray="2.6 1.566"/><circle r="68.4" fill="none" stroke="currentColor" stroke-width="7.2" pathLength="100" stroke-dasharray="2.6 5.733"/><circle r="52.56" fill="none" stroke="currentColor" stroke-width="21.6"/><path fill="currentColor" fill-rule="evenodd" d="M0 -32.4a32.4 32.4 0 1 0 0.01 0zM0.0 -24.8a5.4 5.4 0 1 0 0.01 0zM16.8 -15.1a5.4 5.4 0 1 0 0.01 0zM16.8 4.3a5.4 5.4 0 1 0 0.01 0zM0.0 14a5.4 5.4 0 1 0 0.01 0zM-16.8 4.3a5.4 5.4 0 1 0 0.01 0zM-16.8 -15.1a5.4 5.4 0 1 0 0.01 0z"/></g>
icone viewBox 0 0 1024 1024: <rect width="1024" height="1024" fill="#16181b"/><g fill="#ff6b1f" transform="translate(560 470) rotate(-50) scale(1.25)"><path d="M0 -74h40l26 64h-40zM0 74h40l26-64h-40z"/><path d="M84 -74h40l26 64h-40zM84 74h40l26-64h-40z"/><path d="M168 -74h40l26 64h-40zM168 74h40l26-64h-40z"/><path d="M252 -74h40l26 64h-40zM252 74h40l26-64h-40z"/><path d="M336 -74h40l26 64h-40zM336 74h40l26-64h-40z"/><path d="M420 -74h40l26 64h-40zM420 74h40l26-64h-40z"/><path d="M504 -74h40l26 64h-40zM504 74h40l26-64h-40z"/><path d="M588 -74h40l26 64h-40zM588 74h40l26-64h-40z"/></g><g transform="translate(300 752)"><circle r="386.4" fill="none" stroke="#ff6b1f" stroke-width="58.8" pathLength="100" stroke-dasharray="2.6 1.566"/><circle r="399" fill="none" stroke="#ff6b1f" stroke-width="42" pathLength="100" stroke-dasharray="2.6 5.733"/><circle r="306.6" fill="none" stroke="#ff6b1f" stroke-width="126"/><path fill="#f4f4f2" fill-rule="evenodd" d="M0 -189.0a189.0 189.0 0 1 0 0.01 0zM0.0 -144.9a31.5 31.5 0 1 0 0.01 0zM98.2 -88.2a31.5 31.5 0 1 0 0.01 0zM98.2 25.2a31.5 31.5 0 1 0 0.01 0zM0.0 81.9a31.5 31.5 0 1 0 0.01 0zM-98.2 25.2a31.5 31.5 0 1 0 0.01 0zM-98.2 -88.2a31.5 31.5 0 1 0 0.01 0z"/></g>
```

### A.3 O carro

Caixa `0 14 404 186`. Classes como no protótipo; as cores de cada forma estão em 6.1.

```
cardã (c-carda):        <path d="M120 152H280"/>                                   traço 5
transferência (c-transf): <rect x="200" y="142" width="34" height="18" rx="3"/>
caçamba (c-corpo):      <path d="M24 140V102q0-8 8-8h134v48H146a46 46 0 0 0-92 0z"/>
frente e cabine (c-corpo): <path d="M170 142V50q0-10 10-10h64q9 0 13 8l22 40 80 4q14 1 14 14v26h8v10h-35a46 46 0 0 0-92 0z"/>
vidros (c-vidro):       <path d="M182 50h30v34h-30zM220 50h22q5 0 8 5l14 29h-44z"/>
santo-antônio (c-barra): <path d="M40 94V70h112v24"/>                              traço 7
snorkel (c-snorkel):    <path d="M290 92L268 50V30"/>                              traço 7 (9 aceso)
boca do snorkel (c-boca): <rect x="256" y="21" width="24" height="10" rx="3"/>
lanterna (c-luz):       <rect x="366" y="118" width="22" height="22" rx="3"/>
guincho (c-guincho):    <rect x="388" y="126" width="12" height="14" rx="2"/>
tomada (c-tomada):      <rect x="146" y="100" width="12" height="12" rx="2"/>
rodas (c-roda):         pneu da marca em caixas de 92 × 92 em (54, 104) e (254, 104)
só com a tomada acesa:  fio <path d="M330 100H326V93H152V100"/> (traço 4, tracejado 7 4),
                        bateria <rect x="330" y="95" width="18" height="11" rx="1.5"/> (contorno 2,5),
                        fusível <rect x="352" y="96" width="8" height="10" rx="1"/>
só com a suspensão acesa: <path d="M54 142a46 46 0 0 1 92 0M254 142a46 46 0 0 1 92 0"/> (traço 7)
halo e ponto da peça acesa (círculo de raio 19 e de raio 7), centrados em:
  motor 322,100 · diferencial 100,150 · diferenciais 100,150 e 300,150 · transferência 217,151 ·
  admissão 262,26 · guincho 394,133 · tomada 152,106 e 356,101
peças que acendem: caçamba = corpo da caçamba; admissão = snorkel e boca; transferência = caixa e cardã;
  diferencial(is) = cardã e halo; pneus = as duas rodas; guincho, tomada = a própria peça.
```
