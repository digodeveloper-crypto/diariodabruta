// Catálogo de componentes (B5): mostra cada componente do DESIGN nos estados da seção 7.1, em claro e escuro,
// com a fonte do sistema em 100%, 130%, 175% ou 200% e em tela de 360 dp ou 320 dp. Só existe com
// EXPO_PUBLIC_CATALOGO=1 (ver src/app/catalogo.tsx). Abre pelo endereço /catalogo; os parâmetros da URL escolhem o ponto de partida:
//   secao=<id> | todas, modo=claro|escuro|sistema, fonte=1|1.3|1.75|2, largura=360|320, apelido=bruta|bruto|custom
import type { Nickname } from '@diariodabruta/texts';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Platform, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Botao } from '../componentes/Botao';
import { Chip } from '../componentes/Escolhas';
import { Cartao, LinhaBotao, TituloSecao } from '../componentes/Lista';
import { Texto } from '../componentes/base/Texto';
import { type EscolhaDeModo, TemaProvider, useTema } from '../tema/provedor';
import { TextosProvider, useT } from '../textos/provedor';
import { SECOES, Secao, type IdSecao } from './Secoes';

const ESCALAS = [null, 1, 1.3, 1.75, 2] as const;
const LARGURAS = [null, 360, 320] as const;
const FORMAS = ['bruta', 'bruto', 'custom'] as const;

function numero(valor: string | string[] | undefined): number | null {
  const bruto = Array.isArray(valor) ? valor[0] : valor;
  const n = bruto === undefined ? NaN : Number(bruto);
  return Number.isFinite(n) ? n : null;
}

function um(valor: string | string[] | undefined): string | undefined {
  return Array.isArray(valor) ? valor[0] : valor;
}

/** O endereço escolhe o ponto de partida; um endereço novo (outro link com o app aberto) recomeça o catálogo. */
export function Catalogo() {
  const parametros = useLocalSearchParams();
  return <CatalogoComEstado key={JSON.stringify(parametros)} parametros={parametros} />;
}

function CatalogoComEstado({ parametros }: { parametros: Record<string, string | string[] | undefined> }) {
  const modoInicial = um(parametros.modo);
  const [escolha, setEscolha] = useState<EscolhaDeModo>(modoInicial === 'claro' || modoInicial === 'escuro' ? modoInicial : 'sistema');
  // No aparelho, sem escolha na URL vale a fonte do sistema; na web não há fonte do sistema e o ponto de partida é 100%.
  const [escala, setEscala] = useState<number | null>(numero(parametros.fonte) ?? (Platform.OS === 'web' ? 1 : null));
  const [largura, setLargura] = useState<number | null>(numero(parametros.largura));
  const formaInicial = um(parametros.apelido);
  const [forma, setForma] = useState<(typeof FORMAS)[number]>(FORMAS.find((f) => f === formaInicial) ?? 'bruta');
  const secaoInicial = um(parametros.secao);
  const [secao, setSecao] = useState<IdSecao | 'todas' | null>(
    secaoInicial === 'todas' ? 'todas' : SECOES.find((s) => s === secaoInicial) ?? null,
  );

  // No aparelho a escala é a do sistema; aqui o catálogo a escolhe, por isso a simulação vale em toda parte.
  return (
    <TemaProvider escolha={escolha} escalaSimulada={escala} larguraSimulada={largura}>
      <CatalogoDentro forma={forma} secao={secao} onSecao={setSecao}>
        <Controles
          escolha={escolha}
          onEscolha={setEscolha}
          escala={escala}
          onEscala={setEscala}
          largura={largura}
          onLargura={setLargura}
          forma={forma}
          onForma={setForma}
        />
      </CatalogoDentro>
    </TemaProvider>
  );
}

function CatalogoDentro({
  forma,
  secao,
  onSecao,
  children,
}: {
  forma: (typeof FORMAS)[number];
  secao: IdSecao | 'todas' | null;
  onSecao: (s: IdSecao | 'todas' | null) => void;
  children: React.ReactNode;
}) {
  const { cores, largura } = useTema();
  const apelido: Nickname = forma === 'custom' ? { kind: 'custom', nickname: 'Tatu' } : { kind: forma };
  return (
    <TextosProvider apelido={apelido}>
      <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: cores.fundo }}>
        <Moldura largura={largura}>
          <ScrollView testID="catalogo" contentContainerStyle={{ paddingBottom: 48 }}>
            <View style={{ paddingHorizontal: 16, paddingTop: 14, gap: 16 }}>
              <Titulo />
              {children}
              <Conteudo secao={secao} onSecao={onSecao} />
            </View>
          </ScrollView>
        </Moldura>
      </SafeAreaView>
    </TextosProvider>
  );
}

function Moldura({ largura, children }: { largura: number; children: React.ReactNode }) {
  // A largura simulada vale também na web, onde a janela é maior: o conteúdo ocupa só aquela largura.
  return <View style={{ flex: 1, width: '100%', maxWidth: largura, alignSelf: 'center', overflow: 'hidden' }}>{children}</View>;
}

function Titulo() {
  const t = useT();
  return (
    <View style={{ gap: 4 }}>
      <Texto estilo="tituloTela" accessibilityRole="header">
        {t('catalogo.titulo')}
      </Texto>
      <Texto estilo="apoio" cor="textoSuave">
        {t('catalogo.subtitulo')}
      </Texto>
    </View>
  );
}

function Controles(props: {
  escolha: EscolhaDeModo;
  onEscolha: (e: EscolhaDeModo) => void;
  escala: number | null;
  onEscala: (e: number | null) => void;
  largura: number | null;
  onLargura: (l: number | null) => void;
  forma: (typeof FORMAS)[number];
  onForma: (f: (typeof FORMAS)[number]) => void;
}) {
  const t = useT();
  return (
    <Cartao gap={12}>
      <Grupo titulo={t('catalogo.controles.tema')}>
        {(['sistema', 'claro', 'escuro'] as const).map((valor) => (
          <Chip key={valor} texto={t(`catalogo.controles.tema.${valor}`)} marcado={props.escolha === valor} onPress={() => props.onEscolha(valor)} />
        ))}
      </Grupo>
      <Grupo titulo={t('catalogo.controles.fonte')}>
        {ESCALAS.map((valor) => (
          <Chip
            key={String(valor)}
            texto={valor === null ? t('catalogo.controles.fonte.sistema') : `${Math.round(valor * 100)}%`}
            marcado={props.escala === valor}
            onPress={() => props.onEscala(valor)}
          />
        ))}
      </Grupo>
      <Grupo titulo={t('catalogo.controles.largura')}>
        {LARGURAS.map((valor) => (
          <Chip
            key={String(valor)}
            texto={valor === null ? t('catalogo.controles.largura.real') : `${valor} ${t('comum.dp')}`}
            marcado={props.largura === valor}
            onPress={() => props.onLargura(valor)}
          />
        ))}
      </Grupo>
      <Grupo titulo={t('catalogo.controles.apelido')}>
        {FORMAS.map((valor) => (
          <Chip key={valor} texto={t(`catalogo.escolhas.apelido.${valor}`)} marcado={props.forma === valor} onPress={() => props.onForma(valor)} />
        ))}
      </Grupo>
    </Cartao>
  );
}

function Grupo({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 6 }}>
      <Texto estilo="rotuloCampo" cor="textoSuave">
        {titulo}
      </Texto>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>{children}</View>
    </View>
  );
}

function Conteudo({ secao, onSecao }: { secao: IdSecao | 'todas' | null; onSecao: (s: IdSecao | 'todas' | null) => void }) {
  const t = useT();
  if (secao === null) {
    return (
      <View>
        <TituloSecao texto={t('catalogo.indice')} />
        <LinhaBotao icone="menu" titulo={t('catalogo.secao.todas')} onPress={() => onSecao('todas')} />
        {SECOES.map((id) => (
          <LinhaBotao key={id} icone="avancar" titulo={t(`catalogo.secao.${id}`)} onPress={() => onSecao(id)} />
        ))}
      </View>
    );
  }
  const ids = secao === 'todas' ? SECOES : [secao];
  return (
    <View style={{ gap: 28 }}>
      <Botao tipo="leve" pequeno icone="voltar" texto={t('catalogo.voltar_ao_indice')} onPress={() => onSecao(null)} />
      {ids.map((id) => (
        <View key={id} testID={`secao-${id}`} style={{ gap: 12 }}>
          <Texto estilo="tituloFolha" accessibilityRole="header">
            {t(`catalogo.secao.${id}`)}
          </Texto>
          <Secao id={id} />
        </View>
      ))}
    </View>
  );
}
