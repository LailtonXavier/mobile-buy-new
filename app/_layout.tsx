import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import AuthGuard from '@/components/auth/AuthGuard';
import ToastProvider from './providers/ToastProvider';

const queryClient = new QueryClient();

export default function RootLayout() {

  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
          <AuthGuard>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} /> 
            <Stack.Screen name="(chat)" options={{ headerShown: false }} />
          </Stack>
          <StatusBar style="dark" />
          </AuthGuard>
      </ToastProvider>
    </QueryClientProvider>
  );
}