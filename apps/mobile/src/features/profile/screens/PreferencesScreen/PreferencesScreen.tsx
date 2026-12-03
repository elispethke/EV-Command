import React from 'react';
import { AppText, Card, SegmentedControl } from '@/shared/components';
import { changeLanguage, Language, TranslationKey, useTranslation } from '@/shared/i18n';
import { SubScreen } from '@/features/profile/components/SubScreen';
import { ToggleRow } from '@/features/profile/components/ToggleRow';
import { CURRENCY_OPTIONS, LANGUAGE_OPTIONS, UNIT_OPTIONS } from '@/features/profile/constants/profile';
import { useSettingsStore } from '@/features/profile/store/settingsStore';
import { styles } from './PreferencesScreen.styles';

export function PreferencesScreen() {
  const { t, i18n } = useTranslation();
  const prefs = useSettingsStore(s => s.prefs);
  const setPref = useSettingsStore(s => s.setPref);
  const toOptions = <V extends string>(items: { value: V; labelKey: TranslationKey }[]) =>
    items.map(o => ({ value: o.value, label: t(o.labelKey) }));
  return (
    <SubScreen title={t('profile.preferences')}>
      <Card style={styles.card}>
        <AppText variant="headline">{t('profile.prefs.language')}</AppText>
        <SegmentedControl
          options={toOptions(LANGUAGE_OPTIONS)}
          value={i18n.language as Language}
          onChange={v => {
            changeLanguage(v);
          }}
        />
      </Card>
      <Card style={styles.card}>
        <AppText variant="headline">{t('profile.prefs.units')}</AppText>
        <SegmentedControl options={toOptions(UNIT_OPTIONS)} value={prefs.units} onChange={v => setPref('units', v)} />
      </Card>
      <Card style={styles.card}>
        <AppText variant="headline">{t('profile.prefs.currency')}</AppText>
        <SegmentedControl options={toOptions(CURRENCY_OPTIONS)} value={prefs.currency} onChange={v => setPref('currency', v)} />
      </Card>
      <Card>
        <ToggleRow
          label={t('profile.prefs.reduceMotion')}
          hint={t('profile.prefs.reduceMotionHint')}
          value={prefs.reduceMotion}
          onChange={v => setPref('reduceMotion', v)}
          last
        />
      </Card>
    </SubScreen>
  );
}
