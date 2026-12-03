import React from 'react';
import { View } from 'react-native';
import { AlertTriangle } from 'lucide-react-native';
import { Texto } from '@/shared/components/AppText';
import { Botao } from '@/shared/components/Button';
import { useTranslation } from '@/shared/i18n';
import { colors, iconSize } from '@/shared/theme';
import { EstadoErroProps } from './EstadoErro.tipos';
import { styles } from './EstadoErro.estilos';

export function EstadoErro({ title, message, onRetry }: EstadoErroProps) {
  const { t } = useTranslation();
  return (
    <View style={styles.wrap} accessibilityRole="alert">
      <AlertTriangle size={iconSize.xl} color={colors.warning} />
      <Texto variant="headline" style={styles.text}>
        {title ?? t('errors.loadTitle')}
      </Texto>
      <Texto variant="body" color="textSecondary" style={styles.text}>
        {message ?? t('errors.loadMessage')}
      </Texto>
      {onRetry ? (
        <View style={styles.action}>
          <Botao variant="secondary" label={t('common.tryAgain')} onPress={onRetry} />
        </View>
      ) : null}
    </View>
  );
}
