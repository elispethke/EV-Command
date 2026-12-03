import { Alert } from 'react-native';
import { signOut } from '@/features/authentication';

export function useLogout() {
  return () =>
    Alert.alert('Log out', 'You will need to sign in again.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: () => { signOut(); } },
    ]);
}
