import { appConfig } from '@/shared/config';

export class ApiError extends Error {
  constructor(message: string, readonly status = 500) {
    super(message);
    this.name = 'ApiError';
  }
}

const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));

// "Backend" simulado: resolve a função local depois de uma latência de rede.
// É a única fronteira de dados do app: trocar por fetch/axios contra uma API real
// muda este arquivo e os services das features, nunca telas ou hooks.
export async function mockRequest<T>(resolver: () => T, latencyMs = appConfig.apiLatencyMs): Promise<T> {
  if (latencyMs > 0) await wait(latencyMs);
  return resolver();
}
