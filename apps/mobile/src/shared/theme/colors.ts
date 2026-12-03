// Única fonte de cores do app. Nenhum componente deve usar hex literal:
// isso garante consistência visual e permite trocar a identidade em um só lugar.
export const colors = {
  background: '#101114', // Graphite Black
  surface: '#202226', // Dark Charcoal
  surfaceElevated: '#272A2F',
  primary: '#E82127', // Automotive Red
  primaryPressed: '#C41B20',
  navigation: '#3987FF', // Electric Blue
  energy: '#35D6A0', // Energy Green
  textPrimary: '#F5F5F5',
  textSecondary: '#92959B',
  border: '#303238',
  warning: '#F5A524',
  error: '#FF6B6B',
  success: '#35D6A0',
  secondary: '#3987FF',
  fieldBg: 'rgba(255,255,255,0.06)',
  fieldBorder: 'rgba(255,255,255,0.12)',
  black: '#06070A',
  redDeep: '#8E1216',
  overlay: 'rgba(0,0,0,0.6)',
  mapBackground: '#15171B',
  shadow: '#000000',
  // Paleta da silhueta do carro (ilustração vetorial).
  carBodyTop: '#D5D7DB',
  carBodyMid: '#8E9197',
  carBodyBottom: '#4A4D53',
  carGlass: '#1A1C20',
  carTire: '#17181B',
  carHub: '#6C6F76',
  // Variações com alpha para brilhos (glow) e fundos suaves.
  primaryGlow: 'rgba(232,33,39,0.28)',
  energyGlow: 'rgba(53,214,160,0.30)',
  navigationGlow: 'rgba(57,135,255,0.30)',
  energySoft: 'rgba(53,214,160,0.14)',
  primarySoft: 'rgba(232,33,39,0.14)',
  warningSoft: 'rgba(245,165,36,0.14)',
  // Superfícies translúcidas que flutuam sobre o mapa/foto.
  scrim: 'rgba(16,17,20,0.55)',
  panel: 'rgba(32,34,38,0.94)',
  panelSearch: 'rgba(32,34,38,0.92)',
} as const;

export type ColorToken = keyof typeof colors;
