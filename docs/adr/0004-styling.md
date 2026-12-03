# 0004 — `StyleSheet` files with design tokens

**Status:** accepted

## Context
React Native has no CSS. The options are `StyleSheet`, utility-class libraries (NativeWind) or CSS-in-JS.

## Decision
Plain `StyleSheet.create`, in a `.estilos.ts` file next to each component, built from tokens in `shared/theme` (`colors`, `spacing`, `radius`, `typography`). Dynamic values (computed sizes, animated styles) stay inline; everything static is in the styles file.

## Consequences
- No runtime styling cost and no extra dependency; styles are typed by TypeScript.
- Tokens make the visual identity changeable in one place.
- No cascade or media queries: responsiveness uses `useWindowDimensions` and safe-area insets.
