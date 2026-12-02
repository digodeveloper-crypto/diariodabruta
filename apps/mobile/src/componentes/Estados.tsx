// Estados de tela (DESIGN, 7.1 e 7.17): vazio, sem sinal e fila de envio, arquivado e registro herdado, limite do plano.
// Estes componentes usam texto neutro: erro, sem sinal, cota e privacidade nunca falam na voz do carro.
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Carro } from '../carro/Carro';
import { Icone, type NomeIcone } from '../icones/Icone';
import { RastroDivisor } from '../marca/Rastro';
import { borda, raio } from '../tema/medidas';
import { useTema } from '../tema/provedor';
import { Botao } from './Botao';
import { Cartao } from './Lista';
import { Texto } from './base/Texto';

/** Vazio de lista ou bloco: ícone `ok` (quando vazio é bom) ou `info`, uma frase em `textoSuave` e, se houver, a ação. Nunca área em branco. */
export function VazioDeLista({ texto, bom, acao }: { texto: string; bom?: boolean; acao?: { texto: string; onPress?: () => void } }) {
  const { cores } = useTema();
  return (
    <View style={{ gap: 10, paddingVertical: 8, alignItems: 'flex-start' }}>
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
        <Icone nome={bom ? 'ok' : 'info'} tamanho={24} cor={bom ? cores.emDia : cores.textoSuave} />
        <Texto estilo="corpo" cor="textoSuave" style={{ flex: 1 }}>
          {texto}
        </Texto>
      </View>
      {acao ? <Botao tipo="leve" pequeno texto={acao.texto} onPress={acao.onPress} /> : null}
    </View>
  );
}

/** Garagem vazia: carro vazio de 290, rastro cinza embaixo, título e texto centrados. O botão "Cadastrar veículo" vai no rodapé da tela. */
export function GaragemVazia({ titulo, texto }: { titulo: string; texto: string }) {
  const { cores } = useTema();
  return (
    <View style={{ alignItems: 'center', gap: 14, paddingHorizontal: 16 }}>
      <Carro forma="vazio" largura={290} />
      <View style={{ width: 290 }}>
        <RastroDivisor cor={cores.linha} />
      </View>
      <Texto estilo="tituloVazio" alinhar="center">
        {titulo}
      </Texto>
      <Texto estilo="destaque" variacao={{ peso: 400 }} cor="textoSuave" alinhar="center">
        {texto}
      </Texto>
    </View>
  );
}

/** Faixa de estado (sem sinal, arquivado, registro herdado): fundo `superficie`, borda esquerda de 6 em `textoSuave`. */
export function FaixaEstado({ icone, texto, acao }: { icone: NomeIcone; texto: string; acao?: { texto: string; onPress?: () => void } }) {
  const { cores } = useTema();
  return (
    <View
      style={{
        backgroundColor: cores.superficie,
        borderLeftWidth: borda.lembrete,
        borderLeftColor: cores.textoSuave,
        paddingVertical: 10,
        paddingHorizontal: 12,
        gap: 8,
        alignItems: 'flex-start',
      }}
    >
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
        <Icone nome={icone} tamanho={22} cor={cores.texto} />
        <Texto estilo="detalhe" style={{ flex: 1 }}>
          {texto}
        </Texto>
      </View>
      {acao ? <Botao tipo="secundario" pequeno texto={acao.texto} onPress={acao.onPress} /> : null}
    </View>
  );
}

export interface ItemDaFila {
  id: string;
  icone: 'foto' | 'link';
  nome: string;
  estado: string;
}

/** Fila de envio: cartão com cada item (ícone, nome, estado) e a nota de que sai sozinho. */
export function FilaDeEnvio({ titulo, itens, nota }: { titulo: string; itens: ItemDaFila[]; nota: string }) {
  const { cores } = useTema();
  return (
    <Cartao gap={10}>
      <Texto estilo="rotulo" cor="textoSuave" accessibilityRole="header">
        {titulo}
      </Texto>
      {itens.map((item) => (
        <View key={item.id} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
          <Icone nome={item.icone} tamanho={24} cor={cores.texto} />
          <View style={{ flex: 1 }}>
            <Texto estilo="apoio" variacao={{ tamanho: 16, peso: 700 }}>
              {item.nome}
            </Texto>
            <Texto estilo="detalhe" cor="textoSuave">
              {item.estado}
            </Texto>
          </View>
          <Icone nome="fila" tamanho={22} cor={cores.textoSuave} />
        </View>
      ))}
      <Texto estilo="detalhe" cor="textoSuave">
        {nota}
      </Texto>
    </Cartao>
  );
}

/** Limite do plano ou cota esgotada: caixa `superficie` com o motivo e a saída gratuita como botão principal; a oferta, se houver, é secundária. */
export function CaixaLimite({
  motivo,
  saidaGratuita,
  oferta,
}: {
  motivo: string;
  saidaGratuita: { texto: string; onPress?: () => void };
  oferta?: { texto: string; onPress?: () => void };
}) {
  const { cores } = useTema();
  return (
    <View style={{ backgroundColor: cores.superficie, borderRadius: raio.r12, padding: 14, gap: 12 }}>
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
        <Icone nome="info" tamanho={24} cor={cores.texto} />
        <Texto estilo="corpo" style={{ flex: 1 }}>
          {motivo}
        </Texto>
      </View>
      <Botao tipo="principal" texto={saidaGratuita.texto} onPress={saidaGratuita.onPress} />
      {oferta ? <Botao tipo="secundario" texto={oferta.texto} onPress={oferta.onPress} /> : null}
    </View>
  );
}

/** Bloco de conteúdo de uma aba que ainda não tem tela de feature. */
export function TelaProvisoria({ titulo, texto, children }: { titulo: string; texto: string; children?: ReactNode }) {
  return (
    <View style={{ gap: 10, paddingVertical: 24 }}>
      <Texto estilo="tituloVazio" alinhar="center">
        {titulo}
      </Texto>
      <Texto estilo="destaque" variacao={{ peso: 400 }} cor="textoSuave" alinhar="center">
        {texto}
      </Texto>
      {children}
    </View>
  );
}
