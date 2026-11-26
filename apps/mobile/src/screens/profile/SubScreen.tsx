import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../../components/ScreenHeader';
import { colors, sizes, spacing } from '../../theme';
import { useGoBack } from '../../navigation/useGoBack';

// Casca comum das telas internas do Profile: cabeçalho com voltar + conteúdo rolável.
export function SubScreen({ title, children }: { title: string; children: React.ReactNode }) {
  const goBack = useGoBack();
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title={title} onBack={goBack} align="center" />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>{children}</ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: sizes.screenPadding, gap: spacing.lg, paddingBottom: spacing.xxxl },
});
