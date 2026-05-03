<template>
  <div>
    <el-card>
      <el-page-header :show-icon="false" title="新闻管理">
        <template #content>
          <span class="text-large font-600 mr-3"> 新闻列表</span>
        </template>
      </el-page-header>
      <el-table :data="tableData" style="width: 100%">
        <el-table-column prop="title" label="新闻标题" width="180px" />
        <el-table-column prop="category" label="分类">
          <template #default="scope">
            {{ categoryFomat(scope.row.category) }}
          </template>
        </el-table-column>
        <el-table-column prop="editTime" label="更新时间">
          <template #default="scope">
            {{ formatTime.getTime(scope.row.editTime) }}
          </template>
        </el-table-column>
        <el-table-column prop="isPublish" label="是否发布">
          <template #default="scope">
            <el-switch
              v-model="scope.row.isPublish"
              :active-value="1"
              :inactive-value="0"
              @change="handleSwitchChange(scope.row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template #default="scope">
            <el-button
              circle
              :icon="Star"
              type="success"
              @click="handlePreview(scope.row)"
              size="small"
            ></el-button>
            <el-dialog v-model="dialogVisible" title="预览新闻" width="1000px">
              <div>
                <h2>{{ previewData.title }}</h2>
                <div style="font-size: 14px; color: gray">
                  {{ formatTime.getTime(previewData.editTime) }}
                </div>
                <el-divider>
                  <el-icon><StarFilled /></el-icon>
                </el-divider>
                <div v-html="previewData.content" class="htmlcontent"></div>
              </div>
            </el-dialog>
            <el-button
              circle
              :icon="Edit"
              size="small"
              @click="handleEdit(scope.row)"
            ></el-button>
            <el-popover
              v-model:visible="scope.row.visible"
              placement="top"
              :width="180"
              trigger="click"
            >
              <p>你确定要删除吗?</p>
              <div style="text-align: right; margin: 0">
                <el-button size="small" text @click="scope.row.visible = false"
                  >取消</el-button
                >
                <el-button
                  size="small"
                  type="primary"
                  @click="handleDelete(scope.row)"
                  >确定</el-button
                >
              </div>
              <template #reference>
                <el-button
                  circle
                  :icon="Delete"
                  type="danger"
                  size="small"
                ></el-button>
              </template>
            </el-popover>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>
<script setup>
import { ref, reactive, onMounted } from "vue";
import axios from "axios";
import formatTime from "@/util/formatTime";
import { Star, Edit, Delete, StarFilled } from "@element-plus/icons-vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { useRouter } from "vue-router"; //导入路由对象，用于跳转页面
// 导入store
import { useStore } from "vuex";
const store = useStore();
const router = useRouter(); //使用路由对象，用于跳转页面
//定义变量，用于存储数据，用于渲染到for
const tableData = ref([]); //定义tableData数组，用于存储表格数据
const previewData = ref([]); // 预览新闻表单数据
const dialogVisible = ref(false); // 预览新闻表单显示隐藏
const visible = ref(false); // 确认框显示隐藏
//获取tableData中的数据(从后端拿数据)
onMounted(() => {
  getTableData();
});
const getTableData = async () => {
  //从后端中拿到了数据，并且赋值给tableData
  const res = await axios.get("/adminapi/news/list");
  //console.log(res.data.data);
  tableData.value = res.data.data;

  const userInfo = store.state.userInfo;
  // console.log('原始数据详情:', tableData.value);
  // console.log('当前用户:', userInfo.username);
  tableData.value = tableData.value.filter((item) => {
    // console.log('检查记录:', item._id, '作者:', item.author, '匹配结果:', item.author === userInfo.username);
    return item.author === userInfo.username;
  });
  // console.log('过滤后数据详情:', JSON.parse(JSON.stringify(tableData.value)));
};
//定义categoryFomat函数，将数字转换为对应的文本.category传过来1，return 数组[1-1]
const categoryFomat = (category) => {
  const categoryMap = ["最新动态", "典型案例", "通知公告"];
  return categoryMap[category - 1];
};
//定义timeFomat函数，将时间戳转换为日期格式---引入formatTime.js来实现更新时间获取
//定义handleSwitchChange函数，用于处理开关状态的变化，变化要发送给后端！！！再通过后端取数据，更新到tableData中，实现状态的改变
const handleSwitchChange = async (isPublish) => {
  // console.log("修改操作状态:0/1",isPublish);
  await axios.put("/adminapi/news/publish", {
    _id: isPublish._id,
    isPublish: isPublish.isPublish,
  });
  await getTableData(); //状态发生改变，更新tableData数据，表单页面也要变化
};
//点击预览新闻按钮success，获取到id，发送给后端，后端返回数据，赋值给previewData
const handlePreview = async (news) => {
  console.log("预览操作:", news);
  // const result=await axios.get(`/adminapi/news/preview/${news._id}`);  表格数据已经获取到，预览时不用再向后端获取数据
  previewData.value = news;
  dialogVisible.value = true;
};
//点击删除按钮，弹出确认框，点击确定，发送给后端，后端删除数据，再刷新表格数据
const handleDelete = async (data) => {
  console.log("删除操作数据:", data); // 确保能打印出数据
  if (!data || !data._id) {
    console.error("无效的删除数据:", data);
    return;
  }
  await axios.delete(`/adminapi/news/list/${data._id}`);
  await getTableData(); //删除成功后刷新表格数据
  visible.value = true;
};
//点击编辑按钮，跳转到新闻的编辑页面，传递id
const handleEdit = (data) => {
  //   console.log("编辑操作:", data);
  //跳转到/news-manage/editnews/:id页面，传递id信息，取数据，渲染页面
    router.push(`/news-manage/newsedit/${data._id}` );
};


</script>
<style lang="scss" scoped>
.el-table {
  margin-top: 20px;
}
::v-deep .htmlcontent {
  img {
    max-width: 100%;
    height: auto;
    display: block;
    margin: 10px auto;
  }
  p {
    text-indent: 2em;
    line-height: 1.8;
    margin: 10px 0;
  }
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    margin: 20px 0 10px;
  }
}
</style>
