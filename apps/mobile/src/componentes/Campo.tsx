// Campos (DESIGN, 7.7): rótulo, campo de digitar com os estados da seção 7.1, busca, número grande e placa,
// e a caixa do campo que falta. Somente leitura mostra o valor como dado (7.12), sem caixa de campo.
import { useState } from 'react';
import { TextInput, View } from 'react-native';
import { Icone, type NomeIcone } from '../icones/Icone';
import { borda, margem, raio, toque } from '../tema/medidas';
import { useTema } from '../tema/provedor';
import { useT } from '../textos/provedor';
import { Dado } from './Dado';
import { Texto } from './base/Texto';

export interface CampoProps {
  rotulo: string;
  opcional?: boolean;
  valor: string;
  onChangeText?: (texto: string) => void;
  /** Dica, quando vazio. */
  dica?: string;
  icone?: NomeIcone;
  /** Mensagem de erro: diz o que fazer. Tom neutro, sem a voz do carro. */
  erro?: string;
  /** Campo essencial que falta: fundo `falta` e borda tracejada. */
  faltando?: boolean;
  /** Campo de busca: ícone `busca` e texto 18 sp 700. */
  busca?: boolean;
  /** Número grande (distância, dias): número 30 sp e a unidade dentro do campo. */
  numeroGrande?: { unidade: string };
  /** Placa: caixa alta, espaçamento largo, peso 800. */
  placa?: boolean;
  /** Desabilitado com o motivo escrito (7.1). */
  desabilitado?: { motivo: string };
  /** Somente leitura (registro herdado, convidado): mostra o valor como dado. */
  somenteLeitura?: boolean;
  teclado?: 'default' | 'numeric';
}

export function Campo({
  rotulo,
  opcional,
  valor,
  onChangeText,
  dica,
  icone,
  erro,
  faltando,
  busca,
  numeroGrande,
  placa,
  desabilitado,
  somenteLeitura,
  teclado = 'default',
}: CampoProps) {
  const { cores, texto } = useTema();
  const t = useT();
  const [focado, setFocado] = useState(false);
  const rotuloCompleto = opcional ? `${rotulo} ${t('comum.opcional')}` : rotulo;

  if (somenteLeitura) return <Dado rotulo={rotuloCompleto} valor={valor} />;

  const estiloBorda = desabilitado
    ? { borderWidth: borda.padrao, borderStyle: 'dashed' as const, borderColor: cores.textoSuave }
    : erro
      ? { borderWidth: borda.botao, borderStyle: 'solid' as const, borderColor: cores.vencido }
      : faltando
        ? { borderWidth: borda.botao, borderStyle: 'dashed' as const, borderColor: cores.faltaBorda }
        : focado
          ? { borderWidth: borda.botao, borderStyle: 'solid' as const, borderColor: cores.texto }
          : { borderWidth: borda.padrao, borderStyle: 'solid' as const, borderColor: cores.bordaCampo };

  const iconeEfetivo: NomeIcone | undefined = desabilitado ? 'cadeado' : busca ? 'busca' : icone;
  const estiloDoValor = numeroGrande
    ? texto('numeroGrande', { tamanho: 30 })
    : placa
      ? texto('item', { peso: 800, espacamento: 0.08, caixaAlta: true })
      : busca
        ? texto('destaque')
        : texto('item', { peso: 600 });

  return (
    <View style={{ gap: margem.rotuloCampo }}>
      <Texto estilo="rotuloCampo" cor="textoSuave">
        {rotuloCompleto}
      </Texto>
      <View
        style={[
          {
            minHeight: toque.campo,
            flexDirection: 'row',
            alignItems: 'center',
            borderRadius: raio.r8,
            backgroundColor: desabilitado ? cores.superficie : faltando ? cores.falta : cores.cartao,
          },
          estiloBorda,
        ]}
      >
        {iconeEfetivo ? (
          <View style={{ paddingLeft: 12 }}>
            <Icone nome={iconeEfetivo} tamanho={24} cor={desabilitado ? cores.textoSuave : cores.texto} />
          </View>
        ) : null}
        <TextInput
          value={valor}
          onChangeText={onChangeText}
          editable={!desabilitado}
          placeholder={dica}
          placeholderTextColor={cores.textoSuave}
          accessibilityLabel={rotuloCompleto}
          aria-invalid={!!erro}
          keyboardType={teclado}
          autoCapitalize={placa ? 'characters' : 'none'}
          onFocus={() => setFocado(true)}
          onBlur={() => setFocado(false)}
          style={[
            estiloDoValor,
            {
              flex: 1,
              minWidth: 0,
              // O campo inteiro é o alvo de toque: a caixa de 52 dp é o próprio input (13).
              minHeight: toque.campo - borda.padrao * 2,
              alignSelf: 'stretch',
              paddingVertical: 8,
              paddingLeft: iconeEfetivo ? 8 : 12,
              paddingRight: numeroGrande ? 8 : 12,
              color: desabilitado ? cores.textoSuave : cores.texto,
              // Na web o campo não leva o contorno do navegador: o foco é a borda de 2,5 em `texto`.
              outlineStyle: 'none',
            } as object,
          ]}
        />
        {numeroGrande ? (
          <View style={{ paddingRight: 12 }}>
            <Texto estilo="apoio" variacao={{ tamanho: 16, peso: 700 }} cor="textoSuave">
              {numeroGrande.unidade}
            </Texto>
          </View>
        ) : null}
      </View>
      {desabilitado ? (
        <Texto estilo="apoio" cor="textoSuave">
          {desabilitado.motivo}
        </Texto>
      ) : null}
      {erro ? (
        <View style={{ flexDirection: 'row', gap: 6, alignItems: 'flex-start' }}>
          <Icone nome="aviso" tamanho={18} cor={cores.vencido} />
          <Texto estilo="apoio" style={{ flex: 1 }}>
            {erro}
          </Texto>
        </View>
      ) : null}
    </View>
  );
}
