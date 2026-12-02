// Escolhas (DESIGN, 7.8): chip, filtro, caixa e linha de marcar, opção com rádio, chave e terreno.
// Toda escolha diz ao leitor de tela se está marcada (7.8).
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { Icone, type NomeIcone } from '../icones/Icone';
import { borda, margem, raio, toque } from '../tema/medidas';
import { useTema } from '../tema/provedor';
import { Texto } from './base/Texto';
import { Toque } from './base/Toque';

/** Chip: pílula de 48 dp. Marcado: fundo `texto`, texto `fundo`. */
export function Chip({
  texto,
  marcado,
  onPress,
  icone,
  grade,
}: {
  texto: string;
  marcado?: boolean;
  onPress?: () => void;
  icone?: NomeIcone;
  /** Nas grades de chips o texto é de 16 sp, no lugar de 15. */
  grade?: boolean;
}) {
  const { cores } = useTema();
  return (
    <Toque papel="radio" raio={raio.pilula} onPress={onPress} accessibilityState={{ checked: !!marcado, selected: !!marcado }} style={{ alignSelf: 'flex-start' }}>
      {({ pressionado }) => (
        <View
          style={{
            minHeight: toque.chip,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            paddingVertical: 6,
            paddingHorizontal: 14,
            borderWidth: borda.padrao,
            borderColor: cores.texto,
            borderRadius: raio.pilula,
            backgroundColor: marcado ? cores.texto : pressionado ? cores.pressionado : 'transparent',
          }}
        >
          {icone ? <Icone nome={icone} tamanho={20} cor={marcado ? cores.fundo : cores.texto} /> : null}
          <Texto estilo="apoio" variacao={{ tamanho: grade ? 16 : 15, peso: 700 }} style={{ color: marcado ? cores.fundo : cores.texto }}>
            {texto}
          </Texto>
        </View>
      )}
    </Toque>
  );
}

export interface OpcaoFiltro {
  id: string;
  texto: string;
}

/** Filtro do histórico: chips numa linha que rola na horizontal, sem barra, margem de 16 nas pontas. Só um marcado. */
export function Filtro({ opcoes, marcado, onMarcar }: { opcoes: OpcaoFiltro[]; marcado: string; onMarcar: (id: string) => void }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: margem.lateral, gap: margem.entreChips }}
      accessibilityRole="radiogroup"
    >
      {opcoes.map((opcao) => (
        <Chip key={opcao.id} texto={opcao.texto} marcado={opcao.id === marcado} onPress={() => onMarcar(opcao.id)} />
      ))}
    </ScrollView>
  );
}

/** Caixa de marcar: 30 × 30, borda de 2,5, raio 6, marca de 22. */
export function CaixaMarcar({ marcada }: { marcada: boolean }) {
  const { cores } = useTema();
  return (
    <View
      aria-hidden
      style={{
        width: 30,
        height: 30,
        borderWidth: borda.botao,
        borderColor: cores.texto,
        borderRadius: raio.r6,
        backgroundColor: marcada ? cores.texto : 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {marcada ? <Icone nome="check" tamanho={22} cor={cores.fundo} /> : null}
    </View>
  );
}

/**
 * Linha de marcar: a linha inteira é o alvo. Marcada, o texto é riscado em `textoSuave` no checklist
 * e fica em 800 na lista de upgrades.
 */
export function LinhaMarcar({
  texto,
  marcada,
  onPress,
  variante = 'padrao',
  detalhe,
  semDivisor,
  extra,
}: {
  texto: string;
  marcada: boolean;
  onPress?: () => void;
  variante?: 'padrao' | 'checklist' | 'upgrade';
  /** Segunda linha: quem marcou, por exemplo. */
  detalhe?: ReactNode;
  semDivisor?: boolean;
  /** Algo abaixo do texto, como o botão "Informar". */
  extra?: ReactNode;
}) {
  const { cores } = useTema();
  const checklist = variante === 'checklist';
  return (
    <View style={extra ? { borderBottomWidth: semDivisor ? 0 : borda.fina, borderBottomColor: cores.linha } : undefined}>
      <Toque papel="checkbox" onPress={onPress} accessibilityState={{ checked: marcada }}>
        {({ pressionado }) => (
          <View
            style={{
              minHeight: checklist ? 56 : 52,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              paddingVertical: 8,
              // Sem botão embaixo, o divisor é a borda do próprio alvo: dois alvos vizinhos se tocam nele.
              borderBottomWidth: semDivisor || extra ? 0 : borda.fina,
              borderBottomColor: cores.linha,
              backgroundColor: pressionado ? cores.pressionado : 'transparent',
            }}
          >
            <CaixaMarcar marcada={marcada} />
            <View style={{ flex: 1, gap: 4 }}>
              <Texto
                estilo={checklist ? 'corpo' : 'item'}
                variacao={checklist ? { peso: 600 } : variante === 'upgrade' && marcada ? { peso: 800 } : undefined}
                cor={checklist && marcada ? 'textoSuave' : 'texto'}
                style={checklist && marcada ? { textDecorationLine: 'line-through' } : undefined}
              >
                {texto}
              </Texto>
              {detalhe}
            </View>
          </View>
        )}
      </Toque>
      {extra}
    </View>
  );
}

/** Opção com rádio (apelido): borda de 3 e faixa de `rastro` à esquerda quando marcada. */
export function OpcaoRadio({
  titulo,
  exemplo,
  marcada,
  onPress,
}: {
  titulo: string;
  exemplo: string;
  marcada: boolean;
  onPress?: () => void;
}) {
  const { cores } = useTema();
  return (
    <Toque papel="radio" raio={raio.r12} onPress={onPress} accessibilityState={{ checked: marcada, selected: marcada }}>
      {({ pressionado }) => (
        <View
          style={{
            minHeight: toque.opcao,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            paddingVertical: 10,
            paddingHorizontal: 12,
            borderWidth: marcada ? borda.forte : borda.padrao,
            borderColor: marcada ? cores.texto : cores.linha,
            borderRadius: raio.r12,
            overflow: 'hidden',
            backgroundColor: pressionado ? cores.pressionado : 'transparent',
          }}
        >
          {marcada ? (
            <View style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 6, backgroundColor: cores.rastro }} />
          ) : null}
          <View
            aria-hidden
            style={{
              width: 26,
              height: 26,
              borderRadius: 13,
              borderWidth: borda.botao,
              borderColor: cores.texto,
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: marcada ? 6 : 0,
            }}
          >
            {marcada ? <View style={{ width: 13, height: 13, borderRadius: 7, backgroundColor: cores.texto }} /> : null}
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Texto estilo="destaque">{titulo}</Texto>
            <Texto estilo="apoio" cor="textoSuave">
              {exemplo}
            </Texto>
          </View>
        </View>
      )}
    </Toque>
  );
}

/** Chave (liga e desliga): a segunda linha diz o efeito de cada posição. */
export function Chave({
  texto,
  efeito,
  ligada,
  onChange,
}: {
  texto: string;
  /** O efeito da posição atual ("Desligado: as notas fiscais ficam com você"). */
  efeito: string;
  ligada: boolean;
  onChange?: (ligada: boolean) => void;
}) {
  const { cores } = useTema();
  return (
    <Toque papel="switch" onPress={() => onChange?.(!ligada)} accessibilityState={{ checked: ligada }}>
      {({ pressionado }) => (
        <View
          style={{
            minHeight: toque.item,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            backgroundColor: pressionado ? cores.pressionado : 'transparent',
          }}
        >
          <View style={{ flex: 1, gap: 2 }}>
            <Texto estilo="item">{texto}</Texto>
            <Texto estilo="detalhe" cor="textoSuave">
              {efeito}
            </Texto>
          </View>
          <View
            aria-hidden
            style={{
              width: 56,
              height: 32,
              borderRadius: raio.r16,
              borderWidth: borda.botao,
              borderColor: cores.texto,
              backgroundColor: ligada ? cores.texto : cores.fundo,
              justifyContent: 'center',
              paddingHorizontal: 3,
            }}
          >
            <View
              style={{
                width: 21,
                height: 21,
                borderRadius: 11,
                backgroundColor: ligada ? cores.fundo : cores.textoSuave,
                alignSelf: ligada ? 'flex-end' : 'flex-start',
              }}
            />
          </View>
        </View>
      )}
    </Toque>
  );
}

/** Terreno: 76 dp, ícone de 28 sobre o texto. Marcado: fundo e borda `texto`. */
export function Terreno({
  texto,
  icone,
  marcado,
  onPress,
}: {
  texto: string;
  icone: NomeIcone;
  marcado?: boolean;
  onPress?: () => void;
}) {
  const { cores } = useTema();
  return (
    <Toque papel="checkbox" raio={raio.r12} onPress={onPress} accessibilityState={{ checked: !!marcado }} style={{ flex: 1 }}>
      {({ pressionado }) => (
        <View
          style={{
            minHeight: toque.terreno,
            alignItems: 'center',
            justifyContent: 'center',
            gap: 4,
            padding: 8,
            borderWidth: borda.padrao,
            borderColor: marcado ? cores.texto : cores.linha,
            borderRadius: raio.r12,
            backgroundColor: marcado ? cores.texto : pressionado ? cores.pressionado : 'transparent',
          }}
        >
          <Icone nome={icone} tamanho={28} cor={marcado ? cores.fundo : cores.texto} />
          <Texto estilo="apoio" variacao={{ peso: 700 }} style={{ color: marcado ? cores.fundo : cores.texto }} alinhar="center">
            {texto}
          </Texto>
        </View>
      )}
    </Toque>
  );
}
