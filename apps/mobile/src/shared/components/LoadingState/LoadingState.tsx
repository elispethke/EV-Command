import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { AppText } from '@/shared/components/AppText';
import { useTranslation } from '@/shared/i18n';
import { colors } from '@/shared/theme';
import { LoadingStateProps } from './LoadingState.types';
import { styles } from './LoadingState.styles';

export function LoadingState({ label }: LoadingStateProps) {
  const { t } = useTranslation();
  const text = label ?? t('common.loading');
  return (
    <View style={styles.wrap} accessibilityRole="progressbar" accessibilityLabel={text}>
      <ActivityIndicator color={colors.primary} />
      <AppText variant="callout" color="textSecondary">
        {text}
      </AppText>
    </View>
  );
}
