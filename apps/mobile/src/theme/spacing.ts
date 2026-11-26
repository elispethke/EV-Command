// Grade de 4 px. Valores semânticos evitam "números mágicos" nos estilos.
export const spacing = { xxs: 2, xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32 } as const;

export const radius = { sm: 8, md: 12, lg: 16, xl: 24, full: 999 } as const;

export const iconSize = { sm: 16, md: 20, lg: 24, xl: 32 } as const;

export const sizes = {
  tabBarHeight: 64,
  buttonHeight: 52,
  chipHeight: 32,
  inputHeight: 44,
  screenPadding: 16,
} as const;
