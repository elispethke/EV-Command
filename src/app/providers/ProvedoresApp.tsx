import React from 'react';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClientProvider } from '@tanstack/react-query';
import { clienteQuery } from '@/infrastructure/api';
import { LimiteDeErro } from '@/shared/components';
import '@/shared/i18n';
import { styles } from './ProvedoresApp.estilos';

export function ProvedoresApp({ children }: { children: React.ReactNode }) {
  return (
    <GestureHandlerRootView style={styles.root}>
      <QueryClientProvider client={clienteQuery}>
        <SafeAreaProvider>
          <StatusBar barStyle="light-content" />
          <LimiteDeErro>{children}</LimiteDeErro>
        </SafeAreaProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
