import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ShioriProvider } from '@/context/ShioriContext';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ShioriProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="camera"
            options={{ presentation: 'modal', headerShown: false }}
          />
          <Stack.Screen name="shiori/[id]" options={{ headerShown: false }} />
          <Stack.Screen name="book/[title]" options={{ headerShown: false }} />
        </Stack>
      </ShioriProvider>
    </SafeAreaProvider>
  );
}
