import { User } from '@react-native-firebase/auth';

export type AuthUser = User;

// Estado visual dos botões de envio: bloqueia envios simultâneos e mostra o resultado.
export type ButtonStatus = 'idle' | 'loading' | 'success';

export interface UserIdentity {
  name: string;
  email: string;
}
