module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // Omitimos plugins: ['react-native-reanimated/plugin'] para evitar duplicados
  };
};