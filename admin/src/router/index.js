import { createRouter, createWebHashHistory } from 'vue-router'
import Login from '@/views/Login.vue'
import MainBox from '@/views/MainBox.vue'
import { nextTick } from 'vue'
//3.导入router的config
import RoutesConfig from './config'
//6.导入store
import store from '@/store'
/////
import Home from '@/views/home/Home.vue'
import Center from '@/views/center/Center.vue'
import UserAdd from '@/views/user-manage/UserAdd.vue'
import UserList from '@/views/user-manage/UserList.vue'
import NewsAdd from '@/views/news-manage/NewsAdd.vue'
import NewsList from '@/views/news-manage/NewsList.vue'
import NewsEdit from '@/views/news-manage/NewsEdit.vue'
import ProductAdd from '@/views/product-manage/ProductAdd.vue'
import ProductList from '@/views/product-manage/ProductList.vue'
import ProductEdit from '@/views/product-manage/ProductEdit.vue'
import NotFound from '@/views/notfound/NotFound.vue'



const routes = [
  {
    path:"/login",
    name:"login",
    component:Login
  },
  {
    path:"/mainbox",
    name:"mainbox",
    component:MainBox,
    children:[
      {
        path:"/index",
        component:Home,
      },
      {
        path:"/center",
        component:Center,
      },
      {
        path:"/user-manage/useradd",
        component:UserAdd,
        meta: { requireAdmin: true }
      },
      {
        path:"/user-manage/userlist",
        component:UserList,
        meta: { requireAdmin: true }
      },
      {
        path:"/news-manage/newsadd",
        component:NewsAdd
      },
      {
        path:"/news-manage/newslist",
        component:NewsList
      },
      {
        path:"/news-manage/newsedit/:id",
        component:NewsEdit
      },
      {
        path:"/product-manage/productadd",
        component:ProductAdd
      },
      {
        path:"/product-manage/productlist",
        component:ProductList
      },
      {
        path:"/product-manage/productedit/:id",
        component:ProductEdit
      },
      {//重定向，如果是/路径，走/index路径
        path:"/",
        redirect:"/index"
      },
      {//如果是错误路径/aaa,/aaa/bbb，显示404
        path:"/:pathMatch(.*)*",
        name:"NotFound",
        component:NotFound
      }
    ]  // 这里会通过 ConfigRouter 动态添加子路由
  }
  //1.mainbox的嵌套路由，后面根据权限动态添加路由router.addRoute("父路由名",{子路由配置})
  // 因为子路由过多，以数组形式在config文件进行操作
  //2.给父路由mainbox动态添加子路由(子路由已经是数组形式了，在config文件中以数组形式展示)
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})
const ConfigRouter = () => {
  try {
    if(!router.hasRoute("mainbox")){
      router.addRoute({
        path:"/mainbox",
        name:"mainbox",
        component:MainBox,
      })
    }
    store.commit("setRouterLoading", true); // 设置加载状态为 true
    RoutesConfig.forEach(item => {
      router.addRoute("mainbox", item);
      // console.log(`添加子路由: ${item.path}`);
    });

    // console.log('动态路由加载完成:', router.getRoutes());
    store.commit("changeGetterRouter", true);
    store.commit("setRouterLoading", false); // 设置加载状态为 false
  } catch (error) {
    console.error('动态路由加载失败:', error);
  }
};



//5-1登录成功，才可以进入页面mainbox，没有登录成功要进行拦截==>路由拦截
//每次路由跳转之前，都会执行router.beforeEach(路由守卫)
router.beforeEach(async (to, from, next) => {
    console.log(`路由跳转: ${from.path} -> ${to.path}`);
    if(to.path === '/login') {
        next()
    } else {
        const token = localStorage.getItem("token");
        if(!token) {
            return next('/login');
        }
        
        try {
            if(!store.state.isGetterRouter){
                await ConfigRouter();
                store.commit("changeGetterRouter", true);
            }
            ////////////////////////////****** */
            // 添加权限检查
            if(to.matched.some(record => record.meta.requireAdmin)) {
                if(store.state.userInfo?.role !== 1) {
                    return next('/index'); // 或返回403页面
                }
            }
            
            next();
        } catch (error) {
            localStorage.removeItem("token");
            next('/login');
        }
    }
})


//将父路由添加子路由变成一个方法,在权限授权之后执行





// //4.在父路由中添加子路由
// //4-1.遍历子路由
// RoutesConfig.forEach(item=>{
//   router.addRoute("mainbox",item)
//   // 后期还要进行权限判断，现在只是动态添加子路由
// })




export default router
