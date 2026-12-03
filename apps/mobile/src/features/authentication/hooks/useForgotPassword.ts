import { useEffect, useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AuthStackNavigation } from '@/shared/types';
import { authErrorMessage, sendResetEmail } from '@/features/authentication/services/authService';
import { ForgotForm, forgotSchema } from '@/features/authentication/schemas/authSchemas';
import { ButtonStatus } from '@/features/authentication/types/auth.types';

export function useForgotPassword() {
  const navigation = useNavigation<AuthStackNavigation>();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotForm>({ resolver: zodResolver(forgotSchema), defaultValues: { email: '' } });
  const [status, setStatus] = useState<ButtonStatus>('idle');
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
      await sendResetEmail(d.email);
      if (mounted.current) {
        setSent(true);
        setStatus('idle');
      }
    } catch (e) {
      if (mounted.current) {
        setFormError(authErrorMessage(e));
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
