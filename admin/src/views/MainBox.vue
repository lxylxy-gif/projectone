<template>
  <div>
    <el-container>
      <!-- components--aside组件复用，要引入后调用 -->
       <SideMenu/>
       <!-- 当把header复用时，布局发生了变化，官网提到direction的属性值：v垂直h水平 -->
      <el-container direction="vertical">
        <!-- components--TopHeader组件复用，要引入后调用 -->
        <TopHeader/>
        <el-main>
            <router-view></router-view>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>
<script setup>
    import SideMenu from '@/components/mianbox/SideMenu.vue';
    import TopHeader from '@/components/mianbox/TopHeader.vue';
</script>

