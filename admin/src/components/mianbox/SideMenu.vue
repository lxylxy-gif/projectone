<template>
  <el-aside :width="$store.state.isCollapsed?'64px':'240px'">
    <el-menu :collapse="$store.state.isCollapsed"
            :collapse-transition="false"
            :router="true"
            :default-active="route.fullPath">
      <el-menu-item index="/index">
        <el-icon><HomeFilled /></el-icon>
        <span>首页</span>
      </el-menu-item>
      <el-menu-item index="/center">
        <el-icon><avatar /></el-icon>
        <span>个人中心</span>
      </el-menu-item>
      <el-sub-menu index="/user-manage" v-admin>
        <template #title>
          <el-icon><user-filled /></el-icon>
          <span>用户管理</span>
        </template>
        <el-menu-item index="/user-manage/useradd">添加用户</el-menu-item>
        <el-menu-item index="/user-manage/userlist">用户列表</el-menu-item>
      </el-sub-menu>
      <el-sub-menu index="/news-manage">
        <template #title>
          <el-icon><message-box /></el-icon>
          <span>新闻管理</span>
        </template>
        <el-menu-item index="/news-manage/newsadd">添加新闻</el-menu-item>
        <el-menu-item index="/news-manage/newslist">新闻列表</el-menu-item>
      </el-sub-menu>
      <el-sub-menu index="/product-manage">
        <template #title>
          <el-icon><reading /></el-icon>
          <span>产品管理</span>
        </template>
        <el-menu-item index="/product-manage/productadd">添加产品</el-menu-item>
        <el-menu-item index="/product-manage/productlist">产品列表</el-menu-item>
      </el-sub-menu>

      
    </el-menu>
  </el-aside>
</template>
<script setup>
//引入图标库
import{HomeFilled,Avatar,UserFilled,MessageBox,Reading,Pointer} from "@element-plus/icons-vue"
//引入路由路径
import { useRoute } from "vue-router";
import { useStore } from "vuex";
const route=useRoute()
const store=useStore()
const vAdmin= {
  mounted(el) {
    // 通过自定义指令，获取到当前的dom节点
    // console.log(el)
    //对当前节点进行操作
    //进行权限判断,此时只是页面的判断，还要对路由进行权限控制
    if(store.state.userInfo.role!==1) {
      //不是管理员，移除子节点
      el.parentNode.removeChild(el)
    }
  }
}
</script>
<style lang="scss" scoped>
.el-aside {
  height: 100vh;
}
.el-menu {
  height: 100vh;
}
</style>