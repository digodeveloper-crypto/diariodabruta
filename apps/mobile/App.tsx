// Prova B3e (descartável): agenda uma notificação local e mostra o estado das permissões.
// Tudo o que a prova mede vem de fora, por adb (prova/medir-notificacao.mjs): o app só agenda.
// Textos de tela são de prova, não são texto de interface definitivo.
import * as Linking from 'expo-linking';
import * as Notifications from 'expo-notifications';
import { useCallback, useEffect, useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';

const CANAL = 'lembretes-prova';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

function registra(linha: string) {
  // O adb lê isto em `logcat -s ReactNativeJS`, junto com a hora do aparelho.
  console.log(`B3E ${linha}`);
}

async function garanteCanal() {
  await Notifications.setNotificationChannelAsync(CANAL, {
    name: 'Lembretes (prova)',
    importance: Notifications.AndroidImportance.HIGH,
  });
}

/** Agenda uma notificação para a hora absoluta `epochMs` (relógio do aparelho). */
async function agenda(epochMs: number, entrega: 'bestEffort' | 'alarmClock', etiqueta: string) {
  await garanteCanal();
  const id = await Notifications.scheduleNotificationAsync({
    content: { title: `Prova B3e ${etiqueta}`, body: 'Lembrete de prova.', data: { etiqueta, epochMs } },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: new Date(epochMs),
      channelId: CANAL,
      ...(entrega === 'alarmClock' ? { delivery: 'alarmClock' as const } : {}),
    },
  });
  registra(`agendada etiqueta=${etiqueta} entrega=${entrega} alvo=${epochMs} id=${id} agora=${Date.now()}`);
  return id;
}

async function trataLink(url: string | null) {
  if (!url) return;
  const u = new URL(url);
  const acao = u.host || u.pathname.replace(/^\/+/, '');
  registra(`link acao=${acao} url=${url}`);
  if (acao === 'agendar') {
    const alvo = Number(u.searchParams.get('alvo'));
    const entrega = u.searchParams.get('entrega') === 'alarmClock' ? 'alarmClock' : 'bestEffort';
    const etiqueta = u.searchParams.get('etiqueta') ?? 'sem-nome';
    if (Number.isFinite(alvo) && alvo > 0) await agenda(alvo, entrega, etiqueta);
  } else if (acao === 'cancelar') {
    await Notifications.cancelAllScheduledNotificationsAsync();
    registra('todas as agendadas canceladas');
  } else if (acao === 'estado') {
    const agendadas = await Notifications.getAllScheduledNotificationsAsync();
    const perm = await Notifications.getPermissionsAsync();
    const exato = await Notifications.getExactAlarmPermissionsAsync();
    registra(`estado notificacao=${perm.status} alarmeExato=${exato.status} agendadas=${agendadas.length}`);
  }
}

export default function App() {
  const [estado, setEstado] = useState('...');
  const [marcada, setMarcada] = useState('nenhuma');

  const atualiza = useCallback(async () => {
    const perm = await Notifications.getPermissionsAsync();
    const exato = await Notifications.getExactAlarmPermissionsAsync();
    const agendadas = await Notifications.getAllScheduledNotificationsAsync();
    setEstado(
      `notificação: ${perm.status} (pode pedir de novo: ${String(perm.canAskAgain)})\n` +
        `alarme exato: ${exato.status}\nagendadas: ${agendadas.length}`,
    );
  }, []);

  useEffect(() => {
    void Linking.getInitialURL().then((url) => trataLink(url)).then(atualiza);
    const sub = Linking.addEventListener('url', (e) => void trataLink(e.url).then(atualiza));
    const recebida = Notifications.addNotificationReceivedListener((n) =>
      registra(`recebida-em-primeiro-plano etiqueta=${String(n.request.content.data?.etiqueta)} agora=${Date.now()}`),
    );
    return () => {
      sub.remove();
      recebida.remove();
    };
  }, [atualiza]);

  return (
    <ScrollView contentContainerStyle={estilos.tela}>
      <Text testID="titulo" style={estilos.titulo}>Prova B3e</Text>
      <Text testID="estado">{estado}</Text>
      <Text testID="marcada">Marcada para: {marcada}</Text>
      <View style={estilos.linha}>
        <Button
          title="Pedir permissão de notificação"
          onPress={() => void Notifications.requestPermissionsAsync().then(atualiza)}
        />
      </View>
      {[1, 10, 60, 480].map((min) => (
        <View key={min} style={estilos.linha}>
          <Button
            title={min === 480 ? 'Agendar daqui a 8 horas' : `Agendar daqui a ${min} min`}
            onPress={() => {
              const alvo = Date.now() + min * 60_000;
              void agenda(alvo, 'bestEffort', `botao-${min}min`).then(() => {
                setMarcada(new Date(alvo).toLocaleTimeString('pt-BR'));
                return atualiza();
              });
            }}
          />
        </View>
      ))}
      <View style={estilos.linha}>
        <Button title="Atualizar estado" onPress={() => void atualiza()} />
      </View>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  tela: { padding: 24, paddingTop: 64, gap: 12 },
  titulo: { fontSize: 22, fontWeight: '600' },
  linha: { marginTop: 8 },
});
