import { create } from 'zustand';
import { AuthUser } from '@/features/authentication/types/auth.types';

// Estado de sessão. `initializing` fica true até o Firebase responder pela 1ª vez:
// nenhuma tela (Home ou Login) é decidida antes disso.
interface AuthState {
  user: AuthUser | null;
  initializing: boolean;
  introDone: boolean; // a Splash já terminou?
  setUser: (u: AuthUser | null) => void;
  finishIntro: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  initializing: true,
  introDone: false,
  setUser: (user) => set({ user, initializing: false }),
  finishIntro: () => set({ introDone: true }),
}));
