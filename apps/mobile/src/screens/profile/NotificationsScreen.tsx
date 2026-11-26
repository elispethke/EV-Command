import React from 'react';
import { View } from 'react-native';
import { Card } from '../../components/Card';
import { ToggleRow } from '../../components/ToggleRow';
import { useSettingsStore } from '../../store/settingsStore';
import { SubScreen } from './SubScreen';

export function NotificationsScreen() {
  const n = useSettingsStore((s) => s.notifications);
  const set = useSettingsStore((s) => s.setNotification);
  return (
    <SubScreen title="Notifications">
      <Card><View>
        <ToggleRow label="Charging updates" hint="Started, 80% reached and completed" value={n.charging} onChange={(v) => set('charging', v)} />
        <ToggleRow label="Trip reminders" hint="Departure and arrival summaries" value={n.trips} onChange={(v) => set('trips', v)} />
        <ToggleRow label="Vehicle alerts" hint="Low battery, doors, software" value={n.alerts} onChange={(v) => set('alerts', v)} />
        <ToggleRow label="Offers and news" value={n.promos} onChange={(v) => set('promos', v)} last />
      </View></Card>
    </SubScreen>
  );
}
