export const ConfigRouter = () => {
  try {
    // 将config.js中的所有路由添加到mainbox路由下
    RoutesConfig.forEach(item => {
      router.addRoute("mainbox", item)
    })
    store.commit("changeGetterRouter", true)
    console.log('动态路由加载完成:', router.getRoutes())
  } catch (error) {
    console.error('动态路由加载失败:', error)
  }
}