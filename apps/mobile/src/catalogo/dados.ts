// Dados de exemplo do catálogo. Os textos ficam em packages/texts (área `catalogo`); aqui só a forma.
import type { EtiquetaUpgrade, Pino } from '../componentes/Palco';
import type { Traduzir } from '../textos/provedor';
import { GEOMETRIA_DOS_PINOS } from '../componentes/Palco';

/** Os sete pinos do protótipo, com os estados do DESIGN (6.2). */
export function pinosDeExemplo(t: Traduzir): Pino[] {
  const base = new Map(GEOMETRIA_DOS_PINOS.map((g) => [g.id, g]));
  const monta = (id: string, nome: string, estado: Pino['estado'], textoEstado: string, icone?: Pino['icone']): Pino => {
    const g = base.get(id);
    if (!g) throw new Error(`Pino sem geometria: ${id}`);
    return { ...g, nome, estado, textoEstado, icone };
  };
  return [
    monta('traseira', t('catalogo.pino.traseira'), 'informacao', t('catalogo.pino.traseira.estado'), 'tomada'),
    monta('admissao', t('catalogo.pino.admissao'), 'vencido', t('catalogo.pino.admissao.estado')),
    monta('motor', t('catalogo.pino.motor'), 'venceEmBreve', t('catalogo.pino.motor.estado')),
    monta('diferencial', t('catalogo.pino.diferencial'), 'informacao', t('catalogo.pino.diferencial.estado'), 'calendario'),
    monta('transferencia', t('catalogo.pino.transferencia'), 'semRegistro', t('catalogo.pino.transferencia.estado')),
    monta('suspensao', t('catalogo.pino.suspensao'), 'informacao', t('catalogo.pino.suspensao.estado'), 'lift'),
    monta('rodas', t('catalogo.pino.rodas'), 'informacao', t('catalogo.pino.rodas.estado'), 'pneu'),
  ];
}

/** As cinco etiquetas de upgrade da ficha do carro (6.3). */
export function etiquetasDeExemplo(t: Traduzir): EtiquetaUpgrade[] {
  return [
    { id: 'tomada', texto: t('catalogo.upgrade.tomada'), icone: 'tomada', linha: 'cima', esquerda: 0, largura: 138, ponto: [152, 106], tocavel: true },
    { id: 'snorkel', texto: t('catalogo.upgrade.snorkel'), icone: 'raio', linha: 'cima', esquerda: 146, largura: 96, ponto: [262, 26] },
    { id: 'guincho', texto: t('catalogo.upgrade.guincho'), icone: 'guincho', linha: 'cima', esquerda: 250, largura: 94, ponto: [394, 133] },
    { id: 'lift', texto: t('catalogo.upgrade.lift'), icone: 'lift', linha: 'baixo', esquerda: 0, largura: 150, ponto: [50, 136] },
    { id: 'pneus', texto: t('catalogo.upgrade.pneus'), icone: 'hodometro', linha: 'baixo', esquerda: 168, largura: 176, ponto: [300, 194] },
  ];
}
