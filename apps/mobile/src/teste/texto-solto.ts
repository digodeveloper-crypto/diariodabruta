// Varredura de texto solto no código (PLT-12, DESIGN seção 12): todo texto de interface mora em packages/texts.
// Com a API do TypeScript, acha texto escrito direto na interface: texto dentro do JSX, literal com letras
// numa propriedade que leva texto (label, título, rótulo para leitor de tela...) ou entre chaves no JSX.
import ts from 'typescript';

/** Propriedades que levam texto que a pessoa lê ou que o leitor de tela fala. */
export const PROPRIEDADES_DE_TEXTO = new Set([
  'accessibilityLabel',
  'accessibilityHint',
  'aria-label',
  'placeholder',
  'alt',
  'title',
  'texto',
  'titulo',
  'sobretitulo',
  'rotulo',
  'rotuloFicha',
  'rotuloDisparo',
  'detalhe',
  'frase',
  'faixa',
  'assinatura',
  'motivo',
  'pergunta',
  'ajuda',
  'nota',
  'unidade',
  'resumo',
  'palavra',
  'palavraDoEstado',
  'dica',
  'aviso',
  'erro',
  'local',
  'origem',
  'fusivel',
  'valor',
  'apelido',
  'componente',
  'item',
  'ficha',
  'contagem',
  'preco',
  'explicacao',
  'gratis',
  'ocultos',
  'quemMarcou',
  'efeito',
  'textoFicha',
  'textoNaoSei',
  'textoBotao',
  'notaNaoSei',
  'km',
]);

const LETRAS = /[A-Za-zÀ-ÿ]/;

export interface TextoSolto {
  linha: number;
  texto: string;
  onde: string;
}

/** Cor (#16181b, rgba(...)) tem letras mas não é texto. */
const COR = /^(#[0-9a-f]{3,8}|rgba?\([^)]*\))$/i;

function comLetras(texto: string): boolean {
  return LETRAS.test(texto) && !COR.test(texto.trim());
}

/** Procura texto solto no código-fonte de um arquivo `.ts` ou `.tsx`. */
export function achar_texto_solto(nomeDoArquivo: string, codigo: string): TextoSolto[] {
  const fonte = ts.createSourceFile(nomeDoArquivo, codigo, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const achados: TextoSolto[] = [];
  const registra = (no: ts.Node, texto: string, onde: string) => {
    const { line } = fonte.getLineAndCharacterOfPosition(no.getStart(fonte));
    achados.push({ linha: line + 1, texto: texto.trim().replace(/\s+/g, ' ').slice(0, 60), onde });
  };

  /** Literal com letras, ou modelo (crase) cujo trecho fixo tem letras. Variáveis e pontuação passam. */
  const textoDe = (expressao: ts.Expression): string | null => {
    if (ts.isStringLiteral(expressao) || ts.isNoSubstitutionTemplateLiteral(expressao)) {
      return comLetras(expressao.text) ? expressao.text : null;
    }
    if (ts.isTemplateExpression(expressao)) {
      const partes = [expressao.head.text, ...expressao.templateSpans.map((s) => s.literal.text)];
      const fixo = partes.join('');
      return comLetras(fixo) ? fixo : null;
    }
    if (ts.isConditionalExpression(expressao)) return textoDe(expressao.whenTrue) ?? textoDe(expressao.whenFalse);
    return null;
  };

  const visita = (no: ts.Node) => {
    if (ts.isJsxText(no) && no.text.trim() !== '') registra(no, no.text, 'texto dentro do JSX');
    if (ts.isJsxExpression(no) && no.expression && no.parent && !ts.isJsxAttribute(no.parent)) {
      const texto = textoDe(no.expression);
      if (texto !== null) registra(no, texto, 'literal entre chaves no JSX');
    }
    if (ts.isJsxAttribute(no) && no.initializer) {
      const nome = ts.isIdentifier(no.name) ? no.name.text : no.name.getText(fonte);
      if (PROPRIEDADES_DE_TEXTO.has(nome)) {
        const inicio = no.initializer;
        const expressao = ts.isStringLiteral(inicio) ? inicio : ts.isJsxExpression(inicio) ? inicio.expression : undefined;
        const texto = expressao ? textoDe(expressao) : null;
        if (texto !== null) registra(no, texto, `propriedade ${nome}`);
      }
    }
    if (ts.isPropertyAssignment(no)) {
      const nome = ts.isIdentifier(no.name) ? no.name.text : ts.isStringLiteral(no.name) ? no.name.text : '';
      if (PROPRIEDADES_DE_TEXTO.has(nome)) {
        const texto = textoDe(no.initializer);
        if (texto !== null) registra(no, texto, `campo ${nome}`);
      }
    }
    ts.forEachChild(no, visita);
  };
  visita(fonte);
  return achados;
}
