/* Diário da Bruta · protótipos navegáveis (pedido 2 da Cinema).
   OS DADOS, num arquivo só, iguais nos 5 protótipos. Nenhum protótipo escreve valor, nome, data ou placa
   fora daqui. De onde vem cada coisa:
   - [pedido] doc/brief-cinema-2-prototipos.md, tabela "Os dados, iguais para todos";
   - [PRD x] a regra ou o exemplo do PRD com aquele ID;
   - [D2a] resposta do orquestrador às dúvidas da Cinema (01/12/2026), listada na entrega como ponto para o responsável;
   - [inventado] nome de marca ou produto inventado, como o pedido manda ("inventados ou genéricos").
   O que o pedido e o PRD não trazem NÃO aparece: sem intervalo do diferencial, sem preço definido,
   sem valor pago, sem peso de acessório, sem pressão de pneu, sem km na nota. */
(function () {
  'use strict';

  var D = {};

  D.dono = { nome: 'Rafael' };                                     // [pedido] só o primeiro nome aparece
  D.convidada = { nome: 'Bia', papel: 'Motorista convidada' };      // [pedido] [PRD GAR-12]
  D.comprador = { nome: 'Juliana', email: 'juliana@example.com' };  // [pedido] [D2a] domínio reservado

  D.veiculo = {
    apelido: 'A Bruta',                     // [pedido]
    tipo: 'Picape 4x4 cabine dupla',        // [pedido]
    marca: 'Picape 4x4',                    // [pedido] marca e modelo genéricos
    modelo: 'Picape 4x4',
    ano: '2019',
    combustivel: 'Diesel',
    placa: 'BRT4X44',
    placaParcial: 'BRT****',                // [SPEC 9.8] três primeiros caracteres visíveis
    km: '84.200',
    kmEstimado: true,                       // [pedido] [PRD LEM-05]
    kmRotulo: 'estimado'
  };

  /* Formas do apelido na tela de cadastro [PRD GAR-03]. O protótipo usa "A Bruta". */
  D.formasApelido = [
    { chave: 'a', rotulo: 'A Bruta', exemplo: 'Tô quase pronta pra trilha.' },
    { chave: 'o', rotulo: 'O Bruto', exemplo: 'Tô quase pronto pra trilha.' },
    { chave: 'livre', rotulo: 'Outro apelido', exemplo: 'Quase tudo certo pra trilha.' }
  ];

  /* Upgrades [pedido]; ficha de cada um segundo a baseline (packages/content/items.json). */
  D.upgrades = [
    { id: 'lift', nome: 'Lift de 2"', item: 'Kit de lift', ficha: 'Suspensão', detalhe: 'Altura: 2"', seguranca: false },
    { id: 'pneus', nome: 'Pneus 265/70 R17 AT', item: 'Pneu', ficha: 'Pneu', detalhe: 'Medida 265/70 R17 · uso AT', seguranca: true },
    { id: 'guincho', nome: 'Guincho de 9.500 lb', item: 'Guincho', ficha: 'Acessório', detalhe: 'Capacidade: 9.500 lb', seguranca: true },
    { id: 'snorkel', nome: 'Snorkel', item: 'Snorkel', ficha: 'Acessório', detalhe: 'Admissão de ar', seguranca: false },
    { id: 'tomada', nome: 'Tomada 12V na caçamba', item: 'Tomada 12 V', ficha: 'Elétrico', detalhe: 'Caçamba, lateral esquerda', seguranca: false }
  ];
  /* Outros upgrades que a tela de primeiro uso oferece para marcar (itens da baseline), desmarcados. */
  D.upgradesNaoMarcados = ['Bloqueio de diferencial', 'Protetor de cárter', 'Rack de teto', 'Farol auxiliar', 'Para-choque de impulsão'];
  D.pesoAdicionado = { valor: null, texto: 'Nenhum peso informado ainda', acao: 'Informar o peso dos acessórios', explica: 'O app soma só o que você informar e não compara com a capacidade do veículo.' }; // [PRD UPG-04, UPG-05]

  /* Últimas trocas no primeiro uso, tela 3 [PRD GAR-06]. Sem data nem km inventados. */
  D.primeiroUso = {
    trocas: [
      { item: 'Óleo do diferencial traseiro', resposta: '12/08/2026 · 78.600 km', estado: 'informado' },
      { item: 'Óleo do motor', resposta: 'Informado', estado: 'informado' },
      { item: 'Filtro de ar', resposta: 'Informado', estado: 'informado' },
      { item: 'Óleo da caixa de transferência', resposta: 'Não lembro', estado: 'nao-lembro' }
    ],
    naoLembro: 'Não lembro',
    explica: 'Data e km podem ser aproximados. O que você não lembrar vira lacuna, sem travar nada.'
  };

  /* Estado da manutenção [pedido]. "Antes de lançar a nota de 28/11" [D2a, ponto 6]. */
  D.ultimoRegistro = {
    id: 'dif',
    item: 'Óleo do diferencial traseiro',
    itemBase: 'Óleo do diferencial',
    componente: 'Diferencial traseiro',
    natureza: 'Troca',
    ficha: 'Fluido',
    viscosidade: '75W-90',
    especificacao: 'GL-5',
    marca: null,            // o pedido não traz a marca: é o "campo faltando" da tela 6
    data: '12/08/2026',
    km: '78.600',
    autor: 'Rafael',
    evidencia: 'declarado'  // só o dono informou, sem foto [PRD seção 14]
  };

  D.vencimentos = [
    { id: 'filtro-ar', item: 'Filtro de ar', componente: 'Admissão de ar', estado: 'vencido', texto: 'Vencido', curto: 'vencido' },
    { id: 'oleo-motor', item: 'Óleo do motor', componente: 'Motor', estado: 'breve', texto: 'Vence em 600 km', curto: 'em 600 km', faltaKm: '600' }
  ];
  D.lacunas = [
    { id: 'transferencia', item: 'Óleo da caixa de transferência', componente: 'Caixa de transferência', estado: 'sem-registro', texto: 'Sem registro', acao: 'Informar' }
  ];

  /* Estados e selos: sempre texto + ícone, nunca só cor [PRD PLT-15]. Ícones no símbolo da identidade 01. */
  D.estados = {
    breve: { rotulo: 'Vence em breve', icone: 'e-breve' },
    vencido: { rotulo: 'Vencido', icone: 'e-vencido' },
    dia: { rotulo: 'Em dia', icone: 'e-dia' },
    incompleto: { rotulo: 'Incompleto', icone: 'e-incompleto' },
    'sem-registro': { rotulo: 'Sem registro', icone: 'e-incompleto' }
  };
  D.evidencia = { // [PRD seção 14] três níveis na versão 1
    declarado: { rotulo: 'Declarado', explica: 'Só o dono informou.', icone: 'ev-declarado' },
    evidencia: { rotulo: 'Com evidência', explica: 'Tem foto do serviço, da peça, do hodômetro ou da nota fiscal.', icone: 'ev-evidencia' },
    oficina: { rotulo: 'Confirmado pela oficina', explica: 'A oficina confirmou pelo link.', icone: 'ev-oficina' }
  };

  /* Ficha de fluido, tela 6 [PRD seção 7: componente, marca, viscosidade ou tipo, especificação]. */
  D.fichaFluido = {
    titulo: 'Óleo do diferencial traseiro',
    natureza: 'Troca',
    naturezas: ['Instalação', 'Troca', 'Inspeção', 'Reparo', 'Remoção'], // [PRD seção 7]
    data: '12/08/2026', km: '78.600', quemFez: 'Rafael (o dono)',
    essenciais: [
      { campo: 'Componente', valor: 'Diferencial traseiro' },
      { campo: 'Marca', valor: null, pergunta: 'Qual a marca do óleo?', ajuda: 'Escreva ou tire uma foto do rótulo.' },
      { campo: 'Viscosidade ou tipo', valor: '75W-90' },
      { campo: 'Especificação', valor: 'GL-5' }
    ],
    opcionais: ['Linha do produto', 'Volume', 'Trocou o filtro?', 'Fotos', 'Observação'],
    botaoDepois: 'Completar depois',
    botaoNaoSei: 'Não sei',
    botaoFoto: 'Foto do rótulo',
    explicaDepois: 'Fica salvo como incompleto e você recebe um lembrete em 24 horas.', // [PRD REG-03]
    explicaNaoSei: '"Não sei" fecha o registro com a marca "não informado".'          // [PRD REG-02]
  };

  /* Ficha de elétrico, tela 7 [pedido] [PRD seção 7 e jornada da seção 12]. */
  D.tomada = {
    titulo: 'Tomada 12V da caçamba',
    item: 'Tomada 12 V',
    natureza: 'Instalação',
    local: 'Caçamba, lateral esquerda',
    origem: 'Direto da bateria',
    fusivel: '15 A',
    fusivelLocal: 'Ao lado da bateria',
    ligacao: 'Direta (sem passar pela chave)',
    fotos: [ // desenhos em SVG, nada de foto real [PRD UPG-08]; Proto.foto(id) desenha cada uma
      { id: 'tomada', legenda: 'A tomada instalada' },
      { id: 'fio', legenda: 'O caminho do fio' },
      { id: 'fusivel', legenda: 'O fusível de 15 A' }
    ]
  };
  /* Mapa elétrico, tela 13: o guincho não tem ligação informada [PRD UPG-06]. */
  D.mapaEletrico = {
    semLigacaoInformada: [{ item: 'Guincho de 9.500 lb', texto: 'Ligação elétrica não informada', acao: 'Informar' }],
    semSinal: 'Funciona sem sinal: dados e fotos ficam no aparelho.' // [PRD UPG-07]
  };

  /* Nota fiscal, tela 8 [pedido]; a pergunta segue a jornada do PRD seção 9 (IA-06, IA-07). */
  D.nota = {
    oficina: 'Preparadora Serra Azul', data: '28/11/2026',
    km: null, kmTexto: 'A nota não traz o km.', kmAcao: 'Foto do hodômetro (opcional)', // [PRD EVD-04]
    itens: [
      { id: 'om', item: 'Óleo do motor', ficha: 'Fluido', componente: 'Motor',
        campos: [ { campo: 'Marca', valor: 'Óleos Tamanduá', ia: true }, { campo: 'Produto', valor: 'Tamanduá Diesel', ia: true },
                  { campo: 'Viscosidade ou tipo', valor: null }, { campo: 'Especificação', valor: null } ] },
      { id: 'fo', item: 'Filtro de óleo', ficha: 'Peça de desgaste', componente: 'Motor',
        campos: [ { campo: 'Marca', valor: 'Filtros Siriema', ia: true }, { campo: 'Código da peça', valor: 'SR-218', ia: true } ] }
    ],
    pergunta: 'A nota não diz a viscosidade nem a especificação do óleo do motor. Você sabe?',
    respostas: ['Foto do rótulo', 'Escrever', 'Não sei', 'Responder depois'],
    aviso: 'Nada é salvo antes de você conferir. O que a leitura achou está destacado.', // [PRD IA-07]
    destaque: 'Lido da nota',
    visita: 'Os 2 itens ficam juntos numa visita, com a mesma data, oficina e nota.',    // [PRD IA-24]
    descartar: 'Descartar item',                                                        // [PRD IA-20]
    confirmar: 'Confirmar e salvar'
  };

  /* Registro salvo, tela 9: a visita da nota, fim do caminho de lançar por foto. */
  D.registroSalvo = {
    titulo: 'Visita salva', itens: ['Óleo do motor', 'Filtro de óleo'],
    oficina: 'Preparadora Serra Azul', data: '28/11/2026',
    evidencia: 'evidencia', evidenciaPor: 'Nota fiscal anexada',
    autor: 'Rafael', criadoEm: 'Lançado por Rafael · criado em 01/12/2026',
    pendente: 'Óleo do motor: falta viscosidade e especificação',
    enviar: 'Enviar à oficina para confirmar',
    enviarExplica: 'A Preparadora Serra Azul recebe um link pelo WhatsApp e confirma com um toque, sem conta. O link vale 30 dias.', // [PRD OFI-01]
    sobe: 'Confirmado, o registro passa a "Confirmado pela oficina".'
  };
  D.hoje = '01/12/2026'; // data de criação no app (o dia da escolha da identidade); o pedido não fixa "hoje"

  /* Histórico, tela 10: o que existe antes da nota [D2a, ponto 6]. O primeiro uso não tem data: nada inventado. */
  D.historico = [
    { item: 'Óleo do diferencial traseiro', componente: 'Diferencial traseiro', data: '12/08/2026', km: '78.600', detalhe: '75W-90 · GL-5 · marca não informada', natureza: 'Troca', evidencia: 'declarado', autor: 'Rafael' },
    { item: 'Óleo do motor', componente: 'Motor', data: null, km: null, detalhe: 'Informado no primeiro uso', natureza: 'Troca', evidencia: 'declarado', autor: 'Rafael', primeiroUso: true },
    { item: 'Filtro de ar', componente: 'Admissão de ar', data: null, km: null, detalhe: 'Informado no primeiro uso', natureza: 'Troca', evidencia: 'declarado', autor: 'Rafael', primeiroUso: true },
    { item: 'Lift de 2"', componente: 'Suspensão', data: null, km: null, detalhe: 'Upgrade informado no primeiro uso', natureza: 'Instalação', evidencia: 'declarado', autor: 'Rafael', primeiroUso: true },
    { item: 'Pneus 265/70 R17 AT', componente: 'Rodas e pneus', data: null, km: null, detalhe: 'Upgrade informado no primeiro uso', natureza: 'Instalação', evidencia: 'declarado', autor: 'Rafael', primeiroUso: true },
    { item: 'Guincho de 9.500 lb', componente: 'Recuperação e segurança', data: null, km: null, detalhe: 'Upgrade informado no primeiro uso', natureza: 'Instalação', evidencia: 'declarado', autor: 'Rafael', primeiroUso: true },
    { item: 'Snorkel', componente: 'Admissão de ar', data: null, km: null, detalhe: 'Upgrade informado no primeiro uso', natureza: 'Instalação', evidencia: 'declarado', autor: 'Rafael', primeiroUso: true },
    { item: 'Tomada 12V na caçamba', componente: 'Sistema elétrico', data: null, km: null, detalhe: 'Caçamba, lateral esquerda · fusível 15 A', natureza: 'Instalação', evidencia: 'declarado', autor: 'Rafael', primeiroUso: true }
  ];
  D.filtrosComponente = ['Todos', 'Motor', 'Diferencial traseiro', 'Admissão de ar', 'Suspensão', 'Rodas e pneus', 'Sistema elétrico', 'Recuperação e segurança'];
  D.buscaRotulo = 'Buscar item, marca, componente, oficina';

  /* Componente, tela 11 [D2a, ponto 1]: sem intervalo com fonte, segue a LEM-02. */
  D.componente = {
    nome: 'Diferencial traseiro',
    intervalo: null,
    intervaloTexto: 'Sem intervalo com fonte ainda',
    intervaloExplica: 'Não há sugestão geral com fonte para este item. Quem manda é o manual do veículo: defina o seu intervalo.',
    proximo: 'A definir',
    proximoExplica: 'Defina o intervalo para o app avisar.',
    acaoIntervalo: 'Definir intervalo',
    manual: 'O manual do veículo manda.' // [PRD LEM-02]
  };

  /* Sugestões do dicionário ao digitar "óleo dif" (itens da baseline) [PRD REG-01, REG-04, REG-10]. */
  D.lancar = {
    digitado: 'óleo dif',
    campo: 'O que foi feito?',
    sugestoes: [
      { item: 'Óleo do diferencial', detalhe: 'Fluido · traseiro, último em 12/08/2026', principal: true },
      { item: 'Bloqueio de diferencial', detalhe: 'Acessório' },
      { item: 'Relação de diferencial', detalhe: 'Acessório' }
    ],
    criar: 'Criar item "óleo dif"',
    foto: 'Foto da nota ou do rótulo',
    voz: 'Falar o que foi feito',
    semIA: 'Sugestões do dicionário do aparelho: funcionam sem internet.' // [PRD REG-01]
  };

  /* Voz do carro: SÓ nas telas 4, 14 e 16 [pedido]. Leve no dia a dia, sem piada de gênero [PRD DSG-06 a DSG-09]. */
  D.voz = {
    inicio: 'Meu filtro de ar venceu e o óleo do motor vence em 600 km. O resto tá anotado.',
    inicioCurta: 'Meu filtro de ar venceu.',
    lacuna: 'Ninguém me contou quando trocaram o óleo da minha caixa de transferência.',
    lancar: 'Fez alguma coisa em mim? Me conta.',
    lembreteNotificacao: 'Meu filtro de ar venceu. Dá uma olhada nele?',
    lembrete: 'Meu filtro de ar venceu. Troca ele antes da próxima poeira?',
    checklist: 'Antes de me levar para a lama, confere isso aqui.', // [PRD CHK-11]
    checklistFalta: 'Faltam 5 itens pra eu ficar pronta.',
    assinatura: 'A Bruta'
  };

  /* Lembrete, tela 14 [PRD LEM-08 a LEM-13]. Sem oficina do último serviço: o pedido não diz quem trocou o filtro. */
  D.lembrete = {
    item: 'Filtro de ar', estado: 'vencido', componente: 'Admissão de ar',
    notificacaoApp: 'Diário da Bruta', notificacaoHora: 'agora',
    acoes: { registrar: 'Registrar a troca', adiar: 'Adiar', silenciar: 'Silenciar este item' },
    adiarOpcoes: ['500 km', '1.000 km', '7 dias', '30 dias'],
    silenciarExplica: 'Silenciar não apaga o histórico.'
  };

  /* Viagem, telas 15 a 17 [pedido] [PRD seção 13]. */
  D.viagem = {
    distancia: '1.800', dias: '6',
    terrenos: ['Água', 'Lama', 'Areia', 'Serra', 'Pedra', 'Poeira', 'Asfalto longo'],
    terrenosMarcados: ['Água', 'Lama'],
    gerar: 'Gerar o checklist'
  };
  /* Checklist, tela 16 [D2a, ponto 3]: só exemplos do PRD seção 13; bloco 2 vazio; lama, snorkel e pneus sem item.
     Segurança no topo de cada bloco [PRD CHK-05]. A Bia, convidada, pode marcar [PRD GAR-12]. */
  D.checklist = {
    blocos: [
      { id: 'viagem', titulo: 'Vence durante a viagem', itens: [
        { texto: 'Óleo do motor vence em 600 km; a viagem tem 1.800. Troque antes.', marcado: false, tipo: 'manutencao' },
        { texto: 'Filtro de ar vencido. Troque antes de sair.', marcado: false, tipo: 'manutencao' }
      ] },
      { id: 'tempo', titulo: 'Vence por tempo', itens: [], vazio: 'Nada vence por data até a volta.' },
      { id: 'carro', titulo: 'Pelo que o carro tem', itens: [
        { texto: 'Guincho: conferir o cabo e o controle.', marcado: true, marcadoPor: 'Rafael', seguranca: true },
        { texto: 'Lift: reaperto.', marcado: false },
        { texto: 'Tomada da caçamba: testar.', marcado: true, marcadoPor: 'Bia' }
      ] },
      { id: 'terreno', titulo: 'Pelo terreno', itens: [
        { texto: 'Água: conferir os respiros dos diferenciais.', marcado: false }
      ] },
      { id: 'lacunas', titulo: 'Lacunas', itens: [
        { texto: 'Sem registro do óleo da caixa de transferência. Você sabe quando foi?', marcado: false, tipo: 'lacuna', acao: 'Informar' }
      ] }
    ],
    resumo: '7 itens · 2 marcados',
    calibragem: { titulo: 'Cartão de calibragem', texto: 'Anote as pressões que você usa em cada terreno. São valores seus: o app não sugere pressão.' }, // [PRD UPG-12]
    regraFixa: 'Feito por regra fixa com os dados do carro. Funciona sem sinal.', // [PRD CHK-01]
    seguranca: 'Segurança'
  };

  /* Volta, tela 17 [PRD CHK-08, CHK-09] [D2a, ponto 4]. */
  D.volta = {
    pergunta: 'Como foi a viagem? Marque o que aconteceu.',
    ocorrencias: ['Travessia de água', 'Lama pesada', 'Areia', 'Impacto por baixo', 'Superaquecimento', 'Nada disso'],
    marcadas: ['Travessia de água', 'Lama pesada'],
    kmChegadaRotulo: 'Km de chegada',
    revisoesTitulo: 'Revisões criadas',
    revisoes: [ { texto: 'Checar o óleo dos diferenciais', motivo: 'Depois da travessia de água', prazo: 'Prazo curto' } ],
    explica: 'Cada revisão vira um lembrete de inspeção. Concluir cria um registro de inspeção.'
  };

  /* Transferência, tela 18 [PRD TRF-01, TRF-07 a TRF-10, TRF-15]. Tom neutro. */
  D.transferencia = {
    titulo: 'Transferir para o novo dono',
    para: 'Juliana', email: 'juliana@example.com',
    campos: ['E-mail do novo dono', 'Data da venda', 'Km na venda'],
    vai: ['Registros e datas', 'Km de cada serviço', 'Peças, marcas e especificações', 'Upgrades e mapa elétrico', 'Fotos técnicas que você escolher', 'Nível de evidência e selos de oficina'],
    fica: ['Valores pagos', 'Notas fiscais, se você não incluir', 'Observações pessoais', 'Lembretes próprios', 'Viagens', 'Motoristas convidados: a Bia perde o acesso e é avisada'],
    opcaoNotas: 'Incluir as notas fiscais',
    fotos: 'Escolher as fotos, uma a uma',
    enviar: 'Enviar convite à Juliana',
    prazos: 'O convite vale 14 dias e pode ser cancelado antes do aceite. Depois do aceite, dá para desfazer em até 7 dias. Você fica com uma cópia só para leitura.'
  };

  /* Oferta do plano pago, tela 19 [PRD CHK-06, PLN-01 a PLN-06] [D2a, ponto 2]. Tom neutro. */
  D.oferta = {
    contexto: 'Checklist da viagem',
    gratis: 'No plano gratuito você vê a contagem de cada bloco, tudo o que vence durante a viagem e os itens de segurança.',
    ocultos: 'Mais 4 itens com detalhe no plano pago.',
    libera: ['Checklist completo de toda viagem', 'Lançamento por foto, voz e texto sem aperto', 'Relatório de venda e ficha em PDF', 'Motoristas convidados'],
    anual: { rotulo: 'Plano anual', preco: 'Preço a definir', faixa: 'entre R$ 99 e R$ 119 por ano' },
    passe: { rotulo: 'Passe de expedição', preco: 'Preço a definir', explica: 'Pagamento único: libera o checklist completo desta viagem.' },
    teste: 'Comece com 30 dias de tudo liberado, sem cartão.', // [PRD PLN-02]
    saida: 'Continuar no manual',
    saidaExplica: 'Seu histórico, os lembretes e o lançamento manual continuam grátis.' // [PRD PLN-01, PLN-06]
  };

  /* Página da oficina, tela 20 [PRD OFI-02 a OFI-04, OFI-08]. Tom neutro. */
  D.oficina = {
    titulo: 'Confirmação de serviço',
    pedido: 'Rafael pediu que a oficina confirme este serviço.',
    veiculo: 'Picape 4x4 · placa BRT4X44',
    data: '28/11/2026', km: 'Não informado',
    itens: ['Óleo do motor', 'Filtro de óleo'],
    nomeOficina: 'Preparadora Serra Azul',
    campos: ['Nome da oficina', 'Telefone', 'CNPJ (opcional)', 'Observação curta (opcional)'],
    aviso: 'O nome e o telefone da oficina aparecem no histórico e no relatório deste veículo.',
    confirmar: 'Confirmar o serviço',
    naoReconheco: 'Não reconheço este serviço',
    naoVe: 'Esta página não mostra valores, outros registros nem dados do dono além do primeiro nome.',
    remocao: 'Para pedir a remoção do nome da oficina, fale com o encarregado de dados pelo site.',
    validade: 'Link de uso único, válido por 30 dias.'
  };

  /* Relatório de venda, tela 21 [PRD REL-01 a REL-08, SPEC 9.8] [D2a, ponto 5]. Tom neutro. Sem valores, notas, nome do dono. */
  D.relatorio = {
    titulo: 'Relatório de histórico do veículo',
    carro: 'Picape 4x4 cabine dupla · 2019 · diesel',
    placa: 'BRT****',
    km: '84.200 km (estimado)',
    geradoPor: 'Gerado em 01/12/2026 pelo Diário da Bruta',
    validade: 'Link válido por 60 dias. Esta página não aparece em buscadores.',
    historico: [
      { item: 'Óleo do motor', data: '28/11/2026', km: null, evidencia: 'evidencia', detalhe: 'Preparadora Serra Azul · Óleos Tamanduá', incompleto: 'Viscosidade e especificação não informadas', criado: 'Criado em 01/12/2026' },
      { item: 'Filtro de óleo', data: '28/11/2026', km: null, evidencia: 'evidencia', detalhe: 'Preparadora Serra Azul · Filtros Siriema SR-218', criado: 'Criado em 01/12/2026' },
      { item: 'Óleo do diferencial traseiro', data: '12/08/2026', km: '78.600', evidencia: 'declarado', detalhe: '75W-90 · GL-5', incompleto: 'Marca não informada' }
    ],
    resumo: [ { nivel: 'oficina', n: 0 }, { nivel: 'evidencia', n: 2 }, { nivel: 'declarado', n: 1 } ],
    resumoExtra: ['Registros não exibidos: nenhum', 'Excluídos nos últimos 12 meses: nenhum'],
    upgradesTexto: 'Upgrades informados pelo dono',
    limiteTitulo: 'O que este relatório prova',
    limite: 'O Diário da Bruta registra o que foi informado e não atesta a qualidade do serviço. O nível de evidência não prova que o serviço foi bem feito: mostra que ele aconteceu, quando, e quem informou.' // [D2a, ponto 5] texto de protótipo
  };

  /* Site, tela 22 [PRD DSG-01, DSG-02, seção 3]. */
  D.site = {
    titulo: 'Diário da Bruta: manutenção 4x4',
    oQue: 'A gaveta do seu 4x4 no celular: cada troca, cada upgrade e cada fusível anotados, com lembrete na hora certa.',
    paraQuem: 'Para quem usa picape, jipe ou utilitário em trilha, expedição ou trabalho pesado.',
    pontos: [
      { titulo: 'Lembra antes de vencer', texto: 'Por km e por data, com o km estimado pelo seu ritmo de uso.' },
      { titulo: 'Anota em segundos', texto: 'Digite, fale ou fotografe a nota. Você confere antes de salvar.' },
      { titulo: 'Acha o fusível na trilha', texto: 'Upgrades e mapa elétrico guardados no aparelho, sem sinal.' },
      { titulo: 'Checklist antes de sair', texto: 'Feito com os dados do seu carro, a distância e o terreno.' }
    ],
    gratis: 'O histórico nunca fica refém: grátis para ler, lançar à mão e receber lembretes.',
    baixar: 'Baixar o app',
    baixarExplica: 'Para Android e iPhone.',
    menu: ['Como funciona', 'Para oficinas'],
    rodape: ['Política de privacidade', 'Termos de uso', 'Contato do encarregado de dados'],
    endereco: 'diariodabruta.com.br'
  };

  /* Entrada, tela 1 [PRD GAR-01]. Sem logotipo de terceiros no botão do Google. */
  D.entrada = {
    google: 'Entrar com Google', email: 'Entrar com e-mail', criar: 'Criar conta',
    aceite: 'Ao continuar, você aceita os termos de uso e a política de privacidade.'
  };

  /* Os três estados [pedido] [SPEC 7, "Estados que toda tela trata"]. */
  D.estadosTela = {
    vazia: { titulo: 'Garagem vazia', texto: 'Nenhum veículo ainda. Cadastre o seu 4x4 em menos de um minuto.', acao: 'Cadastrar veículo' },
    semSinal: {
      titulo: 'Sem sinal',
      texto: 'Sem sinal. Consultar, buscar, lançar à mão e o checklist funcionam normalmente.', // [PRD PLT-08]
      fila: [ { item: 'Foto da nota da Preparadora Serra Azul', estado: 'Aguardando sinal para ler', tipo: 'foto' },
              { item: 'Link de confirmação para a oficina', estado: 'Aguardando sinal para enviar', tipo: 'link' } ],
      explica: 'O que precisa de internet fica na fila e sai sozinho quando o sinal voltar.' // [PRD PLT-09, IA-17]
    },
    erroFoto: {
      titulo: 'Não foi possível ler a foto',
      texto: 'A nota ficou ilegível, mesmo na segunda tentativa. A foto foi guardada como anexo e este envio não contou na sua cota.', // [PRD IA-19]
      acao: 'Lançar à mão', outra: 'Tirar outra foto'
    }
  };

  /* As 22 telas do pedido. Ordem e numeração fixas. */
  D.telas = [
    { id: 't01', n: 1, nome: 'Abertura e entrada', pede: 'Logotipo, entrar com Google ou e-mail.' },
    { id: 't02', n: 2, nome: 'Cadastro do veículo', pede: 'Placa, marca, modelo, ano, km e a escolha "A Bruta", "O Bruto" ou apelido.' },
    { id: 't03', n: 3, nome: 'Primeiro uso', pede: 'Marcar upgrades que já tem e informar as últimas trocas, com "não lembro".' },
    { id: 't04', n: 4, nome: 'Tela inicial', pede: 'Próximos vencimentos, lacunas, atalho de lançar e km atual com a marca de estimado.', modos: true, voz: true },
    { id: 't05', n: 5, nome: 'Lançar: escolha do item', pede: 'Campo de texto com sugestões do dicionário, e os atalhos de foto e voz.' },
    { id: 't06', n: 6, nome: 'Ficha de fluido', pede: 'Os campos essenciais, um campo faltando e o botão "completar depois".', modos: true },
    { id: 't07', n: 7, nome: 'Ficha de elétrico', pede: 'A tomada 12V da caçamba, com origem da energia, fusível e fotos.' },
    { id: 't08', n: 8, nome: 'Revisão do que a IA leu', pede: 'Nota fiscal com dois itens, dados extraídos em destaque e uma pergunta do que faltou.' },
    { id: 't09', n: 9, nome: 'Registro salvo', pede: 'O registro com selo de evidência, autor e a opção de enviar à oficina.' },
    { id: 't10', n: 10, nome: 'Histórico', pede: 'Linha do tempo com busca e filtro por componente.' },
    { id: 't11', n: 11, nome: 'Componente', pede: 'Diferencial traseiro: último registro, próximo vencimento, intervalo e histórico.' },
    { id: 't12', n: 12, nome: 'Ficha do carro e upgrades', pede: 'Estado atual: lift, pneus, acessórios e peso adicionado.' },
    { id: 't13', n: 13, nome: 'Mapa elétrico', pede: 'Lista do que foi adicionado, com fusível e local.' },
    { id: 't14', n: 14, nome: 'Lembrete', pede: 'A notificação e a tela do lembrete, na voz do carro, com adiar e registrar.', voz: true },
    { id: 't15', n: 15, nome: 'Nova viagem', pede: 'Distância, dias e terrenos.' },
    { id: 't16', n: 16, nome: 'Checklist pré-expedição', pede: 'Os cinco blocos, com itens marcados e não marcados.', modos: true, voz: true },
    { id: 't17', n: 17, nome: 'Volta da viagem', pede: 'Pergunta de ocorrências e as revisões criadas.' },
    { id: 't18', n: 18, nome: 'Transferência', pede: 'Prévia do que vai e do que fica, e o envio.', neutro: true },
    { id: 't19', n: 19, nome: 'Oferta do plano pago', pede: 'Dentro do checklist, com a saída gratuita visível.', neutro: true },
    { id: 't20', n: 20, nome: 'Página da oficina (web)', pede: 'O serviço a confirmar, confirmar ou não reconhecer. Tom neutro.', web: true, neutro: true },
    { id: 't21', n: 21, nome: 'Relatório de venda (web)', pede: 'Capa, ficha do carro, histórico com níveis de evidência e o texto de limite. Tom neutro.', web: true, neutro: true },
    { id: 't22', n: 22, nome: 'Página inicial do site', pede: 'O que é o app, para quem é, e a chamada para baixar.', web: true }
  ];
  D.estadosLista = [
    { id: 'e1', nome: 'Garagem vazia' },
    { id: 'e2', nome: 'Sem sinal, com itens na fila' },
    { id: 'e3', nome: 'Erro de leitura de foto' }
  ];

  /* Pontos para o responsável, iguais nos 5 [D2a]. Aparecem na página inicial da entrega. */
  D.pontosResponsavel = [
    'Tela 11: o intervalo do diferencial traseiro aparece como "sem intervalo com fonte ainda" e o próximo vencimento como "a definir" (LEM-02), porque nem o pedido nem a baseline trazem esse intervalo.',
    'Tela 19: os preços aparecem como "a definir", com a faixa da PLN-03 no plano anual; o passe de expedição não tem preço no PRD.',
    'Tela 16: só entram os exemplos do PRD (seção 13). O bloco "vence por tempo" fica vazio; lama, snorkel e pneus não ganham item de inspeção, porque o PRD não traz um.',
    'Tela 17: a única revisão criada é "checar o óleo dos diferenciais", depois da travessia de água, com prazo curto, sem número.',
    'Tela 21: o texto de limite é de protótipo, tirado da REL-06 e da seção 14 do PRD; a versão final é sua.',
    'Os dados do pedido conflitam: a nota de 28/11/2026 troca o óleo do motor, que o mesmo pedido dá como "vence em 600 km". As telas mostram o carro antes de a nota ser lançada; a nota aparece no caminho de lançar por foto (telas 8 e 9), na página da oficina e no relatório.',
    'As marcas da nota fiscal (Óleos Tamanduá, Filtros Siriema) são inventadas. O e-mail da Juliana usa o domínio reservado example.com. A data de criação "01/12/2026" é a de hoje, porque o pedido não fixa o dia.'
  ];

  window.DADOS = D;
})();
