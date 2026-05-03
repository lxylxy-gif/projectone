<template>
  <div class="container">
    <div
      class="news-header"
      :style="{
        backgroundImage: `url(${require('@/assets/7.jpg')})`,
      }"
    ></div>
    <div class="search">
      <el-popover placement="bottom" title="检索结果" :visible="visible">
        <template #reference>
          <el-input
            v-model="searchText"
            class="w-50 m-2"
            placeholder="请输入新闻关键字"
            :prefix-icon="Search"
            type="search"
            size="large"
            @click.stop
            @focus="visible = true"
            @blur="visible = false"
          />
        </template>
        <div v-if="searchnewslist.length">
          <div
            v-for="data in searchnewslist"
            :key="data._id"
            class="search-item"
            @click="handleChangepage(data._id)"
          >
            {{ data.title }}
          </div>
        </div>
        <div v-else>
          <el-empty description="暂无数据" :image-size="50"></el-empty>
        </div>
      </el-popover>
    </div>
    <div class="topNewsList">
      <el-row :gutter="20">
        <el-col
          :span="6"
          v-for="item in topNewsList"
          :key="item._id"
          style="margin-top: 400px"
        >
          <el-card :body-style="{ padding: '0px' }" shadow="hover"  @click="handleChangepage(item._id)">
            <div
              class="image"
              :style="{
                backgroundImage: `url(http://localhost:3000${item.cover})`,
              }"
            ></div>
            <div style="padding: 14px">
              <span>{{ item.title }} </span>
              <div class="bottom">
                <time class="time">{{ whichTime(item.editTime) }}</time>
                <!-- <el-button text class="button">Operating</el-button> -->
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
    <el-tabs v-model="activeName" style="margin: 20px" class="demo-tabs">
      <el-tab-pane
        v-for="item in tablist"
        :label="item.label"
        :name="item.name"
        :key="item.name"
      >
        <el-row :gutter="20">
          <el-col :span="18">
            <div
              v-for="data in tabnews[item.name]"
              :key="data._id"
              style="padding: 10px"
            >
              <el-card :body-style="{ padding: '0px' }" shadow="hover" @click="handleChangepage(data._id)">
                <div
                  class="tab-image"
                  :style="{
                    backgroundImage: `url(http://localhost:3000${data.cover})`,
                  }"
                ></div>
                <div style="padding: 14px; float: left">
                  <span>{{ data.title }} </span>
                  <div class="bottom">
                    <time class="tab-time">{{ whichTime(data.editTime) }}</time>
                  </div>
                </div>
              </el-card>
            </div>
          </el-col>
          <el-col :span="6">
            <el-timeline>
              <el-timeline-item
                v-for="datatime in tabnews[item.name]"
                :key="datatime._id"
                :timestamp="whichTime(datatime.editTime)"
              >
                {{ datatime.title }}
              </el-timeline-item>
            </el-timeline>
          </el-col>
        </el-row>
      </el-tab-pane>
    </el-tabs>
    <!-- 回到顶部 -->
  <el-backtop :right="100" :bottom="100" />
  </div>
</template>
<script setup>
import { ref, onMounted, computed } from "vue";
import { Search } from "@element-plus/icons-vue";
import axios from "axios";
//时间戳转换
import moment from "moment";
import _ from "lodash";
import router from "@/router";
const searchText = ref(""); //存放搜索的文字
const newslist = ref([]); //存放获取到的列表信息
const visible = ref(false);
//控制选项卡的选中
const activeName = ref(1);

moment.locale("zh-cn");
onMounted(async () => {
  const res = await axios.get("/webapi/news/list");
  //   console.log("第一个新闻项的cover路径:", res.data.data[0].cover);
  newslist.value = res.data.data;
});
//存放搜索到的信息[根据搜索的文字]
const searchnewslist = computed(() => {
  if (!searchText.value) return []; // 空搜索时直接返回空数组
  return newslist.value.filter((data) => {
    //有搜索的文字，进行过滤
    return data.title.includes(searchText.value);
  });
});
//将新闻的前4个显示在新闻标题上
const topNewsList = computed(() => {
  return newslist.value.slice(0, 4);
});
//传入时间戳
const whichTime = (time) => {
  return moment(time).format("YYYY年MM月DD日 HH:mm:ss");
};
//点击选项卡
const tablist = [
  {
    label: "最新动态",
    name: 1, //根据categoryId进行筛选,1最新动态，2典型案例，3通知公告
  },
  {
    label: "典型案例",
    name: 2, //根据categoryId进行筛选,1最新动态，2典型案例，3通知公告
  },
  {
    label: "通知公告",
    name: 3, //根据categoryId进行筛选,1最新动态，2典型案例，3通知公告
  },
];
//对数据进行分组
const tabnews = computed(() => {
  return _.groupBy(newslist.value, "category");
});
//动态路由跳转
const handleChangepage = (id) => {
  // console.log(id);
  router.push(`/news/${id}`);
};
</script>
<style lang="scss" scoped>
.container {
  position: relative;
  max-width: 100vw; // 新增
  overflow-x: hidden; // 新增
}
.news-header {
  position: absolute;
  background-size: cover;
  width: 100%;
  height: 400px;
}
.search {
  position: absolute;
  width: 100%;
  top: 250px;
  z-index: 1000; // 添加这行
}
.el-input {
  width: 50%;
  margin: 0 auto;
  left: 25%;
}
.search-item {
  height: 40px;
  line-height: 40px;
}
.topNewsList {
  margin: 20px;
  width: 100%; // 新增
}
.image {
  width: 100%;
  height: 200px !important; // 明确高度
  display: block;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border: 1px solid #ccc; // 调试用边框
  background-color: rgba(255, 0, 0, 0.3) !important; /* 调试用半透明红色背景 */
}
.time {
  color: gray;
  font-size: 12px;
}
.tab-image {
  width: 150px;
  height: 150px;
  background-size: cover;
  float: left;
}
.tab-time {
  color: gray;
  font-size: 12px;
}
</style>
