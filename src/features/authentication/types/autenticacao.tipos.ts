import { User } from '@react-native-firebase/auth';

export type UsuarioAutenticado = User;

// Estado visual dos botões de envio: bloqueia envios simultâneos e mostra o resultado.
export type StatusBotao = 'idle' | 'loading' | 'success';

export interface IdentidadeUsuario {
  name: string;
  email: string;
}
