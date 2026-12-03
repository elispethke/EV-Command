import { useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NavegacaoTelaAba } from '@/shared/types';

// Com backBehavior="history" o histórico é deduplicado e pode estar vazio
// (ex.: voltou por uma aba e o botão físico consumiu a entrada). Sem esse
// fallback, goBack() não faria nada e o usuário ficaria preso na tela.
export function useVoltar() {
  const navigation = useNavigation<NavegacaoTelaAba>();
  return useCallback(() => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.navigate('Home');
  }, [navigation]);
}
