import React from 'react';
import { Button, Card } from '@/shared/components';
import { FormField } from '@/features/profile/components/FormField';
import { SubScreen } from '@/features/profile/components/SubScreen';
import { useEditProfile } from '@/features/profile/hooks/useEditProfile';
import { styles } from './EditProfileScreen.styles';

export function EditProfileScreen() {
  const { control, errors, isDirty, save } = useEditProfile();
  return (
    <SubScreen title="Edit profile">
      <Card style={styles.card}>
        <FormField control={control} name="name" label="Name" error={errors.name?.message} />
        <FormField control={control} name="email" label="Email" error={errors.email?.message} keyboardType="email-address" autoCapitalize="none" />
        <Button label="Save" disabled={!isDirty} onPress={save} />
      </Card>
    </SubScreen>
  );
}
