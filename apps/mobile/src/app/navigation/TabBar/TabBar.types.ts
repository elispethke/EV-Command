import { House } from 'lucide-react-native';

export type TabRouteName = 'Home' | 'Stations' | 'Route' | 'Analytics' | 'Profile';

export interface TabMeta {
  label: string;
  Icon: typeof House;
}
