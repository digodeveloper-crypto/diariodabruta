// O carro: a picape genérica de cabine dupla, de perfil, frente para a direita, sem grade, farol, emblema
// ou silhueta de fabricante (DESIGN, seção 6 e anexo A.3; DSG-04). Três formas: cheio, pequeno com peça
// acesa e vazio. Caixa do desenho: `0 14 404 186`.
import { memo } from 'react';
import { View } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { PneuDesenho } from '../marca/Pneu';
import { marca } from '../tema/cores';
import { useTema } from '../tema/provedor';

export type Forma = 'cheio' | 'pequeno' | 'vazio';
export type PecaAcesa =
  | 'motor'
  | 'diferencial'
  | 'diferenciais'
  | 'transferencia'
  | 'admissao'
  | 'cacamba'
  | 'tomada'
  | 'pneus'
  | 'suspensao'
  | 'guincho';

/** Caixa do desenho: largura 404, altura 186. */
export const CAIXA_DO_CARRO = { x: 0, y: 14, largura: 404, altura: 186 } as const;

/** Centro do halo e do ponto de cada peça que acende (anexo A.3). Peças inteiras acesas não levam halo. */
export const PONTOS_DA_PECA: Partial<Record<PecaAcesa, ReadonlyArray<readonly [number, number]>>> = {
  motor: [[322, 100]],
  diferencial: [[100, 150]],
  diferenciais: [
    [100, 150],
    [300, 150],
  ],
  transferencia: [[217, 151]],
  admissao: [[262, 26]],
  guincho: [[394, 133]],
  tomada: [
    [152, 106],
    [356, 101],
  ],
};

const CORPO_CACAMBA = 'M24 140V102q0-8 8-8h134v48H146a46 46 0 0 0-92 0z';
const CORPO_FRENTE = 'M170 142V50q0-10 10-10h64q9 0 13 8l22 40 80 4q14 1 14 14v26h8v10h-35a46 46 0 0 0-92 0z';
const VIDROS = 'M182 50h30v34h-30zM220 50h22q5 0 8 5l14 29h-44z';

interface Props {
  forma: Forma;
  /** A peça que fica acesa (só na forma `pequeno`). */
  peca?: PecaAcesa;
  /** Largura em dp; a altura segue a proporção do desenho. */
  largura: number;
  /** Rótulo para leitor de tela quando o desenho informa ("A picape com o diferencial traseiro em destaque"). Sem ele, é enfeite. */
  rotulo?: string;
}

function CarroBase({ forma, peca, largura, rotulo }: Props) {
  const { cores } = useTema();
  const altura = (largura * CAIXA_DO_CARRO.altura) / CAIXA_DO_CARRO.largura;
  const cheio = forma === 'cheio';
  const vazio = forma === 'vazio';
  const aceso = (alvo: PecaAcesa | PecaAcesa[]) =>
    !!peca && !vazio && !cheio && (Array.isArray(alvo) ? alvo.includes(peca) : alvo === peca);

  // Cores de cada forma (6.1).
  const traco = cheio ? cores.texto : cores.textoSuave;
  const tracejadoVazio = vazio ? { strokeDasharray: '9 7', strokeWidth: 3 } : null;

  const corpo = (acesa: boolean) => {
    if (vazio) return { fill: 'none', stroke: traco, ...tracejadoVazio };
    if (cheio) return { fill: cores.texto };
    if (acesa) return { fill: cores.acao, stroke: cores.acao };
    return { fill: cores.linha, stroke: cores.textoSuave, strokeWidth: 2.5 };
  };
  const detalhe = (acesa: boolean) => {
    if (vazio) return { fill: 'none', stroke: traco, ...tracejadoVazio };
    if (acesa) return { fill: cores.acao, stroke: cores.acao };
    return { fill: traco };
  };
  const linha = (larguraTraco: number, acesa: boolean, larguraAcesa = larguraTraco) => ({
    fill: 'none',
    stroke: vazio ? traco : acesa ? cores.acao : traco,
    strokeWidth: vazio ? 3 : acesa ? larguraAcesa : larguraTraco,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    ...(vazio ? { strokeDasharray: '9 7' } : null),
  });

  const corRoda = vazio ? cores.linha : cheio ? marca.laranja : aceso(['pneus']) ? cores.acao : cores.textoSuave;
  const tomadaAcesa = aceso('tomada');
  const pontos = !!peca && !cheio && !vazio ? (PONTOS_DA_PECA[peca] ?? []) : [];

  const a11y = rotulo
    ? ({ accessible: true, accessibilityRole: 'image', accessibilityLabel: rotulo } as const)
    : ({ accessible: false, importantForAccessibility: 'no-hide-descendants', 'aria-hidden': true } as const);

  return (
    <View style={{ width: largura, height: altura }} {...a11y}>
      <Svg
        width={largura}
        height={altura}
        viewBox={`${CAIXA_DO_CARRO.x} ${CAIXA_DO_CARRO.y} ${CAIXA_DO_CARRO.largura} ${CAIXA_DO_CARRO.altura}`}
        style={{ overflow: 'visible' }}
      >
        <Path d="M120 152H280" {...linha(5, aceso(['diferencial', 'diferenciais', 'transferencia']))} />
        <Rect x={200} y={142} width={34} height={18} rx={3} {...detalhe(aceso('transferencia'))} />
        <Path d={CORPO_CACAMBA} {...corpo(aceso('cacamba'))} />
        <Path d={CORPO_FRENTE} {...corpo(false)} />
        <Path d={VIDROS} fill={vazio ? 'none' : cores.fundo} />
        <Path d="M40 94V70h112v24" {...linha(7, false)} />
        <Path d="M290 92L268 50V30" {...linha(7, aceso('admissao'), 9)} />
        <Rect x={256} y={21} width={24} height={10} rx={3} {...detalhe(aceso('admissao'))} />
        <Rect
          x={366}
          y={118}
          width={22}
          height={22}
          rx={3}
          {...(vazio ? detalhe(false) : { fill: cheio ? marca.laranja : cores.textoSuave })}
        />
        <Rect x={388} y={126} width={12} height={14} rx={2} {...detalhe(aceso('guincho'))} />
        <Rect
          x={146}
          y={100}
          width={12}
          height={12}
          rx={2}
          {...(tomadaAcesa
            ? { fill: cores.acao, stroke: cores.acao }
            : vazio
              ? detalhe(false)
              : cheio
                ? { fill: cores.fundo }
                : { fill: cores.fundo, stroke: cores.textoSuave, strokeWidth: 2 })}
        />
        {[
          [100, 150],
          [300, 150],
        ].map(([cx, cy]) => (
          <G key={cx} transform={`translate(${cx} ${cy}) scale(0.46)`}>
            <PneuDesenho cor={corRoda} />
          </G>
        ))}
        {tomadaAcesa ? (
          <G>
            <Path
              d="M330 100H326V93H152V100"
              fill="none"
              stroke={cores.acao}
              strokeWidth={4}
              strokeDasharray="7 4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Rect x={330} y={95} width={18} height={11} rx={1.5} fill={cores.fundo} stroke={cores.textoSuave} strokeWidth={2.5} />
            <Rect x={352} y={96} width={8} height={10} rx={1} fill={cores.acao} />
          </G>
        ) : null}
        {aceso('suspensao') ? (
          <Path
            d="M54 142a46 46 0 0 1 92 0M254 142a46 46 0 0 1 92 0"
            fill="none"
            stroke={cores.acao}
            strokeWidth={7}
            strokeLinecap="round"
          />
        ) : null}
        {pontos.map(([cx, cy]) => (
          <G key={`${cx}-${cy}`}>
            <Circle cx={cx} cy={cy} r={19} fill={cores.acao} fillOpacity={0.16} stroke={cores.acao} strokeWidth={3.5} />
            <Circle cx={cx} cy={cy} r={7} fill={cores.acao} stroke={cores.fundo} strokeWidth={2.5} />
          </G>
        ))}
      </Svg>
    </View>
  );
}

export const Carro = memo(CarroBase);
