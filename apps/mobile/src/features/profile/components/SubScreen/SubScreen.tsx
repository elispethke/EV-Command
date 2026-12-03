import React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '@/shared/components/ScreenHeader';
import { useGoBack } from '@/shared/hooks';
import { screenStyles } from '@/shared/styles';
import { SubScreenProps } from './SubScreen.types';

// Casca comum das telas internas do Profile: cabeçalho com voltar + conteúdo rolável.
export function SubScreen({ title, children }: SubScreenProps) {
  const goBack = useGoBack();
  return (
    <SafeAreaView style={screenStyles.safe} edges={['top']}>
      <ScreenHeader title={title} onBack={goBack} align="center" />
      <ScrollView contentContainerStyle={screenStyles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}
