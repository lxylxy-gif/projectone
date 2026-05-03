const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  configureWebpack: {    
    resolve: { extensions: [".ts", ".tsx", ".js", ".json"] },    
    module: {        
      rules: [    
        {    
          test: /\.tsx?$/,    
          loader: 'ts-loader',    
          exclude: /node_modules/,    
          options: {
          appendTsSuffixTo: [/\.vue$/],  
          'vue/no-multiple-template-root': 'off'  
          }    
        }        
      ]    
    } ,  
  },
  //反向代理
  devServer: {
    proxy: {
      '/adminapi': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        pathRewrite: {}  // 简化为空对象
      }
    }
  }
})




