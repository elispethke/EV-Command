import { FadeInDown } from 'react-native-reanimated';

// Entrada em cascata: cada bloco sobe e aparece com um pequeno atraso.
export const entradaEmCascata = (i: number) => FadeInDown.delay(120 + i * 70).duration(480);
