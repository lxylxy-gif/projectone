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
  devServer:{
    proxy:{
      //前台中，对/user进行请求的，前台是解决不了的。所以代理到后台的路径，让后台去处理！
      // "/users":{
      //       target:"http://localhost:3000",
      //       changeOrigin:true
      // }
      //当后台配置了接口后，可以配置成下面的样式,路径是/adminapi/newsList类型的，都发送给http://lcalhost:3000
      "/webapi":{
        // 确保后端服务器运行在3000端口
            target:"http://localhost:3000",
            changeOrigin:true,
            pathRewrite: {
              '^/webapi': '/webapi'  // 不重写路径
            }
      }
    },
    port: 8081, // 自定义端口
    open: true, // 自动打开浏览器
  }
})
