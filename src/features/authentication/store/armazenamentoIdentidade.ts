import { create } from 'zustand';
import { IdentidadeUsuario } from '@/features/authentication/types/autenticacao.tipos';

// Nome e e-mail exibidos no app (Home, Profile). Vivem aqui, e não no Firebase User, porque
// updateProfile não dispara onAuthStateChanged: sem este espelho a Home mostraria o nome antigo.
interface IdentityState {
  identity: IdentidadeUsuario;
  setIdentity: (patch: Partial<IdentidadeUsuario>) => void;
}

export const useArmazenamentoIdentidade = create<IdentityState>(set => ({
  identity: { name: 'Driver', email: '' },
  setIdentity: patch => set(s => ({ identity: { ...s.identity, ...patch } })),
}));
