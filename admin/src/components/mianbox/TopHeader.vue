<template>
  <el-header>
    <div class="left">
      <el-icon @click="handleCollapsed"><Menu /></el-icon>
      <span style="margin-left: 10px">企业门户网站管理系统</span>
    </div>
    <div class="right">
      <!-- <span>欢迎 admin 回来</span> -->
       <span>欢迎 {{userInfo.username}} 回来</span>
      <el-dropdown>
        <span class="el-dropdown-link">
          <el-icon :size="20" color="white"><User /></el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="handleCenter">个人中心</el-dropdown-item>
            <el-dropdown-item @click="handleIndex">退出</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </el-header>
</template>
<script setup>
// 导入store
import { useStore } from "vuex";
const store = useStore();
//引入图标库
import { Menu, User } from "@element-plus/icons-vue";
//导入路由-全局
import { useRouter } from "vue-router";
const router=useRouter()
//改变aside宽度
const handleCollapsed = () => {
  store.commit("changeCollapsed");
};
//点击跳转到个人中心
const handleCenter = () => {
  router.push("/center");
};
//点击跳转到退出(要把token信息清除,把admin的名字清除)
const handleIndex=()=>{
  localStorage.removeItem("token");
  store.commit("clearUserInfo");
  router.push("/login");
}
//显示admin的名字
const userInfo = store.state.userInfo;
</script>
<style lang="scss" scoped>
.el-header{
     background-color: #2d3a4b;
     color: white;
     width: 100%;
     height: 60px;
     line-height: 60px;
     display: flex;
     justify-content: space-between;
     align-items: center;
}
.left,.right{
  display: flex;
}
.left{
 .el-icon{
  margin: auto;
  cursor: pointer;
 }
}
.right{
  .el-dropdown{
    margin: auto;
  }
}

</style>
