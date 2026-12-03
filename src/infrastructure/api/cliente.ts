import { configuracaoApp } from '@/shared/config';

export class ErroApi extends Error {
  constructor(message: string, readonly status = 500) {
    super(message);
    this.name = 'ErroApi';
  }
}

const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));

// "Backend" simulado: resolve a função local depois de uma latência de rede.
// É a única fronteira de dados do app: trocar por fetch/axios contra uma API real
// muda este arquivo e os services das features, nunca telas ou hooks.
export async function requisicaoSimulada<T>(resolver: () => T, latencyMs = configuracaoApp.apiLatencyMs): Promise<T> {
  if (latencyMs > 0) await wait(latencyMs);
  return resolver();
}
