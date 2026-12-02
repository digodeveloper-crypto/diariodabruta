// Formatação de números e datas no padrão do Brasil. Sem depender de Intl, que muda de aparelho para aparelho.

/** 84200 vira "84.200". */
export function formatarNumero(valor: number): string {
  const inteiro = Math.round(valor);
  const texto = Math.abs(inteiro).toString();
  const comPontos = texto.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return inteiro < 0 ? `-${comPontos}` : comPontos;
}
