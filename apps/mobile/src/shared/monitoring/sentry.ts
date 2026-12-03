import * as Sentry from '@sentry/react-native';
import { appConfig } from '@/shared/config';
import { setErrorReporter } from '@/shared/utils/logger';

// Liga o Sentry só quando há DSN: sem ele (desenvolvimento, testes) nada é enviado e o app roda igual.
export function initMonitoring() {
  if (!appConfig.sentryDsn || appConfig.isTest) return;
  Sentry.init({
    dsn: appConfig.sentryDsn,
    environment: appConfig.env,
    tracesSampleRate: appConfig.isProduction ? 0.2 : 1,
    sendDefaultPii: false, // nunca envia e-mail/IP do usuário
  });
  // Todo logger.error(...) do app passa a virar um evento no Sentry.
  setErrorReporter((message, error, context) => {
    Sentry.captureException(error instanceof Error ? error : new Error(message), { extra: { message, ...context } });
  });
}

// Associa os eventos ao usuário logado pelo uid (sem dados pessoais).
export const setMonitoringUser = (uid: string | null) => Sentry.setUser(uid ? { id: uid } : null);

// Sem DSN o Sentry não é inicializado, então também não envolvemos o app (evita o aviso de wrap antes do init).
export const wrapWithMonitoring: typeof Sentry.wrap = component =>
  appConfig.sentryDsn && !appConfig.isTest ? Sentry.wrap(component) : component;
