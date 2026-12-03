import React from 'react';
import { View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Texto } from '@/shared/components/AppText';
import { useTranslation } from '@/shared/i18n';
import { FundoAutenticacao } from '@/features/authentication/components/AuthBackground';
import { LogoMarca } from '@/features/authentication/components/BrandLogo';
import { DeslizeParaEntrar } from '@/features/authentication/components/SlideToEnter';
import { useTransicaoSplash } from '@/features/authentication/hooks/useTransicaoSplash';
import { styles } from './TelaSplash.estilos';

// Tela de abertura: logo + foto do carro (FundoAutenticacao) + deslizar para entrar.
// Com sessão válida ela some sozinha após SPLASH_MIN_MS; sem sessão espera o usuário deslizar.
// Quem decide quando ela sai é o NavegadorRaiz (via armazenamentoAutenticacao.introDone).
export function TelaSplash() {
  const { t } = useTranslation();
  const { showSlideToEnter, leave, logoStyle, sceneStyle } = useTransicaoSplash();

  return (
    <Animated.View style={[styles.root, sceneStyle]}>
      <FundoAutenticacao variant="splash" />
      <SafeAreaView style={styles.safe}>
        <Animated.View style={[styles.brand, logoStyle]}>
          <LogoMarca size="lg" />
          <Texto variant="callout" style={styles.tagline}>
            {t('auth.splash.tagline')}
          </Texto>
        </Animated.View>
        <View style={styles.bottom}>
          {showSlideToEnter ? (
            <Animated.View entering={FadeIn.duration(600)}>
              <DeslizeParaEntrar onComplete={leave} />
            </Animated.View>
          ) : null}
        </View>
      </SafeAreaView>
    </Animated.View>
  );
}
