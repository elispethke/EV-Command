import React, { useState } from 'react';
import { Linking, Pressable, View } from 'react-native';
import { ChevronDown, ChevronUp, Mail } from 'lucide-react-native';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { colors, iconSize, spacing } from '../../theme';
import { SubScreen } from './SubScreen';

const FAQ = [
  { q: 'Why does charging slow down after 80%?', a: 'Batteries accept less power as they fill to protect their cells. Stopping at 80% is usually the fastest way to add range.' },
  { q: 'How is the estimated range calculated?', a: 'From your battery percentage and your recent average consumption. Cold weather and high speed reduce it.' },
  { q: 'Is the vehicle data real?', a: 'This is a portfolio demo: all telemetry is simulated, no real vehicle is connected.' },
];

export function HelpScreen() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <SubScreen title="Help & Support">
      <Card style={{ paddingVertical: spacing.xs }}>
        {FAQ.map((f, i) => (
          <Pressable key={f.q} onPress={() => setOpen(open === i ? null : i)} accessibilityRole="button" accessibilityState={{ expanded: open === i }} style={{ paddingVertical: spacing.md, gap: spacing.sm }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
              <AppText variant="body" style={{ flex: 1 }}>{f.q}</AppText>
              {open === i ? <ChevronUp size={iconSize.md} color={colors.textSecondary} /> : <ChevronDown size={iconSize.md} color={colors.textSecondary} />}
            </View>
            {open === i && <AppText variant="callout" color="textSecondary">{f.a}</AppText>}
          </Pressable>
        ))}
      </Card>
      <Button label="Contact support" icon={<Mail size={iconSize.md} color={colors.textPrimary} />} onPress={() => Linking.openURL('mailto:support@evcommand.app')} />
    </SubScreen>
  );
}
