import { useEffect, useRef, useState } from 'react';
import { mensagemErroAutenticacao } from '@/features/authentication/services/servicoAutenticacao';
import { StatusBotao } from '@/features/authentication/types/autenticacao.tipos';

// Ciclo de envio comum a Login e Cadastro: e-mail/senha e Google compartilham a mesma trava,
// o mesmo erro de formulário e o mesmo estado do botão principal.
export function useEnviarAutenticacao() {
  const [status, setStatus] = useState<StatusBotao>('idle');
  const [googleBusy, setGoogleBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const busy = useRef(false); // trava síncrona: dois toques rápidos não disparam dois envios
  const mounted = useRef(true);
  useEffect(
    () => () => {
      mounted.current = false;
    },
    [],
  );

  const run = async (fn: () => Promise<unknown>, onState: (b: boolean) => void) => {
    if (busy.current) return;
    busy.current = true;
    setFormError(null);
    onState(true);
    try {
      await fn();
      if (mounted.current) setStatus('success');
    } catch (e) {
      if (mounted.current) {
        setFormError(mensagemErroAutenticacao(e));
        setStatus('idle');
      }
    } finally {
      busy.current = false;
      if (mounted.current) onState(false);
    }
  };

  const runWithEmail = (fn: () => Promise<unknown>) => run(fn, b => b && setStatus('loading'));
  const runWithGoogle = (fn: () => Promise<unknown>) => run(fn, setGoogleBusy);

  return { status, googleBusy, formError, runWithEmail, runWithGoogle };
}
