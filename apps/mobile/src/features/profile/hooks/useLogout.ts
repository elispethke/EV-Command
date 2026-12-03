import { Alert } from 'react-native';
import { i18n } from '@/shared/i18n';
import { signOut } from '@/features/authentication';

export function useLogout() {
  return () =>
    Alert.alert(i18n.t('profile.logoutTitle'), i18n.t('profile.logoutMessage'), [
      { text: i18n.t('profile.cancel'), style: 'cancel' },
      {
        text: i18n.t('profile.logoutTitle'),
        style: 'destructive',
        onPress: () => {
          signOut();
        },
      },
    ]);
}
