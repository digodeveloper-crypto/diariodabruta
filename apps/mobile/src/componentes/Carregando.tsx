// Três blocos do rastro que acendem em sequência (600 ms por ciclo): o "carregando" do botão (DESIGN, 7.1).
// Com "reduzir movimento" ligado ficam parados.
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useReduzirMovimento } from '../tema/movimento';

const BLOCO = 'M0 0h12l9 12H9zM0 28h12l9-12H9z';

export function Carregando({ cor, largura = 39 }: { cor: string; largura?: number }) {
  const reduzir = useReduzirMovimento();
  const [aceso, setAceso] = useState(0);
  useEffect(() => {
    if (reduzir) return;
    const relogio = setInterval(() => setAceso((valor) => (valor + 1) % 3), 200);
    return () => clearInterval(relogio);
  }, [reduzir]);

  const lado = largura / 3;
  const altura = (lado * 28) / 27;
  return (
    <View
      style={{ width: largura, height: altura, flexDirection: 'row' }}
      aria-hidden
      importantForAccessibility="no-hide-descendants"
    >
      {[0, 1, 2].map((i) => (
        <View key={i} style={{ width: lado, height: altura, opacity: reduzir || i === aceso ? 1 : 0.3 }}>
          <Svg width={lado} height={altura} viewBox="0 0 27 28">
            <Path d={BLOCO} fill={cor} />
          </Svg>
        </View>
      ))}
    </View>
  );
}
