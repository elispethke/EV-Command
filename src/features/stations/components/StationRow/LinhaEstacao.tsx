import React from 'react';
import { Pressable, View } from 'react-native';
import { Navigation, Zap } from 'lucide-react-native';
import { Texto } from '@/shared/components/AppText';
import { useTranslation } from '@/shared/i18n';
import { colors, iconSize } from '@/shared/theme';
import { LinhaEstacaoProps } from './LinhaEstacao.tipos';
import { styles } from './LinhaEstacao.estilos';

export const LinhaEstacao = React.memo(function StationRowItem({ station, selected, onPress, onNavigate }: LinhaEstacaoProps) {
  const { t } = useTranslation();
  const tint = station.available ? colors.energy : colors.warning;
  return (
    <Pressable
      onPress={() => onPress(station.id)}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={[styles.row, selected && styles.rowSelected]}
    >
      <View style={[styles.thumb, station.available ? styles.thumbAvailable : styles.thumbBusy]}>
        <Zap size={iconSize.lg} color={tint} fill={tint} />
      </View>
      <View style={styles.info}>
        <Texto variant="headline" numberOfLines={1}>
          {station.name}
        </Texto>
        <Texto variant="caption" color="textSecondary">
          {station.km.toFixed(1)} km · {station.eta} min · {station.powerKw} kW
        </Texto>
        <Texto variant="caption" color={station.available ? 'energy' : 'warning'}>
          {station.available ? t('stations.available') : t('stations.busy')} · €{station.pricePerKwh.toFixed(2)}/kWh
        </Texto>
      </View>
      {selected && (
        <Pressable
          onPress={onNavigate}
          accessibilityRole="button"
          accessibilityLabel={t('stations.navigateTo', { name: station.name })}
          style={styles.go}
          hitSlop={8}
        >
          <Navigation size={iconSize.md} color={colors.textPrimary} fill={colors.textPrimary} />
        </Pressable>
      )}
    </Pressable>
  );
});
