import React from 'react';
import { Pressable, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Texto } from '@/shared/components/AppText';
import { useTranslation } from '@/shared/i18n';
import { CampoAutenticacao } from '@/features/authentication/components/AuthField';
import { LayoutAutenticacao } from '@/features/authentication/components/AuthLayout';
import { BotaoGoogle } from '@/features/authentication/components/GoogleButton';
import { BotaoGradiente } from '@/features/authentication/components/GradientButton';
import { useLogin } from '@/features/authentication/hooks/useLogin';
import { authStyles } from '@/features/authentication/styles/autenticacao.estilos';
import { entradaEmCascata } from '@/features/authentication/utils/entradaEmCascata';
import { styles } from './TelaLogin.estilos';

export function TelaLogin() {
  const { t } = useTranslation();
  const { control, errors, status, googleBusy, formError, submit, signInGoogle, goToForgotPassword, goToRegister } = useLogin();

  return (
    <LayoutAutenticacao>
      <Animated.View entering={entradaEmCascata(0)} style={authStyles.heading}>
        <Texto style={authStyles.title}>{t('auth.login.title')}</Texto>
        <Texto variant="body" color="textSecondary">
          {t('auth.login.subtitle')}
        </Texto>
      </Animated.View>
      <Animated.View entering={entradaEmCascata(1)} style={authStyles.fields}>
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
          textContentType="password"
        />
        {formError ? (
          <Animated.View entering={FadeIn.duration(250)}>
            <Texto variant="callout" style={authStyles.error} accessibilityLiveRegion="polite">
              {formError}
            </Texto>
          </Animated.View>
        ) : null}
        <Pressable onPress={goToForgotPassword} accessibilityRole="button" style={styles.forgot}>
          <Texto variant="callout" color="textSecondary">
            {t('auth.login.forgot')}
          </Texto>
        </Pressable>
      </Animated.View>
      <Animated.View entering={entradaEmCascata(2)} style={authStyles.actions}>
        <BotaoGradiente label={t('auth.login.submit')} onPress={submit} status={status} disabled={googleBusy} testID="login-submit" />
        <View style={styles.divider}>
          <View style={styles.line} />
          <Texto variant="callout" color="textSecondary">
            {t('auth.login.divider')}
          </Texto>
          <View style={styles.line} />
        </View>
        <BotaoGoogle onPress={signInGoogle} loading={googleBusy} disabled={status === 'loading'} />
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(520)} style={styles.switchRow}>
        <Texto variant="body" color="textSecondary">
          {t('auth.login.noAccount')}
        </Texto>
        <Pressable onPress={goToRegister} accessibilityRole="button" accessibilityLabel={t('auth.login.signUp')}>
          <Texto variant="body" color="primary" style={authStyles.link}>
            {t('auth.login.signUp')}
          </Texto>
        </Pressable>
      </Animated.View>
    </LayoutAutenticacao>
  );
}
