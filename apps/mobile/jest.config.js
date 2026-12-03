module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['<rootDir>/jest.setup.js'],
  // `@/` aponta para src/ (mesmo alias do tsconfig). lucide publica ESM (.mjs) por padrão; no Jest usamos o build CommonJS dele.
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^lucide-react-native$': require.resolve('lucide-react-native'),
  },
  // Pacotes que publicam ESM precisam ser transpilados pelo Babel dentro do Jest.
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation|lucide-react-native|react-native-svg|react-native-screens|react-native-reanimated|react-native-worklets|react-native-gesture-handler|react-native-safe-area-context)/)',
  ],
};
