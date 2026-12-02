// Cartões e listas (DESIGN, 7.10): cartão, título de seção, item do que vence, lacuna, linha-botão,
// item do histórico, data da linha do tempo, sanfona, histórico do componente e faixa do carro pequeno.
import { useState, type ReactNode } from 'react';
import { View } from 'react-native';
import { Carro, type PecaAcesa } from '../carro/Carro';
import { Icone, type NomeIcone } from '../icones/Icone';
import { borda, raio, toque } from '../tema/medidas';
import { useTema } from '../tema/provedor';
import { useT } from '../textos/provedor';
import { Botao } from './Botao';
import { LinhaComAcao } from './Layout';
import { SeloEstado, SeloEvidencia, useCorDoEstado, type EstadoManutencao, type NivelEvidencia } from './Selos';
import { Texto } from './base/Texto';
import { Toque } from './base/Toque';

const ICONE_DO_ESTADO: Record<EstadoManutencao, NomeIcone> = {
  vencido: 'e-vencido',
  venceEmBreve: 'e-breve',
  emDia: 'e-dia',
  incompleto: 'e-incompleto',
  semRegistro: 'e-incompleto',
};

/** Cartão: fundo `cartao`, borda de 2, raio 12. O de destaque leva a borda em `texto`. */
export function Cartao({ destaque, children, gap = 8 }: { destaque?: boolean; children: ReactNode; gap?: number }) {
  const { cores } = useTema();
  return (
    <View
      style={{
        backgroundColor: cores.cartao,
        borderWidth: borda.padrao,
        borderColor: destaque ? cores.texto : cores.linha,
        borderRadius: raio.r12,
        paddingVertical: 12,
        paddingHorizontal: 14,
        gap,
      }}
    >
      {children}
    </View>
  );
}

/** Título de seção: `rotulo` em `textoSuave`, com ícone opcional de 18 e a contagem no texto ("Upgrades · 5"). */
export function TituloSecao({ texto, icone }: { texto: string; icone?: NomeIcone }) {
  const { cores } = useTema();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 }}>
      {icone ? <Icone nome={icone} tamanho={18} cor={cores.textoSuave} /> : null}
      <Texto estilo="rotulo" cor="textoSuave" accessibilityRole="header" style={{ flexShrink: 1 }}>
        {texto}
      </Texto>
    </View>
  );
}

/** Item do "O que vence": botão de largura total, mínimo de 64 dp, ícone de estado, nome, componente e selo. */
export function ItemVence({
  nome,
  componente,
  estado,
  palavraDoEstado,
  onPress,
}: {
  nome: string;
  componente: string;
  estado: EstadoManutencao;
  palavraDoEstado?: string;
  onPress?: () => void;
}) {
  const { cores, escala } = useTema();
  const t = useT();
  const cor = useCorDoEstado(estado);
  const iconeDoEstado: NomeIcone = ICONE_DO_ESTADO[estado];
  const empilhar = escala >= 1.3;
  const palavra = palavraDoEstado ?? t(`selos.estado.${estado}`);
  return (
    <Toque papel="button" raio={raio.r12} onPress={onPress} rotulo={`${nome}, ${componente}: ${palavra}`}>
      {({ pressionado }) => (
        <View
          style={{
            minHeight: toque.item,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            paddingVertical: 8,
            paddingHorizontal: 12,
            borderWidth: borda.padrao,
            borderColor: cores.linha,
            borderRadius: raio.r12,
            backgroundColor: pressionado ? cores.pressionado : cores.cartao,
          }}
        >
          <Icone nome={iconeDoEstado} tamanho={26} cor={cor} />
          <View style={{ flex: 1, gap: 4, alignItems: 'flex-start' }}>
            <View style={{ gap: 2, alignSelf: 'stretch' }}>
              <Texto estilo="item">{nome}</Texto>
              <Texto estilo="detalhe" cor="textoSuave">
                {componente}
              </Texto>
            </View>
            {empilhar ? <SeloEstado estado={estado} palavra={palavraDoEstado} tamanho={14} /> : null}
          </View>
          {empilhar ? null : <SeloEstado estado={estado} palavra={palavraDoEstado} tamanho={14} />}
        </View>
      )}
    </Toque>
  );
}

/** Lacuna: como o item, com borda tracejada em `incompleto`, sem toque no corpo; à direita, "Informar". */
export function Lacuna({ nome, componente, onInformar }: { nome: string; componente: string; onInformar?: () => void }) {
  const { cores } = useTema();
  const t = useT();
  return (
    <View
      style={{
        minHeight: toque.item,
        justifyContent: 'center',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderWidth: borda.botao,
        borderStyle: 'dashed',
        borderColor: cores.incompleto,
        borderRadius: raio.r12,
      }}
    >
      <LinhaComAcao
        texto={
          <View style={{ gap: 2 }}>
            <Texto estilo="item">{nome}</Texto>
            <Texto estilo="detalhe" cor="textoSuave">
              {componente}
            </Texto>
          </View>
        }
        acao={<Botao tipo="secundario" pequeno texto={t('comum.informar')} onPress={onInformar} rotulo={`${t('comum.informar')}: ${nome}`} />}
      />
    </View>
  );
}

/** Linha-botão: largura total, mínimo de 64 dp, ícone em `acao`, título, segunda linha e seta. */
export function LinhaBotao({
  icone,
  titulo,
  detalhe,
  onPress,
  solta,
}: {
  icone: NomeIcone;
  titulo: string;
  detalhe?: string;
  onPress?: () => void;
  /** Solta: com borda de 2 e raio 12, fundo `cartao`. */
  solta?: boolean;
}) {
  const { cores } = useTema();
  return (
    <Toque papel="button" raio={solta ? raio.r12 : 0} onPress={onPress} rotulo={detalhe ? `${titulo}. ${detalhe}` : titulo}>
      {({ pressionado }) => (
        <View
          style={[
            {
              minHeight: toque.item,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              paddingVertical: 8,
              backgroundColor: pressionado ? cores.pressionado : solta ? cores.cartao : 'transparent',
            },
            solta
              ? { paddingHorizontal: 12, borderWidth: borda.padrao, borderColor: cores.linha, borderRadius: raio.r12 }
              : { borderBottomWidth: borda.padrao, borderBottomColor: cores.linha },
          ]}
        >
          <Icone nome={icone} tamanho={26} cor={cores.acao} />
          <View style={{ flex: 1, gap: 2 }}>
            <Texto estilo="item">{titulo}</Texto>
            {detalhe ? (
              <Texto estilo="detalhe" cor="textoSuave">
                {detalhe}
              </Texto>
            ) : null}
          </View>
          <Icone nome="avancar" tamanho={24} cor={cores.texto} />
        </View>
      )}
    </Toque>
  );
}

/** Item do histórico: carro pequeno de 80 com a peça acesa, componente, item, detalhe e selo de evidência. */
export function ItemHistorico({
  peca,
  componente,
  item,
  detalhe,
  evidencia,
  linhaDoTempo,
  onPress,
}: {
  peca?: PecaAcesa;
  componente: string;
  item: string;
  detalhe: string;
  evidencia: NivelEvidencia;
  /** Na linha do tempo a borda é em `texto`. */
  linhaDoTempo?: boolean;
  onPress?: () => void;
}) {
  const { cores } = useTema();
  return (
    <Toque papel="button" raio={raio.r12} onPress={onPress} rotulo={`${componente}: ${item}. ${detalhe}`}>
      {({ pressionado }) => (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            paddingVertical: 10,
            paddingHorizontal: 12,
            borderWidth: borda.padrao,
            borderColor: linhaDoTempo ? cores.texto : cores.linha,
            borderRadius: raio.r12,
            backgroundColor: pressionado ? cores.pressionado : cores.cartao,
          }}
        >
          <Carro forma="pequeno" peca={peca} largura={80} />
          <View style={{ flex: 1, gap: 4, alignItems: 'flex-start' }}>
            <Texto estilo="rotuloCampo" variacao={{ peso: 800 }} cor="textoSuave">
              {componente}
            </Texto>
            <Texto estilo="item">{item}</Texto>
            <Texto estilo="detalhe" cor="textoSuave">
              {detalhe}
            </Texto>
            <SeloEvidencia nivel={evidencia} />
          </View>
        </View>
      )}
    </Toque>
  );
}

/** Data da linha do tempo: data em `pergunta` a 112% e o km em 16 sp 700, na mesma linha (quebra se não couber). */
export function DataLinhaTempo({ data, km }: { data: string; km?: string }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', columnGap: 10 }}>
      <Texto estilo="pergunta" variacao={{ largura: 112 }}>
        {data}
      </Texto>
      {km ? (
        <Texto estilo="apoio" variacao={{ tamanho: 16, peso: 700 }} cor="textoSuave">
          {km}
        </Texto>
      ) : null}
    </View>
  );
}

/** Sanfona: cabeçalho de 56 com seta que gira, título, contagem à direita e corpo recuado em 46. */
export function Sanfona({
  titulo,
  contagem,
  inicialmenteAberta = false,
  children,
}: {
  titulo: string;
  contagem?: string;
  inicialmenteAberta?: boolean;
  children: ReactNode;
}) {
  const { cores, escala } = useTema();
  const [aberta, setAberta] = useState(inicialmenteAberta);
  return (
    <View style={{ borderWidth: borda.padrao, borderColor: cores.linha, borderRadius: raio.r12, overflow: 'hidden' }}>
      <Toque papel="button" raio={raio.r12} onPress={() => setAberta(!aberta)} accessibilityState={{ expanded: aberta }} rotulo={contagem ? `${titulo}, ${contagem}` : titulo}>
        {({ pressionado }) => (
          <View
            style={{
              minHeight: 56,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              paddingHorizontal: 12,
              backgroundColor: pressionado ? cores.pressionado : 'transparent',
            }}
          >
            <View style={{ transform: [{ rotate: aberta ? '180deg' : '0deg' }] }}>
              <Icone nome="abaixo" tamanho={24} cor={cores.texto} />
            </View>
            {/* Em fonte grande a contagem desce para baixo do título, em vez de sair da caixa (9.2, regra 4). */}
            <View style={{ flex: 1, flexDirection: escala >= 1.3 ? 'column' : 'row', alignItems: escala >= 1.3 ? 'flex-start' : 'center', gap: 4 }}>
              <Texto estilo="item" style={{ flex: escala >= 1.3 ? undefined : 1 }}>
                {titulo}
              </Texto>
              {contagem ? (
                <Texto estilo="detalhe" cor="textoSuave">
                  {contagem}
                </Texto>
              ) : null}
            </View>
          </View>
        )}
      </Toque>
      {aberta ? <View style={{ paddingLeft: 46, paddingRight: 12, paddingBottom: 8 }}>{children}</View> : null}
    </View>
  );
}

export interface EntradaHistorico {
  id: string;
  data: string;
  km?: string;
  detalhe: string;
}

/** Histórico do componente: barra de 6 dp em `rastro` à esquerda, recuo de 16, data e km, detalhe. */
export function HistoricoComponente({ entradas }: { entradas: EntradaHistorico[] }) {
  const { cores } = useTema();
  return (
    <View style={{ borderLeftWidth: borda.lembrete, borderLeftColor: cores.rastro, paddingLeft: 16, gap: 14 }}>
      {entradas.map((entrada) => (
        <View key={entrada.id} style={{ gap: 2 }}>
          <Texto estilo="item">{entrada.km ? `${entrada.data} · ${entrada.km}` : entrada.data}</Texto>
          <Texto estilo="apoio" cor="textoSuave">
            {entrada.detalhe}
          </Texto>
        </View>
      ))}
    </View>
  );
}

/** Faixa do carro pequeno: fundo `superficie`, carro de 116 com a peça acesa, nome e ficha. */
export function FaixaCarro({ peca, nome, ficha }: { peca?: PecaAcesa; nome: string; ficha: string }) {
  const { cores } = useTema();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: cores.superficie, borderRadius: raio.r12, paddingVertical: 8, paddingHorizontal: 10 }}>
      <Carro forma="pequeno" peca={peca} largura={116} />
      <View style={{ flex: 1, gap: 2 }}>
        <Texto estilo="destaque">{nome}</Texto>
        <Texto estilo="detalhe" cor="textoSuave">
          {ficha}
        </Texto>
      </View>
    </View>
  );
}
