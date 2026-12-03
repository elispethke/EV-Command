import { Lock, LucideIcon, Mail, User } from 'lucide-react-native';
import { AuthFieldIcon } from './AuthField.types';

// Nos testes E2E o iOS não pode abrir 'Usar Senha Forte' / autopreenchimento por cima do teclado.
export const E2E = process.env.EV_EMULATOR === '1';

export const ICONS: Record<AuthFieldIcon, LucideIcon> = { user: User, mail: Mail, lock: Lock };
