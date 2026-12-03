import { useNavigation } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { NavegacaoPilhaAutenticacao } from '@/shared/types';
import { entrarComEmail, entrarComGoogle } from '@/features/authentication/services/servicoAutenticacao';
import { FormularioLogin, esquemaLogin } from '@/features/authentication/schemas/esquemasAutenticacao';
import { useEnviarAutenticacao } from './useEnviarAutenticacao';

export function useLogin() {
  const navigation = useNavigation<NavegacaoPilhaAutenticacao>();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormularioLogin>({ resolver: zodResolver(esquemaLogin), defaultValues: { email: '', password: '' } });
  const { status, googleBusy, formError, runWithEmail, runWithGoogle } = useEnviarAutenticacao();

  const submit = handleSubmit(d => runWithEmail(() => entrarComEmail(d.email, d.password)));
  const signInGoogle = () => runWithGoogle(() => entrarComGoogle());

  return {
    control,
    errors,
    status,
    googleBusy,
    formError,
    submit,
    signInGoogle,
    goToForgotPassword: () => navigation.navigate('ForgotPassword'),
    goToRegister: () => navigation.navigate('Register'),
  };
}
