// Prova B3b (descartável): abre o banco local e mostra a tela única.
import { PowerSyncContext } from '@powersync/react';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { abrirBanco } from './src/prova/banco';
import type { BancoAberto } from './src/prova/banco.tipos';
import { TelaProva } from './src/prova/TelaProva';
import { textos } from './src/prova/textos';

// Uma abertura só por processo, mesmo que o React monte o componente duas vezes.
let abertura: Promise<BancoAberto> | undefined;

export default function App() {
  const [banco, setBanco] = useState<BancoAberto>();
  const [erro, setErro] = useState<string>();

  useEffect(() => {
    abertura ??= abrirBanco();
    abertura.then(setBanco, (motivo: unknown) => {
      setErro(motivo instanceof Error ? motivo.message : String(motivo));
    });
  }, []);

  if (erro !== undefined) {
    return (
      <View style={estilos.centro}>
        <Text testID="falhou">{textos.falhou}</Text>
        <Text testID="erro">{erro}</Text>
      </View>
    );
  }
  if (banco === undefined) {
    return (
      <View style={estilos.centro}>
        <Text testID="abrindo">{textos.abrindo}</Text>
      </View>
    );
  }
  return (
    <PowerSyncContext.Provider value={banco.db}>
      <TelaProva banco={banco} />
    </PowerSyncContext.Provider>
  );
}

const estilos = StyleSheet.create({
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 8 },
});
