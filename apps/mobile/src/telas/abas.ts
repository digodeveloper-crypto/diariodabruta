// A ordem das cinco posições da barra e a rota de cada uma (DESIGN, 7.3 e 8.1; D-052).
import type { NomeIcone } from '../icones/desenhos';

export interface RotaDaAba {
  /** Nome do arquivo em src/app/(abas)/. */
  rota: 'index' | 'historico' | 'lancar' | 'viagens' | 'conta';
  /** Endereço da aba. */
  href: '/' | '/historico' | '/lancar' | '/viagens' | '/conta';
  /** Parte final da chave `nav.aba.<id>` em packages/texts. */
  id: 'carro' | 'historico' | 'lancar' | 'viagens' | 'conta';
  icone: NomeIcone;
  /** A do meio é o botão Lançar, elevado acima da barra. */
  lancar?: boolean;
}

export const ROTAS_DAS_ABAS: readonly RotaDaAba[] = [
  { rota: 'index', href: '/', id: 'carro', icone: 'carro' },
  { rota: 'historico', href: '/historico', id: 'historico', icone: 'linhaTempo' },
  { rota: 'lancar', href: '/lancar', id: 'lancar', icone: 'lancar', lancar: true },
  { rota: 'viagens', href: '/viagens', id: 'viagens', icone: 'bandeira' },
  { rota: 'conta', href: '/conta', id: 'conta', icone: 'usuario' },
];
