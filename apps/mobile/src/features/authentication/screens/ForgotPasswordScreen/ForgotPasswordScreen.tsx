import React from 'react';
import { Pressable } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { AppText } from '@/shared/components/AppText';
import { AuthField } from '@/features/authentication/components/AuthField';
import { AuthLayout } from '@/features/authentication/components/AuthLayout';
import { GradientButton } from '@/features/authentication/components/GradientButton';
import { useForgotPassword } from '@/features/authentication/hooks/useForgotPassword';
import { authStyles } from '@/features/authentication/styles/auth.styles';
import { enter } from '@/features/authentication/utils/enter';
import { styles } from './ForgotPasswordScreen.styles';

export function ForgotPasswordScreen() {
  const { control, errors, status, sent, formError, submit, goBack, goToLogin } = useForgotPassword();

  return (
    <AuthLayout onBack={goBack}>
      <Animated.View entering={enter(0)} style={authStyles.heading}>
        <AppText style={authStyles.title}>Forgot Password?</AppText>
        <AppText variant="body" color="textSecondary">Enter your email and we'll send you a link to reset your password.</AppText>
      </Animated.View>
      <Animated.View entering={enter(1)} style={authStyles.fields}>
        <AuthField control={control} name="email" label="Email" icon="mail" error={errors.email?.message} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
        {formError ? <AppText variant="callout" style={authStyles.error}>{formError}</AppText> : null}
        {sent ? <Animated.View entering={FadeIn.duration(300)}><AppText variant="callout" style={authStyles.success} accessibilityLiveRegion="polite">If an account exists for this email, a reset link is on its way. Check your inbox.</AppText></Animated.View> : null}
      </Animated.View>
      <Animated.View entering={enter(2)} style={authStyles.actions}>
        <GradientButton label="Send Reset Link" onPress={submit} status={status} testID="forgot-submit" />
        <Pressable onPress={goToLogin} accessibilityRole="button" style={styles.back}><AppText variant="body" color="primary" style={authStyles.link}>Back to Log In</AppText></Pressable>
      </Animated.View>
    </AuthLayout>
  );
}
