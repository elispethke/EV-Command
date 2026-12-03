import { QueryClient } from '@tanstack/react-query';
import { appConfig } from '@/shared/config';

// Um único QueryClient por app: cache compartilhado entre telas.
export const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: appConfig.queryRetries, staleTime: 60_000, refetchOnWindowFocus: false } },
});
