const path = require('path');
const nodeExternals = require('webpack-node-externals');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = {
  mode: 'development',
  target: 'node', // 明确指定Node.js环境
  entry: './app.js', // 移除路径末尾的空格
  output: {
    filename: 'server.js',
    path: path.resolve(__dirname, 'dist'),
    libraryTarget: 'commonjs2',
    clean: true // 添加clean确保每次都是全新构建
  },
  externals: [nodeExternals()], // 排除node_modules依赖
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env']
          }
        }
      }
    ]
  },
  resolve: {
    extensions: ['.js'],
    fallback: {
      // 手动polyfill Node.js核心模块（Webpack 5+需要）
      "path": require.resolve("path-browserify"),
      "fs": false,
      "util": require.resolve("util"),
      "stream": require.resolve("stream-browserify"),
      "crypto": require.resolve("crypto-browserify") // 添加crypto polyfill
    }
  },
  plugins: [
    new CopyPlugin({
      patterns: [
        { from: 'views', to: 'views' },
        { from: 'public', to: 'public' },
        { from: 'config', to: 'config' }
      ]
    })
  ]
};