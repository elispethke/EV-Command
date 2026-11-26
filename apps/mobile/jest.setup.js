/* eslint-env jest */
// A biblioteca fornece um mock oficial: insets fixos e SafeAreaProvider funcional em teste.
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);

// Módulos nativos de animação/gestos não existem no ambiente Jest: usamos os mocks oficiais.
require('react-native-gesture-handler/jestSetup');
jest.mock('react-native-worklets', () => require('react-native-worklets/lib/module/mock'));
// O mock oficial do Reanimated 4 quebra no Jest; este mock mínimo executa os hooks de forma estática
// (valor inicial), o suficiente para testar a lógica e a árvore de componentes sem animar de verdade.
jest.mock('react-native-reanimated', () => {
  const React = require('react');
  const { View, Text, TextInput } = require('react-native');
  const identity = (v) => v;
  const createAnimatedComponent = (C) => React.forwardRef(({ animatedProps, ...rest }, ref) => React.createElement(C, { ...rest, ...(animatedProps || {}), ref }));
  const Easing = new Proxy({}, { get: () => (f) => (typeof f === 'function' ? f : identity) });
  return {
    __esModule: true,
    default: { View, Text, TextInput, createAnimatedComponent },
    createAnimatedComponent,
    Easing,
    useSharedValue: (v) => ({ value: v }),
    useAnimatedProps: (fn) => fn(),
    useAnimatedStyle: (fn) => fn(),
    useReducedMotion: () => false,
    withTiming: identity,
    withRepeat: identity,
    withDelay: (_d, a) => a,
    withSequence: (...a) => a[a.length - 1],
    cancelAnimation: () => {},
  };
});
