// As seções do catálogo de componentes: cada uma mostra os componentes do DESIGN com os estados da seção 7.1.
// Textos de exemplo vêm de packages/texts (área `catalogo`); nada de texto solto aqui.
import { useState, type ReactNode } from 'react';
import { View } from 'react-native';
import { Carro, type PecaAcesa } from '../carro/Carro';
import { BlocoChecklist, CartaoCalibragem, ItemChecklist, ItensOcultos, OfertaPlano, ResumoChecklist } from '../componentes/Checklist';
import { Botao } from '../componentes/Botao';
import { Campo } from '../componentes/Campo';
import { Dado } from '../componentes/Dado';
import { FusivelDestaque, EtiquetaCarro, LinhaMapaEletrico, Odometro } from '../componentes/Dados';
import { Chave, Chip, Filtro, LinhaMarcar, OpcaoRadio, Terreno } from '../componentes/Escolhas';
import { CaixaLimite, FaixaEstado, FilaDeEnvio, GaragemVazia, VazioDeLista } from '../componentes/Estados';
import { Par } from '../componentes/Layout';
import { Lacuna, Cartao, DataLinhaTempo, FaixaCarro, HistoricoComponente, ItemHistorico, ItemVence, LinhaBotao, Sanfona, TituloSecao } from '../componentes/Lista';
import { CaixaCampoQueFalta, MolduraCamera, PerguntaFaltou, Sugestao } from '../componentes/Lancar';
import { BarraNavegacao, CabecalhoInterno, RodapeAcao, TopoInicial, type Aba } from '../componentes/Navegacao';
import { ListaPecas, PalcoFicha, PalcoInicial } from '../componentes/Palco';
import { AvisoCurtoView, ConteudoFolha, Folha, useAvisoCurto } from '../componentes/Sobreposicao';
import { FaixaSeguranca, MarcaEstimado, SeloEstado, SeloEvidencia, type EstadoManutencao } from '../componentes/Selos';
import { Assinatura, Balao, CartaoNaTrilha } from '../componentes/Voz';
import { Texto } from '../componentes/base/Texto';
import { Pneu } from '../marca/Pneu';
import { RastroDivisor, RastroProgresso } from '../marca/Rastro';
import { Icone } from '../icones/Icone';
import { desenhos, type NomeIcone } from '../icones/desenhos';
import { cores as todasAsCores } from '../tema/cores';
import { modoDoPalco } from '../tema/escala-fonte';
import { estilos, type NomeEstilo } from '../tema/tipografia';
import { useTema } from '../tema/provedor';
import type { Nickname } from '@diariodabruta/texts';
import { TextosProvider, useT, useTextos } from '../textos/provedor';
import { etiquetasDeExemplo, pinosDeExemplo } from './dados';

export const SECOES = [
  'cores',
  'tipografia',
  'icones',
  'carro',
  'botoes',
  'campos',
  'escolhas',
  'selos',
  'listas',
  'navegacao',
  'sobreposicao',
  'palco',
  'dados',
  'voz',
  'lancar',
  'checklist',
  'estados',
  'apelidos',
] as const;
/** O pneu da marca é um desenho à parte dos ícones; o nome é só o identificador mostrado na grade. */
const NOME_DO_PNEU = 'pneu';

export type IdSecao = (typeof SECOES)[number];

function Bloco({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <View style={{ gap: 8 }}>
      <TituloSecao texto={titulo} />
      {children}
    </View>
  );
}

function Cores() {
  const { cores, modo } = useTema();
  const nomes = Object.keys(todasAsCores[modo]) as Array<keyof typeof cores>;
  return (
    <View style={{ gap: 6 }}>
      {nomes.map((nome) => {
        const valor = cores[nome];
        return (
          <View key={nome} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={{ width: 44, height: 28, borderRadius: 6, borderWidth: 2, borderColor: cores.linha, backgroundColor: valor ?? 'transparent' }} aria-hidden />
            <Texto estilo="detalhe" style={{ flex: 1 }}>
              {nome}
            </Texto>
            <Texto estilo="detalhe" cor="textoSuave">
              {valor ?? '-'}
            </Texto>
          </View>
        );
      })}
    </View>
  );
}

function Tipografia() {
  const t = useT();
  return (
    <View style={{ gap: 12 }}>
      {(Object.keys(estilos) as NomeEstilo[]).map((nome) => (
        <View key={nome} style={{ gap: 2 }}>
          <Texto estilo="detalhe" cor="textoSuave">
            {nome}
          </Texto>
          <Texto estilo={nome}>{t('catalogo.tipografia.amostra')}</Texto>
        </View>
      ))}
    </View>
  );
}

function Icones() {
  const { cores } = useTema();
  const nomes = Object.keys(desenhos) as NomeIcone[];
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
      {nomes.map((nome) => (
        <View key={nome} style={{ width: 96, alignItems: 'center', gap: 4 }}>
          <Icone nome={nome} tamanho={28} cor={cores.texto} />
          <Texto estilo="micro" variacao={{ tamanho: 12, peso: 600, largura: 100, caixaAlta: false }} cor="textoSuave" alinhar="center">
            {nome}
          </Texto>
        </View>
      ))}
      <View style={{ width: 96, alignItems: 'center', gap: 4 }}>
        <Pneu tamanho={28} cor={cores.texto} />
        <Texto estilo="micro" variacao={{ tamanho: 12, peso: 600, largura: 100, caixaAlta: false }} cor="textoSuave" alinhar="center">
          {NOME_DO_PNEU}
        </Texto>
      </View>
    </View>
  );
}

function CarroSecao() {
  const t = useT();
  const { cores } = useTema();
  const pecas: PecaAcesa[] = ['motor', 'diferencial', 'diferenciais', 'transferencia', 'admissao', 'cacamba', 'tomada', 'pneus', 'suspensao', 'guincho'];
  return (
    <View style={{ gap: 16 }}>
      <Bloco titulo={t('catalogo.carro.cheio')}>
        <Carro forma="cheio" largura={300} rotulo={t('a11y.carro')} />
      </Bloco>
      <Bloco titulo={t('catalogo.carro.vazio')}>
        <Carro forma="vazio" largura={240} />
      </Bloco>
      <Bloco titulo={t('catalogo.carro.pequeno')}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
          {pecas.map((peca) => (
            <View key={peca} style={{ gap: 4 }}>
              <Carro forma="pequeno" peca={peca} largura={150} rotulo={t('a11y.carro_peca', { peca: t(`a11y.peca.${peca}`) })} />
              <Texto estilo="detalhe" cor="textoSuave">
                {peca}
              </Texto>
            </View>
          ))}
        </View>
      </Bloco>
      <Bloco titulo={t('catalogo.carro.marca')}>
        <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
          <Pneu tamanho={64} cor={cores.texto} />
          <View style={{ flex: 1, gap: 8 }}>
            <RastroDivisor />
            <RastroProgresso total={7} feitos={2} rotulo={t('a11y.progresso', { marcados: 2, total: 7 })} />
          </View>
        </View>
      </Bloco>
    </View>
  );
}

function Botoes() {
  const t = useT();
  return (
    <View style={{ gap: 16 }}>
      {(['principal', 'secundario', 'leve', 'texto'] as const).map((tipo) => (
        <Bloco key={tipo} titulo={t(`catalogo.botoes.${tipo}`)}>
          <Botao tipo={tipo} texto={t('catalogo.botoes.exemplo')} icone={tipo === 'texto' ? undefined : 'check'} />
          <Botao tipo={tipo} texto={t('catalogo.botoes.exemplo_longo')} />
          <Botao tipo={tipo} pequeno texto={t('catalogo.botoes.pequeno')} />
          <Botao tipo={tipo} texto={t('catalogo.botoes.exemplo')} desabilitado={{ motivo: t('catalogo.botoes.motivo') }} />
          <Botao tipo={tipo} texto={t('catalogo.botoes.exemplo')} carregando={{ texto: t('catalogo.botoes.salvando') }} />
        </Bloco>
      ))}
    </View>
  );
}

function Campos() {
  const t = useT();
  const [texto, setTexto] = useState('');
  return (
    <View style={{ gap: 16 }}>
      <Campo rotulo={t('catalogo.campos.marca')} valor={texto} onChangeText={setTexto} dica={t('catalogo.campos.dica')} />
      <Campo rotulo={t('catalogo.campos.marca')} opcional valor="" dica={t('catalogo.campos.dica')} icone="oficina" />
      <Campo rotulo={t('catalogo.campos.marca')} valor="" faltando dica={t('catalogo.campos.dica')} />
      <Campo rotulo={t('catalogo.campos.marca')} valor="12" erro={t('catalogo.campos.erro')} />
      <Campo rotulo={t('catalogo.campos.busca')} valor="" busca dica={t('catalogo.campos.busca_dica')} />
      <Par
        esquerda={<Campo rotulo={t('catalogo.campos.distancia')} valor="1800" numeroGrande={{ unidade: t('comum.km') }} teclado="numeric" />}
        direita={<Campo rotulo={t('catalogo.campos.dias')} valor="6" numeroGrande={{ unidade: t('comum.dias') }} teclado="numeric" />}
      />
      <Campo rotulo={t('catalogo.campos.placa')} valor={t('catalogo.campos.valor_placa')} placa />
      <Campo rotulo={t('catalogo.campos.marca')} valor="" desabilitado={{ motivo: t('catalogo.campos.motivo') }} />
      <Campo rotulo={t('catalogo.campos.marca')} valor={t('catalogo.campos.valor_marca')} somenteLeitura />
      <Par esquerda={<Dado rotulo={t('catalogo.campos.dado')} valor={t('catalogo.campos.valor_fluido')} />} direita={<Dado rotulo={t('catalogo.campos.dado')} valor="" />} />
      <CaixaCampoQueFalta
        titulo={t('catalogo.campos.caixa_titulo')}
        pergunta={t('catalogo.campos.caixa_pergunta')}
        ajuda={t('catalogo.campos.caixa_ajuda')}
        campo={<Campo rotulo={t('catalogo.campos.marca')} valor="" dica={t('catalogo.campos.dica')} />}
        textoNaoSei={t('comum.nao_sei')}
        notaNaoSei={t('catalogo.campos.caixa_nota')}
      />
    </View>
  );
}

function Escolhas() {
  const t = useT();
  const [filtro, setFiltro] = useState('todos');
  const [marcada, setMarcada] = useState(true);
  const [radio, setRadio] = useState('bruta');
  const [chave, setChave] = useState(false);
  const [terreno, setTerreno] = useState<string | null>('lama');
  const filtros = (['todos', 'motor', 'freios', 'pneus'] as const).map((id) => ({ id, texto: t(`catalogo.escolhas.filtro.${id}`) }));
  return (
    <View style={{ gap: 16 }}>
      <Bloco titulo={t('catalogo.escolhas.chips')}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Chip texto={t('catalogo.escolhas.chip')} />
          <Chip texto={t('catalogo.escolhas.chip')} marcado />
          <Chip texto={t('catalogo.escolhas.chip')} marcado icone="check" />
        </View>
      </Bloco>
      <Bloco titulo={t('catalogo.escolhas.filtro')}>
        <View style={{ marginHorizontal: -16 }}>
          <Filtro opcoes={filtros} marcado={filtro} onMarcar={setFiltro} />
        </View>
      </Bloco>
      <Bloco titulo={t('catalogo.escolhas.linhas')}>
        <LinhaMarcar texto={t('catalogo.escolhas.linha')} marcada={marcada} onPress={() => setMarcada(!marcada)} />
        <LinhaMarcar variante="checklist" texto={t('catalogo.escolhas.linha')} marcada={marcada} onPress={() => setMarcada(!marcada)} />
        <LinhaMarcar variante="upgrade" texto={t('catalogo.escolhas.linha')} marcada={marcada} onPress={() => setMarcada(!marcada)} semDivisor />
      </Bloco>
      <Bloco titulo={t('catalogo.escolhas.apelido')}>
        {(['bruta', 'bruto', 'custom'] as const).map((id) => (
          <OpcaoRadio
            key={id}
            titulo={t(`catalogo.escolhas.apelido.${id}`)}
            exemplo={t('voz.cadastro.exemplo')}
            marcada={radio === id}
            onPress={() => setRadio(id)}
          />
        ))}
      </Bloco>
      <Bloco titulo={t('catalogo.escolhas.chave')}>
        <Chave
          texto={t('catalogo.escolhas.chave_texto')}
          efeito={t(chave ? 'catalogo.escolhas.chave_ligada' : 'catalogo.escolhas.chave_desligada')}
          ligada={chave}
          onChange={setChave}
        />
      </Bloco>
      <Bloco titulo={t('catalogo.escolhas.terrenos')}>
        <TerrenosGrade marcado={terreno} onMarcar={setTerreno} />
      </Bloco>
    </View>
  );
}

function TerrenosGrade({ marcado, onMarcar }: { marcado: string | null; onMarcar: (id: string | null) => void }) {
  const t = useT();
  const { escala } = useTema();
  const ids = ['agua', 'lama', 'areia', 'serra', 'pedra', 'poeira'] as const;
  const colunas = escala >= 1.75 ? 1 : escala >= 1.3 ? 2 : 3;
  const linhas: Array<readonly (typeof ids)[number][]> = [];
  for (let i = 0; i < ids.length; i += colunas) linhas.push(ids.slice(i, i + colunas));
  return (
    <View style={{ gap: 8 }}>
      {linhas.map((linha) => (
        <View key={linha.join()} style={{ flexDirection: 'row', gap: 8 }}>
          {linha.map((id) => (
            <Terreno key={id} icone={id} texto={t(`catalogo.escolhas.terreno.${id}`)} marcado={marcado === id} onPress={() => onMarcar(marcado === id ? null : id)} />
          ))}
        </View>
      ))}
    </View>
  );
}

function Selos() {
  const t = useT();
  const estados: EstadoManutencao[] = ['vencido', 'venceEmBreve', 'emDia', 'incompleto', 'semRegistro'];
  return (
    <View style={{ gap: 16 }}>
      <Bloco titulo={t('catalogo.selos.estado')}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {estados.map((estado) => (
            <SeloEstado key={estado} estado={estado} />
          ))}
          <SeloEstado estado="venceEmBreve" palavra={t('catalogo.selos.em_km')} />
        </View>
      </Bloco>
      <Bloco titulo={t('catalogo.selos.evidencia')}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          <SeloEvidencia nivel="declarado" />
          <SeloEvidencia nivel="comEvidencia" />
          <SeloEvidencia nivel="confirmadoOficina" />
        </View>
      </Bloco>
      <Bloco titulo={t('catalogo.selos.outros')}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <MarcaEstimado />
          <FaixaSeguranca />
        </View>
      </Bloco>
    </View>
  );
}

function Listas() {
  const t = useT();
  return (
    <View style={{ gap: 16 }}>
      <Bloco titulo={t('catalogo.listas.cartao')}>
        <Cartao>
          <Texto estilo="corpo">{t('catalogo.listas.cartao_texto')}</Texto>
        </Cartao>
        <Cartao destaque>
          <Texto estilo="corpo">{t('catalogo.listas.cartao_destaque')}</Texto>
        </Cartao>
      </Bloco>
      <Bloco titulo={t('catalogo.listas.vence')}>
        <ItemVence nome={t('catalogo.listas.item_filtro')} componente={t('catalogo.listas.componente_motor')} estado="vencido" />
        <ItemVence nome={t('catalogo.listas.item_oleo')} componente={t('catalogo.listas.componente_motor')} estado="venceEmBreve" palavraDoEstado={t('catalogo.selos.em_km')} />
        <ItemVence nome={t('catalogo.listas.item_diferencial')} componente={t('catalogo.listas.componente_diferencial')} estado="emDia" />
        <Lacuna nome={t('catalogo.listas.item_transferencia')} componente={t('catalogo.listas.componente_transferencia')} />
      </Bloco>
      <Bloco titulo={t('catalogo.listas.linha_botao')}>
        <LinhaBotao icone="documento" titulo={t('catalogo.listas.ficha')} detalhe={t('catalogo.listas.ficha_detalhe')} />
        <LinhaBotao icone="calendario" titulo={t('catalogo.listas.ficha')} solta />
      </Bloco>
      <Bloco titulo={t('catalogo.listas.historico')}>
        <DataLinhaTempo data={t('catalogo.listas.data')} km={t('catalogo.listas.km')} />
        <ItemHistorico peca="diferencial" componente={t('catalogo.listas.componente_diferencial')} item={t('catalogo.listas.item_diferencial')} detalhe={t('catalogo.listas.detalhe_historico')} evidencia="declarado" linhaDoTempo />
        <ItemHistorico peca="motor" componente={t('catalogo.listas.componente_motor')} item={t('catalogo.listas.item_oleo')} detalhe={t('catalogo.listas.detalhe_historico')} evidencia="confirmadoOficina" />
        <HistoricoComponente
          entradas={[
            { id: '1', data: t('catalogo.listas.data'), km: t('catalogo.listas.km'), detalhe: t('catalogo.listas.detalhe_historico') },
            { id: '2', data: t('catalogo.listas.data'), detalhe: t('catalogo.listas.detalhe_historico') },
          ]}
        />
      </Bloco>
      <Bloco titulo={t('catalogo.listas.sanfona')}>
        <Sanfona titulo={t('catalogo.listas.sanfona_titulo')} contagem={t('catalogo.listas.sanfona_contagem')}>
          <Texto estilo="corpo">{t('catalogo.listas.sanfona_corpo')}</Texto>
        </Sanfona>
      </Bloco>
      <Bloco titulo={t('catalogo.listas.faixa')}>
        <FaixaCarro peca="diferenciais" nome={t('catalogo.listas.item_diferencial')} ficha={t('catalogo.listas.faixa_ficha')} />
      </Bloco>
    </View>
  );
}

function Navegacao() {
  const t = useT();
  const { nome } = useTextos();
  const [ativa, setAtiva] = useState('carro');
  const abas: Aba[] = [
    { id: 'carro', rotulo: t('nav.aba.carro'), icone: 'carro' },
    { id: 'historico', rotulo: t('nav.aba.historico'), icone: 'linhaTempo' },
    { id: 'lancar', rotulo: t('nav.aba.lancar'), icone: 'lancar', lancar: true },
    { id: 'viagens', rotulo: t('nav.aba.viagens'), icone: 'bandeira' },
    { id: 'conta', rotulo: t('nav.aba.conta'), icone: 'usuario' },
  ];
  return (
    <View style={{ gap: 16, marginHorizontal: -16 }}>
      <Bloco titulo={t('catalogo.navegacao.barra')}>
        <BarraNavegacao abas={abas} ativa={ativa} onSelecionar={setAtiva} />
      </Bloco>
      <Bloco titulo={t('catalogo.navegacao.topo')}>
        <TopoInicial apelido={nome} detalhe={t('catalogo.navegacao.topo_detalhe')} textoFicha={t('catalogo.navegacao.ficha')} rotuloFicha={t('a11y.ficha_do_carro')} />
        <TopoInicial apelido={t('catalogo.navegacao.apelido_longo')} detalhe={t('catalogo.navegacao.topo_detalhe')} textoFicha={t('catalogo.navegacao.ficha')} rotuloFicha={t('a11y.ficha_do_carro')} />
      </Bloco>
      <Bloco titulo={t('catalogo.navegacao.cabecalho')}>
        <CabecalhoInterno sobretitulo={t('catalogo.navegacao.sobretitulo')} titulo={t('catalogo.navegacao.titulo')} />
        <CabecalhoInterno sobretitulo={t('catalogo.navegacao.sobretitulo_longo')} titulo={t('catalogo.navegacao.titulo')} tarefa />
      </Bloco>
      <Bloco titulo={t('catalogo.navegacao.rodape')}>
        <RodapeAcao nota={t('catalogo.navegacao.nota')}>
          <Botao texto={t('catalogo.navegacao.principal')} />
          <Botao tipo="secundario" texto={t('catalogo.navegacao.secundario')} />
        </RodapeAcao>
      </Bloco>
    </View>
  );
}

function Sobreposicao() {
  const t = useT();
  const [aberta, setAberta] = useState(false);
  const avisar = useAvisoCurto();
  return (
    <View style={{ gap: 16 }}>
      <Bloco titulo={t('catalogo.sobreposicao.folha')}>
        <Botao tipo="secundario" pequeno texto={t('catalogo.sobreposicao.abrir')} onPress={() => setAberta(true)} />
        <ConteudoFolha titulo={t('catalogo.sobreposicao.folha_titulo')}>
          <Texto estilo="corpo">{t('catalogo.sobreposicao.folha_corpo')}</Texto>
          <Botao texto={t('catalogo.sobreposicao.folha_botao')} />
        </ConteudoFolha>
        <Folha visivel={aberta} titulo={t('catalogo.sobreposicao.folha_titulo')} onFechar={() => setAberta(false)}>
          <Texto estilo="corpo">{t('catalogo.sobreposicao.folha_corpo')}</Texto>
          <Botao texto={t('catalogo.sobreposicao.folha_botao')} onPress={() => setAberta(false)} />
        </Folha>
      </Bloco>
      <Bloco titulo={t('catalogo.sobreposicao.aviso')}>
        <AvisoCurtoView texto={t('comum.aviso.na_fila')} />
        <Botao tipo="leve" pequeno texto={t('catalogo.sobreposicao.mostrar')} onPress={() => avisar(t('catalogo.sobreposicao.aviso_texto'))} />
      </Bloco>
    </View>
  );
}

function Palco() {
  const t = useT();
  const pinos = pinosDeExemplo(t);
  return (
    <View style={{ gap: 16 }}>
      <Bloco titulo={t('catalogo.palco.inicial')}>
        <PalcoInicial pinos={pinos} />
        <ListaPecasSecao />
      </Bloco>
      <Bloco titulo={t('catalogo.palco.ficha')}>
        <PalcoFicha etiquetas={etiquetasDeExemplo(t)} />
      </Bloco>
    </View>
  );
}

function ListaPecasSecao() {
  const t = useT();
  const { escala, largura } = useTema();
  if (modoDoPalco(escala, largura) === 'pinos') return null;
  return (
    <View style={{ gap: 8 }}>
      <TituloSecao texto={t('catalogo.palco.pecas')} />
      <ListaPecas pinos={pinosDeExemplo(t)} />
    </View>
  );
}

function Dados() {
  const t = useT();
  return (
    <View style={{ gap: 16 }}>
      <Bloco titulo={t('catalogo.dados.odometro')}>
        <Odometro km={84200} estimado />
        <Odometro km={84200} />
      </Bloco>
      <Bloco titulo={t('catalogo.dados.fusivel')}>
        <FusivelDestaque valor={t('catalogo.dados.fusivel_valor')} local={t('catalogo.dados.fusivel_local')} />
        <FusivelDestaque variante="pequeno" valor={t('catalogo.dados.fusivel_valor')} local={t('catalogo.dados.fusivel_local')} />
        <FusivelDestaque variante="grande" valor={t('catalogo.dados.fusivel_valor')} local={t('catalogo.dados.fusivel_local')} />
      </Bloco>
      <Bloco titulo={t('catalogo.dados.etiqueta')}>
        <View style={{ flexDirection: 'row', gap: 16 }}>
          <EtiquetaCarro texto={t('catalogo.dados.etiqueta_tomada')} haste={20} />
          <EtiquetaCarro texto={t('catalogo.dados.etiqueta_fusivel')} />
        </View>
      </Bloco>
      <Bloco titulo={t('catalogo.dados.mapa')}>
        <LinhaMapaEletrico icone="tomada" nome={t('catalogo.dados.mapa_nome')} local={t('catalogo.dados.mapa_local')} origem={t('catalogo.dados.mapa_origem')} fusivel={t('catalogo.dados.mapa_fusivel')} />
        <LinhaMapaEletrico icone="raio" nome={t('catalogo.dados.mapa_nome')} naoInformada />
      </Bloco>
    </View>
  );
}

function Voz() {
  const t = useT();
  const { nome } = useTextos();
  return (
    <View style={{ gap: 16 }}>
      <Bloco titulo={t('catalogo.voz.balao')}>
        <Balao frase={t('voz.balao.exemplo')} />
        <Balao grande frase={t('voz.lembrete.exemplo')} />
      </Bloco>
      <Bloco titulo={t('catalogo.voz.na_trilha')}>
        <CartaoNaTrilha faixa={t('voz.na_trilha.faixa')} frase={t('voz.na_trilha.frase')} assinatura={t('voz.assinatura')} />
        <ResumoChecklist total={7} marcados={2} resumo={t('catalogo.checklist.resumo', { total: 7, marcados: 2 })} frase={t('voz.checklist.resumo', { n: 5 })} />
      </Bloco>
      <Bloco titulo={t('catalogo.voz.notificacao')}>
        <Cartao>
          <Texto estilo="destaque">{t('voz.notificacao.titulo')}</Texto>
          <Texto estilo="corpo">{t('voz.notificacao.texto')}</Texto>
        </Cartao>
      </Bloco>
      <Bloco titulo={t('catalogo.voz.assinatura')}>
        <Assinatura texto={t('voz.assinatura')} />
        <Texto estilo="detalhe" cor="textoSuave">
          {nome}
        </Texto>
      </Bloco>
    </View>
  );
}

function Lancar() {
  const t = useT();
  const [resposta, setResposta] = useState<string | undefined>();
  return (
    <View style={{ gap: 16 }}>
      <Bloco titulo={t('catalogo.lancar.sugestoes')}>
        <Sugestao principal peca="diferenciais" titulo={t('catalogo.listas.item_diferencial')} detalhe={t('catalogo.lancar.detalhe')} />
        <Sugestao titulo={t('catalogo.listas.item_oleo')} detalhe={t('catalogo.lancar.detalhe')} />
        <Sugestao criar titulo={t('catalogo.lancar.criar')} />
      </Bloco>
      <Bloco titulo={t('catalogo.lancar.pergunta')}>
        <PerguntaFaltou
          pergunta={t('catalogo.lancar.pergunta_texto')}
          respostas={[
            { id: 'sim', texto: t('catalogo.lancar.resposta_sim') },
            { id: 'nao', texto: t('catalogo.lancar.resposta_nao') },
          ]}
          marcada={resposta}
          onResponder={setResposta}
        />
      </Bloco>
      <Bloco titulo={t('catalogo.lancar.camera')}>
        <MolduraCamera dica={t('catalogo.lancar.camera_dica')} aviso={t('catalogo.lancar.camera_aviso')} rotuloDisparo={t('a11y.disparar')} />
      </Bloco>
    </View>
  );
}

function ChecklistSecao() {
  const t = useT();
  const [marcados, setMarcados] = useState<Record<string, boolean>>({ a: true, b: true });
  const alterna = (id: string) => setMarcados((atual) => ({ ...atual, [id]: !atual[id] }));
  return (
    <View style={{ gap: 16 }}>
      <ResumoChecklist total={7} marcados={Object.values(marcados).filter(Boolean).length} resumo={t('catalogo.checklist.resumo', { total: 7, marcados: Object.values(marcados).filter(Boolean).length })} frase={t('voz.checklist.resumo', { n: 5 })} />
      <BlocoChecklist numero={1} titulo={t('catalogo.checklist.bloco')} contagem={t('catalogo.checklist.contagem')}>
        <ItemChecklist seguranca texto={t('catalogo.checklist.seguranca')} marcado={!!marcados.a} quemMarcou={t(marcados.a ? 'catalogo.checklist.marcado_por' : 'catalogo.checklist.ninguem')} onMarcar={() => alterna('a')} />
        <ItemChecklist texto={t('catalogo.checklist.item')} marcado={!!marcados.b} quemMarcou={t(marcados.b ? 'catalogo.checklist.marcado_por' : 'catalogo.checklist.ninguem')} onMarcar={() => alterna('b')} />
        <ItemChecklist lacuna texto={t('catalogo.checklist.lacuna')} marcado={!!marcados.c} quemMarcou={t(marcados.c ? 'catalogo.checklist.marcado_por' : 'catalogo.checklist.ninguem')} onMarcar={() => alterna('c')} />
        <ItensOcultos texto={t('catalogo.checklist.ocultos')} />
      </BlocoChecklist>
      <CartaoCalibragem titulo={t('catalogo.checklist.calibragem')} texto={t('catalogo.checklist.calibragem_texto')} textoBotao={t('catalogo.checklist.calibragem_botao')} />
      <Bloco titulo={t('catalogo.checklist.oferta')}>
        <OfertaPlano
          titulo={t('catalogo.checklist.oferta_titulo')}
          ocultos={t('catalogo.checklist.ocultos')}
          planos={[
            { id: 'anual', rotulo: t('catalogo.checklist.plano_anual'), preco: t('catalogo.checklist.preco_a_definir'), explicacao: t('catalogo.checklist.plano_explicacao') },
            { id: 'mensal', rotulo: t('catalogo.checklist.plano_mensal'), preco: t('catalogo.checklist.preco_a_definir'), explicacao: t('catalogo.checklist.plano_explicacao') },
          ]}
          libera={[t('catalogo.checklist.libera_1'), t('catalogo.checklist.libera_2')]}
          gratis={t('catalogo.checklist.gratis')}
          principal={{ texto: t('catalogo.checklist.oferta_principal') }}
          secundario={{ texto: t('catalogo.checklist.oferta_secundario') }}
        />
      </Bloco>
    </View>
  );
}

function Estados() {
  const t = useT();
  return (
    <View style={{ gap: 16 }}>
      <Bloco titulo={t('catalogo.estados.garagem')}>
        <GaragemVazia titulo={t('catalogo.estados.garagem_titulo')} texto={t('catalogo.estados.garagem_texto')} />
      </Bloco>
      <Bloco titulo={t('catalogo.estados.vazio')}>
        <VazioDeLista bom texto={t('catalogo.estados.vazio_bom')} />
        <VazioDeLista texto={t('catalogo.estados.vazio_historico')} acao={{ texto: t('catalogo.estados.vazio_acao') }} />
      </Bloco>
      <Bloco titulo={t('catalogo.estados.sem_sinal')}>
        <FaixaEstado icone="semSinal" texto={t('catalogo.estados.sem_sinal_texto')} />
        <FilaDeEnvio
          titulo={t('catalogo.estados.fila')}
          itens={[
            { id: '1', icone: 'foto', nome: t('catalogo.estados.fila_foto'), estado: t('catalogo.estados.fila_estado') },
            { id: '2', icone: 'link', nome: t('catalogo.estados.fila_link'), estado: t('catalogo.estados.fila_estado') },
          ]}
          nota={t('catalogo.estados.fila_nota')}
        />
      </Bloco>
      <Bloco titulo={t('catalogo.estados.arquivado')}>
        <FaixaEstado icone="cadeado" texto={t('catalogo.estados.arquivado_texto')} />
        <FaixaEstado icone="cadeado" texto={t('catalogo.estados.herdado_texto')} acao={{ texto: t('catalogo.estados.herdado_acao') }} />
      </Bloco>
      <Bloco titulo={t('catalogo.estados.precisa_internet')}>
        <Botao tipo="secundario" texto={t('catalogo.estados.pergunta_botao')} desabilitado={{ motivo: t('comum.motivo.precisa_internet') }} />
      </Bloco>
      <Bloco titulo={t('catalogo.estados.convidado')}>
        <Botao tipo="secundario" texto={t('catalogo.estados.convidado_botao')} desabilitado={{ motivo: t('catalogo.estados.convidado_motivo') }} />
      </Bloco>
      <Bloco titulo={t('catalogo.estados.limite')}>
        <CaixaLimite motivo={t('catalogo.estados.limite_motivo')} saidaGratuita={{ texto: t('catalogo.estados.limite_saida') }} oferta={{ texto: t('catalogo.estados.limite_oferta') }} />
      </Bloco>
    </View>
  );
}

/** O mesmo texto de exemplo nas três formas de apelido, lado a lado (DSG-08). */
function Apelidos() {
  const t = useT();
  const formas = [
    { id: 'bruta', apelido: { kind: 'bruta' as const } },
    { id: 'bruto', apelido: { kind: 'bruto' as const } },
    { id: 'custom', apelido: { kind: 'custom' as const, nickname: t('catalogo.apelidos.livre') } },
  ];
  return (
    <View style={{ gap: 16 }}>
      {formas.map((forma) => (
        <Bloco key={forma.id} titulo={t(`catalogo.escolhas.apelido.${forma.id as 'bruta' | 'bruto' | 'custom'}`)}>
          <ApelidoAmostra apelido={forma.apelido} />
        </Bloco>
      ))}
    </View>
  );
}

function ApelidoAmostra({ apelido }: { apelido: Nickname }) {
  return (
    <TextosProvider apelido={apelido}>
      <ApelidoConteudo />
    </TextosProvider>
  );
}

function ApelidoConteudo() {
  const t = useT();
  return (
    <View style={{ gap: 10 }}>
      <Texto estilo="item" testID="amostra-resumo">
        {t('voz.checklist.resumo', { n: 5 })}
      </Texto>
      <Texto estilo="item" testID="amostra-cadastro">
        {t('voz.cadastro.exemplo')}
      </Texto>
      <Texto estilo="item" testID="amostra-notificacao">
        {t('voz.notificacao.titulo')}
      </Texto>
      <Assinatura texto={t('voz.assinatura')} />
    </View>
  );
}

const COMPONENTE_DA_SECAO: Record<IdSecao, () => ReactNode> = {
  cores: Cores,
  tipografia: Tipografia,
  icones: Icones,
  carro: CarroSecao,
  botoes: Botoes,
  campos: Campos,
  escolhas: Escolhas,
  selos: Selos,
  listas: Listas,
  navegacao: Navegacao,
  sobreposicao: Sobreposicao,
  palco: Palco,
  dados: Dados,
  voz: Voz,
  lancar: Lancar,
  checklist: ChecklistSecao,
  estados: Estados,
  apelidos: Apelidos,
};

export function Secao({ id }: { id: IdSecao }) {
  const Componente = COMPONENTE_DA_SECAO[id];
  return <Componente />;
}
