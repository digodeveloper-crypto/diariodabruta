// Lançar e câmera (DESIGN, 7.15) e a caixa do campo que falta (7.7).
// Sem atalhos de foto lida, voz nem texto livre: saíram do lançamento (D-086). A câmera só anexa foto.
import { View } from 'react-native';
import { Carro, type PecaAcesa } from '../carro/Carro';
import { Icone } from '../icones/Icone';
import { marca } from '../tema/cores';
import { borda, raio, toque } from '../tema/medidas';
import { useTema } from '../tema/provedor';
import { Botao } from './Botao';
import { Par } from './Layout';
import { Chip } from './Escolhas';
import { Texto } from './base/Texto';
import { Toque } from './base/Toque';

/** Sugestão do "Lançar": carro pequeno com a peça acesa (ou ícone `gota`), título, detalhe e seta. */
export function Sugestao({
  titulo,
  detalhe,
  peca,
  principal,
  criar,
  onPress,
}: {
  titulo: string;
  detalhe?: string;
  peca?: PecaAcesa;
  /** A primeira, mais provável, tem a borda de 3 em `texto`. */
  principal?: boolean;
  /** "Criar item": borda tracejada e ícone `mais`. */
  criar?: boolean;
  onPress?: () => void;
}) {
  const { cores } = useTema();
  return (
    <Toque papel="button" raio={raio.r12} onPress={onPress} rotulo={detalhe ? `${titulo}. ${detalhe}` : titulo}>
      {({ pressionado }) => (
        <View
          style={{
            minHeight: toque.item,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            paddingVertical: 8,
            paddingHorizontal: 12,
            borderWidth: principal ? borda.forte : criar ? borda.botao : borda.padrao,
            borderStyle: criar ? 'dashed' : 'solid',
            borderColor: principal ? cores.texto : criar ? cores.incompleto : cores.linha,
            borderRadius: raio.r12,
            backgroundColor: pressionado ? cores.pressionado : cores.cartao,
          }}
        >
          <View style={{ width: 70, alignItems: 'center', justifyContent: 'center' }}>
            {criar ? (
              <Icone nome="mais" tamanho={28} cor={cores.texto} />
            ) : peca ? (
              <Carro forma="pequeno" peca={peca} largura={70} />
            ) : (
              <Icone nome="gota" tamanho={30} cor={cores.acao} />
            )}
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Texto estilo="destaque">{titulo}</Texto>
            {detalhe ? (
              <Texto estilo="detalhe" cor="textoSuave">
                {detalhe}
              </Texto>
            ) : null}
          </View>
          <Icone nome="avancar" tamanho={24} cor={cores.texto} />
        </View>
      )}
    </Toque>
  );
}

/** Pergunta do que faltou: caixa de borda 3, ícone `conversa` em `acao`, a pergunta e chips de resposta. */
export function PerguntaFaltou({
  pergunta,
  respostas,
  marcada,
  onResponder,
}: {
  pergunta: string;
  respostas: Array<{ id: string; texto: string }>;
  marcada?: string;
  onResponder?: (id: string) => void;
}) {
  const { cores } = useTema();
  return (
    <View style={{ borderWidth: borda.forte, borderColor: cores.texto, borderRadius: raio.r12, padding: 12, gap: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
        <Icone nome="conversa" tamanho={24} cor={cores.acao} />
        <Texto estilo="item" style={{ flex: 1 }}>
          {pergunta}
        </Texto>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {respostas.map((r) => (
          <Chip key={r.id} texto={r.texto} marcado={r.id === marcada} onPress={() => onResponder?.(r.id)} />
        ))}
      </View>
    </View>
  );
}

/** Moldura da câmera: fundo `grafite`, quatro cantos de `laranja`, dicas em `branco` e o disparo. Só desenho. */
export function MolduraCamera({
  dica,
  aviso,
  rotuloDisparo,
  onDisparar,
}: {
  dica: string;
  aviso: string;
  rotuloDisparo: string;
  onDisparar?: () => void;
}) {
  const canto = (estilo: object) => (
    <View aria-hidden style={[{ position: 'absolute', width: 34, height: 34, borderColor: marca.laranja }, estilo]} />
  );
  return (
    <View style={{ backgroundColor: marca.grafite, alignItems: 'center', gap: 20, paddingVertical: 24, paddingHorizontal: 16 }}>
      <View style={{ width: 250, height: 250 }}>
        {canto({ top: 0, left: 0, borderTopWidth: 5, borderLeftWidth: 5 })}
        {canto({ top: 0, right: 0, borderTopWidth: 5, borderRightWidth: 5 })}
        {canto({ bottom: 0, left: 0, borderBottomWidth: 5, borderLeftWidth: 5 })}
        {canto({ bottom: 0, right: 0, borderBottomWidth: 5, borderRightWidth: 5 })}
      </View>
      <Texto estilo="item" variacao={{ peso: 600 }} alinhar="center" style={{ color: marca.branco }}>
        {dica}
      </Texto>
      <Texto estilo="detalhe" alinhar="center" style={{ color: marca.branco }}>
        {aviso}
      </Texto>
      <Toque papel="button" raio={42} rotulo={rotuloDisparo} onPress={onDisparar}>
        <View
          style={{
            width: toque.disparo,
            height: toque.disparo,
            borderRadius: toque.disparo / 2,
            borderWidth: 5,
            borderColor: marca.branco,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: marca.laranja }} />
        </View>
      </Toque>
    </View>
  );
}

/**
 * Caixa do campo que falta (ficha de fluido): borda tracejada de 3 em `faltaBorda`, título "Marca · faltando",
 * a pergunta, a ajuda, o campo e os botões "Não sei" e, só se a tela pedir, um segundo botão (sem texto padrão).
 */
export function CaixaCampoQueFalta({
  titulo,
  pergunta,
  ajuda,
  campo,
  textoNaoSei,
  onNaoSei,
  segundoBotao,
  notaNaoSei,
}: {
  titulo: string;
  pergunta: string;
  ajuda: string;
  campo: React.ReactNode;
  textoNaoSei: string;
  onNaoSei?: () => void;
  segundoBotao?: { texto: string; onPress?: () => void };
  notaNaoSei?: string;
}) {
  const { cores } = useTema();
  const naoSei = <Botao tipo="secundario" pequeno larguraTotal texto={textoNaoSei} onPress={onNaoSei} />;
  return (
    <View
      style={{
        padding: 12,
        gap: 10,
        borderWidth: borda.forte,
        borderStyle: 'dashed',
        borderColor: cores.faltaBorda,
        borderRadius: raio.r12,
        backgroundColor: cores.falta,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Icone nome="e-incompleto" tamanho={18} cor={cores.faltaBorda} />
        <Texto estilo="rotuloCampo" variacao={{ peso: 800 }} style={{ color: cores.faltaBorda, flex: 1 }}>
          {titulo}
        </Texto>
      </View>
      <Texto estilo="pergunta">{pergunta}</Texto>
      <Texto estilo="apoio" cor="textoSuave">
        {ajuda}
      </Texto>
      {campo}
      {segundoBotao ? (
        <Par
          esquerda={naoSei}
          direita={<Botao tipo="secundario" pequeno larguraTotal texto={segundoBotao.texto} onPress={segundoBotao.onPress} />}
        />
      ) : (
        naoSei
      )}
      {notaNaoSei ? (
        <Texto estilo="detalhe" cor="textoSuave">
          {notaNaoSei}
        </Texto>
      ) : null}
    </View>
  );
}
