import { useEffect, useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { NavegacaoPilhaAutenticacao } from '@/shared/types';
import { mensagemErroAutenticacao, enviarEmailRedefinicao } from '@/features/authentication/services/servicoAutenticacao';
import { FormularioEsqueciSenha, esquemaEsqueciSenha } from '@/features/authentication/schemas/esquemasAutenticacao';
import { StatusBotao } from '@/features/authentication/types/autenticacao.tipos';

export function useEsqueciSenha() {
  const navigation = useNavigation<NavegacaoPilhaAutenticacao>();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormularioEsqueciSenha>({ resolver: zodResolver(esquemaEsqueciSenha), defaultValues: { email: '' } });
  const [status, setStatus] = useState<StatusBotao>('idle');
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const mounted = useRef(true);
  useEffect(
    () => () => {
      mounted.current = false;
    },
    [],
  );

  const submit = handleSubmit(async d => {
    setFormError(null);
    setStatus('loading');
    try {
      await enviarEmailRedefinicao(d.email);
      if (mounted.current) {
        setSent(true);
        setStatus('idle');
      }
    } catch (e) {
      if (mounted.current) {
        setFormError(mensagemErroAutenticacao(e));
        setStatus('idle');
      }
    }
  });

  return {
    control,
    errors,
    status,
    sent,
    formError,
    submit,
    goBack: () => navigation.goBack(),
    goToLogin: () => navigation.navigate('Login'),
  };
}
