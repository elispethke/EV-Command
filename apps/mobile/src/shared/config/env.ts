export type AppEnv = 'development' | 'staging' | 'production';

// Definido por perfil no eas.json (EXPO_PUBLIC_APP_ENV). Sem valor, assume desenvolvimento.
const rawEnv = process.env.EXPO_PUBLIC_APP_ENV;
const appEnv: AppEnv = rawEnv === 'staging' || rawEnv === 'production' ? rawEnv : 'development';
const isTest = process.env.NODE_ENV === 'test';

export const appConfig = {
  env: appEnv,
  isProduction: appEnv === 'production',
  isTest,
  // Latência simulada do "backend" local; zero nos testes para não depender de timers.
  apiLatencyMs: isTest ? 0 : 450,
  // Tentativas extras do TanStack Query antes de mostrar erro (zero nos testes: falha rápida).
  queryRetries: isTest ? 0 : 1,
  // Força o idioma (ex.: E2E em inglês); sem valor, usa o idioma do aparelho.
  localeOverride: process.env.EXPO_PUBLIC_LOCALE,
  // DSN do Sentry. Sem valor (ou nos testes) o monitoramento fica desligado.
  sentryDsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
} as const;
