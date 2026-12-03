import React from 'react';
import { View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '@/shared/components/AppText';
import { useTranslation } from '@/shared/i18n';
import { AuthBackground } from '@/features/authentication/components/AuthBackground';
import { BrandLogo } from '@/features/authentication/components/BrandLogo';
import { SlideToEnter } from '@/features/authentication/components/SlideToEnter';
import { useSplashTransition } from '@/features/authentication/hooks/useSplashTransition';
import { styles } from './SplashScreen.styles';

export function SplashScreen() {
  const { t } = useTranslation();
  const { showSlideToEnter, leave, logoStyle, sceneStyle } = useSplashTransition();

  return (
    <Animated.View style={[styles.root, sceneStyle]}>
      <AuthBackground variant="splash" />
      <SafeAreaView style={styles.safe}>
        <Animated.View style={[styles.brand, logoStyle]}>
          <BrandLogo size="lg" />
          <AppText variant="callout" style={styles.tagline}>
            {t('auth.splash.tagline')}
          </AppText>
        </Animated.View>
        <View style={styles.bottom}>
          {showSlideToEnter ? (
            <Animated.View entering={FadeIn.duration(600)}>
              <SlideToEnter onComplete={leave} />
            </Animated.View>
          ) : null}
        </View>
      </SafeAreaView>
    </Animated.View>
  );
}
