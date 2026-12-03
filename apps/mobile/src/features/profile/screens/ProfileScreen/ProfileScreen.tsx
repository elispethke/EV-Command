import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Bell, Car, ChevronRight, CircleHelp, LogOut, Settings, ShieldCheck, SlidersHorizontal } from 'lucide-react-native';
import { AppText, Card, ScreenHeader } from '@/shared/components';
import { screenStyles } from '@/shared/styles';
import { colors, iconSize } from '@/shared/theme';
import { TabScreenNavigation } from '@/shared/types';
import { useIdentityStore } from '@/features/authentication';
import { SettingsRow } from '@/features/profile/components/SettingsRow';
import { useLogout } from '@/features/profile/hooks/useLogout';
import { useSettingsStore } from '@/features/profile/store/settingsStore';
import { styles } from './ProfileScreen.styles';

const iconProps = { size: iconSize.md, color: colors.textPrimary } as const;

export function ProfileScreen() {
  const navigation = useNavigation<TabScreenNavigation>();
  const user = useIdentityStore((s) => s.identity);
  const vehicle = useSettingsStore((s) => s.vehicle);
  const confirmLogout = useLogout();

  return (
    <SafeAreaView style={screenStyles.safe} edges={['top']}>
      <ScreenHeader title="Profile" right={
        <Pressable onPress={() => navigation.navigate('Preferences')} accessibilityRole="button" accessibilityLabel="Preferences" hitSlop={12}>
          <Settings size={iconSize.lg} color={colors.textPrimary} />
        </Pressable>} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable onPress={() => navigation.navigate('EditProfile')} accessibilityRole="button" accessibilityLabel="Edit profile">
          <Card style={styles.user}>
            <View style={styles.avatar}><AppText variant="title2">{user.name.charAt(0).toUpperCase()}</AppText></View>
            <View style={styles.userInfo}>
              <AppText variant="headline">{user.name}</AppText>
              <AppText variant="callout" color="textSecondary">{user.email}</AppText>
            </View>
            <ChevronRight size={iconSize.md} color={colors.textSecondary} />
          </Card>
        </Pressable>
        <Card style={styles.group}>
          <SettingsRow icon={<Car {...iconProps} />} label="My Vehicle" detail={vehicle.name} onPress={() => navigation.navigate('MyVehicle')} />
          <SettingsRow icon={<Bell {...iconProps} />} label="Notifications" onPress={() => navigation.navigate('Notifications')} />
          <SettingsRow icon={<SlidersHorizontal {...iconProps} />} label="Preferences" onPress={() => navigation.navigate('Preferences')} />
          <SettingsRow icon={<ShieldCheck {...iconProps} />} label="Security" onPress={() => navigation.navigate('Security')} />
          <SettingsRow icon={<CircleHelp {...iconProps} />} label="Help & Support" onPress={() => navigation.navigate('Help')} last />
        </Card>
        <Card style={styles.group}>
          <SettingsRow icon={<LogOut size={iconSize.md} color={colors.primary} />} label="Log Out" onPress={confirmLogout} destructive last />
        </Card>
        <AppText variant="caption" color="textSecondary" style={styles.footer}>EV Command 1.0 · simulated data</AppText>
      </ScrollView>
    </SafeAreaView>
  );
}
