import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
//导入ElementPlus库
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
//导入粒子库
import Particles from "particles.vue3";
//引入axios拦截器
import axios from"@/util/axios.config"
//打包，设置axios的baseURL
axios.defaults.baseURL = 'http://localhost:3000';




// 定义特性标志
window.__VUE_PROD_DEVTOOLS__ = false;
window.__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ = false;

const app = createApp(App)
  .use(ElementPlus)
  .use(Particles)
  .use(store)
  .use(router)

// 设置错误处理器
app.config.errorHandler = (err, vm, info) => {
  if(typeof err === 'string' && err.includes('ResizeObserver')) {
    return
  }
  console.error('[Global Error]', err, info)
}

app.mount('#app')


// "ResizeObserver loop completed with undelivered notifications"错误通常是由于浏览器ResizeObserver API在DOM元素尺寸变化时触发了观察回调，但某些通知未能及时传递导致的
const observer = new ResizeObserver((entries) => {
  try {
    entries.forEach(entry => {
      // 处理尺寸变化的逻辑
    });
  } catch (error) {
    console.warn('ResizeObserver error:', error);
  }
});
