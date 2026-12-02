// A voz do carro (DESIGN, 7.13): balão, balão grande, cartão "Na trilha" e assinatura.
// A voz só aparece em peças próprias (lembrete, checklist, balão da tela inicial), nunca em botão ou rótulo.
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Pneu } from '../marca/Pneu';
import { marca } from '../tema/cores';
import { borda, raio } from '../tema/medidas';
import { useTema } from '../tema/provedor';
import { RastroDivisor } from '../marca/Rastro';
import { PneuNoCirculo } from './Navegacao';
import { Texto } from './base/Texto';

/** Balão: pneu no círculo `grafite`, frase em caixa de borda 3 com o bico saindo da esquerda. */
export function Balao({ frase, grande }: { frase: string; grande?: boolean }) {
  const { cores } = useTema();
  const pneu = grande ? 52 : 44;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
      <View style={{ marginTop: grande ? 30 : 18 }}>
        <PneuNoCirculo tamanho={pneu} recheio={grande ? 6 : 5} />
      </View>
      <View style={{ flex: 1 }}>
        {/* O bico: triângulo de 12 × 14 em `texto`, a 10 dp da base da caixa. */}
        <View style={{ position: 'absolute', left: -12, bottom: 10 }} aria-hidden>
          <Svg width={12} height={14} viewBox="0 0 12 14">
            <Path d="M12 0V14L0 7z" fill={cores.texto} />
          </Svg>
        </View>
        <View
          style={{
            backgroundColor: cores.cartao,
            borderWidth: borda.forte,
            borderColor: cores.texto,
            borderTopLeftRadius: raio.r12 + 2,
            borderTopRightRadius: raio.r12 + 2,
            borderBottomRightRadius: raio.r12 + 2,
            borderBottomLeftRadius: 2,
            paddingVertical: grande ? 14 : 12,
            paddingHorizontal: grande ? 16 : 14,
          }}
        >
          <Texto estilo={grande ? 'balaoGrande' : 'balao'}>{frase}</Texto>
        </View>
      </View>
    </View>
  );
}

/** Assinatura: "— " e o apelido em caixa alta, com o pneu de 18 em `acao` depois do nome. */
export function Assinatura({ texto, recuo = 0 }: { texto: string; recuo?: number }) {
  const { cores } = useTema();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingLeft: recuo }}>
      <Texto estilo="rotulo" style={{ flexShrink: 1 }}>
        {texto}
      </Texto>
      <Pneu tamanho={18} cor={cores.acao} />
    </View>
  );
}

/** Cartão "Na trilha": faixa `laranja` de cima, a frase, o rastro como divisor e a assinatura. */
export function CartaoNaTrilha({ faixa, frase, assinatura }: { faixa: string; frase: string; assinatura: string }) {
  const { cores } = useTema();
  return (
    <View style={{ backgroundColor: cores.cartao, borderWidth: borda.padrao, borderColor: cores.texto, borderRadius: raio.r10, overflow: 'hidden' }}>
      <View style={{ backgroundColor: marca.laranja, paddingVertical: 7, paddingHorizontal: 12 }}>
        <Texto estilo="rotulo" style={{ color: marca.grafite }}>
          {faixa}
        </Texto>
      </View>
      <View style={{ paddingTop: 12, paddingHorizontal: 12, paddingBottom: 10, gap: 12 }}>
        <Texto estilo="destaque" variacao={{ linha: 1.3 }}>
          {frase}
        </Texto>
        <RastroDivisor />
        <Assinatura texto={assinatura} />
      </View>
    </View>
  );
}
