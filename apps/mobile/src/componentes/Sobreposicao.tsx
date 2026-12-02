// Folha e aviso curto (DESIGN, 7.11).
// Folha: sobe de baixo, no máximo 88% da altura, rola por dentro, véu atrás, tocar no véu fecha.
// Aviso curto: confirma o que aconteceu, fica 2,4 s e é anunciado ao leitor de tela. Erro nunca vai em aviso curto.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Animated, Easing, Modal, Platform, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { Icone } from '../icones/Icone';
import { marca } from '../tema/cores';
import { borda, raio, sombras, toque } from '../tema/medidas';
import { useReduzirMovimento } from '../tema/movimento';
import { useTema } from '../tema/provedor';
import { useT } from '../textos/provedor';
import { Texto } from './base/Texto';
import { Toque } from './base/Toque';

/** O painel da folha, sem véu nem animação: é o que aparece no catálogo e dentro do Modal. */
export function ConteudoFolha({
  titulo,
  onFechar,
  alturaMaxima,
  children,
}: {
  titulo: string;
  onFechar?: () => void;
  alturaMaxima?: number;
  children?: ReactNode;
}) {
  const { cores } = useTema();
  const t = useT();
  return (
    <View
      accessibilityViewIsModal
      style={{
        backgroundColor: cores.fundo,
        borderTopLeftRadius: raio.r18,
        borderTopRightRadius: raio.r18,
        borderTopWidth: borda.folha,
        borderTopColor: cores.rastro,
        paddingTop: 10,
        paddingHorizontal: 16,
        paddingBottom: 16,
        gap: 12,
        maxHeight: alturaMaxima,
        boxShadow: `${sombras.folha.x}px ${sombras.folha.y}px ${sombras.folha.desfoque}px ${cores.sombra}`,
      }}
    >
      {/* Título e fechar ficam presos em cima; o resto rola. */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Texto estilo="tituloFolha" accessibilityRole="header" style={{ flex: 1 }}>
          {titulo}
        </Texto>
        <Toque papel="button" raio={raio.r10} rotulo={t('a11y.fechar')} onPress={onFechar}>
          {({ pressionado }) => (
            <View
              style={{
                width: toque.voltar,
                height: toque.voltar,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: raio.r10,
                backgroundColor: pressionado ? cores.pressionado : cores.superficie,
              }}
            >
              <Icone nome="fechar" tamanho={26} cor={cores.texto} />
            </View>
          )}
        </Toque>
      </View>
      <ScrollView style={{ flexShrink: 1 }} contentContainerStyle={{ gap: 12 }}>
        {children}
      </ScrollView>
    </View>
  );
}

/** Folha que sobe de baixo, por cima da tela, com o véu atrás. */
export function Folha({ visivel, titulo, onFechar, children }: { visivel: boolean; titulo: string; onFechar: () => void; children?: ReactNode }) {
  const { cores } = useTema();
  const { height } = useWindowDimensions();
  const reduzir = useReduzirMovimento();
  const subida = useRef(new Animated.Value(reduzir ? 1 : 0)).current;
  useEffect(() => {
    if (!visivel) return;
    if (reduzir) {
      subida.setValue(1);
      return;
    }
    subida.setValue(0);
    Animated.timing(subida, { toValue: 1, duration: 220, easing: Easing.out(Easing.cubic), useNativeDriver: Platform.OS !== 'web' }).start();
  }, [visivel, reduzir, subida]);
  const t = useT();
  return (
    <Modal visible={visivel} transparent animationType="none" onRequestClose={onFechar} statusBarTranslucent>
      <View style={{ flex: 1, justifyContent: 'flex-end' }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('a11y.fechar')}
          onPress={onFechar}
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: cores.veu }}
        />
        <Animated.View style={{ transform: [{ translateY: subida.interpolate({ inputRange: [0, 1], outputRange: [height * 0.4, 0] }) }] }}>
          <ConteudoFolha titulo={titulo} onFechar={onFechar} alturaMaxima={height * 0.88}>
            {children}
          </ConteudoFolha>
        </Animated.View>
      </View>
    </Modal>
  );
}

/** O aviso em si: 16 dp das bordas, fundo `grafite` (no escuro `branco`), borda esquerda de 6 em `laranja`. */
export function AvisoCurtoView({ texto }: { texto: string }) {
  const { modo } = useTema();
  const claro = modo === 'claro';
  return (
    <View
      accessibilityLiveRegion="polite"
      accessibilityRole="alert"
      style={{
        backgroundColor: claro ? marca.grafite : marca.branco,
        borderLeftWidth: borda.lembrete,
        borderLeftColor: marca.laranja,
        borderRadius: raio.r8,
        paddingVertical: 12,
        paddingHorizontal: 14,
      }}
    >
      <Texto estilo="apoio" variacao={{ peso: 700 }} style={{ color: claro ? marca.branco : marca.grafite }}>
        {texto}
      </Texto>
    </View>
  );
}

interface ContextoAviso {
  mostrar: (texto: string) => void;
}
const ContextoDoAviso = createContext<ContextoAviso | null>(null);

/** Hospeda o aviso curto: 96 dp acima do fundo, por 2,4 s, anunciado ao leitor de tela. */
export function AvisoProvider({ children }: { children: ReactNode }) {
  const [texto, setTexto] = useState<string | null>(null);
  const relogio = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mostrar = useCallback((novo: string) => {
    setTexto(novo);
    AccessibilityInfo.announceForAccessibility(novo);
    if (relogio.current) clearTimeout(relogio.current);
    relogio.current = setTimeout(() => setTexto(null), 2400);
  }, []);
  useEffect(
    () => () => {
      if (relogio.current) clearTimeout(relogio.current);
    },
    [],
  );
  const valor = useMemo(() => ({ mostrar }), [mostrar]);
  return (
    <ContextoDoAviso.Provider value={valor}>
      {children}
      {texto ? (
        <View pointerEvents="none" style={{ position: 'absolute', left: 16, right: 16, bottom: 96 }}>
          <AvisoCurtoView texto={texto} />
        </View>
      ) : null}
    </ContextoDoAviso.Provider>
  );
}

export function useAvisoCurto(): (texto: string) => void {
  const contexto = useContext(ContextoDoAviso);
  if (!contexto) throw new Error('useAvisoCurto fora do AvisoProvider.');
  return contexto.mostrar;
}
