<template>
    <div class="container">
        <el-carousel height="calc(100vh - 59px)">
            <el-carousel-item :key="1">
              <div :style="{
                  backgroundImage:`url(${require('@/assets/2.jpg')})`,
              }"></div>
            </el-carousel-item>  <!-- 添加闭合标签 -->
            <el-carousel-item :key="2">
              <div :style="{
                  backgroundImage:`url(${require('@/assets/3.jpg')})`,
              }"></div>
            </el-carousel-item>
            <el-carousel-item :key="3">
              <div :style="{
                  backgroundImage:`url(${require('@/assets/4.jpg')})`,
              }"></div>
            </el-carousel-item>
        </el-carousel>
        <div class="center">千玺抓抓抓</div>
    </div>
</template>
<script setup></script>
<style lang="scss" scoped>
.el-carousel div {
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;                
}
.container {
    position: relative;
}
.center {
    position: absolute;
    left:50%;
    top:50%;
    transform: translate(-50%,-50%);
    color: #fff;
    font-size: 30px;
    text-align: center;
    height:100px;
    line-height: 100px;
}
</style>