import { Alert } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useGoBack } from '@/shared/hooks';
import { useIdentityStore } from '@/features/authentication';
import { EditProfileForm, editProfileSchema } from '@/features/profile/schemas/profileSchemas';

export function useEditProfile() {
  const identity = useIdentityStore((s) => s.identity);
  const setIdentity = useIdentityStore((s) => s.setIdentity);
  const goBack = useGoBack();
  const { control, handleSubmit, formState: { errors, isDirty } } = useForm<EditProfileForm>({ resolver: zodResolver(editProfileSchema), defaultValues: identity });

  const save = handleSubmit((d) => { setIdentity(d); Alert.alert('Profile updated'); goBack(); });

  return { control, errors, isDirty, save };
}
