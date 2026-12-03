import { StatusBotao } from '@/features/authentication/types/autenticacao.tipos';

export interface BotaoGradienteProps {
  label: string;
  onPress: () => void;
  status?: StatusBotao;
  disabled?: boolean;
  testID?: string;
}
