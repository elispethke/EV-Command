import React, { useState } from 'react';
import { Alert, View } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { FormField } from '../../components/FormField';
import { ToggleRow } from '../../components/ToggleRow';
import { spacing } from '../../theme';
import { useSettingsStore } from '../../store/settingsStore';
import { SubScreen } from './SubScreen';

// Zod é a fonte da verdade da validação; o tipo do formulário é inferido do schema.
const pinSchema = z.object({
  pin: z.string().regex(/^\d{4,6}$/, 'Use 4 to 6 digits'),
  confirm: z.string(),
}).refine((d) => d.pin === d.confirm, { message: 'PINs do not match', path: ['confirm'] });
type PinForm = z.infer<typeof pinSchema>;

export function SecurityScreen() {
  const sec = useSettingsStore((s) => s.security);
  const setSecurity = useSettingsStore((s) => s.setSecurity);
  const [saved, setSaved] = useState(false);
  const { control, handleSubmit, reset, formState: { errors } } = useForm<PinForm>({ resolver: zodResolver(pinSchema), defaultValues: { pin: '', confirm: '' } });

  const onSubmit = handleSubmit((d) => {
    setSecurity('pin', d.pin);
    reset();
    setSaved(true);
    Alert.alert('PIN updated', 'Your vehicle PIN was saved on this device.');
  });

  return (
    <SubScreen title="Security">
      <Card>
        <View>
          <ToggleRow label="Face ID / Touch ID" hint="Require biometrics to unlock the vehicle" value={sec.biometric} onChange={(v) => setSecurity('biometric', v)} />
          <ToggleRow label="Two-factor authentication" hint="Extra code when signing in" value={sec.twoFactor} onChange={(v) => setSecurity('twoFactor', v)} last />
        </View>
      </Card>
      <Card style={{ gap: spacing.md }}>
        <AppText variant="headline">{sec.pin || saved ? 'Change vehicle PIN' : 'Set vehicle PIN'}</AppText>
        <FormField control={control} name="pin" label="New PIN" error={errors.pin?.message} keyboardType="number-pad" secureTextEntry maxLength={6} />
        <FormField control={control} name="confirm" label="Confirm PIN" error={errors.confirm?.message} keyboardType="number-pad" secureTextEntry maxLength={6} />
        <Button label="Save PIN" onPress={onSubmit} />
      </Card>
    </SubScreen>
  );
}
