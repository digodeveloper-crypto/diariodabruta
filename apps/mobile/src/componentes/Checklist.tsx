// Checklist (DESIGN, 7.16): resumo com o progresso em rastro, bloco, item, item oculto no plano gratuito,
// cartão de calibragem e a oferta do plano. A oferta é neutra (sem a voz do carro) e o preço vem da configuração.
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Icone } from '../icones/Icone';
import { RastroProgresso } from '../marca/Rastro';
import { borda, raio } from '../tema/medidas';
import { useTema } from '../tema/provedor';
import { useT } from '../textos/provedor';
import { Botao } from './Botao';
import { Cartao, TituloSecao } from './Lista';
import { Par, LinhaComAcao } from './Layout';
import { LinhaMarcar } from './Escolhas';
import { FaixaSeguranca } from './Selos';
import { Texto } from './base/Texto';

/** Resumo: progresso em rastro de 150 dp, "7 itens · 2 marcados" e a frase do carro. */
export function ResumoChecklist({ total, marcados, resumo, frase }: { total: number; marcados: number; resumo: string; frase: string }) {
  const t = useT();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
      <RastroProgresso total={total} feitos={marcados} rotulo={t('a11y.progresso', { marcados, total })} />
      <View style={{ flex: 1, minWidth: 160, gap: 2 }}>
        <Texto estilo="item">{resumo}</Texto>
        <Texto estilo="apoio" cor="textoSuave">
          {frase}
        </Texto>
      </View>
    </View>
  );
}

/** Bloco: borda de cima de 3 em `texto`, título com o número num quadrado de 26 e a contagem à direita. */
export function BlocoChecklist({ numero, titulo, contagem, children }: { numero: number; titulo: string; contagem: string; children: ReactNode }) {
  const { cores } = useTema();
  return (
    <View style={{ borderTopWidth: borda.forte, borderTopColor: cores.texto, paddingTop: 8 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingBottom: 4 }}>
        <View style={{ width: 26, height: 26, borderRadius: raio.r6, backgroundColor: cores.texto, alignItems: 'center', justifyContent: 'center' }} aria-hidden>
          <Texto estilo="botao" variacao={{ tamanho: 15, peso: 800 }} style={{ color: cores.fundo }}>
            {numero}
          </Texto>
        </View>
        <Texto estilo="destaque" variacao={{ peso: 800, largura: 112 }} accessibilityRole="header" style={{ flex: 1 }}>
          {titulo}
        </Texto>
        <Texto estilo="detalhe" variacao={{ peso: 700 }} cor="textoSuave">
          {contagem}
        </Texto>
      </View>
      {children}
    </View>
  );
}

/**
 * Item do checklist: linha de marcar de 56 dp; faixa "Segurança" em cima do texto quando for; embaixo, quem marcou
 * ou "Ninguém marcou ainda". Item de lacuna leva o botão pequeno "Informar".
 */
export function ItemChecklist({
  texto,
  marcado,
  seguranca,
  quemMarcou,
  lacuna,
  onMarcar,
  onInformar,
}: {
  texto: string;
  marcado: boolean;
  seguranca?: boolean;
  /** "Marcado por Bia" ou "Ninguém marcou ainda". */
  quemMarcou: string;
  lacuna?: boolean;
  onMarcar?: () => void;
  onInformar?: () => void;
}) {
  const t = useT();
  return (
    <LinhaMarcar
      variante="checklist"
      texto={texto}
      marcada={marcado}
      onPress={onMarcar}
      detalhe={
        <View style={{ gap: 4, alignItems: 'flex-start' }}>
          {seguranca ? <FaixaSeguranca /> : null}
          <Texto estilo="detalhe" variacao={{ peso: 700 }} cor="textoSuave">
            {quemMarcou}
          </Texto>
        </View>
      }
      extra={
        lacuna ? (
          <View style={{ paddingLeft: 42, paddingBottom: 8 }}>
            <Botao tipo="secundario" pequeno texto={t('comum.informar')} onPress={onInformar} rotulo={`${t('comum.informar')}: ${texto}`} />
          </View>
        ) : undefined
      }
    />
  );
}

/** Contagem com cadeado dos itens que o plano gratuito oculta: "2 itens com detalhe no plano pago". */
export function ItensOcultos({ texto }: { texto: string }) {
  const { cores } = useTema();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 8 }}>
      <Icone nome="cadeado" tamanho={16} cor={cores.textoSuave} />
      <Texto estilo="detalhe" variacao={{ peso: 700 }} cor="textoSuave" style={{ flex: 1 }}>
        {texto}
      </Texto>
    </View>
  );
}

/** Cartão de calibragem: título de seção, texto e o botão pequeno "Abrir o cartão". */
export function CartaoCalibragem({ titulo, texto, textoBotao, onAbrir }: { titulo: string; texto: string; textoBotao: string; onAbrir?: () => void }) {
  return (
    <Cartao gap={10}>
      <TituloSecao texto={titulo} icone="documento" />
      <Texto estilo="corpo">{texto}</Texto>
      <Botao tipo="secundario" pequeno texto={textoBotao} onPress={onAbrir} />
    </Cartao>
  );
}

export interface QuadroDePlano {
  id: string;
  rotulo: string;
  /** O preço já formatado, vindo da configuração (`price_annual_cents`, `price_monthly_cents`). */
  preco: string;
  explicacao: string;
}

/**
 * Oferta do plano: título, contagem oculta com cadeado, dois quadros lado a lado, o que libera, o que continua
 * grátis, e os dois botões de saída sempre visíveis (a oferta rola por dentro, os botões ficam presos).
 */
export function OfertaPlano({
  titulo,
  ocultos,
  planos,
  libera,
  gratis,
  principal,
  secundario,
}: {
  titulo: string;
  ocultos: string;
  planos: [QuadroDePlano, QuadroDePlano];
  libera: string[];
  gratis: string;
  principal: { texto: string; onPress?: () => void };
  secundario: { texto: string; onPress?: () => void };
}) {
  const { cores } = useTema();
  const quadro = (q: QuadroDePlano) => (
    <View key={q.id} style={{ borderWidth: borda.padrao, borderColor: cores.linha, borderRadius: raio.r10, padding: 10, gap: 4 }}>
      <Texto estilo="rotulo" variacao={{ peso: 800 }}>
        {q.rotulo}
      </Texto>
      <Texto estilo="destaque" variacao={{ tamanho: 18 }}>
        {q.preco}
      </Texto>
      <Texto estilo="detalhe" cor="textoSuave">
        {q.explicacao}
      </Texto>
    </View>
  );
  return (
    <View style={{ gap: 12 }}>
      <Texto estilo="tituloFolha" accessibilityRole="header">
        {titulo}
      </Texto>
      <ItensOcultos texto={ocultos} />
      <Par esquerda={quadro(planos[0])} direita={quadro(planos[1])} espaco={10} />
      <View style={{ gap: 6 }}>
        {libera.map((linha) => (
          <View key={linha} style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start' }}>
            <Icone nome="check" tamanho={22} cor={cores.emDia} />
            <Texto estilo="corpo" style={{ flex: 1 }}>
              {linha}
            </Texto>
          </View>
        ))}
      </View>
      <Texto estilo="item" variacao={{ peso: 600 }}>
        {gratis}
      </Texto>
      <View style={{ gap: 8 }}>
        <Botao tipo="principal" texto={principal.texto} onPress={principal.onPress} />
        <Botao tipo="secundario" texto={secundario.texto} onPress={secundario.onPress} />
      </View>
    </View>
  );
}

export { LinhaComAcao };
