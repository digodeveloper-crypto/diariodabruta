// As cinco posições da barra (DESIGN, 7.3 e 8.1): Carro (tela inicial), Histórico, Lançar, Viagens e Conta.
import { Tabs, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Keyboard, Platform, View } from 'react-native';
import { BarraNavegacao, type Aba } from '../../componentes/Navegacao';
import { useTema } from '../../tema/provedor';
import { useT } from '../../textos/provedor';
import { ROTAS_DAS_ABAS } from '../../telas/abas';

/** A barra some com o teclado aberto (7.3). Na web não há teclado de tela. */
function useTecladoAberto(): boolean {
  const [aberto, setAberto] = useState(false);
  useEffect(() => {
    if (Platform.OS === 'web') return;
    const mostra = Keyboard.addListener('keyboardDidShow', () => setAberto(true));
    const esconde = Keyboard.addListener('keyboardDidHide', () => setAberto(false));
    return () => {
      mostra.remove();
      esconde.remove();
    };
  }, []);
  return aberto;
}

export default function LayoutDasAbas() {
  const t = useT();
  const router = useRouter();
  const { cores } = useTema();
  const tecladoAberto = useTecladoAberto();
  const abas: Aba[] = ROTAS_DAS_ABAS.map((r) => ({
    id: r.id,
    icone: r.icone,
    lancar: r.lancar,
    rotulo: t(`nav.aba.${r.id}`),
  }));
  return (
    <Tabs
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: cores.fundo } }}
      tabBar={({ state }) =>
        tecladoAberto ? (
          <View />
        ) : (
          <BarraNavegacao
            abas={abas}
            ativa={ROTAS_DAS_ABAS[state.index]?.id ?? 'carro'}
            onSelecionar={(id) => {
              const alvo = ROTAS_DAS_ABAS.find((r) => r.id === id);
              if (alvo) router.navigate(alvo.href);
            }}
          />
        )
      }
    >
      {ROTAS_DAS_ABAS.map((r) => (
        <Tabs.Screen key={r.rota} name={r.rota} />
      ))}
    </Tabs>
  );
}
