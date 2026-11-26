import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { FormField } from '../../components/FormField';
import { ProgressBar } from '../../components/ProgressBar';
import { Chip } from '../../components/Chip';
import { radius, spacing } from '../../theme';
import { useSettingsStore } from '../../store/settingsStore';
import { SubScreen } from './SubScreen';

const schema = z.object({ name: z.string().trim().min(2, 'At least 2 characters').max(24, 'Max 24 characters'), plate: z.string().trim().min(4, 'Enter the plate') });
type Form = z.infer<typeof schema>;
const LIMITS = [70, 80, 90, 100];

export function MyVehicleScreen() {
  const vehicle = useSettingsStore((s) => s.vehicle);
  const setVehicle = useSettingsStore((s) => s.setVehicle);
  const { control, handleSubmit, formState: { errors, isDirty } } = useForm<Form>({ resolver: zodResolver(schema), defaultValues: { name: vehicle.name, plate: vehicle.plate } });
  return (
    <SubScreen title="My Vehicle">
      <Image source={require('../../assets/car-hero.jpg')} style={styles.photo} resizeMode="cover" accessibilityLabel="Vehicle photo" />
      <View><AppText variant="title2">{vehicle.model}</AppText><AppText variant="callout" color="textSecondary">Long range · 60 kWh usable</AppText></View>
      <Card style={{ gap: spacing.md }}>
        <FormField control={control} name="name" label="Vehicle name" error={errors.name?.message} />
        <FormField control={control} name="plate" label="License plate" error={errors.plate?.message} autoCapitalize="characters" />
        <Button label="Save changes" disabled={!isDirty} onPress={handleSubmit((d) => setVehicle(d))} />
      </Card>
      <Card style={{ gap: spacing.md }}>
        <AppText variant="headline">Daily charge limit</AppText>
        <ProgressBar value={vehicle.chargeLimitPct} />
        <View style={styles.chips}>{LIMITS.map((l) => <Chip key={l} label={`${l}%`} active={vehicle.chargeLimitPct === l} onPress={() => setVehicle({ chargeLimitPct: l })} />)}</View>
        <AppText variant="caption" color="textSecondary">Charging to 80–90% daily extends battery life.</AppText>
      </Card>
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  photo: { width: '100%', height: 200, borderRadius: radius.xl },
  chips: { flexDirection: 'row', gap: spacing.sm },
});
