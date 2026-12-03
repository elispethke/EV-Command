import React from 'react';
import { Pressable, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { AppText } from '@/shared/components/AppText';
import { AuthField } from '@/features/authentication/components/AuthField';
import { AuthLayout } from '@/features/authentication/components/AuthLayout';
import { GoogleButton } from '@/features/authentication/components/GoogleButton';
import { GradientButton } from '@/features/authentication/components/GradientButton';
import { useLogin } from '@/features/authentication/hooks/useLogin';
import { authStyles } from '@/features/authentication/styles/auth.styles';
import { enter } from '@/features/authentication/utils/enter';
import { styles } from './LoginScreen.styles';

export function LoginScreen() {
  const { control, errors, status, googleBusy, formError, submit, signInGoogle, goToForgotPassword, goToRegister } = useLogin();

  return (
    <AuthLayout>
      <Animated.View entering={enter(0)} style={authStyles.heading}>
        <AppText style={authStyles.title}>Welcome Back</AppText>
        <AppText variant="body" color="textSecondary">Log in to access your vehicle, charging stations and more.</AppText>
      </Animated.View>
      <Animated.View entering={enter(1)} style={authStyles.fields}>
        <AuthField control={control} name="email" label="Email" icon="mail" error={errors.email?.message} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} textContentType="emailAddress" />
        <AuthField control={control} name="password" label="Password" icon="lock" error={errors.password?.message} secure textContentType="password" />
        {formError ? <Animated.View entering={FadeIn.duration(250)}><AppText variant="callout" style={authStyles.error} accessibilityLiveRegion="polite">{formError}</AppText></Animated.View> : null}
        <Pressable onPress={goToForgotPassword} accessibilityRole="button" style={styles.forgot}><AppText variant="callout" color="textSecondary">Forgot your password?</AppText></Pressable>
      </Animated.View>
      <Animated.View entering={enter(2)} style={authStyles.actions}>
        <GradientButton label="Log In" onPress={submit} status={status} disabled={googleBusy} testID="login-submit" />
        <View style={styles.divider}><View style={styles.line} /><AppText variant="callout" color="textSecondary">or continue with</AppText><View style={styles.line} /></View>
        <GoogleButton onPress={signInGoogle} loading={googleBusy} disabled={status === 'loading'} />
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(520)} style={styles.switchRow}>
        <AppText variant="body" color="textSecondary">Don't have an account? </AppText>
        <Pressable onPress={goToRegister} accessibilityRole="button" accessibilityLabel="Sign Up"><AppText variant="body" color="primary" style={authStyles.link}>Sign Up</AppText></Pressable>
      </Animated.View>
    </AuthLayout>
  );
}
