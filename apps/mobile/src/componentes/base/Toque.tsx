// Área tocável: alvo mínimo de 48 × 48 dp (PLT-13), estado pressionado e foco visível (DESIGN, 7.1).
// O foco é um contorno de 3 dp em `texto`, afastado 2 dp, que nunca some.
import { useState, type ReactNode } from 'react';
import { Pressable, View, type AccessibilityRole, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import { borda, toque } from '../../tema/medidas';
import { useTema } from '../../tema/provedor';

export interface EstadoToque {
  pressionado: boolean;
  focado: boolean;
}

export interface ToqueProps extends Omit<PressableProps, 'style' | 'children'> {
  /** Rótulo para leitor de tela. Obrigatório quando o conteúdo não é texto. */
  rotulo?: string;
  papel?: AccessibilityRole;
  /** Raio do contorno de foco; igual ao do componente. */
  raio?: number;
  style?: StyleProp<ViewStyle> | ((estado: EstadoToque) => StyleProp<ViewStyle>);
  children?: ReactNode | ((estado: EstadoToque) => ReactNode);
  /** Alvo menor que 48 dp só com uma borda comum que não deixe dúvida; por padrão vale o mínimo. */
  semMinimo?: boolean;
}

export function Toque({ rotulo, papel = 'button', raio = 0, style, children, semMinimo, disabled, ...resto }: ToqueProps) {
  const { cores } = useTema();
  const [focado, setFocado] = useState(false);
  return (
    <Pressable
      accessibilityRole={papel}
      accessibilityLabel={rotulo}
      accessibilityState={{ disabled: !!disabled, ...resto.accessibilityState }}
      // A web lê os atributos aria-*; o aparelho lê o accessibilityState. Os dois dizem a mesma coisa.
      aria-selected={resto.accessibilityState?.selected}
      aria-checked={resto.accessibilityState?.checked}
      aria-expanded={resto.accessibilityState?.expanded}
      aria-busy={resto.accessibilityState?.busy}
      aria-disabled={disabled ? true : undefined}
      disabled={disabled}
      {...resto}
      onFocus={(e) => {
        setFocado(true);
        resto.onFocus?.(e);
      }}
      onBlur={(e) => {
        setFocado(false);
        resto.onBlur?.(e);
      }}
      style={({ pressed }) => [
        semMinimo ? null : { minHeight: toque.minimo, minWidth: toque.minimo },
        typeof style === 'function' ? style({ pressionado: pressed, focado }) : style,
      ]}
    >
      {({ pressed }) => (
        <>
          {typeof children === 'function' ? children({ pressionado: pressed, focado }) : children}
          {focado ? (
            <View
              pointerEvents="none"
              style={{
                position: 'absolute',
                top: -5,
                left: -5,
                right: -5,
                bottom: -5,
                borderWidth: borda.forte,
                borderColor: cores.texto,
                borderRadius: raio + 5,
              }}
            />
          ) : null}
        </>
      )}
    </Pressable>
  );
}
