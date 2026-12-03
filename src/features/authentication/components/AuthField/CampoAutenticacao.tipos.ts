import { TextInputProps } from 'react-native';
import { Control, FieldValues, Path } from 'react-hook-form';

export type IconeCampoAutenticacao = 'user' | 'mail' | 'lock';

export interface CampoAutenticacaoProps<T extends FieldValues> extends Omit<TextInputProps, 'value' | 'onChangeText' | 'onBlur'> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  icon: IconeCampoAutenticacao;
  error?: string;
  secure?: boolean; // campo de senha com olho mostrar/ocultar
}
