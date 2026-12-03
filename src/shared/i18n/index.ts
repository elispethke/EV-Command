import i18n, { ParseKeys } from 'i18next';
import { initReactI18next, useTranslation } from 'react-i18next';
import { configuracaoApp } from '@/shared/config';
import { en } from './locales/en';
import { pt } from './locales/pt';

export const LANGUAGES = ['en', 'pt'] as const;
export type Language = (typeof LANGUAGES)[number];
export type TranslationKey = ParseKeys;

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: { translation: typeof en };
  }
}

// Idioma do aparelho (Intl existe no Hermes); `EXPO_PUBLIC_LOCALE` força um idioma (ex.: E2E em inglês).
function detectLanguage(): Language {
  const locale = configuracaoApp.localeOverride ?? Intl.DateTimeFormat().resolvedOptions().locale ?? 'en';
  return locale.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, pt: { translation: pt } },
  lng: detectLanguage(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  initAsync: false,
});

export const changeLanguage = (language: Language) => i18n.changeLanguage(language);
// Para textos que chegam como chave (mensagens de validação do Zod, rótulos em constantes).
export const translate = (key: string, options?: Record<string, unknown>): string =>
  String(i18n.t(key as TranslationKey, options as never));
export { i18n, useTranslation };
