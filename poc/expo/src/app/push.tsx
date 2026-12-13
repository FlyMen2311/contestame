import * as Notifications from 'expo-notifications';
import { useState } from 'react';
import { Button, Platform, Text, View } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function Push() {
  const [status, setStatus] = useState('Sin registrar');

  async function register() {
    if (Platform.OS === 'web') return setStatus('Los avisos push solo existen en la app móvil.');
    const { status: granted } = await Notifications.requestPermissionsAsync();
    if (granted !== 'granted') return setStatus('Permiso denegado.');
    // Native token: lets our own server send straight to APNs/FCM (see the ADR, push section).
    const native = await Notifications.getDevicePushTokenAsync();
    setStatus(`Token nativo (${native.type}): ${String(native.data).slice(0, 24)}…`);
  }

  async function local() {
    await Notifications.scheduleNotificationAsync({
      content: { title: 'Tu plazo vence mañana', body: 'Abre Contéstame para el siguiente paso.' },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 5 },
    });
    setStatus('Aviso local programado en 5 s.');
  }

  return (
    <View style={{ padding: 24, gap: 12 }}>
      <Button title="Activar avisos" onPress={register} />
      <Button title="Aviso local en 5 s" onPress={local} />
      <Text accessibilityLiveRegion="polite">{status}</Text>
    </View>
  );
}
