import React from 'react';
import { Pressable, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Controller } from 'react-hook-form';
import { Check } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText';
import { translate, useTranslation } from '@/shared/i18n';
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
  const { t } = useTranslation();
  const { control, errors, status, googleBusy, formError, submit, signInGoogle, goBack, goToLogin } = useRegister();

  return (
    <AuthLayout onBack={goBack}>
      <Animated.View entering={enter(0)} style={authStyles.heading}>
        <AppText style={authStyles.title}>{t('auth.register.title')}</AppText>
        <AppText variant="body" color="textSecondary">
          {t('auth.register.subtitle')}
        </AppText>
      </Animated.View>
      <Animated.View entering={enter(1)} style={authStyles.fields}>
        <AuthField
          control={control}
          name="fullName"
          label={t('auth.register.fullName')}
          icon="user"
          error={errors.fullName?.message}
          autoCapitalize="words"
          textContentType="name"
        />
        <AuthField
          control={control}
          name="email"
          label={t('common.email')}
          icon="mail"
          error={errors.email?.message}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          textContentType="emailAddress"
        />
        <AuthField
          control={control}
          name="password"
          label={t('common.password')}
          icon="lock"
          error={errors.password?.message}
          secure
          textContentType="newPassword"
        />
        <AuthField
          control={control}
          name="confirmPassword"
          label={t('auth.register.confirmPassword')}
          icon="lock"
          error={errors.confirmPassword?.message}
          secure
          textContentType="newPassword"
        />
        <Controller
          control={control}
          name="acceptTerms"
          render={({ field }) => (
            <Pressable
              onPress={() => field.onChange(!field.value)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: field.value }}
              accessibilityLabel={t('auth.register.termsA11y')}
              style={styles.terms}
            >
              <View style={[styles.check, field.value && styles.checkOn]}>
                {field.value ? <Check size={16} color={colors.textPrimary} /> : null}
              </View>
              <AppText variant="body" color="textSecondary" style={styles.termsLabel}>
                {t('auth.register.termsPrefix')}
                <AppText variant="body" style={styles.link}>
                  {t('auth.register.termsOfService')}
                </AppText>
                {t('auth.register.termsAnd')}
                <AppText variant="body" style={styles.link}>
                  {t('auth.register.privacyPolicy')}
                </AppText>
              </AppText>
            </Pressable>
          )}
        />
        {errors.acceptTerms ? (
          <AppText variant="caption" style={authStyles.error}>
            {translate(errors.acceptTerms.message ?? '')}
          </AppText>
        ) : null}
        {formError ? (
          <Animated.View entering={FadeIn.duration(250)}>
            <AppText variant="callout" style={authStyles.error} accessibilityLiveRegion="polite">
              {formError}
            </AppText>
          </Animated.View>
        ) : null}
      </Animated.View>
      <Animated.View entering={enter(2)} style={authStyles.actions}>
        <GradientButton label={t('auth.register.submit')} onPress={submit} status={status} disabled={googleBusy} testID="register-submit" />
        <GoogleButton onPress={signInGoogle} loading={googleBusy} disabled={status === 'loading'} />
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(560)} style={styles.switchRow}>
        <AppText variant="body" color="textSecondary">
          {t('auth.register.haveAccount')}
        </AppText>
        <Pressable onPress={goToLogin} accessibilityRole="button" accessibilityLabel={t('auth.register.logIn')}>
          <AppText variant="body" color="primary" style={authStyles.link}>
            {t('auth.register.logIn')}
          </AppText>
        </Pressable>
      </Animated.View>
    </AuthLayout>
  );
}
