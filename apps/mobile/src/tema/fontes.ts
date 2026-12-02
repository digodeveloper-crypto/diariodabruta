// Arquivos da Archivo, um por combinação de peso e largura (DESIGN, 3.1). Gerados por scripts/gerar-fontes.py.
import { familia } from './tipografia';

export const ARQUIVOS_DE_FONTE: Record<string, number> = {
  [familia(400, 100)]: require('../../assets/fontes/Archivo-400-100.ttf'),
  [familia(500, 100)]: require('../../assets/fontes/Archivo-500-100.ttf'),
  [familia(600, 100)]: require('../../assets/fontes/Archivo-600-100.ttf'),
  [familia(700, 100)]: require('../../assets/fontes/Archivo-700-100.ttf'),
  [familia(800, 100)]: require('../../assets/fontes/Archivo-800-100.ttf'),
  [familia(800, 112)]: require('../../assets/fontes/Archivo-800-112.ttf'),
  [familia(800, 125)]: require('../../assets/fontes/Archivo-800-125.ttf'),
  [familia(700, 75)]: require('../../assets/fontes/Archivo-700-75.ttf'),
  [familia(800, 75)]: require('../../assets/fontes/Archivo-800-75.ttf'),
};
