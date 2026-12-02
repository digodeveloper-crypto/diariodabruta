// O carro como tela inicial (DESIGN, seção 6): pino, palco da tela inicial com sete pinos, palco da ficha
// com cinco etiquetas de upgrade, e o modo de fonte grande, com pontos numerados e a lista "Peças do carro".
import { View } from 'react-native';
import Svg, { Circle, G, Line } from 'react-native-svg';
import { Carro, CAIXA_DO_CARRO, type PecaAcesa } from '../carro/Carro';
import { Icone, type NomeIcone } from '../icones/Icone';
import { Pneu } from '../marca/Pneu';
import { RastroDivisor } from '../marca/Rastro';
import { modoDoPalco, larguraDoPalco } from '../tema/escala-fonte';
import { borda, raio, sombras, toque } from '../tema/medidas';
import { useTema } from '../tema/provedor';
import { useT } from '../textos/provedor';
import { SeloEstado, type EstadoManutencao } from './Selos';
import { Texto } from './base/Texto';
import { Toque } from './base/Toque';

export type EstadoPino = 'informacao' | EstadoManutencao;

export interface Pino {
  id: string;
  /** Peça que acende no carro pequeno quando a folha abre; aqui só serve para o rótulo. */
  nome: string;
  estado: EstadoPino;
  /** O texto do estado: "Vencido", "Em 600 km", "Tomada 12V", "A definir". */
  textoEstado: string;
  /** Ícone da peça, para o estado de informação. */
  icone?: NomeIcone | 'pneu';
  linha: 'cima' | 'baixo1' | 'baixo2';
  esquerda: number;
  largura: number;
  /** Ponto no carro (x, y da caixa do carro), onde o fio termina. */
  ponto: readonly [number, number];
}

/** Os sete pinos (6.2). Nomes e textos de estado vêm de quem monta o palco; aqui só a geometria. */
export const GEOMETRIA_DOS_PINOS: ReadonlyArray<Pick<Pino, 'id' | 'linha' | 'esquerda' | 'largura' | 'ponto'>> = [
  { id: 'traseira', linha: 'cima', esquerda: 0, largura: 108, ponto: [40, 110] },
  { id: 'admissao', linha: 'cima', esquerda: 116, largura: 114, ponto: [262, 26] },
  { id: 'motor', linha: 'cima', esquerda: 238, largura: 106, ponto: [322, 98] },
  { id: 'diferencial', linha: 'baixo1', esquerda: 0, largura: 100, ponto: [100, 150] },
  { id: 'transferencia', linha: 'baixo1', esquerda: 108, largura: 124, ponto: [217, 151] },
  { id: 'suspensao', linha: 'baixo1', esquerda: 240, largura: 104, ponto: [348, 138] },
  { id: 'rodas', linha: 'baixo2', esquerda: 0, largura: 170, ponto: [122, 188] },
];

const TOPO_DA_LINHA = { cima: 0, baixo1: 244, baixo2: 314 } as const;
const LARGURA_DO_PALCO = 344;
const ALTURA_DO_PALCO = 374;
const TOPO_DO_CARRO = 72;
const ESCALA_DO_CARRO = LARGURA_DO_PALCO / CAIXA_DO_CARRO.largura;
const TOPO_DO_CHAO = 228;

/** Pino do carro: fundo `cartao`, borda de 2, raio 10, duas linhas (nome e estado). Cada pino é um botão. */
export function PinoDoCarro({
  pino,
  estilo,
  onPress,
}: {
  pino: Pino;
  estilo?: object;
  onPress?: () => void;
}) {
  const { cores } = useTema();
  const vencido = pino.estado === 'vencido';
  const breve = pino.estado === 'venceEmBreve';
  const semRegistro = pino.estado === 'semRegistro' || pino.estado === 'incompleto';
  const corTexto = vencido ? cores.textoSobreVencido : cores.texto;
  const corEstado = vencido ? cores.textoSobreVencido : breve ? cores.venceEmBreve : semRegistro ? cores.incompleto : cores.textoSuave;
  const iconeEstado: NomeIcone | 'pneu' | undefined = vencido ? 'e-vencido' : breve ? 'e-breve' : semRegistro ? 'e-incompleto' : pino.icone;
  return (
    <Toque papel="button" raio={raio.r10} rotulo={`${pino.nome}: ${pino.textoEstado}`} onPress={onPress} style={[{ position: 'absolute', minHeight: toque.pino }, estilo]}>
      {({ pressionado }) => (
        <View
          style={{
            flex: 1,
            minHeight: toque.pino,
            justifyContent: 'center',
            gap: 2,
            paddingVertical: 4,
            paddingHorizontal: 6,
            borderRadius: raio.r10,
            borderWidth: breve ? borda.forte : semRegistro ? borda.botao : borda.padrao,
            borderStyle: semRegistro ? 'dashed' : 'solid',
            borderColor: vencido ? cores.vencido : breve ? cores.venceEmBreve : semRegistro ? cores.incompleto : cores.linha,
            backgroundColor: vencido ? cores.vencido : pressionado ? cores.pressionado : cores.cartao,
            overflow: 'hidden',
            boxShadow: `${sombras.pino.x}px ${sombras.pino.y}px ${sombras.pino.desfoque}px ${cores.sombra}`,
          }}
        >
          <Texto estilo="pino" numberOfLines={2} style={{ color: corTexto }}>
            {pino.nome}
          </Texto>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            {iconeEstado === 'pneu' ? (
              <Pneu tamanho={17} cor={corEstado} />
            ) : iconeEstado ? (
              <Icone nome={iconeEstado} tamanho={17} cor={corEstado} />
            ) : null}
            <Texto estilo="pino" variacao={{ peso: 700 }} style={{ color: corEstado, flexShrink: 1 }}>
              {pino.textoEstado}
            </Texto>
          </View>
          {vencido && pressionado ? (
            <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,.12)' }} />
          ) : null}
        </View>
      )}
    </Toque>
  );
}

/** Onde o ponto do carro cai no palco (344 × 374). */
function pontoNoPalco([x, y]: readonly [number, number]): [number, number] {
  return [x * ESCALA_DO_CARRO, TOPO_DO_CARRO + (y - CAIXA_DO_CARRO.y) * ESCALA_DO_CARRO];
}

/**
 * Palco da tela inicial: carro cheio, o chão em rastro e os sete pinos em três linhas. A partir de 130% de fonte
 * muda de forma: carro na largura da tela, pontos numerados e a lista "Peças do carro" (quem chama põe a lista abaixo).
 */
export function PalcoInicial({ pinos, onPino }: { pinos: Pino[]; onPino?: (id: string) => void }) {
  const { cores, escala, largura } = useTema();
  const t = useT();
  if (modoDoPalco(escala, largura) === 'pontos') return <CarroComPontos pinos={pinos} larguraTela={largura} />;

  const palco = larguraDoPalco(largura);
  const fator = palco / LARGURA_DO_PALCO;
  return (
    <View style={{ width: palco, height: ALTURA_DO_PALCO * fator, alignSelf: 'center' }}>
      <View style={{ width: LARGURA_DO_PALCO, height: ALTURA_DO_PALCO, transform: [{ scale: fator }], transformOrigin: 'top left' }}>
        <View style={{ position: 'absolute', left: 0, top: TOPO_DO_CARRO }}>
          <Carro forma="cheio" largura={LARGURA_DO_PALCO} />
        </View>
        <View style={{ position: 'absolute', left: 0, right: 0, top: TOPO_DO_CHAO }}>
          <RastroDivisor altura={12} />
        </View>
        <Svg width={LARGURA_DO_PALCO} height={ALTURA_DO_PALCO} style={{ position: 'absolute', left: 0, top: 0 }} pointerEvents="none" aria-hidden>
          {pinos.map((pino) => {
            const [x, y] = pontoNoPalco(pino.ponto);
            const topo = TOPO_DO_LINHA(pino.linha);
            const deCima = pino.linha === 'cima';
            const yInicio = deCima ? topo + toque.pino : topo;
            const cor = pino.estado === 'vencido' ? cores.vencido : cores.acao;
            return (
              <G key={pino.id}>
                <Line x1={x} y1={yInicio} x2={x} y2={y} stroke={cores.fundo} strokeWidth={6} />
                <Line x1={x} y1={yInicio} x2={x} y2={y} stroke={cores.texto} strokeWidth={2.2} />
                <Circle cx={x} cy={y} r={6.5} fill={cor} stroke={cores.fundo} strokeWidth={3} />
              </G>
            );
          })}
        </Svg>
        {pinos.map((pino) => (
          <PinoDoCarro
            key={pino.id}
            pino={pino}
            onPress={() => onPino?.(pino.id)}
            estilo={{ left: pino.esquerda, width: pino.largura, top: TOPO_DO_LINHA(pino.linha) }}
          />
        ))}
        <View style={{ position: 'absolute', left: 180, top: TOPO_DA_LINHA.baixo2, width: 164, height: toque.pino, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Icone nome="info" tamanho={18} cor={cores.textoSuave} />
          <Texto estilo="detalhe" cor="textoSuave" style={{ flex: 1 }}>
            {t('comum.dica_do_palco')}
          </Texto>
        </View>
      </View>
    </View>
  );
}

function TOPO_DO_LINHA(linha: Pino['linha']): number {
  return TOPO_DA_LINHA[linha === 'cima' ? 'cima' : linha];
}

/** Fonte grande: o carro na largura da tela, sem pinos em volta, com pontos numerados de 1 a 7 (9.3, P7). */
function CarroComPontos({ pinos, larguraTela }: { pinos: Pino[]; larguraTela: number }) {
  const { cores } = useTema();
  const largura = Math.min(larguraTela - 32, 600);
  const fator = largura / CAIXA_DO_CARRO.largura;
  return (
    <View style={{ width: largura, alignSelf: 'center', height: CAIXA_DO_CARRO.altura * fator + 12 }}>
      <View style={{ paddingTop: 12 }}>
        <Carro forma="cheio" largura={largura} />
      </View>
      {pinos.map((pino, indice) => {
        const [px, py] = pino.ponto;
        return (
          <View
            key={pino.id}
            aria-hidden
            style={{
              position: 'absolute',
              left: px * fator - 12,
              top: 12 + (py - CAIXA_DO_CARRO.y) * fator - 12,
              width: 24,
              height: 24,
              borderRadius: 12,
              backgroundColor: cores.acao,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Texto estilo="detalhe" variacao={{ tamanho: 13, peso: 800 }} style={{ color: cores.textoSobreAcao }} allowFontScaling={false}>
              {indice + 1}
            </Texto>
          </View>
        );
      })}
    </View>
  );
}

/** "Peças do carro": uma linha-botão por zona, na ordem dos números, com número, nome, estado e seta. */
export function ListaPecas({ pinos, onPino }: { pinos: Pino[]; onPino?: (id: string) => void }) {
  const { cores } = useTema();
  return (
    <View>
      {pinos.map((pino, indice) => (
        <Toque key={pino.id} papel="button" onPress={() => onPino?.(pino.id)} rotulo={`${indice + 1}. ${pino.nome}: ${pino.textoEstado}`}>
          {({ pressionado }) => (
            <View
              style={{
                minHeight: toque.item,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                paddingVertical: 8,
                borderBottomWidth: borda.padrao,
                borderBottomColor: cores.linha,
                backgroundColor: pressionado ? cores.pressionado : 'transparent',
              }}
            >
              <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: cores.acao, alignItems: 'center', justifyContent: 'center' }}>
                <Texto estilo="detalhe" variacao={{ tamanho: 13, peso: 800 }} style={{ color: cores.textoSobreAcao }} allowFontScaling={false}>
                  {indice + 1}
                </Texto>
              </View>
              <View style={{ flex: 1, gap: 4, alignItems: 'flex-start' }}>
                <Texto estilo="item">{pino.nome}</Texto>
                {pino.estado === 'informacao' ? (
                  <Texto estilo="detalhe" cor="textoSuave">
                    {pino.textoEstado}
                  </Texto>
                ) : (
                  <SeloEstado estado={pino.estado} palavra={pino.textoEstado} />
                )}
              </View>
              <Icone nome="avancar" tamanho={24} cor={cores.texto} />
            </View>
          )}
        </Toque>
      ))}
    </View>
  );
}

export interface EtiquetaUpgrade {
  id: string;
  texto: string;
  icone: NomeIcone;
  linha: 'cima' | 'baixo';
  esquerda: number;
  largura: number;
  ponto: readonly [number, number];
  tocavel?: boolean;
}

const ALTURA_DA_FICHA = 300;
const TOPO_DO_CARRO_NA_FICHA = 60;

/**
 * Palco da ficha do carro: carro cheio com cinco etiquetas de upgrade de 48 dp de altura. A partir de 130% as etiquetas
 * somem do desenho e ficam os pontos numerados; a lista de upgrades abaixo mostra o número de cada um (9.3).
 */
export function PalcoFicha({ etiquetas, onEtiqueta, pecaAcesa }: { etiquetas: EtiquetaUpgrade[]; onEtiqueta?: (id: string) => void; pecaAcesa?: PecaAcesa }) {
  const { cores, escala, largura } = useTema();
  if (modoDoPalco(escala, largura) === 'pontos') {
    const pinosComoPontos: Pino[] = etiquetas.map((e) => ({
      id: e.id,
      nome: e.texto,
      estado: 'informacao',
      textoEstado: e.texto,
      linha: 'cima',
      esquerda: e.esquerda,
      largura: e.largura,
      ponto: e.ponto,
    }));
    return <CarroComPontos pinos={pinosComoPontos} larguraTela={largura} />;
  }
  const palco = larguraDoPalco(largura) + 0;
  const fator = palco / LARGURA_DO_PALCO;
  const topoDaLinha = (linha: EtiquetaUpgrade['linha']) => (linha === 'cima' ? 4 : 244);
  return (
    <View style={{ width: palco, height: ALTURA_DA_FICHA * fator, alignSelf: 'center' }}>
      <View style={{ width: LARGURA_DO_PALCO, height: ALTURA_DA_FICHA, transform: [{ scale: fator }], transformOrigin: 'top left' }}>
        <View style={{ position: 'absolute', left: 0, top: TOPO_DO_CARRO_NA_FICHA }}>
          <Carro forma="cheio" largura={LARGURA_DO_PALCO} peca={pecaAcesa} />
        </View>
        <Svg width={LARGURA_DO_PALCO} height={ALTURA_DA_FICHA} style={{ position: 'absolute', left: 0, top: 0 }} pointerEvents="none" aria-hidden>
          {etiquetas.map((e) => {
            const x = e.ponto[0] * ESCALA_DO_CARRO;
            const y = TOPO_DO_CARRO_NA_FICHA + (e.ponto[1] - CAIXA_DO_CARRO.y) * ESCALA_DO_CARRO;
            const yInicio = e.linha === 'cima' ? topoDaLinha('cima') + 48 : topoDaLinha('baixo');
            return (
              <G key={e.id}>
                <Line x1={x} y1={yInicio} x2={x} y2={y} stroke={cores.fundo} strokeWidth={6} />
                <Line x1={x} y1={yInicio} x2={x} y2={y} stroke={cores.texto} strokeWidth={2.2} />
                <Circle cx={x} cy={y} r={6.5} fill={cores.acao} stroke={cores.fundo} strokeWidth={3} />
              </G>
            );
          })}
        </Svg>
        {etiquetas.map((e) => (
          <Toque
            key={e.id}
            papel="button"
            raio={raio.r10}
            rotulo={e.texto}
            disabled={!e.tocavel}
            onPress={() => onEtiqueta?.(e.id)}
            style={{ position: 'absolute', left: e.esquerda, top: topoDaLinha(e.linha), width: e.largura, minHeight: 48 }}
          >
            {({ pressionado }) => (
              <View
                style={{
                  flex: 1,
                  minHeight: 48,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 6,
                  paddingHorizontal: 8,
                  borderWidth: borda.padrao,
                  borderColor: e.tocavel ? cores.texto : cores.linha,
                  borderRadius: raio.r10,
                  backgroundColor: pressionado ? cores.pressionado : cores.cartao,
                }}
              >
                <Icone nome={e.icone} tamanho={20} cor={cores.texto} />
                <Texto estilo="pino" style={{ flex: 1 }}>
                  {e.texto}
                </Texto>
              </View>
            )}
          </Toque>
        ))}
      </View>
    </View>
  );
}
