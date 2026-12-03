import React from 'react';
import { View } from 'react-native';
import { AppText, Button, Card } from '@/shared/components';
import { useTranslation } from '@/shared/i18n';
import { FormField } from '@/features/profile/components/FormField';
import { SubScreen } from '@/features/profile/components/SubScreen';
import { ToggleRow } from '@/features/profile/components/ToggleRow';
import { useSecurityPin } from '@/features/profile/hooks/useSecurityPin';
import { styles } from './SecurityScreen.styles';

export function SecurityScreen() {
  const { t } = useTranslation();
  const { security, setSecurity, control, errors, savePin, hasPin } = useSecurityPin();
  return (
    <SubScreen title={t('profile.security')}>
      <Card>
        <View>
          <ToggleRow
            label={t('profile.securityScreen.biometric')}
            hint={t('profile.securityScreen.biometricHint')}
            value={security.biometric}
            onChange={v => setSecurity('biometric', v)}
          />
          <ToggleRow
            label={t('profile.securityScreen.twoFactor')}
            hint={t('profile.securityScreen.twoFactorHint')}
            value={security.twoFactor}
            onChange={v => setSecurity('twoFactor', v)}
            last
          />
        </View>
      </Card>
      <Card style={styles.card}>
        <AppText variant="headline">{hasPin ? t('profile.securityScreen.changePin') : t('profile.securityScreen.setPin')}</AppText>
        <FormField
          control={control}
          name="pin"
          label={t('profile.securityScreen.newPin')}
          error={errors.pin?.message}
          keyboardType="number-pad"
          secureTextEntry
          maxLength={6}
        />
        <FormField
          control={control}
          name="confirm"
          label={t('profile.securityScreen.confirmPin')}
          error={errors.confirm?.message}
          keyboardType="number-pad"
          secureTextEntry
          maxLength={6}
        />
        <Button label={t('profile.securityScreen.savePin')} onPress={savePin} />
      </Card>
    </SubScreen>
  );
}
