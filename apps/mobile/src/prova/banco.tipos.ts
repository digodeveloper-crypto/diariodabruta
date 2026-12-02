// Prova B3b (descartável): o que a tela recebe de quem abre o banco, em qualquer plataforma.
import type { CommonPowerSyncDatabase } from '@powersync/common';

export type BancoAberto = {
  db: CommonPowerSyncDatabase;
  /** Biblioteca do SQLite e onde o arquivo mora, em palavras. */
  motor: string;
  cifrado: boolean;
  /** Onde a chave do banco mora, em palavras. Nunca a chave. */
  ondeMoraAChave: string;
  /** Quem gravou: plataforma e, na web, um número por aba. */
  origem: string;
  tempoChaveMs: number;
  tempoAbrirMs: number;
};

export type AbrirBanco = () => Promise<BancoAberto>;

export function agoraMs(): number {
  return globalThis.performance.now();
}
