import React from 'react';
import { View } from 'react-native';
import { Marker } from 'react-native-maps';
import { Flag } from 'lucide-react-native';
import { colors } from '@/shared/theme';
import { MarcadorDestinoProps } from './MarcadorDestino.tipos';
import { styles } from './MarcadorDestino.estilos';

export function MarcadorDestino({ coordinate }: MarcadorDestinoProps) {
  return (
    <Marker coordinate={coordinate} anchor={{ x: 0.5, y: 0.5 }} tracksViewChanges={false}>
      <View style={styles.pin}>
        <Flag size={13} color={colors.textPrimary} fill={colors.textPrimary} />
      </View>
    </Marker>
  );
}
