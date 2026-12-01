// Prova B3b (descartável): a tela única. Este arquivo é o mesmo no Android e na web;
// nada aqui pergunta em que plataforma está. Quem difere é só quem abre o banco
// (banco.native.ts e banco.web.ts).
import { useQuery, useStatus } from '@powersync/react';
import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { agoraMs, type BancoAberto } from './banco.tipos';
import type { Nota } from './esquema';
import { textos } from './textos';

const INSERIR = 'INSERT INTO prova_nota (id, texto, origem, criado_em) VALUES (uuid(), ?, ?, ?)';

function Linha({ rotulo, valor, id }: { rotulo: string; valor: string; id?: string }) {
  return (
    <View style={estilos.linha}>
      <Text style={estilos.rotulo}>{rotulo}</Text>
      <Text style={estilos.valor} testID={id}>
        {valor}
      </Text>
    </View>
  );
}

function Botao({ texto, aoTocar, id }: { texto: string; aoTocar: () => void; id: string }) {
  return (
    <Pressable style={estilos.botao} onPress={aoTocar} testID={id} accessibilityRole="button">
      <Text style={estilos.textoBotao}>{texto}</Text>
    </Pressable>
  );
}

export function TelaProva({ banco }: { banco: BancoAberto }) {
  const { db } = banco;
  const [texto, setTexto] = useState('');
  const [ultima, setUltima] = useState('');
  const [endereco, setEndereco] = useState('');
  const [sessao, setSessao] = useState('');
  const [medicao, setMedicao] = useState('');

  const notas = useQuery<Nota>('SELECT * FROM prova_nota ORDER BY criado_em DESC, id LIMIT 20');
  const total = useQuery<{ n: number }>('SELECT count(*) AS n FROM prova_nota');
  const versao = useQuery<{ v: string }>('SELECT sqlite_version() AS v');
  const perfil = useQuery<{ display_name: string | null }>('SELECT display_name FROM profile');
  const estado = useStatus();

  async function gravar(quantas: number) {
    const base = texto.trim() === '' ? 'nota' : texto.trim();
    const t0 = agoraMs();
    await db.writeTransaction(async (tx) => {
      for (let i = 0; i < quantas; i++) {
        await tx.execute(INSERIR, [
          quantas === 1 ? base : `${base} ${i + 1}`,
          banco.origem,
          new Date().toISOString(),
        ]);
      }
    });
    setUltima(`${quantas} em ${(agoraMs() - t0).toFixed(0)} ms`);
    setTexto('');
  }

  async function apagar() {
    await db.execute('DELETE FROM prova_nota');
    setUltima('');
  }

  // A mesma medição nas duas plataformas, para os números poderem ser comparados.
  async function medir() {
    setMedicao(textos.medindo);
    const agora = new Date().toISOString();
    const t0 = agoraMs();
    await db.writeTransaction(async (tx) => {
      for (let i = 0; i < 1000; i++) {
        await tx.execute(INSERIR, [`medida junta ${i + 1}`, banco.origem, agora]);
      }
    });
    const t1 = agoraMs();
    for (let i = 0; i < 100; i++) {
      await db.execute(INSERIR, [`medida solta ${i + 1}`, banco.origem, agora]);
    }
    const t2 = agoraMs();
    const linhas = await db.getAll('SELECT * FROM prova_nota');
    const t3 = agoraMs();
    await db.getAll("SELECT id FROM prova_nota WHERE texto LIKE '%solta 5%'");
    const t4 = agoraMs();
    const ms = (a: number, b: number) => (b - a).toFixed(0);
    setMedicao(
      `mil=${ms(t0, t1)} cem=${ms(t1, t2)} ler=${ms(t2, t3)} busca=${ms(t3, t4)} linhas=${linhas.length}`,
    );
  }

  async function conectar() {
    await db.connect({
      powerSyncEndpoint: endereco.trim(),
      authenticator: { resolveCredentials: async () => sessao.trim() },
    });
  }

  return (
    <ScrollView
      style={estilos.tela}
      contentContainerStyle={estilos.conteudo}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={estilos.titulo}>{textos.titulo}</Text>

      <Linha rotulo={textos.plataforma} valor={Platform.OS} id="plataforma" />
      <Linha rotulo={textos.motor} valor={banco.motor} id="motor" />
      <Linha rotulo={textos.cifrado} valor={banco.cifrado ? textos.sim : textos.nao} id="cifrado" />
      <Linha rotulo={textos.chave} valor={banco.ondeMoraAChave} />
      <Linha
        rotulo={textos.tempos}
        valor={`${banco.tempoChaveMs.toFixed(0)} ms + ${banco.tempoAbrirMs.toFixed(0)} ms`}
        id="tempos"
      />
      <Linha rotulo={textos.versao} valor={versao.data[0]?.v ?? ''} id="versao" />

      <TextInput
        style={estilos.campo}
        value={texto}
        onChangeText={setTexto}
        placeholder={textos.campo}
        testID="campo"
      />
      <View style={estilos.botoes}>
        <Botao texto={textos.gravar} aoTocar={() => void gravar(1)} id="gravar" />
        <Botao texto={textos.gravarCem} aoTocar={() => void gravar(100)} id="gravar-cem" />
        <Botao texto={textos.apagar} aoTocar={() => void apagar()} id="apagar" />
        <Botao texto={textos.medir} aoTocar={() => void medir()} id="medir" />
      </View>

      <Linha rotulo={textos.total} valor={String(total.data[0]?.n ?? 0)} id="total" />
      <Linha rotulo={textos.ultimaGravacao} valor={ultima} id="ultima" />
      <Linha rotulo={textos.medicao} valor={medicao} id="medicao" />

      <Text style={estilos.secao}>{textos.lista}</Text>
      {notas.data.length === 0 ? <Text style={estilos.valor}>{textos.vazia}</Text> : null}
      {notas.data.map((nota) => (
        <Text key={nota.id} style={estilos.nota} testID="nota">
          {nota.texto} ({nota.origem})
        </Text>
      ))}

      <Text style={estilos.secao}>{textos.sincronizacao}</Text>
      <TextInput
        style={estilos.campo}
        value={endereco}
        onChangeText={setEndereco}
        placeholder={textos.endereco}
        autoCapitalize="none"
        testID="endereco"
      />
      <TextInput
        style={estilos.campo}
        value={sessao}
        onChangeText={setSessao}
        placeholder={textos.sessao}
        autoCapitalize="none"
        secureTextEntry
        testID="sessao"
      />
      <View style={estilos.botoes}>
        <Botao texto={textos.conectar} aoTocar={() => void conectar()} id="conectar" />
        <Botao texto={textos.desconectar} aoTocar={() => void db.disconnect()} id="desconectar" />
      </View>
      <Linha
        rotulo={textos.estado}
        valor={estado.connected ? textos.conectado : textos.desconectado}
        id="estado"
      />
      <Linha
        rotulo={textos.perfil}
        valor={perfil.data[0]?.display_name ?? textos.nenhumPerfil}
        id="perfil"
      />
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#ffffff' },
  conteudo: { padding: 16, paddingTop: 48, gap: 8 },
  titulo: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  secao: { fontSize: 16, fontWeight: '700', marginTop: 16 },
  linha: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  rotulo: { fontWeight: '700' },
  valor: { flexShrink: 1 },
  campo: { borderWidth: 1, borderColor: '#888888', borderRadius: 6, padding: 10, fontSize: 16 },
  botoes: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  botao: { backgroundColor: '#1f4d3a', borderRadius: 6, paddingVertical: 10, paddingHorizontal: 14 },
  textoBotao: { color: '#ffffff', fontWeight: '700' },
  nota: { paddingVertical: 4, borderBottomWidth: 1, borderBottomColor: '#dddddd' },
});
