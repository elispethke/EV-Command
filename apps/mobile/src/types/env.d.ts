// As variáveis abaixo são substituídas em build: EV_EMULATOR pelo babel (transform-inline-environment-variables)
// e EXPO_PUBLIC_* / NODE_ENV pelo Metro/Expo.
declare const process: {
  env: {
    EV_EMULATOR?: string;
    EXPO_PUBLIC_APP_ENV?: string;
    EXPO_PUBLIC_LOCALE?: string;
    EXPO_PUBLIC_SENTRY_DSN?: string;
    NODE_ENV?: string;
  };
};
