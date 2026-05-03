import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// 配置Vue生产环境特性标志
window.__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ = false

import store from './store'
//导入ElementPlus库
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
createApp(App).use(ElementPlus).use(store).use(router).mount('#app')
