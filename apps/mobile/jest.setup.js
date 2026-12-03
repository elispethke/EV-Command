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
  const chain = new Proxy(function chainFn() {}, { get: () => chain, apply: () => chain });
  const Easing = new Proxy({}, { get: () => (f) => (typeof f === 'function' ? f : identity) });
  return {
    __esModule: true,
    default: { View, Text, TextInput, ScrollView: require('react-native').ScrollView, createAnimatedComponent },
    createAnimatedComponent,
    Easing,
    useSharedValue: (v) => ({ value: v, get() { return this.value; }, set(x) { this.value = x; } }),
    useAnimatedProps: (fn) => fn(),
    useAnimatedStyle: (fn) => fn(),
    useReducedMotion: () => false,
    useAnimatedScrollHandler: () => () => {},
    useEvent: () => () => {},
    useHandler: () => ({ context: {}, doDependenciesDiffer: false }),
    runOnJS: (f) => f,
    runOnUI: (f) => f,
    makeMutable: (v) => ({ value: v }),
    FadeInDown: chain,
    FadeIn: chain,
    withTiming: (v, _cfg, cb) => { if (typeof cb === 'function') cb(true); return v; },
    withSpring: identity,
    interpolate: (v, i, o) => o[0],
    interpolateColor: (v, i, o) => o[0],
    withRepeat: identity,
    withDelay: (_d, a) => a,
    withSequence: (...a) => a[a.length - 1],
    cancelAnimation: () => {},
  };
});

// react-native-maps é módulo nativo (Apple Maps): em teste vira views simples.
jest.mock('react-native-maps', () => {
  const React = require('react');
  const { View } = require('react-native');
  const Box = ({ children }) => React.createElement(View, null, children);
  const MapView = React.forwardRef((props, ref) => React.createElement(View, { ...props, ref }, props.children));
  return { __esModule: true, default: MapView, Marker: Box, Polyline: () => null };
});

// O Sentry depende de módulo nativo: nos testes ele é substituído por um mock sem efeitos.
jest.mock('@sentry/react-native', () => ({ init: jest.fn(), captureException: jest.fn(), setUser: jest.fn(), wrap: (c) => c }));
