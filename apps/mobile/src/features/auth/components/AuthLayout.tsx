import React from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';
import { colors, iconSize, sizes, spacing } from '../../../theme';
import { AuthBackground } from './AuthBackground';
import { BrandLogo } from './BrandLogo';

// Entrada em cascata: cada bloco sobe e aparece com um pequeno atraso.
export const enter = (i: number) => FadeInDown.delay(120 + i * 70).duration(480);

export function AuthLayout({ children, onBack }: { children: React.ReactNode; onBack?: () => void }) {
  return (
    <View style={styles.root}>
      <AuthBackground variant="auth" />
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            {onBack ? (
              <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel="Go back" hitSlop={12} style={styles.back}>
                <ChevronLeft size={iconSize.lg} color={colors.textPrimary} />
              </Pressable>
            ) : null}
            <Animated.View entering={FadeInDown.duration(500)} style={styles.logo}><BrandLogo /></Animated.View>
            {children}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.black },
  content: { flexGrow: 1, paddingHorizontal: sizes.screenPadding * 1.5, paddingBottom: spacing.xxxl, gap: spacing.lg },
  back: { marginTop: spacing.sm, width: 32 },
  logo: { marginTop: spacing.lg, marginBottom: spacing.xxxl * 3.2 },
});
