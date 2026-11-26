import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AppText } from '../../../components/AppText';
import { colors, spacing } from '../../../theme';
import { authErrorMessage, sendResetEmail } from '../../../services/firebase/auth';
import { ForgotForm, forgotSchema } from '../schemas';
import { AuthField } from '../components/AuthField';
import { AuthLayout, enter } from '../components/AuthLayout';
import { ButtonStatus, GradientButton } from '../components/GradientButton';
import { AuthStackParamList } from '../../../navigation/types';

export function ForgotPasswordScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const { control, handleSubmit, formState: { errors } } = useForm<ForgotForm>({ resolver: zodResolver(forgotSchema), defaultValues: { email: '' } });
  const [status, setStatus] = useState<ButtonStatus>('idle');
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const mounted = useRef(true);
  useEffect(() => () => { mounted.current = false; }, []);

  const submit = handleSubmit(async (d) => {
    setFormError(null); setStatus('loading');
    try { await sendResetEmail(d.email); if (mounted.current) { setSent(true); setStatus('idle'); } }
    catch (e) { if (mounted.current) { setFormError(authErrorMessage(e)); setStatus('idle'); } }
  });

  return (
    <AuthLayout onBack={() => navigation.goBack()}>
      <Animated.View entering={enter(0)} style={{ gap: spacing.sm }}>
        <AppText style={styles.title}>Forgot Password?</AppText>
        <AppText variant="body" color="textSecondary">Enter your email and we'll send you a link to reset your password.</AppText>
      </Animated.View>
      <Animated.View entering={enter(1)} style={{ gap: spacing.md }}>
        <AuthField control={control} name="email" label="Email" icon="mail" error={errors.email?.message} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
        {formError ? <AppText variant="callout" style={{ color: colors.error }}>{formError}</AppText> : null}
        {sent ? <Animated.View entering={FadeIn.duration(300)}><AppText variant="callout" style={{ color: colors.success }} accessibilityLiveRegion="polite">If an account exists for this email, a reset link is on its way. Check your inbox.</AppText></Animated.View> : null}
      </Animated.View>
      <Animated.View entering={enter(2)} style={{ gap: spacing.lg }}>
        <GradientButton label="Send Reset Link" onPress={submit} status={status} testID="forgot-submit" />
        <Pressable onPress={() => navigation.navigate('Login')} accessibilityRole="button" style={styles.back}><AppText variant="body" color="primary" style={{ fontWeight: '600' }}>Back to Log In</AppText></Pressable>
      </Animated.View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 32, lineHeight: 38, fontWeight: '700', color: colors.textPrimary, letterSpacing: -0.5 },
  back: { alignSelf: 'center' },
});
