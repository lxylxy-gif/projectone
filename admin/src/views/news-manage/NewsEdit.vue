<template>
  <el-page-header :show-icon="false" @back="goBack" title="新闻管理">
    <template #content>
      <span class="text-large font-600 mr-3"> 编辑新闻</span>
    </template>
  </el-page-header>
  <el-form
    ref="newsFormRef"
    style="width: 100%; max-width: 900px; margin-top: 30px"
    :model="newsForm"
    :rules="newsFormRules"
    label-width="200px"
  >
    <el-form-item label="标题" prop="title">
      <el-input v-model="newsForm.title" />
    </el-form-item>
    <el-form-item label="内容" prop="content">
      <!-- 封装个编辑器组件 ,如果想双向绑定数据，组件传值-->
      <editor v-model="newsForm.content" @event="handleUpdate" :content="newsForm.content" v-if="newsForm.content"/>
    </el-form-item>
    <el-form-item label="类别" prop="category" style="margin-top: 100px">
      <el-select v-model="newsForm.category" placeholder="选择你的类别">
        <el-option
          v-for="item in options"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
    </el-form-item>
    <el-form-item label="封面图片" prop="cover">
      <!-- upload组件 还是使用了handlechange事件-->
      <Upload :avatar="newsForm.cover" @updatechange="handleChange"></Upload>
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="submitForm"> 更新新闻 </el-button>
    </el-form-item>
  </el-form>
</template>
  <script setup>
import { ref, reactive,onMounted } from "vue";
//创建编辑器组件在components文件夹下创建editor.vue，在此引入该组件即可使用
import editor from "@/components/editor/Editor.vue";
import Upload from "@/components/upload/Upload.vue";
import upload from "@/util/upload.js";
import { useRouter,useRoute } from "vue-router";
import axios from "axios";
const router = useRouter();//整个路由对象
const route = useRoute();//当前路由对象
const newsFormRef = ref(); // 表单验证
//定义表单数据
const newsForm = reactive({
  title: "", // 新闻标题
  content: "", // 新闻内容
  category: 1, // 新闻分类1最新动态，2典型案例，3通知公告
  cover: "", // 新闻封面图片
  file: null, //图片信息
  isPublish: 0, //是否发布的新闻0未发布，1已发布
});
// 类别选项
const options = [
  { value: 1, label: "最新动态" },
  { value: 2, label: "典型案例" },
  { value: 3, label: "通知公告" },
];
const newsFormRules = reactive({
  title: [{ required: true, message: "请输入新闻标题", trigger: "blur" }],
  content: [{ required: true, message: "请输入新闻内容", trigger: "blur" }],
  category: [{ required: true, message: "请选择新闻分类", trigger: "blur" }],
  cover: [{ required: true, message: "请上传新闻封面", trigger: "blur" }],
});
//子父传值，父组件的内容要改变
const handleUpdate = (data) => {
  // console.log("子传父的数据:",data);
  newsForm.content = data;
};
//封面的变化
const handleChange = (file) => {
  newsForm.cover = URL.createObjectURL(file); // 创建临时URL用于预览
  newsForm.file = file; // 确保文件对象也被保存
};
// 提交表单方法
const submitForm = async () => {
  //检验表单是否通过
  const valid = await newsFormRef.value.validate();
  if (valid) {
    console.log(newsForm);
    //后台通信,更新
     await upload("/adminapi/news/list", newsForm);
    router.back(); //更新成功后，返回上一页,列表
  }
};
//返回上一页
const goBack = async () => {
//   router.push({ path: "/news-manage/newslist" }); // 跳转到新闻列表页面
router.back(); // 返回到上一页
};
//预加载数据，向后端要数据，渲染页面    
onMounted( async () => {
    //获取当前页面的数据
    // console.log("当前页面的路由参数数据:",route.params.id);
    //向后端要数据，渲染页面
    const res = await axios.get(`/adminapi/news/list/${route.params.id}`);
    // console.log("当前页面的新闻数据:",res.data.data[0]);
    // console.log("封面图片路径:", res.data.data[0].cover); // 专门打印封面路径
    //将数据赋值给表单
    Object.assign(newsForm,res.data.data[0]);
});
</script>
  <style lang="scss" scoped>
.el-row {
  margin-top: 20px;
  .box-card {
    text-align: center;
  }
}
</style>