import { Alert } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { i18n } from '@/shared/i18n';
import { useVoltar } from '@/shared/hooks';
import { useArmazenamentoIdentidade } from '@/features/authentication';
import { FormularioEditarPerfil, esquemaEditarPerfil } from '@/features/profile/schemas/esquemasPerfil';

export function useEditarPerfil() {
  const identity = useArmazenamentoIdentidade(s => s.identity);
  const setIdentity = useArmazenamentoIdentidade(s => s.setIdentity);
  const goBack = useVoltar();
  const {
    control,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<FormularioEditarPerfil>({ resolver: zodResolver(esquemaEditarPerfil), defaultValues: identity });

  const save = handleSubmit(d => {
    setIdentity(d);
    Alert.alert(i18n.t('profile.edit.updated'));
    goBack();
  });

  return { control, errors, isDirty, save };
}
