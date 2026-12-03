import { ParametrosAbas } from '@/shared/types';

// Qual aba aparece "ativa" quando uma tela oculta está aberta.
export const PARENT_TAB: Partial<Record<keyof ParametrosAbas, keyof ParametrosAbas>> = {
  EditProfile: 'Profile',
  MyVehicle: 'Profile',
  Notifications: 'Profile',
  Preferences: 'Profile',
  Security: 'Profile',
  Help: 'Profile',
};
