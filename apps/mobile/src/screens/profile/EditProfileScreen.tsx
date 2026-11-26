import React from 'react';
import { Alert } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { FormField } from '../../components/FormField';
import { spacing } from '../../theme';
import { useSettingsStore } from '../../store/settingsStore';
import { useGoBack } from '../../navigation/useGoBack';
import { SubScreen } from './SubScreen';

const schema = z.object({ name: z.string().trim().min(2, 'At least 2 characters'), email: z.string().trim().email('Enter a valid email') });
type Form = z.infer<typeof schema>;

export function EditProfileScreen() {
  const user = useSettingsStore((s) => s.user);
  const setUser = useSettingsStore((s) => s.setUser);
  const goBack = useGoBack();
  const { control, handleSubmit, formState: { errors, isDirty } } = useForm<Form>({ resolver: zodResolver(schema), defaultValues: user });
  return (
    <SubScreen title="Edit profile">
      <Card style={{ gap: spacing.md }}>
        <FormField control={control} name="name" label="Name" error={errors.name?.message} />
        <FormField control={control} name="email" label="Email" error={errors.email?.message} keyboardType="email-address" autoCapitalize="none" />
        <Button label="Save" disabled={!isDirty} onPress={handleSubmit((d) => { setUser(d); Alert.alert('Profile updated'); goBack(); })} />
      </Card>
    </SubScreen>
  );
}
