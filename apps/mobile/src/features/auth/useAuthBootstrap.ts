import { useEffect } from 'react';
import { connectEmulatorsIfEnabled } from '../../services/firebase/emulator';
import { onAuthChanged } from '../../services/firebase/auth';
import { useSettingsStore } from '../../store/settingsStore';
import { useAuthStore } from './authStore';

// Assina o estado de autenticação do Firebase (persistência de sessão é nativa do SDK).
export function useAuthBootstrap() {
  const setUser = useAuthStore((s) => s.setUser);
  useEffect(() => {
    connectEmulatorsIfEnabled(); // antes de qualquer chamada ao Auth
    return onAuthChanged((user) => {
      if (user) useSettingsStore.getState().setUser({ name: user.displayName || 'Driver', email: user.email ?? '' });
      setUser(user);
    });
  }, [setUser]);
}
