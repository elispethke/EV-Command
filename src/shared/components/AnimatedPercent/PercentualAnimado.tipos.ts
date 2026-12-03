import { TextInputProps } from 'react-native';
import { SharedValue } from 'react-native-reanimated';

// TextInput aceita `text` como prop nativa (usada pelo Reanimated para atualizar o texto
// direto na UI thread), mas os tipos do RN não declaram essa prop.
export type NativeTextProps = TextInputProps & { text?: string };

export interface PercentualAnimadoProps {
  value: SharedValue<number>;
  initial: number;
  align?: 'left' | 'center';
}
