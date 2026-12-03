import React from 'react';
import { Pressable } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { AppText } from '@/shared/components/AppText';
import { useTranslation } from '@/shared/i18n';
import { AuthField } from '@/features/authentication/components/AuthField';
import { AuthLayout } from '@/features/authentication/components/AuthLayout';
import { GradientButton } from '@/features/authentication/components/GradientButton';
import { useForgotPassword } from '@/features/authentication/hooks/useForgotPassword';
import { authStyles } from '@/features/authentication/styles/auth.styles';
import { enter } from '@/features/authentication/utils/enter';
import { styles } from './ForgotPasswordScreen.styles';

export function ForgotPasswordScreen() {
  const { t } = useTranslation();
  const { control, errors, status, sent, formError, submit, goBack, goToLogin } = useForgotPassword();

  return (
    <AuthLayout onBack={goBack}>
      <Animated.View entering={enter(0)} style={authStyles.heading}>
        <AppText style={authStyles.title}>{t('auth.forgot.title')}</AppText>
        <AppText variant="body" color="textSecondary">
          {t('auth.forgot.subtitle')}
        </AppText>
      </Animated.View>
      <Animated.View entering={enter(1)} style={authStyles.fields}>
        <AuthField
          control={control}
          name="email"
          label={t('common.email')}
          icon="mail"
          error={errors.email?.message}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />
        {formError ? (
          <AppText variant="callout" style={authStyles.error}>
            {formError}
          </AppText>
        ) : null}
        {sent ? (
          <Animated.View entering={FadeIn.duration(300)}>
            <AppText variant="callout" style={authStyles.success} accessibilityLiveRegion="polite">
              {t('auth.forgot.sent')}
            </AppText>
          </Animated.View>
        ) : null}
      </Animated.View>
      <Animated.View entering={enter(2)} style={authStyles.actions}>
        <GradientButton label={t('auth.forgot.submit')} onPress={submit} status={status} testID="forgot-submit" />
        <Pressable onPress={goToLogin} accessibilityRole="button" style={styles.back}>
          <AppText variant="body" color="primary" style={authStyles.link}>
            {t('auth.forgot.back')}
          </AppText>
        </Pressable>
      </Animated.View>
    </AuthLayout>
  );
}
