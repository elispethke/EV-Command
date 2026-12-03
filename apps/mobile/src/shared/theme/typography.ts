import { TextStyle } from 'react-native';

// Escala tipográfica. A fonte do sistema (SF Pro / Roboto) é usada por enquanto;
// trocar para Inter embarcada é uma mudança só neste arquivo.
type Variant = 'display' | 'title1' | 'title2' | 'headline' | 'body' | 'callout' | 'caption';

export const typography: Record<Variant, TextStyle> = {
  display: { fontSize: 40, lineHeight: 44, fontWeight: '700', letterSpacing: -0.5 },
  title1: { fontSize: 28, lineHeight: 34, fontWeight: '700', letterSpacing: -0.3 },
  title2: { fontSize: 20, lineHeight: 26, fontWeight: '600' },
  headline: { fontSize: 16, lineHeight: 22, fontWeight: '600' },
  body: { fontSize: 14, lineHeight: 20, fontWeight: '400' },
  callout: { fontSize: 12, lineHeight: 16, fontWeight: '500' },
  caption: { fontSize: 11, lineHeight: 14, fontWeight: '400' },
};

export type TypographyVariant = Variant;
