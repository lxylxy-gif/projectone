<template>
  <el-row>
    <el-col :span="17" :offset="1">
      <div>
        <h2>{{ currentNews.title }}</h2>
        <div class="time">{{ whichTime(currentNews.editTime) }}</div>
        <el-divider>
          <el-icon><star-filled /></el-icon>
        </el-divider>
        <div v-html="currentNews.content"></div>
      </div>
    </el-col>
    <el-col :span="4" :offset="1" :pull="1">
        <el-card class="box-card">
        <template #header>
          <div class="card-header">
            <span style="font-size: 16px; font-weight: bold">最近新闻</span>
            <el-button class="button" text>Operation button</el-button>
          </div>
        </template>
        <div v-for="item in topNews" :key="item._id" style="padding: 15px" @click="handleChange(item._id)">
            <span>{{ item.title }} </span>
                  <div class="bottom">
                    <time class="time">{{ whichTime(item.editTime) }}</time>
                  </div>
        </div>
      </el-card>

    </el-col>
  </el-row>
</template>
<script setup>
import { onMounted, ref ,watchEffect,onBeforeUnmount} from "vue";
import axios from "axios";
import { useRoute } from "vue-router";
import { StarFilled } from "@element-plus/icons-vue"; //分割线
//时间戳转换
import moment from "moment";
import router from "@/router";
moment.locale("zh-cn");
//传入时间戳
const whichTime = (time) => {
  return moment(time).format("YYYY年MM月DD日 HH:mm:ss");
};
const route = useRoute();
const topNews=ref([]);//存放最近新闻
//绑定状态--ref的空对象
const currentNews = ref({});
const stop=watchEffect(async () => {
    if(!route.params.id){
        return
    }//切换的时候，id发生了改变，为假，跳出
  // console.log("当前页面的路由参数数据:",route.params.id);
  //根据id从后端获取数据
  const res1 = await axios.get(`/webapi/news/list/${route.params.id}`);
  // console.log(res.data.data[0]);
  currentNews.value = res1.data.data[0];
  //请求后端接口---直接返回前四个数据,用get方式传limit参数(返回几条数据)
  const res2 = await axios.get("/webapi/news/toplist?limit=4");
//   console.log(res2.data.data);
  topNews.value=res2.data.data;
});
//销毁之前,取消watchEffect
onBeforeUnmount(()=>{
    // console.log("销毁之前22",onBeforeUnmount);
    stop()
})
//点击事件,向自己跳转(点击的路由)
const handleChange=(id)=>{
//   console.log(id);
    router.push(`/news/${id}`)
}
</script>
<style scoped lang="scss">
.el-row {
  margin-top: 30px;
}
.tiem {
  font-size: 12px;
  color: grey;
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.text {
  font-size: 14px;
}

.item {
  margin-bottom: 18px;
}

.box-card {
  width: 480px;
  margin-right: 20px !important;
}

</style>