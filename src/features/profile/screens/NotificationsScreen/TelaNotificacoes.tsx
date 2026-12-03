import React from 'react';
import { View } from 'react-native';
import { Cartao } from '@/shared/components';
import { useTranslation } from '@/shared/i18n';
import { SubTela } from '@/features/profile/components/SubScreen';
import { LinhaAlternancia } from '@/features/profile/components/ToggleRow';
import { useArmazenamentoConfiguracoes } from '@/features/profile/store/armazenamentoConfiguracoes';

export function TelaNotificacoes() {
  const { t } = useTranslation();
  const n = useArmazenamentoConfiguracoes(s => s.notifications);
  const set = useArmazenamentoConfiguracoes(s => s.setNotification);
  return (
    <SubTela title={t('profile.notifications')}>
      <Cartao>
        <View>
          <LinhaAlternancia
            label={t('profile.notificationsScreen.charging')}
            hint={t('profile.notificationsScreen.chargingHint')}
            value={n.charging}
            onChange={v => set('charging', v)}
          />
          <LinhaAlternancia
            label={t('profile.notificationsScreen.trips')}
            hint={t('profile.notificationsScreen.tripsHint')}
            value={n.trips}
            onChange={v => set('trips', v)}
          />
          <LinhaAlternancia
            label={t('profile.notificationsScreen.alerts')}
            hint={t('profile.notificationsScreen.alertsHint')}
            value={n.alerts}
            onChange={v => set('alerts', v)}
          />
          <LinhaAlternancia label={t('profile.notificationsScreen.promos')} value={n.promos} onChange={v => set('promos', v)} last />
        </View>
      </Cartao>
    </SubTela>
  );
}
