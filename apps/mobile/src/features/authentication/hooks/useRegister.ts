import { useNavigation } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AuthStackNavigation } from '@/shared/types';
import { signInWithGoogle, signUpWithEmail } from '@/features/authentication/services/authService';
import { RegisterForm, registerSchema } from '@/features/authentication/schemas/authSchemas';
import { useAuthSubmit } from './useAuthSubmit';

export function useRegister() {
  const navigation = useNavigation<AuthStackNavigation>();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: '', email: '', password: '', confirmPassword: '', acceptTerms: false },
  });
  const { status, googleBusy, formError, runWithEmail, runWithGoogle } = useAuthSubmit();

  const submit = handleSubmit(d => runWithEmail(() => signUpWithEmail(d.fullName, d.email, d.password)));
  const signInGoogle = () => runWithGoogle(() => signInWithGoogle());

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
