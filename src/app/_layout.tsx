import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { THEME } from '../constants/theme';
import { LocaleProvider, useLocale } from '../i18n/LocaleContext';

function RootNavigator() {
  const { t } = useLocale();

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: THEME.colors.primary,
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: THEME.typography.weights.bold,
            fontSize: THEME.typography.sizes.lg,
          },
          headerTitleAlign: 'center',
          contentStyle: {
            backgroundColor: THEME.colors.background,
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: t.trackMyRepair,
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="quotation"
          options={{
            title: t.quotationTitle,
            headerShown: false,
          }}
        />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: 2,
            staleTime: 1000 * 30,
          },
        },
      }),
  );

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <LocaleProvider>
          <RootNavigator />
        </LocaleProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
