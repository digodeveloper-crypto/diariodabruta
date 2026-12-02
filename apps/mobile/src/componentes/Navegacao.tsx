// Navegação (DESIGN, 7.3 a 7.6): barra de abas com o Lançar, topo da tela inicial, cabeçalho interno e
// rodapé de ação, mais a tela interna que junta os três e aplica a regra de fonte grande do rodapé (9.2, regra 6).
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icone, type NomeIcone } from '../icones/Icone';
import { Pneu } from '../marca/Pneu';
import { ESCALA_GRANDE } from '../tema/escala-fonte';
import { borda, raio, sombras, toque } from '../tema/medidas';
import { fatorParaCaber, larguraDaMaiorPalavra, larguraDoTexto, linhasEstimadas } from '../tema/medida-texto';
import { useTema } from '../tema/provedor';
import { apoio, marca } from '../tema/cores';
import { useT } from '../textos/provedor';
import { Texto } from './base/Texto';
import { Toque } from './base/Toque';

export interface Aba {
  id: string;
  rotulo: string;
  icone: NomeIcone;
  /** A aba do meio é o botão Lançar, elevado acima da barra. */
  lancar?: boolean;
}

/** Altura do botão Lançar acima da barra (7.3). */
const ELEVACAO_DO_LANCAR = 24;

/**
 * Barra de navegação: cinco posições iguais, o Lançar no centro sobe 24 dp acima da barra. A aba ativa tem
 * o estado "página atual" para o leitor de tela e uma barra de `rastro` de 4 dp no topo. O rótulo cresce até 130%.
 */
export function BarraNavegacao({ abas, ativa, onSelecionar }: { abas: Aba[]; ativa: string; onSelecionar: (id: string) => void }) {
  const { cores, modo, largura, escala, texto: estiloDe } = useTema();
  const insets = useSafeAreaInsets();
  const claro = modo === 'claro';
  // Cada posição tem um quinto da barra e o nome cabe inteiro nela (9.3). Se o nome mais largo não couber, todos os
  // rótulos encolhem juntos, na mesma proporção, para a barra não ter letras de tamanhos diferentes.
  const posicao = largura / abas.length;
  const crescimento = Math.min(escala, ESCALA_GRANDE);
  let fatorDosRotulos = 1;
  for (const aba of abas) {
    const nominal = aba.lancar ? 15 : 14;
    const estilo = estiloDe('detalhe', { tamanho: nominal, peso: 800 });
    const tamanhoNaTela = nominal * crescimento;
    const espaco = aba.lancar ? posicao - 16 - 6 : posicao - 6;
    const palavra = larguraDaMaiorPalavra(aba.rotulo, String(estilo.fontFamily), tamanhoNaTela);
    fatorDosRotulos = Math.min(fatorDosRotulos, fatorParaCaber(palavra, espaco, tamanhoNaTela));
  }
  return (
    // O contêiner é mais alto que a barra para o Lançar caber dentro dele (o Android não entrega toque fora do pai);
    // `box-none` deixa o que está atrás da faixa vazia receber o toque.
    <View pointerEvents="box-none" style={{ height: toque.barra + ELEVACAO_DO_LANCAR + insets.bottom }}>
      <View
        pointerEvents="box-none"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          minHeight: toque.barra + insets.bottom,
          backgroundColor: cores.fundo,
          borderTopWidth: borda.padrao,
          borderTopColor: cores.linha,
          paddingHorizontal: 0,
          paddingBottom: 6 + insets.bottom,
          flexDirection: 'row',
          alignItems: 'stretch',
        }}
      >
        {abas.map((aba) => {
          const marcada = aba.id === ativa;
          if (aba.lancar) {
            return (
              <View key={aba.id} style={{ flex: 1, alignItems: 'stretch', justifyContent: 'flex-end' }}>
                <Toque
                  papel="tab"
                  raio={raio.r18}
                  rotulo={aba.rotulo}
                  accessibilityState={{ selected: marcada }}
                  onPress={() => onSelecionar(aba.id)}
                  // 8 dp de cada lado (o DESIGN 7.3 dá 2): é a distância mínima entre alvos da seção 4.5, e as abas
                  // vizinhas ficam com a largura toda, para o nome caber inteiro.
                  style={{ position: 'absolute', left: 8, right: 8, bottom: 0, height: toque.lancar }}
                >
                  {({ pressionado }) => (
                    <View
                      style={{
                        flex: 1,
                        borderRadius: raio.r18,
                        overflow: 'hidden',
                        backgroundColor: pressionado ? cores.principalPressionado : cores.principal,
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 2,
                        boxShadow: `${sombras.lancar.x}px ${sombras.lancar.y}px ${sombras.lancar.desfoque}px ${cores.sombra}`,
                      }}
                    >
                      <Icone nome="lancar" tamanho={34} cor={cores.textoSobrePrincipal} />
                      <Texto
                        estilo="apoio"
                        variacao={{ tamanho: 15 * fatorDosRotulos, peso: 800 }}
                        maxEscala={ESCALA_GRANDE}
                        larguraDisponivel={posicao - 16 - 6}
                        style={{ color: cores.textoSobrePrincipal }}
                      >
                        {aba.rotulo}
                      </Texto>
                      {claro && cores.fioPrincipal ? (
                        <View
                          style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: toque.fioLancar, backgroundColor: cores.fioPrincipal }}
                        />
                      ) : null}
                    </View>
                  )}
                </Toque>
              </View>
            );
          }
          return (
            <View key={aba.id} style={{ flex: 1, alignItems: 'stretch', justifyContent: 'center' }}>
              {marcada ? (
                <View
                  aria-hidden
                  style={{
                    position: 'absolute',
                    top: -borda.padrao,
                    alignSelf: 'center',
                    width: '56%',
                    height: 4,
                    backgroundColor: cores.rastro,
                    borderBottomLeftRadius: 3,
                    borderBottomRightRadius: 3,
                  }}
                />
              ) : null}
              <Toque
                papel="tab"
                raio={raio.r10}
                rotulo={aba.rotulo}
                accessibilityState={{ selected: marcada }}
                onPress={() => onSelecionar(aba.id)}
                style={{ minHeight: toque.aba, justifyContent: 'center' }}
              >
                {({ pressionado }) => (
                  <View
                    style={{
                      minHeight: toque.aba,
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 2,
                      borderRadius: raio.r10,
                      backgroundColor: pressionado ? cores.pressionado : 'transparent',
                    }}
                  >
                    <Icone nome={aba.icone} tamanho={26} cor={marcada ? cores.texto : cores.textoSuave} />
                    <Texto
                      estilo="detalhe"
                      variacao={{ tamanho: 14 * fatorDosRotulos, peso: marcada ? 800 : 700 }}
                      cor={marcada ? 'texto' : 'textoSuave'}
                      maxEscala={ESCALA_GRANDE}
                      larguraDisponivel={posicao - 6}
                      alinhar="center"
                    >
                      {aba.rotulo}
                    </Texto>
                  </View>
                )}
              </Toque>
            </View>
          );
        })}
      </View>
    </View>
  );
}

/** O círculo grafite com o pneu da marca em `laranja`; no escuro leva o contorno de 1,5 dp em `contornoIcone` (10.4). */
export function PneuNoCirculo({ tamanho, recheio }: { tamanho: number; recheio: number }) {
  const { modo } = useTema();
  return (
    <View
      aria-hidden
      style={{
        width: tamanho,
        height: tamanho,
        borderRadius: tamanho / 2,
        backgroundColor: marca.grafite,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: modo === 'escuro' ? borda.estimado : 0,
        borderColor: apoio.contornoIcone,
      }}
    >
      <Pneu tamanho={tamanho - recheio * 2} cor={marca.laranja} />
    </View>
  );
}

/**
 * Topo da tela inicial: pneu no círculo, apelido em caixa alta, "Marca · placa" e o botão "Ficha".
 * Apelido de até duas linhas quebra; passando disso vira reticências e o botão fica só com o ícone (9.3).
 */
export function TopoInicial({
  apelido,
  detalhe,
  textoFicha,
  rotuloFicha,
  onFicha,
}: {
  apelido: string;
  /** "Marca · placa"; sem placa, só a marca e o modelo. */
  detalhe: string;
  textoFicha: string;
  rotuloFicha: string;
  onFicha?: () => void;
}) {
  const { cores, largura, escala, escalonamentoDoSistema, texto: estiloDe } = useTema();
  // O botão "Ficha" vira só o ícone quando o apelido, ao lado do botão inteiro, precisaria de mais de duas linhas
  // (9.3). A conta usa a largura real de cada letra da Archivo, sem medir na tela.
  const multiplicador = escalonamentoDoSistema ? escala : 1;
  const estiloApelido = estiloDe('nomeCarro');
  const estiloFicha = estiloDe('apoio', { tamanho: 16, peso: 800 });
  const tamanhoApelido = (estiloApelido.fontSize ?? 23) * multiplicador;
  const larguraDaFicha = 12 * 2 + 22 + 6 + larguraDoTexto(textoFicha, String(estiloFicha.fontFamily), (estiloFicha.fontSize ?? 16) * multiplicador) + borda.padrao * 2;
  const reservado = 14 + 12 + 42 + 10 + 10; // recheios do topo, pneu e os dois espaços
  const linhasComFicha = linhasEstimadas(apelido.toUpperCase(), String(estiloApelido.fontFamily), tamanhoApelido, largura - reservado - larguraDaFicha);
  const compacto = linhasComFicha > 2;
  return (
    <View
      style={{
        backgroundColor: cores.fundo,
        borderBottomWidth: borda.padrao,
        borderBottomColor: cores.linha,
        paddingTop: 6,
        paddingRight: 12,
        paddingBottom: 8,
        paddingLeft: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
      }}
    >
      <PneuNoCirculo tamanho={42} recheio={4} />
      <View style={{ flex: 1, gap: 2 }}>
        {/* Até duas linhas; passando disso, reticências, e o nome inteiro fica no rótulo do leitor de tela (9.2). */}
        <Texto estilo="nomeCarro" numberOfLines={2} accessibilityLabel={apelido} accessibilityRole="header" testID="truncavel-apelido">
          {apelido}
        </Texto>
        <Texto estilo="apoio" cor="textoSuave">
          {detalhe}
        </Texto>
      </View>
      <Toque papel="button" raio={raio.r10} rotulo={rotuloFicha} onPress={onFicha}>
        {({ pressionado }) => (
          <View
            style={{
              minHeight: toque.voltar,
              minWidth: toque.voltar,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              paddingHorizontal: compacto ? 0 : 12,
              borderWidth: borda.padrao,
              borderColor: cores.texto,
              borderRadius: raio.r10,
              backgroundColor: pressionado ? cores.pressionado : 'transparent',
            }}
          >
            <Icone nome="documento" tamanho={22} cor={cores.texto} />
            {compacto ? null : (
              <Texto estilo="apoio" variacao={{ tamanho: 16, peso: 800 }}>
                {textoFicha}
              </Texto>
            )}
          </View>
        )}
      </Toque>
    </View>
  );
}

/**
 * Cabeçalho interno: voltar (ou fechar, quando a tela é uma tarefa que se abandona) com 48 × 48 dp,
 * sobretítulo em caixa alta e título. Em fonte grande o sobretítulo quebra em até duas linhas.
 */
export function CabecalhoInterno({
  sobretitulo,
  titulo,
  tarefa,
  onVoltar,
}: {
  sobretitulo?: string;
  titulo: string;
  /** Tela que se abandona (lançar, câmera): o botão é `fechar`. */
  tarefa?: boolean;
  onVoltar?: () => void;
}) {
  const { cores, escala } = useTema();
  const t = useT();
  const insets = useSafeAreaInsets();
  const grande = escala >= ESCALA_GRANDE;
  return (
    <View
      style={{
        backgroundColor: cores.fundo,
        borderBottomWidth: borda.padrao,
        borderBottomColor: cores.linha,
        paddingTop: insets.top + 4,
        paddingBottom: 6,
        paddingHorizontal: 4,
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 4,
      }}
    >
      <Toque papel="button" raio={raio.r10} rotulo={tarefa ? t('a11y.fechar') : t('a11y.voltar')} onPress={onVoltar}>
        {({ pressionado }) => (
          <View
            style={{
              width: toque.voltar,
              height: toque.voltar,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: raio.r10,
              backgroundColor: pressionado ? cores.pressionado : 'transparent',
            }}
          >
            <Icone nome={tarefa ? 'fechar' : 'voltar'} tamanho={28} cor={cores.texto} />
          </View>
        )}
      </Toque>
      <View style={{ flex: 1, paddingTop: 2, paddingRight: 8, gap: 2, minHeight: toque.voltar, justifyContent: 'center' }}>
        {sobretitulo ? (
          <Texto estilo="rotuloCampo" cor="textoSuave" numberOfLines={grande ? 2 : 1} testID="truncavel-sobretitulo">
            {sobretitulo}
          </Texto>
        ) : null}
        <Texto estilo="tituloTela" numberOfLines={3} accessibilityRole="header" testID="truncavel-titulo">
          {titulo}
        </Texto>
      </View>
    </View>
  );
}

/** Rodapé de ação: preso embaixo, um botão principal e, se houver, um secundário; uma nota pode vir em cima. */
export function RodapeAcao({ nota, children }: { nota?: string; children: ReactNode }) {
  const { cores } = useTema();
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        backgroundColor: cores.fundo,
        borderTopWidth: borda.padrao,
        borderTopColor: cores.linha,
        paddingTop: 10,
        paddingHorizontal: 16,
        paddingBottom: 14 + insets.bottom,
        gap: 8,
      }}
    >
      {nota ? (
        <Texto estilo="detalhe" cor="textoSuave">
          {nota}
        </Texto>
      ) : null}
      {children}
    </View>
  );
}

/**
 * Tela interna: cabeçalho preso em cima, área que rola e rodapé de ação preso embaixo. Em fonte grande a nota
 * do rodapé sobe para a área que rola e o rodapé fica só com os botões (9.2, regra 6).
 */
export function TelaInterna({
  cabecalho,
  nota,
  botoes,
  children,
}: {
  cabecalho: { sobretitulo?: string; titulo: string; tarefa?: boolean; onVoltar?: () => void };
  nota?: string;
  botoes?: ReactNode;
  children: ReactNode;
}) {
  const { escala } = useTema();
  const notaNoRodape = escala < ESCALA_GRANDE;
  return (
    <View style={{ flex: 1 }}>
      <CabecalhoInterno {...cabecalho} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingTop: 14, paddingBottom: 24 }} testID="area-que-rola">
        {children}
        {nota && !notaNoRodape ? (
          <View style={{ paddingHorizontal: 16, paddingTop: 16 }}>
            <Texto estilo="detalhe" cor="textoSuave">
              {nota}
            </Texto>
          </View>
        ) : null}
      </ScrollView>
      {botoes ? <RodapeAcao nota={notaNoRodape ? nota : undefined}>{botoes}</RodapeAcao> : null}
    </View>
  );
}
