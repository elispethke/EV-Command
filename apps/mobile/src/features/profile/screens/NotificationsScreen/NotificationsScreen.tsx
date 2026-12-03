import React from 'react';
import { View } from 'react-native';
import { Card } from '@/shared/components';
import { useTranslation } from '@/shared/i18n';
import { SubScreen } from '@/features/profile/components/SubScreen';
import { ToggleRow } from '@/features/profile/components/ToggleRow';
import { useSettingsStore } from '@/features/profile/store/settingsStore';

export function NotificationsScreen() {
  const { t } = useTranslation();
  const n = useSettingsStore(s => s.notifications);
  const set = useSettingsStore(s => s.setNotification);
  return (
    <SubScreen title={t('profile.notifications')}>
      <Card>
        <View>
          <ToggleRow
            label={t('profile.notificationsScreen.charging')}
            hint={t('profile.notificationsScreen.chargingHint')}
            value={n.charging}
            onChange={v => set('charging', v)}
          />
          <ToggleRow
            label={t('profile.notificationsScreen.trips')}
            hint={t('profile.notificationsScreen.tripsHint')}
            value={n.trips}
            onChange={v => set('trips', v)}
          />
          <ToggleRow
            label={t('profile.notificationsScreen.alerts')}
            hint={t('profile.notificationsScreen.alertsHint')}
            value={n.alerts}
            onChange={v => set('alerts', v)}
          />
          <ToggleRow label={t('profile.notificationsScreen.promos')} value={n.promos} onChange={v => set('promos', v)} last />
        </View>
      </Card>
    </SubScreen>
  );
}
