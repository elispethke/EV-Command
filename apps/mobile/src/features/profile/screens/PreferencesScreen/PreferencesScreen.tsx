import React from 'react';
import { AppText, Card, SegmentedControl } from '@/shared/components';
import { SubScreen } from '@/features/profile/components/SubScreen';
import { ToggleRow } from '@/features/profile/components/ToggleRow';
import { CURRENCY_OPTIONS, UNIT_OPTIONS } from '@/features/profile/constants/profile';
import { useSettingsStore } from '@/features/profile/store/settingsStore';
import { styles } from './PreferencesScreen.styles';

export function PreferencesScreen() {
  const prefs = useSettingsStore((s) => s.prefs);
  const setPref = useSettingsStore((s) => s.setPref);
  return (
    <SubScreen title="Preferences">
      <Card style={styles.card}>
        <AppText variant="headline">Distance units</AppText>
        <SegmentedControl options={UNIT_OPTIONS} value={prefs.units} onChange={(v) => setPref('units', v)} />
      </Card>
      <Card style={styles.card}>
        <AppText variant="headline">Currency</AppText>
        <SegmentedControl options={CURRENCY_OPTIONS} value={prefs.currency} onChange={(v) => setPref('currency', v)} />
      </Card>
      <Card>
        <ToggleRow label="Reduce motion" hint="Simplifies animations across the app" value={prefs.reduceMotion} onChange={(v) => setPref('reduceMotion', v)} last />
      </Card>
    </SubScreen>
  );
}
