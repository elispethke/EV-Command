import React from 'react';
import { View } from 'react-native';
import { Texto, Botao, Cartao } from '@/shared/components';
import { useTranslation } from '@/shared/i18n';
import { CampoFormulario } from '@/features/profile/components/FormField';
import { SubTela } from '@/features/profile/components/SubScreen';
import { LinhaAlternancia } from '@/features/profile/components/ToggleRow';
import { usePinSeguranca } from '@/features/profile/hooks/usePinSeguranca';
import { styles } from './TelaSeguranca.estilos';

export function TelaSeguranca() {
  const { t } = useTranslation();
  const { security, setSecurity, control, errors, savePin, hasPin } = usePinSeguranca();
  return (
    <SubTela title={t('profile.security')}>
      <Cartao>
        <View>
          <LinhaAlternancia
            label={t('profile.securityScreen.biometric')}
            hint={t('profile.securityScreen.biometricHint')}
            value={security.biometric}
            onChange={v => setSecurity('biometric', v)}
          />
          <LinhaAlternancia
            label={t('profile.securityScreen.twoFactor')}
            hint={t('profile.securityScreen.twoFactorHint')}
            value={security.twoFactor}
            onChange={v => setSecurity('twoFactor', v)}
            last
          />
        </View>
      </Cartao>
      <Cartao style={styles.card}>
        <Texto variant="headline">{hasPin ? t('profile.securityScreen.changePin') : t('profile.securityScreen.setPin')}</Texto>
        <CampoFormulario
          control={control}
          name="pin"
          label={t('profile.securityScreen.newPin')}
          error={errors.pin?.message}
          keyboardType="number-pad"
          secureTextEntry
          maxLength={6}
        />
        <CampoFormulario
          control={control}
          name="confirm"
          label={t('profile.securityScreen.confirmPin')}
          error={errors.confirm?.message}
          keyboardType="number-pad"
          secureTextEntry
          maxLength={6}
        />
        <Botao label={t('profile.securityScreen.savePin')} onPress={savePin} />
      </Cartao>
    </SubTela>
  );
}
