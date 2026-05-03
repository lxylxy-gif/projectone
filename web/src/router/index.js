import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import News from '@/views/News.vue'
import New from '@/views/New.vue'
import Product from '@/views/Product.vue'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

const routes = [
  {
    path: '/',
    name: 'home',
    component: Home
  },
  {
    path: '/news',
    name: 'news',
    component: News
  },
  {
    path: '/news/:id',
    name: 'new',
    component: New
  },
  {
    path: '/product',
    name: 'product',
    component:Product
  }
]
const router = createRouter({
  history: createWebHashHistory(),
  routes
})
//在切换路由的时候加载进度条[前置守卫]
router.beforeEach((to, from, next) => {
  NProgress.start()
  next()
})
//在切换路由的结束时候消失进度条[后置守卫]
router.afterEach((to, from) => {
  NProgress.done()
})

export default router
