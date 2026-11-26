/* eslint-env jest */
// A biblioteca fornece um mock oficial: insets fixos e SafeAreaProvider funcional em teste.
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);
