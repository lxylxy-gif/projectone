//webpack的配置文件
const path = require("path");
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { VueLoaderPlugin } = require('vue-loader');
const webpack = require('webpack');

module.exports = {
    mode: "development",
    entry: path.join(__dirname, "./src/main.js"),//入口文件
    output: {
        filename: "bundle.js",//打包后的文件名
        path: path.resolve(__dirname, "dist"), // 使用path.resolve更规范
        publicPath: "./" // 添加publicPath确保资源路径正确
    },
    module: {//配置所有第三方模块加载器
        rules: [//第三方模块的匹配规则
            { test: /\.css$/, use: ["style-loader", "css-loader"] },
            { test: /\.less$/, use: ["style-loader", "css-loader", "less-loader"] },
            { test: /\.scss$/, use: ["style-loader", "css-loader", "sass-loader"] },
            { test: /\.js$/, use: ["babel-loader"], exclude: /node_modules/ },
            { test: /\.vue$/, use: ["vue-loader"] }
        ]
    },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'src'),
            'vue$': 'vue/dist/vue.esm-bundler.js'
        },
        extensions: ['.js', '.vue', '.json']
    },
    plugins: [//配置插件的节点
        new HtmlWebpackPlugin({
            template: './src/index.html'//指定模板页面，将来会根据指定的页面路径，生成内存中的页面
        }),
        new MiniCssExtractPlugin({//创建一个在js中引入css的link标签
            filename: 'main.css'//指定输出的文件名
        }),
        new VueLoaderPlugin(),//VueLoaderPlugin是vue-loader的插件，必须要的！！！
        new webpack.DefinePlugin({
            __VUE_OPTIONS_API__: JSON.stringify(true),
            __VUE_PROD_DEVTOOLS__: JSON.stringify(false),
            __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: JSON.stringify(false)
        })
    ],
    devServer: {//忽略favicon请求
        devMiddleware: {
            writeToDisk: (filePath) => !/favicon\.ico$/.test(filePath)
        },
        proxy: {
            '/adminapi': {
              target: 'http://localhost:3000',
              changeOrigin: true
            }
          }
    }
}