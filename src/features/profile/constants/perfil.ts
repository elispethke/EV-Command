import { TranslationKey } from '@/shared/i18n';

export const CHARGE_LIMITS = [70, 80, 90, 100];

export const FAQ: { id: string; q: TranslationKey; a: TranslationKey }[] = [
  { id: 'slowdown', q: 'profile.helpScreen.q1', a: 'profile.helpScreen.a1' },
  { id: 'range', q: 'profile.helpScreen.q2', a: 'profile.helpScreen.a2' },
  { id: 'data', q: 'profile.helpScreen.q3', a: 'profile.helpScreen.a3' },
];

export const SUPPORT_MAILTO = 'mailto:support@evcommand.app';

export const UNIT_OPTIONS: { value: 'km' | 'mi'; labelKey: TranslationKey }[] = [
  { value: 'km', labelKey: 'profile.prefs.kilometers' },
  { value: 'mi', labelKey: 'profile.prefs.miles' },
];
export const CURRENCY_OPTIONS: { value: 'EUR' | 'USD'; labelKey: TranslationKey }[] = [
  { value: 'EUR', labelKey: 'profile.prefs.euro' },
  { value: 'USD', labelKey: 'profile.prefs.dollar' },
];
export const LANGUAGE_OPTIONS: { value: 'en' | 'pt'; labelKey: TranslationKey }[] = [
  { value: 'en', labelKey: 'profile.prefs.english' },
  { value: 'pt', labelKey: 'profile.prefs.portuguese' },
];
