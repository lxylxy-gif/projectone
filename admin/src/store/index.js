import { createStore } from 'vuex'
//安装数据持久化
import createPersistedState from "vuex-persistedstate";

export default createStore({
  state: {
    //第一次访问(不是第一次访问)
    isGetterRouter:false,
    isRouterLoading: false ,// 添加加载状态变量
    // 控制aside的宽度(不折叠)
    isCollapsed:false,
    // 接收后端UserRouter返回给前端的信息
    //最开始是一个空对象，通过mutations方法来改变这个对象
    userInfo:{},
    file:{}
  },
  getters: {
    
  },
  mutations: {
    //改变第一次访问(value指修改后传过来的值)，通过提交mutation，来改变isGetterRouter的值
    changeGetterRouter(state,value){
      state.isGetterRouter=value
    },
    setRouterLoading(state, value) {
      state.isRouterLoading = value;
    },
    //控制侧边栏的展开
    changeCollapsed(state){
      state.isCollapsed=!state.isCollapsed
    },

    //改变userInfo的值
    changeUserInfo(state,value){
      state.userInfo={
        ...state.userInfo,//展开原来的userInfo，再添加新的value
        ...value//展开新的value，覆盖原来的同名属性
      }
    },
    //清空userInfo的值
    clearUserInfo(state,value){
      state.userInfo={}
    }
  },
  actions: {
    fetchUserInfo(context) {
      // 重新获取用户信息
      context.commit('changeUserInfo',userInfo);
      
    }
  },
  modules: {
  },
  plugins: [createPersistedState({
    //在插件中添加一个函数来控制谁可以数据持久化，放在里面就可以数据持久化
    paths:["isCollapsed", "isGetterRouter","userInfo"]
  })],
})
