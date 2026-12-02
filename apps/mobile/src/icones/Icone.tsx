// Ícone do app: desenho próprio do anexo A.1 do DESIGN, herda a cor do texto ao lado (seção 5).
// Ícone sozinho leva rótulo para leitor de tela; ao lado de palavra é decorativo e fica escondido.
import { memo } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { useTema } from '../tema/provedor';
import { desenhos, type NomeIcone, type Primitivo } from './desenhos';

export type { NomeIcone } from './desenhos';

interface Props {
  nome: NomeIcone;
  /** Lado em dp. Ícone não cresce com a fonte. Padrão 24 (seção 5, regra 4). */
  tamanho?: number;
  /** Cor do desenho. Padrão: `texto`. */
  cor?: string;
  /** Rótulo para leitor de tela. Sem ele o ícone é decorativo. */
  rotulo?: string;
}

function IconeBase({ nome, tamanho = 24, cor, rotulo }: Props) {
  const tema = useTema();
  const cor_ = cor ?? tema.cores.texto;
  const primitivos: readonly Primitivo[] = desenhos[nome];
  const a11y = rotulo
    ? ({ accessible: true, accessibilityRole: 'image', accessibilityLabel: rotulo } as const)
    : ({ accessible: false, importantForAccessibility: 'no-hide-descendants', 'aria-hidden': true } as const);
  return (
    <View style={{ width: tamanho, height: tamanho }} {...a11y}>
      <Svg width={tamanho} height={tamanho} viewBox="0 0 24 24">
        {primitivos.map((p, i) => {
          const comum = {
            fill: p.fill === 'cor' ? cor_ : (p.fill ?? 'none'),
            stroke: p.stroke === 'cor' ? cor_ : p.stroke,
            strokeWidth: p.strokeWidth,
            strokeLinecap: p.strokeLinecap,
            strokeLinejoin: p.strokeLinejoin,
            strokeDasharray: p.strokeDasharray,
            fillRule: p.fillRule,
          };
          return p.tipo === 'circle' ? (
            <Circle key={i} cx={p.cx} cy={p.cy} r={p.r} {...comum} />
          ) : (
            <Path key={i} d={p.d} {...comum} />
          );
        })}
      </Svg>
    </View>
  );
}

export const Icone = memo(IconeBase);
