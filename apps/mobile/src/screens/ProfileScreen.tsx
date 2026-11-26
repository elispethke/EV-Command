import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell, Car, ChevronRight, CircleHelp, LogOut, Settings, ShieldCheck, SlidersHorizontal } from 'lucide-react-native';
import { AppText } from '../components/AppText';
import { Card } from '../components/Card';
import { ScreenHeader } from '../components/ScreenHeader';
import { SettingsRow } from '../components/SettingsRow';
import { colors, iconSize, radius, sizes, spacing } from '../theme';
import { profile } from '../data/mock';

const iconProps = { size: iconSize.md, color: colors.textPrimary } as const;
const noop = () => {};

export function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Profile" right={<Settings size={iconSize.lg} color={colors.textPrimary} />} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.user}>
          <View style={styles.avatar}><AppText variant="title2">{profile.name.charAt(0)}</AppText></View>
          <View style={{ flex: 1 }}>
            <AppText variant="headline">{profile.name}</AppText>
            <AppText variant="callout" color="textSecondary">{profile.email}</AppText>
          </View>
          <ChevronRight size={iconSize.md} color={colors.textSecondary} />
        </Card>
        <Card style={{ paddingVertical: spacing.xs }}>
          <SettingsRow icon={<Car {...iconProps} />} label="My Vehicle" onPress={noop} />
          <SettingsRow icon={<Bell {...iconProps} />} label="Notifications" onPress={noop} />
          <SettingsRow icon={<SlidersHorizontal {...iconProps} />} label="Preferences" onPress={noop} />
          <SettingsRow icon={<ShieldCheck {...iconProps} />} label="Security" onPress={noop} />
          <SettingsRow icon={<CircleHelp {...iconProps} />} label="Help & Support" onPress={noop} last />
        </Card>
        <Card style={{ paddingVertical: spacing.xs }}>
          <SettingsRow icon={<LogOut size={iconSize.md} color={colors.primary} />} label="Log Out" onPress={noop} destructive last />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: sizes.screenPadding, gap: spacing.lg },
  user: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  avatar: { width: 56, height: 56, borderRadius: radius.full, backgroundColor: colors.surfaceElevated, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border },
});
