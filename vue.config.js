const webpack = require('webpack')

module.exports = {
  lintOnSave: false,
  publicPath: './',
  filenameHashing: false,
  chainWebpack: config => {
    if (process.env.NODE_ENV === 'production') {
      config.plugin('ignore').use(new webpack.IgnorePlugin({
        resourceRegExp: /utils\/sphene/,
        contextRegExp: /src/
      }))
    }
  }
}
