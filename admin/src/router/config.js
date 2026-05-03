import Home from '@/views/home/Home.vue'
import Center from '@/views/center/Center.vue'
import UserAdd from '@/views/user-manage/UserAdd.vue'
import UserList from '@/views/user-manage/UserList.vue'
import NewsAdd from '@/views/news-manage/NewsAdd.vue'
import NewsList from '@/views/news-manage/NewsList.vue'
import ProductAdd from '@/views/product-manage/ProductAdd.vue'
import ProductList from '@/views/product-manage/ProductList.vue'
import NotFound from '@/views/notfound/NotFound.vue'


//2.给父路由mainbox动态添加子路由
  const routes=[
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
      component:UserAdd
    },
    {
      path:"/user-manage/userlist",
      component:UserList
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
      path:"/product-manage/productadd",
      component:ProductAdd
    },
    {
      path:"/product-manage/productlist",
      component:ProductList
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
]

// 修改为导出数组
export default routes