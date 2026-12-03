import { useState } from 'react';
import { Alert } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { i18n } from '@/shared/i18n';
import { useArmazenamentoConfiguracoes } from '@/features/profile/store/armazenamentoConfiguracoes';
import { FormularioPin, esquemaPin } from '@/features/profile/schemas/esquemasPerfil';

export function usePinSeguranca() {
  const security = useArmazenamentoConfiguracoes(s => s.security);
  const setSecurity = useArmazenamentoConfiguracoes(s => s.setSecurity);
  const [saved, setSaved] = useState(false);
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormularioPin>({ resolver: zodResolver(esquemaPin), defaultValues: { pin: '', confirm: '' } });

  const savePin = handleSubmit(d => {
    setSecurity('pin', d.pin);
    reset();
    setSaved(true);
    Alert.alert(i18n.t('profile.securityScreen.pinUpdated'), i18n.t('profile.securityScreen.pinSaved'));
  });

  return { security, setSecurity, control, errors, savePin, hasPin: !!security.pin || saved };
}
