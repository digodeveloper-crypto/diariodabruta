// Provedor do tema: modo claro ou escuro, escala da fonte e largura útil.
// O modo segue o sistema; a pessoa pode fixar claro ou escuro (a tela de Conta guarda a escolha).
import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { Platform, useColorScheme, useWindowDimensions } from 'react-native';
import { cores, type Cores, type Modo } from './cores';
import { estiloTexto, type NomeEstilo, type Variacao } from './tipografia';
import type { TextStyle } from 'react-native';

export type EscolhaDeModo = Modo | 'sistema';

export interface Tema {
  modo: Modo;
  cores: Cores;
  /** A fonte do sistema (1 = 100%). Na web vem do controle do catálogo; no aparelho, do sistema. */
  escala: number;
  /** Largura da janela em dp. */
  largura: number;
  /** Estilo de texto da escala tipográfica, já com a escala da fonte quando o sistema não a aplica. */
  texto: (nome: NomeEstilo, variacao?: Variacao) => TextStyle;
  /** Na web nada multiplica a fonte sozinho, então o Text desliga o escalonamento do sistema. */
  escalonamentoDoSistema: boolean;
}

interface Ajustes {
  escolha: EscolhaDeModo;
  /** Escala de fonte simulada (catálogo e testes na web). `null`: usa a do sistema. */
  escalaSimulada: number | null;
  /** Largura de janela simulada (catálogo). `null`: usa a real. */
  larguraSimulada: number | null;
}

const AjustesPadrao: Ajustes = { escolha: 'sistema', escalaSimulada: null, larguraSimulada: null };

const ContextoTema = createContext<Tema | null>(null);

export function TemaProvider({
  escolha = AjustesPadrao.escolha,
  escalaSimulada = AjustesPadrao.escalaSimulada,
  larguraSimulada = AjustesPadrao.larguraSimulada,
  children,
}: Partial<Ajustes> & { children: ReactNode }) {
  const sistema = useColorScheme();
  const janela = useWindowDimensions();
  const modo: Modo = escolha === 'sistema' ? (sistema === 'dark' ? 'escuro' : 'claro') : escolha;
  const web = Platform.OS === 'web';
  const escala = escalaSimulada ?? (web ? 1 : janela.fontScale);
  const largura = larguraSimulada ?? janela.width;
  // No aparelho o próprio Text multiplica; só a simulação (que também vale na web) multiplica à mão.
  const escalonamentoDoSistema = !web && escalaSimulada === null;

  const valor = useMemo<Tema>(
    () => ({
      modo,
      cores: cores[modo],
      escala,
      largura,
      escalonamentoDoSistema,
      texto: (nome, variacao) => estiloTexto(nome, variacao, escalonamentoDoSistema ? 1 : escala),
    }),
    [modo, escala, largura, escalonamentoDoSistema],
  );
  return <ContextoTema.Provider value={valor}>{children}</ContextoTema.Provider>;
}

export function useTema(): Tema {
  const tema = useContext(ContextoTema);
  if (!tema) throw new Error('useTema fora do TemaProvider.');
  return tema;
}
