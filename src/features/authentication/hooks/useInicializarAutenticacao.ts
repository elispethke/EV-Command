import { useEffect } from 'react';
import { conectarEmuladoresSeAtivo } from '@/infrastructure/firebase/emuladores';
import { aoMudarAutenticacao } from '@/features/authentication/services/servicoAutenticacao';
import { useArmazenamentoAutenticacao } from '@/features/authentication/store/armazenamentoAutenticacao';
import { useArmazenamentoIdentidade } from '@/features/authentication/store/armazenamentoIdentidade';

// Assina o estado de autenticação do Firebase (persistência de sessão é nativa do SDK).
export function useInicializarAutenticacao() {
  const setUser = useArmazenamentoAutenticacao(s => s.setUser);
  useEffect(() => {
    conectarEmuladoresSeAtivo(); // antes de qualquer chamada ao Auth
    return aoMudarAutenticacao(user => {
      if (user) useArmazenamentoIdentidade.getState().setIdentity({ name: user.displayName || 'Driver', email: user.email ?? '' });
      setUser(user);
    });
  }, [setUser]);
}
