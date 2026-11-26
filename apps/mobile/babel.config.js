module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    // Zod 4 usa `export * as ns from`, que o preset do RN não transforma sozinho.
    '@babel/plugin-transform-export-namespace-from',
    // E2E: `EV_EMULATOR=1` na hora de iniciar o Metro aponta o app para o Firebase Emulator Suite (nunca para produção).
    ['transform-inline-environment-variables', { include: ['EV_EMULATOR'] }],
    // Reanimated 4: o plugin de worklets precisa ser o ÚLTIMO da lista.
    'react-native-worklets/plugin',
  ],
};
