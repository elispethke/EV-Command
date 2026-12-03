import React from 'react';
import { View } from 'react-native';
import { AlertTriangle } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText';
import { Button } from '@/shared/components/Button';
import { useTranslation } from '@/shared/i18n';
import { colors, iconSize } from '@/shared/theme';
import { ErrorStateProps } from './ErrorState.types';
import { styles } from './ErrorState.styles';

export function ErrorState({ title, message, onRetry }: ErrorStateProps) {
  const { t } = useTranslation();
  return (
    <View style={styles.wrap} accessibilityRole="alert">
      <AlertTriangle size={iconSize.xl} color={colors.warning} />
      <AppText variant="headline" style={styles.text}>
        {title ?? t('errors.loadTitle')}
      </AppText>
      <AppText variant="body" color="textSecondary" style={styles.text}>
        {message ?? t('errors.loadMessage')}
      </AppText>
      {onRetry ? (
        <View style={styles.action}>
          <Button variant="secondary" label={t('common.tryAgain')} onPress={onRetry} />
        </View>
      ) : null}
    </View>
  );
}
