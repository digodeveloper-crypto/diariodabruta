// Botões (DESIGN, 7.2): principal, secundário, leve, texto e pequeno.
// Texto do botão é um verbo com o objeto. Desabilitado sempre diz o motivo (7.1); sem motivo, esconde-se.
import { View } from 'react-native';
import { borda, raio, toque } from '../tema/medidas';
import { useTema } from '../tema/provedor';
import { Icone, type NomeIcone } from '../icones/Icone';
import { Carregando } from './Carregando';
import { Texto } from './base/Texto';
import { Toque } from './base/Toque';

export type TipoBotao = 'principal' | 'secundario' | 'leve' | 'texto';

export interface BotaoProps {
  tipo?: TipoBotao;
  texto: string;
  onPress?: () => void;
  icone?: NomeIcone;
  /** Altura 48, largura do conteúdo, texto 16 sp, ícone 20 (7.2, "Pequeno"). */
  pequeno?: boolean;
  /** Pequeno com a largura toda do espaço (dois botões lado a lado, cada um com a metade). */
  larguraTotal?: boolean;
  /** Botão desabilitado: o motivo aparece logo abaixo, em `apoio`. */
  desabilitado?: { motivo: string };
  /** Carregando: o texto vira o gerúndio e o botão não aceita segundo toque. */
  carregando?: { texto: string };
  /** Rótulo para leitor de tela, se for diferente do texto. */
  rotulo?: string;
}

export function Botao({ tipo = 'principal', texto, onPress, icone, pequeno, larguraTotal, desabilitado, carregando, rotulo }: BotaoProps) {
  const { cores, modo } = useTema();
  const principal = tipo === 'principal';
  const textoLink = tipo === 'texto';

  const corTexto = desabilitado
    ? cores.textoSuave
    : principal
      ? cores.textoSobrePrincipal
      : cores.texto;
  const tamanhoIcone = pequeno ? 20 : 26;

  const fundo = (pressionado: boolean): string => {
    if (desabilitado) return cores.superficie;
    if (principal) return pressionado ? cores.principalPressionado : cores.principal;
    if (tipo === 'leve') return pressionado ? cores.pressionado : cores.superficie;
    return pressionado ? cores.pressionado : 'transparent';
  };

  const exibido = carregando ? carregando.texto : texto;
  const ocupado = !!carregando;
  const fio = principal && !desabilitado && modo === 'claro' ? cores.fioPrincipal : null;

  return (
    <View style={{ alignSelf: pequeno && !larguraTotal ? 'flex-start' : 'stretch', gap: 6 }}>
      <Toque
        papel="button"
        rotulo={rotulo ?? exibido}
        raio={raio.r10}
        disabled={!!desabilitado || ocupado}
        accessibilityState={{ disabled: !!desabilitado, busy: ocupado }}
        onPress={onPress}
        style={{ alignSelf: pequeno && !larguraTotal ? 'flex-start' : 'stretch', justifyContent: 'center' }}
      >
        {({ pressionado }) => (
          <View
            style={{
              minHeight: textoLink || pequeno ? toque.botaoPequeno : toque.botao,
              overflow: 'hidden',
              borderRadius: raio.r10,
              backgroundColor: fundo(pressionado),
              borderWidth: desabilitado ? borda.padrao : tipo === 'secundario' ? borda.botao : 0,
              borderStyle: desabilitado ? 'dashed' : 'solid',
              borderColor: desabilitado ? cores.textoSuave : cores.texto,
              paddingVertical: pequeno ? 8 : 10,
              paddingHorizontal: pequeno ? 14 : 18,
              justifyContent: 'center',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              {ocupado ? (
                <Carregando cor={corTexto} />
              ) : desabilitado ? (
                <Icone nome="cadeado" tamanho={tamanhoIcone} cor={corTexto} />
              ) : icone ? (
                <Icone nome={icone} tamanho={tamanhoIcone} cor={corTexto} />
              ) : null}
              <Texto
                estilo={textoLink ? 'item' : 'botao'}
                variacao={pequeno && !textoLink ? { tamanho: 16 } : undefined}
                style={{ color: corTexto, flexShrink: 1 }}
                alinhar="center"
                sublinhado={textoLink && !desabilitado}
              >
                {exibido}
              </Texto>
            </View>
            {fio ? (
              <View
                style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: toque.fioBotao, backgroundColor: fio }}
              />
            ) : null}
          </View>
        )}
      </Toque>
      {desabilitado ? (
        <Texto estilo="apoio" cor="textoSuave">
          {desabilitado.motivo}
        </Texto>
      ) : null}
    </View>
  );
}
