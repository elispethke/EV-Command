import React from 'react';
import { Button, Card } from '@/shared/components';
import { useTranslation } from '@/shared/i18n';
import { FormField } from '@/features/profile/components/FormField';
import { SubScreen } from '@/features/profile/components/SubScreen';
import { useEditProfile } from '@/features/profile/hooks/useEditProfile';
import { styles } from './EditProfileScreen.styles';

export function EditProfileScreen() {
  const { t } = useTranslation();
  const { control, errors, isDirty, save } = useEditProfile();
  return (
    <SubScreen title={t('profile.editProfile')}>
      <Card style={styles.card}>
        <FormField control={control} name="name" label={t('profile.edit.name')} error={errors.name?.message} />
        <FormField
          control={control}
          name="email"
          label={t('profile.edit.email')}
          error={errors.email?.message}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Button label={t('profile.edit.save')} disabled={!isDirty} onPress={save} />
      </Card>
    </SubScreen>
  );
}
