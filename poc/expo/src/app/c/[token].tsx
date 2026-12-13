import { useLoaderData } from 'expo-router';
import type { GenerateMetadataFunction, LoaderFunction } from 'expo-server';
import { Text, View } from 'react-native';
import { addWeekdays } from '@/domain/demo-deadline';

// Runs on the server for every request and is stripped from the client bundle.
export const loader = (async (_request, params) => {
  const token = String(params.token);
  return { token, filedOn: '2026-12-14', deadline: addWeekdays('2026-12-14', 15) };
}) satisfies LoaderFunction;

export const generateMetadata: GenerateMetadataFunction = async (_request, params) => ({
  title: `Reclamación ${String(params.token)} · Contéstame`,
  description: 'Tu plazo para que la empresa te conteste, calculado por Contéstame.',
  robots: 'noindex',
});

export default function Complaint() {
  const data = useLoaderData<typeof loader>();
  return (
    <View style={{ padding: 24, gap: 8 }}>
      <Text accessibilityRole="header" style={{ fontSize: 24, fontWeight: '700' }}>
        Reclamación {data.token}
      </Text>
      <Text>Presentada el {data.filedOn}</Text>
      <Text testID="deadline">Fecha límite (demo): {data.deadline}</Text>
    </View>
  );
}
