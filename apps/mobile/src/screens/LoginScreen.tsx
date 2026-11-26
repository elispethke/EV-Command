import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { FormField } from '../components/FormField';
import { colors, sizes, spacing } from '../theme';
import { useSettingsStore } from '../store/settingsStore';

const schema = z.object({ email: z.string().trim().email('Enter a valid email'), password: z.string().min(6, 'At least 6 characters') });
type Form = z.infer<typeof schema>;

export function LoginScreen() {
  const login = useSettingsStore((s) => s.login);
  const email = useSettingsStore((s) => s.user.email);
  const { control, handleSubmit, formState: { errors } } = useForm<Form>({ resolver: zodResolver(schema), defaultValues: { email, password: '' } });
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.box}>
        <AppText variant="headline" style={{ letterSpacing: 2 }}>EV <AppText variant="headline" color="primary">COMMAND</AppText></AppText>
        <AppText variant="title1">Welcome back</AppText>
        <AppText variant="callout" color="textSecondary">Demo app: any valid email and a 6+ character password.</AppText>
        <View style={{ gap: spacing.md, marginTop: spacing.lg }}>
          <FormField control={control} name="email" label="Email" error={errors.email?.message} keyboardType="email-address" autoCapitalize="none" />
          <FormField control={control} name="password" label="Password" error={errors.password?.message} secureTextEntry />
          <Button label="Sign in" onPress={handleSubmit((d) => login(d.email))} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  box: { flex: 1, justifyContent: 'center', padding: sizes.screenPadding * 1.5, gap: spacing.sm },
});
