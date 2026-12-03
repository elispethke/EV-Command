import { ButtonStatus } from '@/features/authentication/types/auth.types';

export interface GradientButtonProps {
  label: string;
  onPress: () => void;
  status?: ButtonStatus;
  disabled?: boolean;
  testID?: string;
}
