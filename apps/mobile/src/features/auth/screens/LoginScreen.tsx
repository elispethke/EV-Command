import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AppText } from '../../../components/AppText';
import { colors, spacing } from '../../../theme';
import { authErrorMessage, signInWithEmail, signInWithGoogle } from '../../../services/firebase/auth';
import { LoginForm, loginSchema } from '../schemas';
import { AuthField } from '../components/AuthField';
import { AuthLayout, enter } from '../components/AuthLayout';
import { ButtonStatus, GradientButton } from '../components/GradientButton';
import { GoogleButton } from '../components/GoogleButton';
import { AuthStackParamList } from '../../../navigation/types';

export function LoginScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const { control, handleSubmit, formState: { errors } } = useForm<LoginForm>({ resolver: zodResolver(loginSchema), defaultValues: { email: '', password: '' } });
  const [status, setStatus] = useState<ButtonStatus>('idle');
  const [googleBusy, setGoogleBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const busy = useRef(false); // trava síncrona: dois toques rápidos não disparam dois envios
  const mounted = useRef(true);
  useEffect(() => () => { mounted.current = false; }, []);

  const run = async (fn: () => Promise<unknown>, onState: (b: boolean) => void) => {
    if (busy.current) return;
    busy.current = true; setFormError(null); onState(true);
    try { await fn(); if (mounted.current) setStatus('success'); }
    catch (e) { if (mounted.current) { setFormError(authErrorMessage(e)); setStatus('idle'); } }
    finally { busy.current = false; if (mounted.current) onState(false); }
  };

  const submit = handleSubmit((d) => run(() => signInWithEmail(d.email, d.password), (b) => b && setStatus('loading')));
  const google = () => run(() => signInWithGoogle(), setGoogleBusy);

  return (
    <AuthLayout>
      <Animated.View entering={enter(0)} style={{ gap: spacing.sm }}>
        <AppText style={styles.title}>Welcome Back</AppText>
        <AppText variant="body" color="textSecondary">Log in to access your vehicle, charging stations and more.</AppText>
      </Animated.View>
      <Animated.View entering={enter(1)} style={{ gap: spacing.md }}>
        <AuthField control={control} name="email" label="Email" icon="mail" error={errors.email?.message} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} textContentType="emailAddress" />
        <AuthField control={control} name="password" label="Password" icon="lock" error={errors.password?.message} secure textContentType="password" />
        {formError ? <Animated.View entering={FadeIn.duration(250)}><AppText variant="callout" style={styles.formError} accessibilityLiveRegion="polite">{formError}</AppText></Animated.View> : null}
        <Pressable onPress={() => navigation.navigate('ForgotPassword')} accessibilityRole="button" style={styles.forgot}><AppText variant="callout" color="textSecondary">Forgot your password?</AppText></Pressable>
      </Animated.View>
      <Animated.View entering={enter(2)} style={{ gap: spacing.lg }}>
        <GradientButton label="Log In" onPress={submit} status={status} disabled={googleBusy} testID="login-submit" />
        <View style={styles.divider}><View style={styles.line} /><AppText variant="callout" color="textSecondary">or continue with</AppText><View style={styles.line} /></View>
        <GoogleButton onPress={google} loading={googleBusy} disabled={status === 'loading'} />
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(520)} style={styles.switchRow}>
        <AppText variant="body" color="textSecondary">Don't have an account? </AppText>
        <Pressable onPress={() => navigation.navigate('Register')} accessibilityRole="button" accessibilityLabel="Sign Up"><AppText variant="body" color="primary" style={{ fontWeight: '600' }}>Sign Up</AppText></Pressable>
      </Animated.View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 32, lineHeight: 38, fontWeight: '700', color: colors.textPrimary, letterSpacing: -0.5 },
  forgot: { alignSelf: 'flex-end' },
  formError: { color: colors.error },
  divider: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  line: { flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: colors.fieldBorder },
  switchRow: { flexDirection: 'row', justifyContent: 'center', marginTop: spacing.sm },
});
