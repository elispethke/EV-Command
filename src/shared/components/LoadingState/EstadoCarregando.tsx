import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Texto } from '@/shared/components/AppText';
import { useTranslation } from '@/shared/i18n';
import { colors } from '@/shared/theme';
import { EstadoCarregandoProps } from './EstadoCarregando.tipos';
import { styles } from './EstadoCarregando.estilos';

export function EstadoCarregando({ label }: EstadoCarregandoProps) {
  const { t } = useTranslation();
  const text = label ?? t('common.loading');
  return (
    <View style={styles.wrap} accessibilityRole="progressbar" accessibilityLabel={text}>
      <ActivityIndicator color={colors.primary} />
      <Texto variant="callout" color="textSecondary">
        {text}
      </Texto>
    </View>
  );
}
