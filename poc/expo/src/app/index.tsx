import { Link } from 'expo-router';
import { Text, View } from 'react-native';

export default function Home() {
  return (
    <View style={{ padding: 24, gap: 16 }}>
      <Text accessibilityRole="header" style={{ fontSize: 28, fontWeight: '700' }}>
        ¿No te contestan? Contéstame.
      </Text>
      <Link href="/c/demo-token">Abrir una reclamación de ejemplo</Link>
      <Link href="/push">Probar avisos</Link>
    </View>
  );
}
