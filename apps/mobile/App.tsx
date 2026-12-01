// CÓDIGO DE PROVA da B3a (PLT-10), não integrar.
//
// Tela descartável da prova de sincronização: cria e edita registro no banco local e mostra
// o que o aparelho tem. Não é tela do app: os textos ficam aqui, e não em packages/texts,
// porque nada disto sobe para o ramo principal.
import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import type { CommonPowerSyncDatabase } from '@powersync/common';
import { openDatabase } from './src/banco';
import { connect, createRecord, editRecord, snapshot, type Delivery, type Snapshot } from './src/sincronizacao';

export default function App() {
  const db = useRef<CommonPowerSyncDatabase | null>(null);
  const deliveries = useRef<Delivery[]>([]);
  const [state, setState] = useState<Snapshot | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [text, setText] = useState('');

  useEffect(() => {
    let alive = true;
    let timer: ReturnType<typeof setInterval> | null = null;
    const opened = openDatabase();
    void (async () => {
      await opened.init();
      if (!alive) return;
      db.current = opened;
      connect(opened, (results) => deliveries.current.push(...results));
      const read = async () => {
        const next = await snapshot(opened, [...deliveries.current]);
        if (alive) setState(next);
      };
      await read();
      timer = setInterval(() => void read().catch((cause) => setError(String(cause))), 500);
    })().catch((cause) => setError(String(cause)));
    return () => {
      alive = false;
      if (timer !== null) clearInterval(timer);
      void opened.close();
    };
  }, []);

  const run = (action: (opened: CommonPowerSyncDatabase) => Promise<void>) => {
    const opened = db.current;
    if (opened === null) return;
    action(opened)
      .then(() => setText(''))
      .catch((cause) => setError(String(cause)));
  };

  return (
    <ScrollView contentContainerStyle={styles.screen} keyboardShouldPersistTaps="always">
      <Text style={styles.title}>Prova B3a: registro sem sinal</Text>
      {error !== null && <Text testID="erro">{error}</Text>}
      {state === null ? (
        <Text testID="abrindo">Abrindo o banco local…</Text>
      ) : (
        <>
          <Text>
            {state.conectado ? 'Com sinal' : 'Sem sinal'} · {state.pendentes} na fila de envio
          </Text>
          <TextInput
            testID="texto"
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder="Texto do registro"
            autoCapitalize="none"
            autoCorrect={false}
          />
          <Pressable
            testID="criar"
            style={styles.button}
            disabled={state.veiculo === null}
            onPress={() => run((opened) => createRecord(opened, state.veiculo as string, text))}
          >
            <Text>Criar registro</Text>
          </Pressable>
          {state.registros.map((record) => (
            <View key={record.id} style={styles.row}>
              <Text style={styles.cell}>
                {record.texto} (versão {record.versao ?? 'local'})
              </Text>
              <Pressable
                testID={`editar-${record.id}`}
                style={styles.button}
                onPress={() => run((opened) => editRecord(opened, record.id, text))}
              >
                <Text>Trocar texto</Text>
              </Pressable>
            </View>
          ))}
          {state.conflitos.map((conflict, index) => (
            <Text key={index}>Conflito guardado: {JSON.stringify(conflict.mudancas)}</Text>
          ))}
          {/* O estado inteiro, para o roteiro da prova ler sem depender do desenho da tela. */}
          <Text testID="estado" style={styles.state}>
            {JSON.stringify(state)}
          </Text>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 24, paddingTop: 64, gap: 12 },
  title: { fontSize: 20, fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#888', padding: 8, minHeight: 44 },
  button: { borderWidth: 1, borderColor: '#333', padding: 12, minHeight: 44, alignSelf: 'flex-start' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  cell: { flex: 1 },
  state: { fontSize: 10, color: '#555' },
});
