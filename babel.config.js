module.exports = function (api) {
    api.cache(true);
    return {
      presets: ["babel-preset-expo"],
      plugins: ["expo-router/babel"],
      plugins: [
        [
          'module-resolver',
          {
            root: ['./app'],
            alias: {
              '@components': './app/components',
              '@screens': './app/screens',
              '@config': './app/config',
              '@services': './app/api/services',
              '@models': './app/api/models',
            },
          },
        ],
      ],
    };
  };