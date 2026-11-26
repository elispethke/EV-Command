module.exports = {
  presets: ['module:@react-native/babel-preset'],
  // Reanimated 4: o plugin de worklets precisa ser o ÚLTIMO da lista.
  plugins: ['react-native-worklets/plugin'],
};
