module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    // Zod 4 usa `export * as ns from`, que o preset do RN não transforma sozinho.
    '@babel/plugin-transform-export-namespace-from',
    // Reanimated 4: o plugin de worklets precisa ser o ÚLTIMO da lista.
    'react-native-worklets/plugin',
  ],
};
