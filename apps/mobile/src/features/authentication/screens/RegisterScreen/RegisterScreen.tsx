import React from 'react';
import { Pressable, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Controller } from 'react-hook-form';
import { Check } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText';
import { colors } from '@/shared/theme';
import { AuthField } from '@/features/authentication/components/AuthField';
import { AuthLayout } from '@/features/authentication/components/AuthLayout';
import { GoogleButton } from '@/features/authentication/components/GoogleButton';
import { GradientButton } from '@/features/authentication/components/GradientButton';
import { useRegister } from '@/features/authentication/hooks/useRegister';
import { authStyles } from '@/features/authentication/styles/auth.styles';
import { enter } from '@/features/authentication/utils/enter';
import { styles } from './RegisterScreen.styles';

export function RegisterScreen() {
  const { control, errors, status, googleBusy, formError, submit, signInGoogle, goBack, goToLogin } = useRegister();

  return (
    <AuthLayout onBack={goBack}>
      <Animated.View entering={enter(0)} style={authStyles.heading}>
        <AppText style={authStyles.title}>Create Account</AppText>
        <AppText variant="body" color="textSecondary">Get started with EV Command and take control of your electric driving.</AppText>
      </Animated.View>
      <Animated.View entering={enter(1)} style={authStyles.fields}>
        <AuthField control={control} name="fullName" label="Full Name" icon="user" error={errors.fullName?.message} autoCapitalize="words" textContentType="name" />
        <AuthField control={control} name="email" label="Email" icon="mail" error={errors.email?.message} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} textContentType="emailAddress" />
        <AuthField control={control} name="password" label="Password" icon="lock" error={errors.password?.message} secure textContentType="newPassword" />
        <AuthField control={control} name="confirmPassword" label="Confirm Password" icon="lock" error={errors.confirmPassword?.message} secure textContentType="newPassword" />
        <Controller control={control} name="acceptTerms" render={({ field }) => (
          <Pressable onPress={() => field.onChange(!field.value)} accessibilityRole="checkbox" accessibilityState={{ checked: field.value }} accessibilityLabel="Accept Terms of Service and Privacy Policy" style={styles.terms}>
            <View style={[styles.check, field.value && styles.checkOn]}>{field.value ? <Check size={16} color={colors.textPrimary} /> : null}</View>
            <AppText variant="body" color="textSecondary" style={styles.termsLabel}>I agree to the <AppText variant="body" style={styles.link}>Terms of Service</AppText> and <AppText variant="body" style={styles.link}>Privacy Policy</AppText></AppText>
          </Pressable>
        )} />
        {errors.acceptTerms ? <AppText variant="caption" style={authStyles.error}>{errors.acceptTerms.message}</AppText> : null}
        {formError ? <Animated.View entering={FadeIn.duration(250)}><AppText variant="callout" style={authStyles.error} accessibilityLiveRegion="polite">{formError}</AppText></Animated.View> : null}
      </Animated.View>
      <Animated.View entering={enter(2)} style={authStyles.actions}>
        <GradientButton label="Create Account" onPress={submit} status={status} disabled={googleBusy} testID="register-submit" />
        <GoogleButton onPress={signInGoogle} loading={googleBusy} disabled={status === 'loading'} />
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(560)} style={styles.switchRow}>
        <AppText variant="body" color="textSecondary">Already have an account? </AppText>
        <Pressable onPress={goToLogin} accessibilityRole="button" accessibilityLabel="Log In"><AppText variant="body" color="primary" style={authStyles.link}>Log In</AppText></Pressable>
      </Animated.View>
    </AuthLayout>
  );
}
