import { TextProps } from 'react-native';
import { ColorToken, TypographyVariant } from '@/shared/theme';

export interface AppTextProps extends TextProps {
  variant?: TypographyVariant;
  color?: ColorToken;
}
