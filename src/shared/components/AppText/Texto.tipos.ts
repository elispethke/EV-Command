import { TextProps } from 'react-native';
import { ColorToken, TypographyVariant } from '@/shared/theme';

export interface TextoProps extends TextProps {
  variant?: TypographyVariant;
  color?: ColorToken;
}
