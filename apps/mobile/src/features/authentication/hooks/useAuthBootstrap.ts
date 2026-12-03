import { useEffect } from 'react';
import { connectEmulatorsIfEnabled } from '@/services/firebase/emulator';
import { onAuthChanged } from '@/features/authentication/services/authService';
import { setMonitoringUser } from '@/shared/monitoring';
import { useAuthStore } from '@/features/authentication/store/authStore';
import { useIdentityStore } from '@/features/authentication/store/identityStore';

// Assina o estado de autenticação do Firebase (persistência de sessão é nativa do SDK).
export function useAuthBootstrap() {
  const setUser = useAuthStore(s => s.setUser);
  useEffect(() => {
    connectEmulatorsIfEnabled(); // antes de qualquer chamada ao Auth
    return onAuthChanged(user => {
      if (user) useIdentityStore.getState().setIdentity({ name: user.displayName || 'Driver', email: user.email ?? '' });
      setMonitoringUser(user?.uid ?? null);
      setUser(user);
    });
  }, [setUser]);
}
