import React from 'react';
import { View } from 'react-native';
import { AppText, Button, Card } from '@/shared/components';
import { FormField } from '@/features/profile/components/FormField';
import { SubScreen } from '@/features/profile/components/SubScreen';
import { ToggleRow } from '@/features/profile/components/ToggleRow';
import { useSecurityPin } from '@/features/profile/hooks/useSecurityPin';
import { styles } from './SecurityScreen.styles';

export function SecurityScreen() {
  const { security, setSecurity, control, errors, savePin, hasPin } = useSecurityPin();
  return (
    <SubScreen title="Security">
      <Card>
        <View>
          <ToggleRow label="Face ID / Touch ID" hint="Require biometrics to unlock the vehicle" value={security.biometric} onChange={(v) => setSecurity('biometric', v)} />
          <ToggleRow label="Two-factor authentication" hint="Extra code when signing in" value={security.twoFactor} onChange={(v) => setSecurity('twoFactor', v)} last />
        </View>
      </Card>
      <Card style={styles.card}>
        <AppText variant="headline">{hasPin ? 'Change vehicle PIN' : 'Set vehicle PIN'}</AppText>
        <FormField control={control} name="pin" label="New PIN" error={errors.pin?.message} keyboardType="number-pad" secureTextEntry maxLength={6} />
        <FormField control={control} name="confirm" label="Confirm PIN" error={errors.confirm?.message} keyboardType="number-pad" secureTextEntry maxLength={6} />
        <Button label="Save PIN" onPress={savePin} />
      </Card>
    </SubScreen>
  );
}
