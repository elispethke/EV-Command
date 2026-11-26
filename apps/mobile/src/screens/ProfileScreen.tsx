import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Bell, Car, ChevronRight, CircleHelp, LogOut, Settings, ShieldCheck, SlidersHorizontal } from 'lucide-react-native';
import { AppText } from '../components/AppText';
import { Card } from '../components/Card';
import { ScreenHeader } from '../components/ScreenHeader';
import { SettingsRow } from '../components/SettingsRow';
import { colors, iconSize, radius, sizes, spacing } from '../theme';
import { useSettingsStore } from '../store/settingsStore';
import { signOut } from '../services/firebase/auth';
import { TabScreenNavigation } from '../navigation/types';

const iconProps = { size: iconSize.md, color: colors.textPrimary } as const;

export function ProfileScreen() {
  const navigation = useNavigation<TabScreenNavigation>();
  const user = useSettingsStore((s) => s.user);
  const vehicle = useSettingsStore((s) => s.vehicle);

  const confirmLogout = () =>
    Alert.alert('Log out', 'You will need to sign in again.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: () => { signOut(); } },
    ]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Profile" right={
        <Pressable onPress={() => navigation.navigate('Preferences')} accessibilityRole="button" accessibilityLabel="Preferences" hitSlop={12}>
          <Settings size={iconSize.lg} color={colors.textPrimary} />
        </Pressable>} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable onPress={() => navigation.navigate('EditProfile')} accessibilityRole="button" accessibilityLabel="Edit profile">
          <Card style={styles.user}>
            <View style={styles.avatar}><AppText variant="title2">{user.name.charAt(0).toUpperCase()}</AppText></View>
            <View style={{ flex: 1 }}>
              <AppText variant="headline">{user.name}</AppText>
              <AppText variant="callout" color="textSecondary">{user.email}</AppText>
            </View>
            <ChevronRight size={iconSize.md} color={colors.textSecondary} />
          </Card>
        </Pressable>
        <Card style={{ paddingVertical: spacing.xs }}>
          <SettingsRow icon={<Car {...iconProps} />} label="My Vehicle" detail={vehicle.name} onPress={() => navigation.navigate('MyVehicle')} />
          <SettingsRow icon={<Bell {...iconProps} />} label="Notifications" onPress={() => navigation.navigate('Notifications')} />
          <SettingsRow icon={<SlidersHorizontal {...iconProps} />} label="Preferences" onPress={() => navigation.navigate('Preferences')} />
          <SettingsRow icon={<ShieldCheck {...iconProps} />} label="Security" onPress={() => navigation.navigate('Security')} />
          <SettingsRow icon={<CircleHelp {...iconProps} />} label="Help & Support" onPress={() => navigation.navigate('Help')} last />
        </Card>
        <Card style={{ paddingVertical: spacing.xs }}>
          <SettingsRow icon={<LogOut size={iconSize.md} color={colors.primary} />} label="Log Out" onPress={confirmLogout} destructive last />
        </Card>
        <AppText variant="caption" color="textSecondary" style={{ textAlign: 'center' }}>EV Command 1.0 · simulated data</AppText>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: sizes.screenPadding, gap: spacing.lg },
  user: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  avatar: { width: 56, height: 56, borderRadius: radius.full, backgroundColor: colors.surfaceElevated, alignItems: 'center', justifyContent: 'center' },
});
