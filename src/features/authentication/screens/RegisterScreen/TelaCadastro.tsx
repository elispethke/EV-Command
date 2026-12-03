import React from 'react';
import { Pressable, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Controller } from 'react-hook-form';
import { Check } from 'lucide-react-native';
import { Texto } from '@/shared/components/AppText';
import { translate, useTranslation } from '@/shared/i18n';
import { colors } from '@/shared/theme';
import { CampoAutenticacao } from '@/features/authentication/components/AuthField';
import { LayoutAutenticacao } from '@/features/authentication/components/AuthLayout';
import { BotaoGoogle } from '@/features/authentication/components/GoogleButton';
import { BotaoGradiente } from '@/features/authentication/components/GradientButton';
import { useCadastro } from '@/features/authentication/hooks/useCadastro';
import { authStyles } from '@/features/authentication/styles/autenticacao.estilos';
import { entradaEmCascata } from '@/features/authentication/utils/entradaEmCascata';
import { styles } from './TelaCadastro.estilos';

export function TelaCadastro() {
  const { t } = useTranslation();
  const { control, errors, status, googleBusy, formError, submit, signInGoogle, goBack, goToLogin } = useCadastro();

  return (
    <LayoutAutenticacao onBack={goBack}>
      <Animated.View entering={entradaEmCascata(0)} style={authStyles.heading}>
        <Texto style={authStyles.title}>{t('auth.register.title')}</Texto>
        <Texto variant="body" color="textSecondary">
          {t('auth.register.subtitle')}
        </Texto>
      </Animated.View>
      <Animated.View entering={entradaEmCascata(1)} style={authStyles.fields}>
        <CampoAutenticacao
          control={control}
          name="fullName"
          label={t('auth.register.fullName')}
          icon="user"
          error={errors.fullName?.message}
          autoCapitalize="words"
          textContentType="name"
        />
        <CampoAutenticacao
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
        <CampoAutenticacao
          control={control}
          name="password"
          label={t('common.password')}
          icon="lock"
          error={errors.password?.message}
          secure
          textContentType="newPassword"
        />
        <CampoAutenticacao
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
              <Texto variant="body" color="textSecondary" style={styles.termsLabel}>
                {t('auth.register.termsPrefix')}
                <Texto variant="body" style={styles.link}>
                  {t('auth.register.termsOfService')}
                </Texto>
                {t('auth.register.termsAnd')}
                <Texto variant="body" style={styles.link}>
                  {t('auth.register.privacyPolicy')}
                </Texto>
              </Texto>
            </Pressable>
          )}
        />
        {errors.acceptTerms ? (
          <Texto variant="caption" style={authStyles.error}>
            {translate(errors.acceptTerms.message ?? '')}
          </Texto>
        ) : null}
        {formError ? (
          <Animated.View entering={FadeIn.duration(250)}>
            <Texto variant="callout" style={authStyles.error} accessibilityLiveRegion="polite">
              {formError}
            </Texto>
          </Animated.View>
        ) : null}
      </Animated.View>
      <Animated.View entering={entradaEmCascata(2)} style={authStyles.actions}>
        <BotaoGradiente label={t('auth.register.submit')} onPress={submit} status={status} disabled={googleBusy} testID="register-submit" />
        <BotaoGoogle onPress={signInGoogle} loading={googleBusy} disabled={status === 'loading'} />
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(560)} style={styles.switchRow}>
        <Texto variant="body" color="textSecondary">
          {t('auth.register.haveAccount')}
        </Texto>
        <Pressable onPress={goToLogin} accessibilityRole="button" accessibilityLabel={t('auth.register.logIn')}>
          <Texto variant="body" color="primary" style={authStyles.link}>
            {t('auth.register.logIn')}
          </Texto>
        </Pressable>
      </Animated.View>
    </LayoutAutenticacao>
  );
}
