import React from 'react';
import { Image, View } from 'react-native';
import { AppText, Button, Card, Chip } from '@/shared/components';
import { useTranslation } from '@/shared/i18n';
import { FormField } from '@/features/profile/components/FormField';
import { ProgressBar } from '@/features/profile/components/ProgressBar';
import { SubScreen } from '@/features/profile/components/SubScreen';
import { CHARGE_LIMITS } from '@/features/profile/constants/profile';
import { useMyVehicle } from '@/features/profile/hooks/useMyVehicle';
import { styles } from './MyVehicleScreen.styles';

const vehiclePhoto = require('@/assets/images/car-hero.jpg');

export function MyVehicleScreen() {
  const { t } = useTranslation();
  const { vehicle, control, errors, isDirty, save, setChargeLimit } = useMyVehicle();
  return (
    <SubScreen title={t('profile.myVehicle')}>
      <Image source={vehiclePhoto} style={styles.photo} resizeMode="cover" accessibilityLabel={t('profile.vehicle.photo')} />
      <View>
        <AppText variant="title2">{vehicle.model}</AppText>
        <AppText variant="callout" color="textSecondary">
          {t('profile.vehicle.subtitle')}
        </AppText>
      </View>
      <Card style={styles.card}>
        <FormField control={control} name="name" label={t('profile.vehicle.name')} error={errors.name?.message} />
        <FormField
          control={control}
          name="plate"
          label={t('profile.vehicle.plate')}
          error={errors.plate?.message}
          autoCapitalize="characters"
        />
        <Button label={t('profile.vehicle.save')} disabled={!isDirty} onPress={save} />
      </Card>
      <Card style={styles.card}>
        <AppText variant="headline">{t('profile.vehicle.chargeLimit')}</AppText>
        <ProgressBar value={vehicle.chargeLimitPct} />
        <View style={styles.chips}>
          {CHARGE_LIMITS.map(l => (
            <Chip key={l} label={`${l}%`} active={vehicle.chargeLimitPct === l} onPress={() => setChargeLimit(l)} />
          ))}
        </View>
        <AppText variant="caption" color="textSecondary">
          {t('profile.vehicle.chargeLimitHint')}
        </AppText>
      </Card>
    </SubScreen>
  );
}
