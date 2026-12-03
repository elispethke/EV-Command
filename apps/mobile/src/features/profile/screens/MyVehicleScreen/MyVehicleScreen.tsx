import React from 'react';
import { Image, View } from 'react-native';
import { AppText, Button, Card, Chip } from '@/shared/components';
import { FormField } from '@/features/profile/components/FormField';
import { ProgressBar } from '@/features/profile/components/ProgressBar';
import { SubScreen } from '@/features/profile/components/SubScreen';
import { CHARGE_LIMITS } from '@/features/profile/constants/profile';
import { useMyVehicle } from '@/features/profile/hooks/useMyVehicle';
import { styles } from './MyVehicleScreen.styles';

const vehiclePhoto = require('@/assets/images/car-hero.jpg');

export function MyVehicleScreen() {
  const { vehicle, control, errors, isDirty, save, setChargeLimit } = useMyVehicle();
  return (
    <SubScreen title="My Vehicle">
      <Image source={vehiclePhoto} style={styles.photo} resizeMode="cover" accessibilityLabel="Vehicle photo" />
      <View><AppText variant="title2">{vehicle.model}</AppText><AppText variant="callout" color="textSecondary">Long range · 60 kWh usable</AppText></View>
      <Card style={styles.card}>
        <FormField control={control} name="name" label="Vehicle name" error={errors.name?.message} />
        <FormField control={control} name="plate" label="License plate" error={errors.plate?.message} autoCapitalize="characters" />
        <Button label="Save changes" disabled={!isDirty} onPress={save} />
      </Card>
      <Card style={styles.card}>
        <AppText variant="headline">Daily charge limit</AppText>
        <ProgressBar value={vehicle.chargeLimitPct} />
        <View style={styles.chips}>{CHARGE_LIMITS.map((l) => <Chip key={l} label={`${l}%`} active={vehicle.chargeLimitPct === l} onPress={() => setChargeLimit(l)} />)}</View>
        <AppText variant="caption" color="textSecondary">Charging to 80–90% daily extends battery life.</AppText>
      </Card>
    </SubScreen>
  );
}
