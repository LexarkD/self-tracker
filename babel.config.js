module.exports = {
  presets: [
    'module:@react-native/babel-preset',
    ['@babel/preset-env', { targets: { node: 'current' } }],
    '@babel/preset-typescript',
  ],
  plugins: [
    'react-native-worklets/plugin', // ! Должен быть последни в списке plugins
  ],
};
