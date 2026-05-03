<template>
  <Navbar/>
  <router-view/>
</template>
<script setup>
import Navbar from '@/components/Navbar.vue'
</script>
<style lang="scss" scop>
*{
  margin:0;
  padding: 0;
  list-style: none;
}

// 优化滚动条
::-webkit-scrollbar{
  width: 5px;
  height: 5px;
  position: absolute;
}
//滚动条在时的颜色
::-webkit-scrollbar-thumb{
  background: #189;
}
//滚动条不在时的颜色
::-webkit-scrollbar-track{
  background: #ddd;
}
</style>
