import { create } from 'zustand';
import { UserIdentity } from '@/features/authentication/types/auth.types';

// Nome e e-mail exibidos no app (Home, Profile). Vivem aqui, e não no Firebase User, porque
// updateProfile não dispara onAuthStateChanged: sem este espelho a Home mostraria o nome antigo.
interface IdentityState {
  identity: UserIdentity;
  setIdentity: (patch: Partial<UserIdentity>) => void;
}

export const useIdentityStore = create<IdentityState>((set) => ({
  identity: { name: 'Driver', email: '' },
  setIdentity: (patch) => set((s) => ({ identity: { ...s.identity, ...patch } })),
}));
