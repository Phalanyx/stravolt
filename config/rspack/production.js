// The source code including full typescript support is available at:
// https://github.com/shakacode/react-on-rails-demo-ssr-hmr/blob/master/config/webpack/production.js

const serverClientOrBoth = require('./ServerClientOrBoth');

const productionEnvOnly = (clientWebpackConfig, serverWebpackConfig) => {
  // Source maps are development output. Production deploys do not need them.
  clientWebpackConfig.devtool = false;

  // The SSR bundle runs in Node and is never downloaded by a browser, so its
  // size is not a web performance signal. Keep the warning off; the bundle is
  // intentionally unminified so server stack traces stay readable.
  if (serverWebpackConfig) {
    serverWebpackConfig.performance = { hints: false };
  }
};

module.exports = serverClientOrBoth(productionEnvOnly);
