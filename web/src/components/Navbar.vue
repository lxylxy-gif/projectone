<template>
  <div class="navbar">
    <el-menu
    :default-active="route.fullPath"
    class="el-menu-demo"
    mode="horizontal"
    :router="true"
  >
    <el-menu-item index="/">首页</el-menu-item> 
    <el-menu-item index="/news">新闻中心</el-menu-item> 
    <el-menu-item index="/product">产品与服务</el-menu-item>
    <el-menu-item index="" @click="handleClick">登录后台</el-menu-item>
    <div class="right">
        <div>企业门户官网</div>
    </div>
</el-menu> 
  </div>  
</template>
<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()

const handleClick = () => {
    window.location.href = 'http://localhost:8080/#/login'
}
</script>
<style lang="scss" scoped>
.navbar{
    position:sticky;
    top:0;
    z-index: 1000;
}
.right{
    position:fixed;
    top:0;
    right:20px;
    widows: 100px;
    height: 59px;
    line-height: 59px;
    text-align: center;
    font-size: 16px;
    color:#189;
}
</style>
