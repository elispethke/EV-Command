import { TextInputProps } from 'react-native';
import { Control, FieldValues, Path } from 'react-hook-form';

export interface CampoFormularioProps<T extends FieldValues> extends Omit<TextInputProps, 'value' | 'onChangeText'> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  error?: string;
}
