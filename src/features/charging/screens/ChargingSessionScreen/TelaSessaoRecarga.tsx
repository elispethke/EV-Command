import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, ChevronRight, Timer, Zap } from 'lucide-react-native';
import { Texto, Botao, Cartao, CabecalhoTela } from '@/shared/components';
import { estilosTela } from '@/shared/styles';
import { useTranslation } from '@/shared/i18n';
import { colors, iconSize } from '@/shared/theme';
import { VisualRecarga } from '@/features/charging/components/ChargingVisual';
import { CartaoMetrica } from '@/features/charging/components/MetricTile';
import { historicoRecarga } from '@/features/charging/data/sessaoRecarga';
import { useSessaoRecarga } from '@/features/charging/hooks/useSessaoRecarga';
import { styles } from './TelaSessaoRecarga.estilos';

export function TelaSessaoRecarga() {
  const { t } = useTranslation();
  const { goBack, socPct, targetPct, status, toggle, powerKw, remaining, completed, rangeAddedKm } = useSessaoRecarga();

  return (
    <SafeAreaView style={estilosTela.safe} edges={['top']}>
      <CabecalhoTela title={t('charging.title')} align="center" onBack={goBack} />
      <ScrollView contentContainerStyle={estilosTela.content} showsVerticalScrollIndicator={false}>
        <VisualRecarga pct={socPct} status={status} />
        <View style={styles.metrics}>
          <CartaoMetrica
            icon={<Zap size={iconSize.sm} color={colors.textPrimary} />}
            value={`${powerKw.toFixed(1)} kW`}
            label={t('charging.chargeRate')}
          />
          <CartaoMetrica
            icon={<Timer size={iconSize.sm} color={colors.textPrimary} />}
            value={completed ? t('charging.done') : remaining}
            label={t('charging.timeTo', { pct: targetPct })}
          />
          <CartaoMetrica value={`+${rangeAddedKm} km`} label={t('charging.rangeAdded')} />
        </View>
        <Botao
          variant="secondary"
          label={completed ? t('charging.complete') : status === 'charging' ? t('charging.stop') : t('charging.resume')}
          onPress={toggle}
          disabled={completed}
          icon={status === 'charging' ? <View style={styles.stopIcon} /> : <Zap size={iconSize.md} color={colors.energy} />}
        />
        <View style={styles.sectionHeader}>
          <Texto variant="headline">{t('charging.history')}</Texto>
          <ChevronRight size={iconSize.md} color={colors.textSecondary} />
        </View>
        {historicoRecarga.map(h => (
          <Cartao key={h.id} style={styles.historyRow}>
            <Calendar size={iconSize.lg} color={colors.textPrimary} />
            <View style={styles.historyText}>
              <Texto variant="body">{h.date}</Texto>
              <Texto variant="caption" color="textSecondary">
                {h.energyKwh} kWh · €{h.cost.toFixed(2)}
              </Texto>
            </View>
            <ChevronRight size={iconSize.md} color={colors.textSecondary} />
          </Cartao>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
