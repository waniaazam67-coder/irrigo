const { withExpo } = require('@expo/webpack-config');

module.exports = async function (env, argv) {
  const config = await withExpo(env, argv);
  config.module.rules.push({
    test: /\.svg$/,
    use: [{ loader: '@svgr/webpack', options: { svgo: true } }],
  });
  return config;
};