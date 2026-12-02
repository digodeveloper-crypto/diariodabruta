// Medida de texto sem tela: a largura de uma palavra, na Archivo, para o texto nunca quebrar no meio de uma palavra
// (DESIGN 9.2: o texto quebra entre palavras; só reticências em casos marcados). Usa a largura de cada letra da
// instância (tabela gerada dos arquivos de fonte) e não considera o espaçamento entre pares de letras (kerning),
// que é pequeno. Letra fora da tabela conta como 0,6 em.
import { CODIGOS_MEDIDOS, LARGURAS } from './larguras';

const INDICE = new Map<number, number>(CODIGOS_MEDIDOS.map((codigo, i) => [codigo, i]));
const LARGURA_PADRAO = 600;

function largura_da_letra(tabela: readonly number[], codigo: number): number {
  // Algarismos de mesma largura (tabular-nums): todos medem como o mais largo.
  if (codigo >= 48 && codigo <= 57) {
    let maior = 0;
    for (let c = 48; c <= 57; c++) maior = Math.max(maior, tabela[INDICE.get(c)!] ?? 0);
    return maior || LARGURA_PADRAO;
  }
  const indice = INDICE.get(codigo);
  const valor = indice === undefined ? 0 : (tabela[indice] ?? 0);
  return valor > 0 ? valor : LARGURA_PADRAO;
}

/** Largura em dp de um trecho sem quebra de linha. `espacamento` é o espaço entre letras, em dp. */
export function larguraDoTexto(texto: string, familia: string, tamanho: number, espacamento = 0): number {
  const tabela = LARGURAS[familia];
  if (!tabela) return texto.length * tamanho * 0.58;
  let total = 0;
  for (const letra of texto) total += (largura_da_letra(tabela, letra.codePointAt(0) ?? 0) / 1000) * tamanho + espacamento;
  return total;
}

/** A palavra mais larga do texto, em dp. Palavras são separadas por espaço. */
export function larguraDaMaiorPalavra(texto: string, familia: string, tamanho: number, espacamento = 0): number {
  let maior = 0;
  for (const palavra of texto.split(/\s+/)) {
    if (palavra) maior = Math.max(maior, larguraDoTexto(palavra, familia, tamanho, espacamento));
  }
  return maior;
}

/**
 * Quantas linhas o texto ocupa na largura dada, quebrando só entre palavras. Palavra mais larga que a linha
 * ocupa quantas linhas precisar (é o caso que o app evita encolhendo a letra ou trocando o desenho).
 */
export function linhasEstimadas(texto: string, familia: string, tamanho: number, larguraDisponivel: number, espacamento = 0): number {
  const espaco = larguraDoTexto(' ', familia, tamanho, espacamento);
  let linhas = 1;
  let usado = 0;
  for (const palavra of texto.split(/\s+/)) {
    if (!palavra) continue;
    const largura = larguraDoTexto(palavra, familia, tamanho, espacamento);
    if (largura > larguraDisponivel) {
      // Palavra que não cabe: começa linha nova, e ocupa as linhas que precisar.
      if (usado > 0) linhas += 1;
      linhas += Math.ceil(largura / larguraDisponivel) - 1;
      usado = largura % larguraDisponivel;
      continue;
    }
    if (usado === 0) usado = largura;
    else if (usado + espaco + largura <= larguraDisponivel) usado += espaco + largura;
    else {
      linhas += 1;
      usado = largura;
    }
  }
  return linhas;
}

/**
 * O fator (de 0 a 1) que a letra precisa para a palavra mais larga caber na largura. 1 quando já cabe. Não passa do
 * piso: o tamanho final nunca fica abaixo de `pisoSp` (DESIGN 3.2, regra 1: nada abaixo de 12 sp).
 */
export function fatorParaCaber(larguraDaPalavra: number, larguraDisponivel: number, tamanhoEfetivo: number, pisoSp = 12): number {
  if (larguraDaPalavra <= larguraDisponivel + 0.5 || larguraDisponivel <= 0) return 1;
  const fator = (larguraDisponivel / larguraDaPalavra) * 0.99;
  const piso = tamanhoEfetivo > pisoSp ? pisoSp / tamanhoEfetivo : 1;
  return Math.max(fator, piso);
}
