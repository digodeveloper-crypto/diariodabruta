// Textos da interface: busca em packages/texts na forma de apelido escolhida (DSG-08).
// Nenhum componente escreve texto de interface; todos pedem a chave aqui.
import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react';
import { DEFAULT_NICKNAME, get_text, nickname_label, type Nickname, type TextKey, type TextParams } from '@diariodabruta/texts';

export type Traduzir = (chave: TextKey, params?: TextParams) => string;

interface ValorTextos {
  apelido: Nickname;
  /** O nome do carro como rótulo: "A Bruta", "O Bruto" ou o apelido livre. */
  nome: string;
  t: Traduzir;
}

const ContextoTextos = createContext<ValorTextos | null>(null);

export function TextosProvider({ apelido = DEFAULT_NICKNAME, children }: { apelido?: Nickname; children: ReactNode }) {
  const t = useCallback<Traduzir>((chave, params) => get_text(chave, apelido, params), [apelido]);
  const valor = useMemo(() => ({ apelido, nome: nickname_label(apelido), t }), [apelido, t]);
  return <ContextoTextos.Provider value={valor}>{children}</ContextoTextos.Provider>;
}

export function useTextos(): ValorTextos {
  const valor = useContext(ContextoTextos);
  if (!valor) throw new Error('useTextos fora do TextosProvider.');
  return valor;
}

/** Atalho: só a função de tradução. */
export function useT(): Traduzir {
  return useTextos().t;
}
