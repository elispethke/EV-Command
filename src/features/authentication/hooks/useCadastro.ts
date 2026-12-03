import { useNavigation } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { NavegacaoPilhaAutenticacao } from '@/shared/types';
import { entrarComGoogle, cadastrarComEmail } from '@/features/authentication/services/servicoAutenticacao';
import { FormularioCadastro, esquemaCadastro } from '@/features/authentication/schemas/esquemasAutenticacao';
import { useEnviarAutenticacao } from './useEnviarAutenticacao';

export function useCadastro() {
  const navigation = useNavigation<NavegacaoPilhaAutenticacao>();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormularioCadastro>({
    resolver: zodResolver(esquemaCadastro),
    defaultValues: { fullName: '', email: '', password: '', confirmPassword: '', acceptTerms: false },
  });
  const { status, googleBusy, formError, runWithEmail, runWithGoogle } = useEnviarAutenticacao();

  const submit = handleSubmit(d => runWithEmail(() => cadastrarComEmail(d.fullName, d.email, d.password)));
  const signInGoogle = () => runWithGoogle(() => entrarComGoogle());

  return {
    control,
    errors,
    status,
    googleBusy,
    formError,
    submit,
    signInGoogle,
    goBack: () => navigation.goBack(),
    goToLogin: () => navigation.navigate('Login'),
  };
}
