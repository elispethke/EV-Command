// Os testes rodam sempre em inglês, independentemente do idioma da máquina.
process.env.EXPO_PUBLIC_LOCALE = 'en';

module.exports = {
  preset: '@react-native/jest-preset',
  testMatch: ['**/__tests__/**/*.test.[jt]s?(x)'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/index.ts',
    '!src/**/*.{types,styles,constants}.ts',
    '!src/**/*.d.ts',
    '!src/features/route-planner/data/routeGeometry.ts',
  ],
  coverageThreshold: { global: { statements: 70, branches: 55, functions: 60, lines: 72 } },
  setupFiles: ['<rootDir>/jest.setup.js'],
  // `@/` aponta para src/ (mesmo alias do tsconfig). lucide publica ESM (.mjs) por padrão; no Jest usamos o build CommonJS dele.
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^lucide-react-native$': require.resolve('lucide-react-native'),
  },
  // Pacotes que publicam ESM precisam ser transpilados pelo Babel dentro do Jest
  // (`expo/virtual` é onde o preset do Expo lê as variáveis EXPO_PUBLIC_*).
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|expo/virtual|@react-native(-community)?|@react-navigation|lucide-react-native|react-native-svg|react-native-screens|react-native-reanimated|react-native-worklets|react-native-gesture-handler|react-native-safe-area-context)/)',
  ],
};
