import { House } from 'lucide-react-native';
import { TranslationKey } from '@/shared/i18n';

export type NomeRotaAba = 'Home' | 'Stations' | 'Route' | 'Analytics' | 'Profile';

export interface MetaAba {
  labelKey: TranslationKey;
  Icon: typeof House;
}
