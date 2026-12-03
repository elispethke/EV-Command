import React, { useState } from 'react';
import { Linking, Pressable, View } from 'react-native';
import { ChevronDown, ChevronUp, Mail } from 'lucide-react-native';
import { AppText, Button, Card } from '@/shared/components';
import { colors, iconSize } from '@/shared/theme';
import { SubScreen } from '@/features/profile/components/SubScreen';
import { FAQ, SUPPORT_MAILTO } from '@/features/profile/constants/profile';
import { styles } from './HelpScreen.styles';

export function HelpScreen() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <SubScreen title="Help & Support">
      <Card style={styles.card}>
        {FAQ.map((f, i) => (
          <Pressable key={f.q} onPress={() => setOpen(open === i ? null : i)} accessibilityRole="button" accessibilityState={{ expanded: open === i }} style={styles.item}>
            <View style={styles.question}>
              <AppText variant="body" style={styles.questionText}>{f.q}</AppText>
              {open === i ? <ChevronUp size={iconSize.md} color={colors.textSecondary} /> : <ChevronDown size={iconSize.md} color={colors.textSecondary} />}
            </View>
            {open === i && <AppText variant="callout" color="textSecondary">{f.a}</AppText>}
          </Pressable>
        ))}
      </Card>
      <Button label="Contact support" icon={<Mail size={iconSize.md} color={colors.textPrimary} />} onPress={() => Linking.openURL(SUPPORT_MAILTO)} />
    </SubScreen>
  );
}
