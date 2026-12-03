import React from 'react';
import { Pressable } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Texto } from '@/shared/components/AppText';
import { useTranslation } from '@/shared/i18n';
import { CampoAutenticacao } from '@/features/authentication/components/AuthField';
import { LayoutAutenticacao } from '@/features/authentication/components/AuthLayout';
import { BotaoGradiente } from '@/features/authentication/components/GradientButton';
import { useEsqueciSenha } from '@/features/authentication/hooks/useEsqueciSenha';
import { authStyles } from '@/features/authentication/styles/autenticacao.estilos';
import { entradaEmCascata } from '@/features/authentication/utils/entradaEmCascata';
import { styles } from './TelaEsqueciSenha.estilos';

export function TelaEsqueciSenha() {
  const { t } = useTranslation();
  const { control, errors, status, sent, formError, submit, goBack, goToLogin } = useEsqueciSenha();

  return (
    <LayoutAutenticacao onBack={goBack}>
      <Animated.View entering={entradaEmCascata(0)} style={authStyles.heading}>
        <Texto style={authStyles.title}>{t('auth.forgot.title')}</Texto>
        <Texto variant="body" color="textSecondary">
          {t('auth.forgot.subtitle')}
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
        />
        {formError ? (
          <Texto variant="callout" style={authStyles.error}>
            {formError}
          </Texto>
        ) : null}
        {sent ? (
          <Animated.View entering={FadeIn.duration(300)}>
            <Texto variant="callout" style={authStyles.success} accessibilityLiveRegion="polite">
              {t('auth.forgot.sent')}
            </Texto>
          </Animated.View>
        ) : null}
      </Animated.View>
      <Animated.View entering={entradaEmCascata(2)} style={authStyles.actions}>
        <BotaoGradiente label={t('auth.forgot.submit')} onPress={submit} status={status} testID="forgot-submit" />
        <Pressable onPress={goToLogin} accessibilityRole="button" style={styles.back}>
          <Texto variant="body" color="primary" style={authStyles.link}>
            {t('auth.forgot.back')}
          </Texto>
        </Pressable>
      </Animated.View>
    </LayoutAutenticacao>
  );
}
