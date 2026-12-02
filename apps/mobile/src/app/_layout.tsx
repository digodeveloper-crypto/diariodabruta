// Raiz do app: fontes, tema, textos, aviso curto e a pilha de telas.
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AvisoProvider } from '../componentes/Sobreposicao';
import { ARQUIVOS_DE_FONTE } from '../tema/fontes';
import { TemaProvider, useTema } from '../tema/provedor';
import { TextosProvider } from '../textos/provedor';

function Pilha() {
  const { modo, cores } = useTema();
  return (
    <>
      <StatusBar style={modo === 'escuro' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: cores.fundo } }} />
    </>
  );
}

export default function Raiz() {
  // Se a fonte falhar, o app segue com a fonte do sistema (reserva) em vez de ficar em branco.
  const [carregada, erro] = useFonts(ARQUIVOS_DE_FONTE);
  if (!carregada && !erro) return null;
  return (
    <SafeAreaProvider>
      <TemaProvider>
        <TextosProvider>
          <AvisoProvider>
            <Pilha />
          </AvisoProvider>
        </TextosProvider>
      </TemaProvider>
    </SafeAreaProvider>
  );
}
