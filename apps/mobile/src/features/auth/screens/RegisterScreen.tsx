import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check } from 'lucide-react-native';
import { AppText } from '../../../components/AppText';
import { colors, radius, spacing } from '../../../theme';
import { authErrorMessage, signInWithGoogle, signUpWithEmail } from '../../../services/firebase/auth';
import { RegisterForm, registerSchema } from '../schemas';
import { AuthField } from '../components/AuthField';
import { AuthLayout, enter } from '../components/AuthLayout';
import { ButtonStatus, GradientButton } from '../components/GradientButton';
import { GoogleButton } from '../components/GoogleButton';
import { AuthStackParamList } from '../../../navigation/types';

export function RegisterScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const { control, handleSubmit, formState: { errors } } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema), defaultValues: { fullName: '', email: '', password: '', confirmPassword: '', acceptTerms: false },
  });
  const [status, setStatus] = useState<ButtonStatus>('idle');
  const [googleBusy, setGoogleBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const busy = useRef(false);
  const mounted = useRef(true);
  useEffect(() => () => { mounted.current = false; }, []);

  const run = async (fn: () => Promise<unknown>, onState: (b: boolean) => void) => {
    if (busy.current) return;
    busy.current = true; setFormError(null); onState(true);
    try { await fn(); if (mounted.current) setStatus('success'); }
    catch (e) { if (mounted.current) { setFormError(authErrorMessage(e)); setStatus('idle'); } }
    finally { busy.current = false; if (mounted.current) onState(false); }
  };
  const submit = handleSubmit((d) => run(() => signUpWithEmail(d.fullName, d.email, d.password), (b) => b && setStatus('loading')));

  return (
    <AuthLayout onBack={() => navigation.goBack()}>
      <Animated.View entering={enter(0)} style={{ gap: spacing.sm }}>
        <AppText style={styles.title}>Create Account</AppText>
        <AppText variant="body" color="textSecondary">Get started with EV Command and take control of your electric driving.</AppText>
      </Animated.View>
      <Animated.View entering={enter(1)} style={{ gap: spacing.md }}>
        <AuthField control={control} name="fullName" label="Full Name" icon="user" error={errors.fullName?.message} autoCapitalize="words" textContentType="name" />
        <AuthField control={control} name="email" label="Email" icon="mail" error={errors.email?.message} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} textContentType="emailAddress" />
        <AuthField control={control} name="password" label="Password" icon="lock" error={errors.password?.message} secure textContentType="newPassword" />
        <AuthField control={control} name="confirmPassword" label="Confirm Password" icon="lock" error={errors.confirmPassword?.message} secure textContentType="newPassword" />
        <Controller control={control} name="acceptTerms" render={({ field }) => (
          <Pressable onPress={() => field.onChange(!field.value)} accessibilityRole="checkbox" accessibilityState={{ checked: field.value }} accessibilityLabel="Accept Terms of Service and Privacy Policy" style={styles.terms}>
            <View style={[styles.check, field.value && styles.checkOn]}>{field.value ? <Check size={16} color={colors.textPrimary} /> : null}</View>
            <AppText variant="body" color="textSecondary" style={{ flex: 1 }}>I agree to the <AppText variant="body" style={styles.link}>Terms of Service</AppText> and <AppText variant="body" style={styles.link}>Privacy Policy</AppText></AppText>
          </Pressable>
        )} />
        {errors.acceptTerms ? <AppText variant="caption" style={{ color: colors.error }}>{errors.acceptTerms.message}</AppText> : null}
        {formError ? <Animated.View entering={FadeIn.duration(250)}><AppText variant="callout" style={{ color: colors.error }} accessibilityLiveRegion="polite">{formError}</AppText></Animated.View> : null}
      </Animated.View>
      <Animated.View entering={enter(2)} style={{ gap: spacing.lg }}>
        <GradientButton label="Create Account" onPress={submit} status={status} disabled={googleBusy} testID="register-submit" />
        <GoogleButton onPress={() => run(() => signInWithGoogle(), setGoogleBusy)} loading={googleBusy} disabled={status === 'loading'} />
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(560)} style={styles.switchRow}>
        <AppText variant="body" color="textSecondary">Already have an account? </AppText>
        <Pressable onPress={() => navigation.navigate('Login')} accessibilityRole="button" accessibilityLabel="Log In"><AppText variant="body" color="primary" style={{ fontWeight: '600' }}>Log In</AppText></Pressable>
      </Animated.View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 32, lineHeight: 38, fontWeight: '700', color: colors.textPrimary, letterSpacing: -0.5 },
  terms: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  check: { width: 24, height: 24, borderRadius: radius.sm / 2, borderWidth: 1.5, borderColor: colors.fieldBorder, alignItems: 'center', justifyContent: 'center' },
  checkOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  link: { textDecorationLine: 'underline', color: colors.textPrimary },
  switchRow: { flexDirection: 'row', justifyContent: 'center' },
});
