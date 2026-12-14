// The source code including full typescript support is available at:
// https://github.com/shakacode/react-on-rails-demo-ssr-hmr/blob/master/config/webpack/test.js

const serverClientOrBoth = require('./ServerClientOrBoth')

const testOnly = (clientWebpackConfig, serverWebpackConfig) => {
  // Keep the mode-derived nodeEnv aligned with NODE_ENV=test.
  clientWebpackConfig.optimization.nodeEnv = "test";
  serverWebpackConfig.optimization.nodeEnv = "test";
  serverWebpackConfig.performance = { hints: false };
}

module.exports = serverClientOrBoth(testOnly)
