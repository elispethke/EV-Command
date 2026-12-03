import { create } from 'zustand';
import { UsuarioAutenticado } from '@/features/authentication/types/autenticacao.tipos';

// Estado de sessão. `initializing` fica true até o Firebase responder pela 1ª vez:
// nenhuma tela (Home ou Login) é decidida antes disso.
interface AuthState {
  user: UsuarioAutenticado | null;
  initializing: boolean;
  introDone: boolean; // a Splash já terminou?
  setUser: (u: UsuarioAutenticado | null) => void;
  finishIntro: () => void;
}

export const useArmazenamentoAutenticacao = create<AuthState>(set => ({
  user: null,
  initializing: true,
  introDone: false,
  setUser: user => set({ user, initializing: false }),
  finishIntro: () => set({ introDone: true }),
}));
