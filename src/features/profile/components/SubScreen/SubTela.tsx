import React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CabecalhoTela } from '@/shared/components/ScreenHeader';
import { useVoltar } from '@/shared/hooks';
import { estilosTela } from '@/shared/styles';
import { SubTelaProps } from './SubTela.tipos';

// Casca comum das telas internas do Profile: cabeçalho com voltar + conteúdo rolável.
export function SubTela({ title, children }: SubTelaProps) {
  const goBack = useVoltar();
  return (
    <SafeAreaView style={estilosTela.safe} edges={['top']}>
      <CabecalhoTela title={title} onBack={goBack} align="center" />
      <ScrollView contentContainerStyle={estilosTela.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}
