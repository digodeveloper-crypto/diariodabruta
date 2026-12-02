// Selos (DESIGN, 7.9): estado de manutenção, nível de evidência, "estimado" e "Segurança".
// Estado nunca é só cor: todo selo tem ícone e palavra (PLT-15).
import { View, type ViewStyle } from 'react-native';
import { Icone, type NomeIcone } from '../icones/Icone';
import { marca } from '../tema/cores';
import { borda, raio } from '../tema/medidas';
import { useTema } from '../tema/provedor';
import { useT } from '../textos/provedor';
import { Texto } from './base/Texto';

export type EstadoManutencao = 'vencido' | 'venceEmBreve' | 'emDia' | 'incompleto' | 'semRegistro';

const ICONE_DO_ESTADO: Record<EstadoManutencao, NomeIcone> = {
  vencido: 'e-vencido',
  venceEmBreve: 'e-breve',
  emDia: 'e-dia',
  incompleto: 'e-incompleto',
  semRegistro: 'e-incompleto',
};

interface SeloEstadoProps {
  estado: EstadoManutencao;
  /** Palavra no lugar da padrão, quando o selo diz o que falta ("Em 600 km"). */
  palavra?: string;
  /** Tamanho do texto: 13 sp, ou 14 sp no item do que vence. */
  tamanho?: 13 | 14;
}

export function useCorDoEstado(estado: EstadoManutencao): string {
  const { cores } = useTema();
  return {
    vencido: cores.vencido,
    venceEmBreve: cores.venceEmBreve,
    emDia: cores.emDia,
    incompleto: cores.incompleto,
    semRegistro: cores.incompleto,
  }[estado];
}

export function SeloEstado({ estado, palavra, tamanho = 13 }: SeloEstadoProps) {
  const t = useT();
  const { cores } = useTema();
  const vencido = estado === 'vencido';
  const corDoEstado = useCorDoEstado(estado);
  const cor = vencido ? cores.textoSobreVencido : corDoEstado;
  const texto = palavra ?? t(`selos.estado.${estado}`);
  const caixa: ViewStyle = vencido
    ? { backgroundColor: cores.vencido }
    : {
        borderWidth: borda.padrao,
        borderColor: cor,
        borderStyle: estado === 'incompleto' || estado === 'semRegistro' ? 'dashed' : 'solid',
      };
  return (
    <View
      accessible
      accessibilityLabel={texto}
      style={[
        {
          alignSelf: 'flex-start',
          flexDirection: 'row',
          alignItems: 'flex-start',
          gap: 5,
          borderRadius: raio.r5,
          paddingVertical: 3,
          paddingRight: 8,
          paddingLeft: 6,
        },
        caixa,
      ]}
    >
      <Icone nome={ICONE_DO_ESTADO[estado]} tamanho={16} cor={cor} />
      <Texto estilo="detalhe" variacao={{ tamanho, peso: 800 }} style={{ color: cor, flexShrink: 1 }}>
        {texto}
      </Texto>
    </View>
  );
}

export type NivelEvidencia = 'declarado' | 'comEvidencia' | 'confirmadoOficina';

const ICONE_DA_EVIDENCIA: Record<NivelEvidencia, NomeIcone> = {
  declarado: 'ev-declarado',
  comEvidencia: 'ev-evidencia',
  confirmadoOficina: 'ev-oficina',
};

/** Selo de evidência: sempre com a palavra; nunca julga, só mostra (princípio 11 do PRD). */
export function SeloEvidencia({ nivel }: { nivel: NivelEvidencia }) {
  const t = useT();
  const { cores } = useTema();
  const confirmado = nivel === 'confirmadoOficina';
  const cor = confirmado ? cores.fundo : cores.texto;
  const texto = t(`selos.evidencia.${nivel}`);
  return (
    <View
      accessible
      accessibilityLabel={texto}
      style={{
        alignSelf: 'flex-start',
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 5,
        borderRadius: raio.pilula,
        paddingVertical: 3,
        paddingRight: 10,
        paddingLeft: 7,
        borderWidth: borda.padrao,
        borderColor: cores.texto,
        borderStyle: nivel === 'declarado' ? 'dashed' : 'solid',
        backgroundColor: confirmado ? cores.texto : 'transparent',
      }}
    >
      <Icone nome={ICONE_DA_EVIDENCIA[nivel]} tamanho={16} cor={cor} />
      <Texto estilo="detalhe" variacao={{ tamanho: 13, peso: 700 }} style={{ color: cor, flexShrink: 1 }}>
        {texto}
      </Texto>
    </View>
  );
}

/** Marca "estimado" ao lado do km estimado. Km confirmado não leva a marca. */
export function MarcaEstimado() {
  const t = useT();
  const { cores } = useTema();
  return (
    <View
      style={{
        alignSelf: 'flex-start',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 3,
        borderWidth: borda.estimado,
        borderColor: cores.textoSuave,
        borderRadius: raio.r4,
        paddingVertical: 1,
        paddingHorizontal: 5,
      }}
    >
      <Icone nome="info" tamanho={13} cor={cores.textoSuave} />
      <Texto estilo="micro" variacao={{ peso: 700, largura: 100 }} cor="textoSuave">
        {t('comum.estimado')}
      </Texto>
    </View>
  );
}

/** Faixa "Segurança" antes do texto do item de segurança. */
export function FaixaSeguranca() {
  const t = useT();
  const { cores, modo } = useTema();
  const claro = modo === 'claro';
  return (
    <View
      style={{
        alignSelf: 'flex-start',
        borderRadius: raio.r4,
        paddingVertical: 2,
        paddingHorizontal: 8,
        backgroundColor: claro ? marca.grafite : marca.branco,
      }}
    >
      <Texto estilo="micro" style={{ color: claro ? marca.branco : marca.grafite }}>
        {t('comum.seguranca')}
      </Texto>
    </View>
  );
}
