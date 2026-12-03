import { useState } from 'react';
import { Alert } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSettingsStore } from '@/features/profile/store/settingsStore';
import { PinForm, pinSchema } from '@/features/profile/schemas/profileSchemas';

export function useSecurityPin() {
  const security = useSettingsStore((s) => s.security);
  const setSecurity = useSettingsStore((s) => s.setSecurity);
  const [saved, setSaved] = useState(false);
  const { control, handleSubmit, reset, formState: { errors } } = useForm<PinForm>({ resolver: zodResolver(pinSchema), defaultValues: { pin: '', confirm: '' } });

  const savePin = handleSubmit((d) => {
    setSecurity('pin', d.pin);
    reset();
    setSaved(true);
    Alert.alert('PIN updated', 'Your vehicle PIN was saved on this device.');
  });

  return { security, setSecurity, control, errors, savePin, hasPin: !!security.pin || saved };
}
