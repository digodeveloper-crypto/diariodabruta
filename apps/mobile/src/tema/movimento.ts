// "Reduzir movimento" do sistema (DESIGN, 7.1 e 12): toda animação do app some quando está ligado.
import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

export function useReduzirMovimento(): boolean {
  const [reduzir, setReduzir] = useState(false);
  useEffect(() => {
    let vivo = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((valor) => vivo && setReduzir(valor))
      .catch(() => undefined);
    const assinatura = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduzir);
    return () => {
      vivo = false;
      assinatura.remove();
    };
  }, []);
  return reduzir;
}
