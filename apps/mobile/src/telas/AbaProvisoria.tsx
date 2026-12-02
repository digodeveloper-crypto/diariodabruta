// Conteúdo das cinco abas enquanto as telas de feature não existem: o estado vazio do DESIGN (7.1), nunca área em branco.
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TelaProvisoria } from '../componentes/Estados';
import { ConteudoCentrado } from '../componentes/Layout';
import { useTema } from '../tema/provedor';
import { useT } from '../textos/provedor';
import type { RotaDaAba } from './abas';

export function AbaProvisoria({ id }: { id: RotaDaAba['id'] }) {
  const { cores } = useTema();
  const t = useT();
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: cores.fundo }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }} testID={`aba-${id}`}>
        <ConteudoCentrado>
          <TelaProvisoria titulo={t(`nav.aba.${id}`)} texto={t('nav.provisoria')} />
        </ConteudoCentrado>
      </ScrollView>
    </SafeAreaView>
  );
}
