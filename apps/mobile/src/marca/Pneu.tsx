// O pneu da marca (DESIGN, anexo A.2): garras em dois anéis tracejados, borracha e roda com seis furos.
// Desenho genérico, sem banda de rodagem nem letras de flanco comerciais (DSG-04).
import { memo } from 'react';
import { G, Circle, Path } from 'react-native-svg';
import Svg from 'react-native-svg';

const RODA =
  'M0 -43.2a43.2 43.2 0 1 0 0.01 0zM0.0 -33.1a7.2 7.2 0 1 0 0.01 0zM22.4 -20.2a7.2 7.2 0 1 0 0.01 0zM22.4 5.8a7.2 7.2 0 1 0 0.01 0zM0.0 18.7a7.2 7.2 0 1 0 0.01 0zM-22.4 5.8a7.2 7.2 0 1 0 0.01 0zM-22.4 -20.2a7.2 7.2 0 1 0 0.01 0z';

// No anexo os anéis usam pathLength 100. O Svg do React Native não aplica pathLength: o traço e o vão
// são calculados aqui sobre o comprimento da circunferência.
function tracejado(raio: number, traco: number, vao: number): string {
  const c = (2 * Math.PI * raio) / 100;
  return `${(traco * c).toFixed(3)} ${(vao * c).toFixed(3)}`;
}

/** O pneu centrado em (0, 0), na caixa de -100 a 100. Serve para compor dentro de outro Svg. */
export function PneuDesenho({ cor, corRoda }: { cor: string; corRoda?: string }) {
  return (
    <G>
      <Circle r={88.32} fill="none" stroke={cor} strokeWidth={13.44} strokeDasharray={tracejado(88.32, 2.6, 1.566)} />
      <Circle r={91.2} fill="none" stroke={cor} strokeWidth={9.6} strokeDasharray={tracejado(91.2, 2.6, 5.733)} />
      <Circle r={70.08} fill="none" stroke={cor} strokeWidth={28.8} />
      <Path fill={corRoda ?? cor} fillRule="evenodd" d={RODA} />
    </G>
  );
}

interface Props {
  /** Lado em dp. Mínimo 16 dp (assinatura: 18), seção 10.3. */
  tamanho: number;
  cor: string;
  /** Cor da roda, quando é diferente da borracha (ícone do app). */
  corRoda?: string;
}

function PneuBase({ tamanho, cor, corRoda }: Props) {
  return (
    <Svg width={tamanho} height={tamanho} viewBox="-100 -100 200 200" accessible={false} aria-hidden>
      <PneuDesenho cor={cor} corRoda={corRoda} />
    </Svg>
  );
}

export const Pneu = memo(PneuBase);
