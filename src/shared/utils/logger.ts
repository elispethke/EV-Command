import { configuracaoApp } from '@/shared/config';

type Context = Record<string, unknown>;
type ErrorReporter = (message: string, error: unknown, context?: Context) => void;

// Ponto único de saída de logs. Em produção só erros passam, e podem ser enviados a um
// serviço de monitoramento registrando um reporter, sem tocar nos chamadores.
let reporter: ErrorReporter | null = null;
export const setErrorReporter = (fn: ErrorReporter | null) => {
  reporter = fn;
};

const verbose = !configuracaoApp.isProduction && !configuracaoApp.isTest;

export const logger = {
  debug: (message: string, context?: Context) => {
    if (verbose) console.debug(`[debug] ${message}`, context ?? '');
  },
  info: (message: string, context?: Context) => {
    if (verbose) console.info(`[info] ${message}`, context ?? '');
  },
  warn: (message: string, context?: Context) => {
    if (!configuracaoApp.isTest) console.warn(`[warn] ${message}`, context ?? '');
  },
  error: (message: string, error?: unknown, context?: Context) => {
    if (!configuracaoApp.isTest) console.error(`[error] ${message}`, error ?? '', context ?? '');
    reporter?.(message, error, context);
  },
};
