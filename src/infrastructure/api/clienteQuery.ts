import { QueryClient } from '@tanstack/react-query';
import { configuracaoApp } from '@/shared/config';

// Um único QueryClient por app: cache compartilhado entre telas.
export const clienteQuery = new QueryClient({
  defaultOptions: { queries: { retry: configuracaoApp.queryRetries, staleTime: 60_000, refetchOnWindowFocus: false } },
});
