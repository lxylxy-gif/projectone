<template>
  <div>
    <el-card>
      <el-page-header :show-icon="false" title="产品管理">
        <template #content>
          <span class="text-large font-600 mr-3"> 产品列表</span>
        </template>
      </el-page-header>
      <el-table :data="tableData" style="width: 100%">
        <el-table-column prop="title" label="产品名称" width="180px" />
        <el-table-column prop="introduction" label="简要描述" width="180px" />
        <el-table-column prop="editTime" label="更新时间">
          <template #default="scope">
            {{ formatTime.getTime(scope.row.editTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template #default="scope">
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
import {  Edit, Delete } from "@element-plus/icons-vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { useRouter } from "vue-router"; //导入路由对象，用于跳转页面
// 导入store
import { useStore } from "vuex";
const store = useStore();
const router = useRouter(); //使用路由对象，用于跳转页面
//定义变量，用于存储数据，用于渲染到for
const tableData = ref([]); //定义tableData数组，用于存储表格数据
const visible = ref(false); // 确认框显示隐藏
//获取tableData中的数据(从后端拿数据)
onMounted(() => {
  getTableData();
});
const getTableData = async () => {
  //从后端中拿到了数据，并且赋值给tableData
  const res = await axios.get("/adminapi/product/list");
  //console.log(res.data.data);
  tableData.value = res.data.data;
  const userInfo = store.state.userInfo;
  tableData.value = tableData.value.filter((item) => {
    return item.author === userInfo.username;
  });
  // console.log('过滤后数据详情:', JSON.parse(JSON.stringify(tableData.value)));
};

//定义timeFomat函数，将时间戳转换为日期格式---引入formatTime.js来实现更新时间获取


//点击删除按钮，弹出确认框，点击确定，发送给后端，后端删除数据，再刷新表格数据
const handleDelete = async (data) => {
//   console.log("删除操作数据:", data); // 确保能打印出数据
  if (!data || !data._id) {
    console.error("无效的删除数据:", data);
    return;
  }
  await axios.delete(`/adminapi/product/list/${data._id}`);
  await getTableData(); //删除成功后刷新表格数据
  visible.value = true;
};
//点击编辑按钮，跳转到产品的编辑页面，传递id
const handleEdit = (data) => {
  //   console.log("编辑操作:", data);
  //跳转到/news-manage/editnews/:id页面，传递id信息，取数据，渲染页面product
  router.push(`/product-manage/productedit/${data._id}`);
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
  