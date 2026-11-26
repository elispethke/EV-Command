import React from 'react';
import { Card } from '../../components/Card';
import { AppText } from '../../components/AppText';
import { SegmentedControl } from '../../components/SegmentedControl';
import { ToggleRow } from '../../components/ToggleRow';
import { spacing } from '../../theme';
import { useSettingsStore } from '../../store/settingsStore';
import { SubScreen } from './SubScreen';

export function PreferencesScreen() {
  const prefs = useSettingsStore((s) => s.prefs);
  const setPref = useSettingsStore((s) => s.setPref);
  return (
    <SubScreen title="Preferences">
      <Card style={{ gap: spacing.md }}>
        <AppText variant="headline">Distance units</AppText>
        <SegmentedControl options={[{ value: 'km', label: 'Kilometers' }, { value: 'mi', label: 'Miles' }]} value={prefs.units} onChange={(v) => setPref('units', v)} />
      </Card>
      <Card style={{ gap: spacing.md }}>
        <AppText variant="headline">Currency</AppText>
        <SegmentedControl options={[{ value: 'EUR', label: 'Euro (€)' }, { value: 'USD', label: 'Dollar ($)' }]} value={prefs.currency} onChange={(v) => setPref('currency', v)} />
      </Card>
      <Card>
        <ToggleRow label="Reduce motion" hint="Simplifies animations across the app" value={prefs.reduceMotion} onChange={(v) => setPref('reduceMotion', v)} last />
      </Card>
    </SubScreen>
  );
}
