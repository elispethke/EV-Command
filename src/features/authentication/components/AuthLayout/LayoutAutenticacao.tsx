import React from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';
import { useTranslation } from '@/shared/i18n';
import { colors, iconSize } from '@/shared/theme';
import { FundoAutenticacao } from '@/features/authentication/components/AuthBackground';
import { LogoMarca } from '@/features/authentication/components/BrandLogo';
import { LayoutAutenticacaoProps } from './LayoutAutenticacao.tipos';
import { styles } from './LayoutAutenticacao.estilos';

export function LayoutAutenticacao({ children, onBack }: LayoutAutenticacaoProps) {
  const { t } = useTranslation();
  return (
    <View style={styles.root}>
      <FundoAutenticacao variant="auth" />
      <SafeAreaView style={styles.flex}>
        <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            {onBack ? (
              <Pressable
                onPress={onBack}
                accessibilityRole="button"
                accessibilityLabel={t('common.goBack')}
                hitSlop={12}
                style={styles.back}
              >
                <ChevronLeft size={iconSize.lg} color={colors.textPrimary} />
              </Pressable>
            ) : null}
            <Animated.View entering={FadeInDown.duration(500)} style={styles.logo}>
              <LogoMarca />
            </Animated.View>
            {children}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
