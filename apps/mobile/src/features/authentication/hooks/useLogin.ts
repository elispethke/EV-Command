import { useNavigation } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AuthStackNavigation } from '@/shared/types';
import { signInWithEmail, signInWithGoogle } from '@/features/authentication/services/authService';
import { LoginForm, loginSchema } from '@/features/authentication/schemas/authSchemas';
import { useAuthSubmit } from './useAuthSubmit';

export function useLogin() {
  const navigation = useNavigation<AuthStackNavigation>();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema), defaultValues: { email: '', password: '' } });
  const { status, googleBusy, formError, runWithEmail, runWithGoogle } = useAuthSubmit();

  const submit = handleSubmit(d => runWithEmail(() => signInWithEmail(d.email, d.password)));
  const signInGoogle = () => runWithGoogle(() => signInWithGoogle());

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
