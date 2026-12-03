import React from 'react';
import { Image, View } from 'react-native';
import { Texto, Botao, Cartao, Etiqueta } from '@/shared/components';
import { useTranslation } from '@/shared/i18n';
import { CampoFormulario } from '@/features/profile/components/FormField';
import { BarraProgresso } from '@/features/profile/components/ProgressBar';
import { SubTela } from '@/features/profile/components/SubScreen';
import { CHARGE_LIMITS } from '@/features/profile/constants/perfil';
import { useMeuVeiculo } from '@/features/profile/hooks/useMeuVeiculo';
import { styles } from './TelaMeuVeiculo.estilos';

const vehiclePhoto = require('@/assets/images/carro-heroi.jpg');

export function TelaMeuVeiculo() {
  const { t } = useTranslation();
  const { vehicle, control, errors, isDirty, save, setChargeLimit } = useMeuVeiculo();
  return (
    <SubTela title={t('profile.myVehicle')}>
      <Image source={vehiclePhoto} style={styles.photo} resizeMode="cover" accessibilityLabel={t('profile.vehicle.photo')} />
      <View>
        <Texto variant="title2">{vehicle.model}</Texto>
        <Texto variant="callout" color="textSecondary">
          {t('profile.vehicle.subtitle')}
        </Texto>
      </View>
      <Cartao style={styles.card}>
        <CampoFormulario control={control} name="name" label={t('profile.vehicle.name')} error={errors.name?.message} />
        <CampoFormulario
          control={control}
          name="plate"
          label={t('profile.vehicle.plate')}
          error={errors.plate?.message}
          autoCapitalize="characters"
        />
        <Botao label={t('profile.vehicle.save')} disabled={!isDirty} onPress={save} />
      </Cartao>
      <Cartao style={styles.card}>
        <Texto variant="headline">{t('profile.vehicle.chargeLimit')}</Texto>
        <BarraProgresso value={vehicle.chargeLimitPct} />
        <View style={styles.chips}>
          {CHARGE_LIMITS.map(l => (
            <Etiqueta key={l} label={`${l}%`} active={vehicle.chargeLimitPct === l} onPress={() => setChargeLimit(l)} />
          ))}
        </View>
        <Texto variant="caption" color="textSecondary">
          {t('profile.vehicle.chargeLimitHint')}
        </Texto>
      </Cartao>
    </SubTela>
  );
}
