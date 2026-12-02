// Dado: rótulo sobre o valor (DESIGN, 7.10). Valor que falta aparece como "não informada" em `incompleto`.
// Também é como o app mostra o campo em somente leitura.
import { View } from 'react-native';
import { useT } from '../textos/provedor';
import { Texto } from './base/Texto';

export function Dado({ rotulo, valor }: { rotulo: string; valor?: string | null }) {
  const t = useT();
  const falta = valor === undefined || valor === null || valor === '';
  return (
    <View style={{ gap: 4 }}>
      <Texto estilo="rotuloCampo" cor="textoSuave">
        {rotulo}
      </Texto>
      {falta ? (
        <Texto estilo="destaque" cor="incompleto">
          {t('comum.nao_informada')}
        </Texto>
      ) : (
        <Texto estilo="destaque" style={{ flexShrink: 1 }}>
          {valor}
        </Texto>
      )}
    </View>
  );
}
