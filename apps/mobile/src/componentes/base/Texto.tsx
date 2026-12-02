// Texto com o estilo da escala tipográfica (DESIGN, seção 3.2). Todo texto da interface passa por aqui.
//
// Palavra nunca parte no meio (DESIGN 9.2): o texto quebra entre palavras, e quando a palavra mais larga não cabe
// na largura que o texto recebeu, a letra encolhe só o necessário para ela caber, sem passar de 12 sp (3.2, regra 1).
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Text, type LayoutChangeEvent, type StyleProp, type TextProps, type TextStyle } from 'react-native';
import type { Cores } from '../../tema/cores';
import { fatorParaCaber, larguraDaMaiorPalavra } from '../../tema/medida-texto';
import { useTema } from '../../tema/provedor';
import type { NomeEstilo, Variacao } from '../../tema/tipografia';

export interface TextoProps extends Omit<TextProps, 'style' | 'children'> {
  estilo: NomeEstilo;
  variacao?: Variacao;
  /** Token de cor do tema. Padrão: `texto`. */
  cor?: keyof Cores;
  alinhar?: TextStyle['textAlign'];
  sublinhado?: boolean;
  /** Teto da fonte do sistema para este texto (1,3 = 130%): o rótulo da barra cresce até aí e não mais (9.3). */
  maxEscala?: number;
  /**
   * Largura que o texto de fato tem para usar, quando quem chama sabe (a barra de abas sabe a largura de cada
   * posição). Sem ela, vale a largura que o texto recebe no layout, que num contêiner que não deixa o texto
   * encolher é a largura da própria palavra, e a conta não enxerga o excesso.
   */
  larguraDisponivel?: number;
  style?: StyleProp<TextStyle>;
  children?: ReactNode;
}

export function Texto({ estilo, variacao, cor = 'texto', alinhar, sublinhado, maxEscala, larguraDisponivel, style, children, onLayout, ...resto }: TextoProps) {
  const tema = useTema();
  const [larguraRecebida, setLarguraRecebida] = useState<number | null>(null);
  const valorCor = tema.cores[cor];
  // Na simulação (e na web) quem multiplica é o app, então o teto também é aplicado à mão.
  const fatorDoTeto = !tema.escalonamentoDoSistema && maxEscala ? Math.min(tema.escala, maxEscala) / tema.escala : 1;
  const base = tema.texto(estilo, variacao);

  // Tamanho que a letra de fato tem na tela, em dp: no aparelho o sistema multiplica o tamanho do estilo.
  const multiplicadorDoSistema = tema.escalonamentoDoSistema ? Math.min(tema.escala, maxEscala ?? Number.POSITIVE_INFINITY) : 1;
  const tamanhoNaTela = (base.fontSize ?? 0) * fatorDoTeto * multiplicadorDoSistema;
  const texto = typeof children === 'string' ? children : null;
  let fatorParaPalavra = 1;
  const larguraParaUsar = larguraDisponivel ?? larguraRecebida;
  if (texto !== null && larguraParaUsar !== null && tamanhoNaTela > 0) {
    const textoMedido = base.textTransform === 'uppercase' ? texto.toUpperCase() : texto;
    const espacamento = ((base.letterSpacing ?? 0) * fatorDoTeto * multiplicadorDoSistema) || 0;
    const palavra = larguraDaMaiorPalavra(textoMedido, String(base.fontFamily), tamanhoNaTela, espacamento);
    fatorParaPalavra = fatorParaCaber(palavra, larguraParaUsar, tamanhoNaTela);
  }
  const fator = fatorDoTeto * fatorParaPalavra;

  // Com a letra encolhida o texto pode ficar mais estreito, e medir de novo encolheria sem parar: só vale a largura
  // maior. Quando a tela, a fonte ou o texto mudam, a medida recomeça do zero.
  const primeiraVez = useRef(true);
  useEffect(() => {
    if (primeiraVez.current) {
      primeiraVez.current = false;
      return;
    }
    setLarguraRecebida(null);
  }, [tema.largura, tema.escala, texto, estilo]);
  const aoMedir = (evento: LayoutChangeEvent) => {
    const nova = evento.nativeEvent.layout.width;
    setLarguraRecebida((anterior) => (anterior === null || nova > anterior ? nova : anterior));
    onLayout?.(evento);
  };

  return (
    <Text
      allowFontScaling={tema.escalonamentoDoSistema}
      maxFontSizeMultiplier={maxEscala}
      {...resto}
      onLayout={aoMedir}
      style={[
        fator === 1
          ? base
          : {
              ...base,
              fontSize: (base.fontSize ?? 0) * fator,
              lineHeight: (base.lineHeight ?? 0) * fator,
              ...(base.letterSpacing ? { letterSpacing: base.letterSpacing * fator } : null),
            },
        { color: typeof valorCor === 'string' ? valorCor : tema.cores.texto },
        alinhar ? { textAlign: alinhar } : null,
        sublinhado ? { textDecorationLine: 'underline' } : null,
        style,
      ]}
    >
      {children}
    </Text>
  );
}
