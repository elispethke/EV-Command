import { TabParamList } from '@/shared/types';

// Qual aba aparece "ativa" quando uma tela oculta está aberta.
export const PARENT_TAB: Partial<Record<keyof TabParamList, keyof TabParamList>> = {
  EditProfile: 'Profile',
  MyVehicle: 'Profile',
  Notifications: 'Profile',
  Preferences: 'Profile',
  Security: 'Profile',
  Help: 'Profile',
};
