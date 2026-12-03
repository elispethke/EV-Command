import React from 'react';
import { Texto, Cartao, ControleSegmentado } from '@/shared/components';
import { changeLanguage, Language, TranslationKey, useTranslation } from '@/shared/i18n';
import { SubTela } from '@/features/profile/components/SubScreen';
import { LinhaAlternancia } from '@/features/profile/components/ToggleRow';
import { CURRENCY_OPTIONS, LANGUAGE_OPTIONS, UNIT_OPTIONS } from '@/features/profile/constants/perfil';
import { useArmazenamentoConfiguracoes } from '@/features/profile/store/armazenamentoConfiguracoes';
import { styles } from './TelaPreferencias.estilos';

export function TelaPreferencias() {
  const { t, i18n } = useTranslation();
  const prefs = useArmazenamentoConfiguracoes(s => s.prefs);
  const setPref = useArmazenamentoConfiguracoes(s => s.setPref);
  const toOptions = <V extends string>(items: { value: V; labelKey: TranslationKey }[]) =>
    items.map(o => ({ value: o.value, label: t(o.labelKey) }));
  return (
    <SubTela title={t('profile.preferences')}>
      <Cartao style={styles.card}>
        <Texto variant="headline">{t('profile.prefs.language')}</Texto>
        <ControleSegmentado
          options={toOptions(LANGUAGE_OPTIONS)}
          value={i18n.language as Language}
          onChange={v => {
            changeLanguage(v);
          }}
        />
      </Cartao>
      <Cartao style={styles.card}>
        <Texto variant="headline">{t('profile.prefs.units')}</Texto>
        <ControleSegmentado options={toOptions(UNIT_OPTIONS)} value={prefs.units} onChange={v => setPref('units', v)} />
      </Cartao>
      <Cartao style={styles.card}>
        <Texto variant="headline">{t('profile.prefs.currency')}</Texto>
        <ControleSegmentado options={toOptions(CURRENCY_OPTIONS)} value={prefs.currency} onChange={v => setPref('currency', v)} />
      </Cartao>
      <Cartao>
        <LinhaAlternancia
          label={t('profile.prefs.reduceMotion')}
          hint={t('profile.prefs.reduceMotionHint')}
          value={prefs.reduceMotion}
          onChange={v => setPref('reduceMotion', v)}
          last
        />
      </Cartao>
    </SubTela>
  );
}
