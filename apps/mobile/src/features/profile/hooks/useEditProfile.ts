import { Alert } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { i18n } from '@/shared/i18n';
import { useGoBack } from '@/shared/hooks';
import { useIdentityStore } from '@/features/authentication';
import { EditProfileForm, editProfileSchema } from '@/features/profile/schemas/profileSchemas';

export function useEditProfile() {
  const identity = useIdentityStore(s => s.identity);
  const setIdentity = useIdentityStore(s => s.setIdentity);
  const goBack = useGoBack();
  const {
    control,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<EditProfileForm>({ resolver: zodResolver(editProfileSchema), defaultValues: identity });

  const save = handleSubmit(d => {
    setIdentity(d);
    Alert.alert(i18n.t('profile.edit.updated'));
    goBack();
  });

  return { control, errors, isDirty, save };
}
