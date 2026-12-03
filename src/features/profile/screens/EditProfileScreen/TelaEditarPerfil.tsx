import React from 'react';
import { Botao, Cartao } from '@/shared/components';
import { useTranslation } from '@/shared/i18n';
import { CampoFormulario } from '@/features/profile/components/FormField';
import { SubTela } from '@/features/profile/components/SubScreen';
import { useEditarPerfil } from '@/features/profile/hooks/useEditarPerfil';
import { styles } from './TelaEditarPerfil.estilos';

export function TelaEditarPerfil() {
  const { t } = useTranslation();
  const { control, errors, isDirty, save } = useEditarPerfil();
  return (
    <SubTela title={t('profile.editProfile')}>
      <Cartao style={styles.card}>
        <CampoFormulario control={control} name="name" label={t('profile.edit.name')} error={errors.name?.message} />
        <CampoFormulario
          control={control}
          name="email"
          label={t('profile.edit.email')}
          error={errors.email?.message}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Botao label={t('profile.edit.save')} disabled={!isDirty} onPress={save} />
      </Cartao>
    </SubTela>
  );
}
