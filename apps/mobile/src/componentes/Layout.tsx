// Blocos de layout que seguem as regras de fonte grande e de tela estreita (DESIGN, seção 9).
import { useState, type ReactNode } from 'react';
import { View, type LayoutChangeEvent } from 'react-native';
import { colunasDoPar } from '../tema/escala-fonte';
import { largura as larguras, margem } from '../tema/medidas';
import { useTema } from '../tema/provedor';

/**
 * Par em duas colunas iguais. A partir de 130% de fonte, ou quando cada coluna ficaria com menos de
 * 140 dp, vira uma coluna só, uma embaixo da outra (9.2, regra 3).
 */
export function Par({ esquerda, direita, espaco = margem.entreCampos }: { esquerda: ReactNode; direita: ReactNode; espaco?: number }) {
  const { escala } = useTema();
  const [medida, setMedida] = useState<number | null>(null);
  const aoMedir = (e: LayoutChangeEvent) => setMedida(e.nativeEvent.layout.width);
  const colunas = medida === null ? 2 : colunasDoPar(escala, medida, espaco);
  return (
    <View onLayout={aoMedir} style={{ flexDirection: colunas === 2 ? 'row' : 'column', gap: espaco }}>
      <View style={{ flex: colunas === 2 ? 1 : undefined }}>{esquerda}</View>
      <View style={{ flex: colunas === 2 ? 1 : undefined }}>{direita}</View>
    </View>
  );
}

/**
 * Conteúdo da tela: ocupa a largura até 600 dp e centra (9.4), com a margem lateral de 16 dp.
 * Telas de abas rolam por dentro; quem chama põe isto dentro do ScrollView.
 */
export function ConteudoCentrado({ children, margemLateral = margem.lateral, gap = margem.entreBlocos }: { children: ReactNode; margemLateral?: number; gap?: number }) {
  return (
    <View style={{ width: '100%', maxWidth: larguras.conteudoMax, alignSelf: 'center', paddingHorizontal: margemLateral, gap }}>
      {children}
    </View>
  );
}

/**
 * Linha com texto e botão (odômetro, lacuna, linha de marcar com "Informar"): em fonte grande o botão
 * desce para baixo do texto, alinhado à esquerda (9.2, regra 4).
 */
export function LinhaComAcao({ texto, acao, alinharAcao = 'center' }: { texto: ReactNode; acao: ReactNode; alinharAcao?: 'center' | 'flex-end' }) {
  const { escala } = useTema();
  const empilhar = escala >= 1.3;
  return (
    <View style={{ flexDirection: empilhar ? 'column' : 'row', alignItems: empilhar ? 'flex-start' : alinharAcao, gap: 10 }}>
      <View style={{ flex: empilhar ? undefined : 1, alignSelf: 'stretch' }}>{texto}</View>
      {acao}
    </View>
  );
}
