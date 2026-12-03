import React from 'react';
import { View } from 'react-native';
import { Marker } from 'react-native-maps';
import { Flag } from 'lucide-react-native';
import { colors } from '@/shared/theme';
import { DestinationMarkerProps } from './DestinationMarker.types';
import { styles } from './DestinationMarker.styles';

export function DestinationMarker({ coordinate }: DestinationMarkerProps) {
  return (
    <Marker coordinate={coordinate} anchor={{ x: 0.5, y: 0.5 }} tracksViewChanges={false}>
      <View style={styles.pin}>
        <Flag size={13} color={colors.textPrimary} fill={colors.textPrimary} />
      </View>
    </Marker>
  );
}
