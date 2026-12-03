import { House } from 'lucide-react-native';
import { TranslationKey } from '@/shared/i18n';

export type TabRouteName = 'Home' | 'Stations' | 'Route' | 'Analytics' | 'Profile';

export interface TabMeta {
  labelKey: TranslationKey;
  Icon: typeof House;
}
