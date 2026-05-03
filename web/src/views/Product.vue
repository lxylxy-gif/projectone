<template>
  <el-carousel
    height="calc(100vh - 59px)"
    direction="vertical"
    type="card"
    :autoplay="false"
    v-if="looplist.length"
  >
    <el-carousel-item v-for="item in looplist" :key="item.id">
      <div
        class="item"
        :style="{ backgroundImage: `url(http://localhost:3000/${item.cover})` }"
      >
        <el-card class="box-card">
          <template #header>
            <div class="card-header">
              <span>{{ item.title }}</span>
            </div>
          </template>
          <div>
            简要信息：{{ item.introduction }}
          </div>
          <div class="detail">
            详细信息：{{ item.detail }}
          </div>
          <div class="more">更多信息请访问:
            <br>
            http://localhost:3000/
          </div>
        </el-card>
      </div>
    </el-carousel-item>
  </el-carousel>
  <el-empty description="暂无数据" v-else />
</template>
<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
const looplist = ref([]);
onMounted(async () => {
  const res = await axios.get("/webapi/product/list");
  console.log("轮播图数据:", res.data.data);
  looplist.value = res.data.data;
});
</script>
<style lang="scss" scoped>
.item {
  width: 100%;
  height: 100%;
  background-size: cover;
}
.box-card {
  width: 50%;
  height: 100%;
  background-color: rgba(255,255,255,0.1);
}
.detail ,.more{
    margin-top: 20px;
}
</style>