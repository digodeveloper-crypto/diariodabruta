// Odômetro e elétrico (DESIGN, 7.12 e 7.14): odômetro, fusível em destaque, etiqueta sobre o carro e linha do mapa elétrico.
import { View } from 'react-native';
import { Icone, type NomeIcone } from '../icones/Icone';
import { formatarNumero } from '../formato';
import { marca } from '../tema/cores';
import { borda, raio } from '../tema/medidas';
import { useTema } from '../tema/provedor';
import { useT } from '../textos/provedor';
import { Botao } from './Botao';
import { LinhaComAcao } from './Layout';
import { MarcaEstimado, SeloEstado } from './Selos';
import { Texto } from './base/Texto';
import { Toque } from './base/Toque';

/**
 * Odômetro: rótulo (com a marca "estimado" quando for), o número em `odometro` e "km" ao lado, e
 * "Atualizar" à direita, embaixo. Km confirmado não leva a marca. Em fonte grande o botão desce.
 */
export function Odometro({ km, estimado, onAtualizar }: { km: number; estimado?: boolean; onAtualizar?: () => void }) {
  const t = useT();
  return (
    <View style={{ gap: 6 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <Texto estilo="rotuloCampo" variacao={{ espacamento: 0.08 }} cor="textoSuave">
          {t('comum.odometro')}
        </Texto>
        {estimado ? <MarcaEstimado /> : null}
      </View>
      <LinhaComAcao
        alinharAcao="flex-end"
        texto={
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', columnGap: 6 }}>
            <Texto estilo="odometro">{formatarNumero(km)}</Texto>
            <Texto estilo="botao" variacao={{ tamanho: 19, peso: 700 }}>
              {t('comum.km')}
            </Texto>
          </View>
        }
        acao={<Botao tipo="leve" pequeno texto={t('comum.atualizar')} onPress={onAtualizar} rotulo={t('a11y.atualizar_odometro')} />}
      />
    </View>
  );
}

export type VarianteFusivel = 'padrao' | 'pequeno' | 'grande';

/** Fusível em destaque: fundo `grafite` (no escuro `superficie`), borda esquerda de 8 em `laranja`, ícone de 40. */
export function FusivelDestaque({
  valor,
  local,
  variante = 'padrao',
  onPress,
}: {
  valor: string;
  local: string;
  variante?: VarianteFusivel;
  onPress?: () => void;
}) {
  const { cores, modo } = useTema();
  const t = useT();
  const pequeno = variante === 'pequeno';
  const grande = variante === 'grande';
  const fundo = modo === 'claro' ? marca.grafite : cores.superficie;
  const corpo = (
    <View
      style={{
        minHeight: grande ? 96 : undefined,
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderRadius: raio.r12,
        borderLeftWidth: borda.fusivel,
        borderLeftColor: marca.laranja,
        backgroundColor: fundo,
      }}
    >
      <Icone nome="fusivel" tamanho={pequeno ? 28 : 40} cor={marca.laranja} />
      <View style={{ flex: 1, gap: 2 }}>
        <Texto estilo="rotuloCampo" variacao={{ peso: 800 }} style={{ color: marca.branco }}>
          {t('comum.fusivel')}
        </Texto>
        <Texto estilo="fusivel" variacao={pequeno ? { tamanho: 22 } : grande ? { tamanho: 30 } : undefined} style={{ color: marca.branco }}>
          {valor}
        </Texto>
        <Texto
          estilo="botao"
          variacao={pequeno ? { tamanho: 16, peso: 600 } : { tamanho: 19, peso: 700 }}
          style={{ color: marca.branco }}
        >
          {local}
        </Texto>
      </View>
      {grande ? <Icone nome="avancar" tamanho={26} cor={marca.branco} /> : null}
    </View>
  );
  if (!grande) return <View accessible accessibilityLabel={`${t('comum.fusivel')} ${valor}. ${local}`}>{corpo}</View>;
  return (
    <Toque papel="button" raio={raio.r12} onPress={onPress} rotulo={`${t('comum.fusivel')} ${valor}. ${local}`}>
      {corpo}
    </Toque>
  );
}

/** Etiqueta sobre o carro ("Tomada", "Fusível 15 A"): fundo `acaoTexto`, texto 13 sp 800; a haste desce até a peça. */
export function EtiquetaCarro({ texto, haste = 0 }: { texto: string; haste?: number }) {
  const { cores } = useTema();
  return (
    <View style={{ alignItems: 'center' }}>
      <View style={{ paddingVertical: 2, paddingHorizontal: 8, borderRadius: raio.r4, backgroundColor: cores.acaoTexto }}>
        <Texto estilo="detalhe" variacao={{ tamanho: 13, peso: 800 }} style={{ color: cores.textoSobreAcao }}>
          {texto}
        </Texto>
      </View>
      {haste > 0 ? <View aria-hidden style={{ width: 2.5, height: haste, backgroundColor: cores.acaoTexto }} /> : null}
    </View>
  );
}

/** Linha do mapa elétrico: ícone da peça numa caixa de 44, nome, local, origem e o fusível. Ligação não informada: tracejada. */
export function LinhaMapaEletrico({
  icone,
  nome,
  local,
  origem,
  fusivel,
  naoInformada,
  onPress,
}: {
  icone: NomeIcone;
  nome: string;
  local?: string;
  origem?: string;
  fusivel?: string;
  /** Ligação não informada: borda tracejada `incompleto`, selo "Incompleto" e o botão "Informar". */
  naoInformada?: boolean;
  onPress?: () => void;
}) {
  const { cores } = useTema();
  const t = useT();
  const conteudo = (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
      <View style={{ width: 44, height: 44, borderRadius: raio.r10, backgroundColor: cores.superficie, alignItems: 'center', justifyContent: 'center' }}>
        <Icone nome={icone} tamanho={26} cor={cores.texto} />
      </View>
      <View style={{ flex: 1, gap: 4 }}>
        <Texto estilo="destaque">{nome}</Texto>
        {naoInformada ? (
          <View style={{ gap: 8 }}>
            <SeloEstado estado="incompleto" />
            <Botao tipo="secundario" pequeno texto={t('comum.informar')} rotulo={`${t('comum.informar')}: ${nome}`} />
          </View>
        ) : (
          <>
            {local ? <LinhaDetalhe icone="local" texto={local} /> : null}
            {origem ? <LinhaDetalhe icone="bateria" texto={origem} /> : null}
            {fusivel ? (
              <Texto estilo="botao" variacao={{ tamanho: 16, peso: 800 }}>
                {fusivel}
              </Texto>
            ) : null}
          </>
        )}
      </View>
    </View>
  );
  const caixa = {
    padding: 12,
    borderWidth: naoInformada ? borda.botao : borda.padrao,
    borderStyle: naoInformada ? ('dashed' as const) : ('solid' as const),
    borderColor: naoInformada ? cores.incompleto : cores.linha,
    borderRadius: raio.r12,
  };
  if (naoInformada) return <View style={caixa}>{conteudo}</View>;
  return (
    <Toque papel="button" raio={raio.r12} onPress={onPress} rotulo={[nome, local, origem, fusivel].filter(Boolean).join('. ')}>
      {({ pressionado }) => <View style={[caixa, { backgroundColor: pressionado ? cores.pressionado : cores.cartao }]}>{conteudo}</View>}
    </Toque>
  );
}

function LinhaDetalhe({ icone, texto }: { icone: NomeIcone; texto: string }) {
  const { cores } = useTema();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 6 }}>
      <Icone nome={icone} tamanho={18} cor={cores.textoSuave} />
      <Texto estilo="apoio" cor="textoSuave" style={{ flex: 1 }}>
        {texto}
      </Texto>
    </View>
  );
}
