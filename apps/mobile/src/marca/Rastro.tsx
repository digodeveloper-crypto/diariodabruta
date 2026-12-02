// O rastro: os blocos do pneu no chão. Faz o divisor, o chão do carro, a barra de progresso do checklist
// e a marca da aba ativa (DESIGN, princípio 4 e anexo A.2).
import { memo, useState } from 'react';
import { View, type LayoutChangeEvent } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useTema } from '../tema/provedor';

/** Duas garras em V repetidas, a cada 14, numa faixa de 14 de altura (rastro divisor). */
function garrasDoDivisor(largura: number): string {
  const n = Math.ceil(largura / 14);
  let d = '';
  for (let i = 0; i < n; i++) {
    const x = i * 14;
    d += `M${x} 0h6l5 6H${x + 5}zM${x} 14h6l5-6H${x + 5}z`;
  }
  return d;
}

/** Faixa de rastro que ocupa a largura do pai, repetida a cada 14. Altura padrão 14; 12 no chão do carro. */
function RastroDivisorBase({ cor, altura = 14 }: { cor?: string; altura?: number }) {
  const tema = useTema();
  const [largura, setLargura] = useState(0);
  const aoMedir = (e: LayoutChangeEvent) => setLargura(e.nativeEvent.layout.width);
  return (
    <View onLayout={aoMedir} style={{ height: altura, overflow: 'hidden', alignSelf: 'stretch' }} aria-hidden>
      {largura > 0 ? (
        <Svg width={largura} height={altura} viewBox={`0 0 ${largura} 14`} preserveAspectRatio="none">
          <Path d={garrasDoDivisor(largura)} fill={cor ?? tema.cores.rastro} />
        </Svg>
      ) : null}
    </View>
  );
}

export const RastroDivisor = memo(RastroDivisorBase);

/** Um bloco do progresso: duas garras de 12 × 12, a 30 de passo (anexo A.2). */
function blocos(total: number, feitos: number): { cheio: string; vazio: string } {
  let cheio = '';
  let vazio = '';
  for (let i = 0; i < total; i++) {
    const x = i * 30;
    const d = `M${x} 0h12l9 12H${x + 9}zM${x} 28h12l9-12H${x + 9}z`;
    if (i < feitos) cheio += d;
    else vazio += d;
  }
  return { cheio, vazio };
}

/** Progresso em rastro: um bloco por item, cheio em `rastro` quando marcado, vazio em `linha`. */
function RastroProgressoBase({
  total,
  feitos,
  largura = 150,
  rotulo,
}: {
  total: number;
  feitos: number;
  largura?: number;
  /** Rótulo para leitor de tela, como "2 de 7 marcados". */
  rotulo: string;
}) {
  const tema = useTema();
  const { cheio, vazio } = blocos(total, feitos);
  const altura = (largura * 28) / Math.max(total * 30, 1);
  return (
    <View accessible accessibilityRole="progressbar" accessibilityLabel={rotulo} style={{ width: largura, height: altura }}>
      <Svg width={largura} height={altura} viewBox={`0 0 ${Math.max(total * 30, 1)} 28`}>
        <Path d={vazio} fill={tema.cores.linha} />
        <Path d={cheio} fill={tema.cores.rastro} />
      </Svg>
    </View>
  );
}

export const RastroProgresso = memo(RastroProgressoBase);
