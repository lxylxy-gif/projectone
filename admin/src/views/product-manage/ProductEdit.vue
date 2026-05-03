<template>
  <el-page-header :show-icon="false" @back="goBack" title="产品管理">
    <template #content>
      <span class="text-large font-600 mr-3"> 编辑产品</span>
    </template>
  </el-page-header>
  <el-row :gutter="20" class="el-row">
    <el-col :span="24">
      <el-card class="box-card">
        <el-form
          ref="productFormRef"
          style="max-width: 600px; margin-top: 30px"
          :model="productForm"
          :rules="productFormRules"
          label-width="120px"
        >
          <el-form-item label="产品名称" prop="title">
            <el-input v-model="productForm.title" />
          </el-form-item>
          <el-form-item label="产品简介" prop="introduction">
            <el-input v-model="productForm.introduction" type="textarea" />
          </el-form-item>
          <el-form-item label="产品详情" prop="detail">
            <el-input v-model="productForm.detail" type="textarea" />
          </el-form-item>
          <el-form-item label="产品图片" prop="cover">
            <Upload
              :avatar="productForm.cover"
              @updatechange="handleChange"
            ></Upload>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submitForm">编辑产品 </el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </el-col>
  </el-row>
</template>
    <script setup>
//引入Upload组件
// import Upload from "@/components/Upload.vue";
import Upload from "@/components/upload/Upload.vue";
//引入upload.js
import upload from "@/util/upload.js";
import { ref, reactive,onMounted } from "vue";
import axios from "axios";
import { useRouter ,useRoute } from "vue-router";
import { ElMessage } from "element-plus";
// 导入store
import { useStore } from "vuex";
const route = useRoute();
const store = useStore();
const router = useRouter();
// 表单引用
const productFormRef = ref();
// 初始化表单数据
const productForm = reactive({
  author: store.state.userInfo.username, // 直接赋值用户名
  title: "", //标题
  introduction: "", //介绍
  detail: "", // 详情内容
  cover: "", // 产品封面图片
  file: null, // 图片信息,
});
// 表单校验规则（示例）
const productFormRules = {
  title: [{ required: true, message: "请输入标题", trigger: "blur" }],
  introduction: [
    {
      required: true,
      max: 200,
      message: "简介不能超过200个字符",
      trigger: "blur",
    },
  ],
  detail: [
    {
      required: true,
      max: 500,
      message: "详情不能超过500个字符",
      trigger: "blur",
    },
  ],
  cover: [{ required: true, message: "请传入你的封面图片", trigger: "blur" }],
};
// 头像上传处理函数
const handleChange = (file) => {
  const fileObj = file.raw || file; // 兼容两种文件对象结构

  if (!fileObj || !(fileObj instanceof Blob)) {
    console.error("Invalid file object:", fileObj);
    return;
  }
  try {
    productForm.cover = URL.createObjectURL(fileObj);
    productForm.file = fileObj; // 确保文件对象也被保存
  } catch (error) {
    console.error("Failed to create object URL:", error);
    // 提供默认头像或错误处理
    productForm.cover = "/default-avatar.png";
  }
};
// 提交表单方法
const submitForm = async () => {
  try {
    const valid = await productFormRef.value.validate();
    if (valid) {
      const token = localStorage.getItem("token");
      if (!token) {
        ElMessage.error("请先登录");
        return router.push("/login");
      }
      try {
        // console.log("准备提交数据到后端", productForm);
        // 修改为与后端一致的路径
        const res = await upload('/adminapi/product/list', productForm);
        router.push("/product-manage/productlist");
      } catch (error) {
        console.error("上传让人2失败:", error);
        ElMessage.error("上传让人2失败");
      }
    }
  } catch (error) {
    if (error.response) {
      console.error("后端返回错误:", error.response.data);
      ElMessage.error(error.response.data.message || "提交失败");
    } else {
      console.error("提交失败:", error.message || error);
      ElMessage.error(error.message || "提交失败");
    }
  }
};
//返回上一页
const goBack = async () => {
//   router.push({ path: "/news-manage/newslist" }); // 跳转到新闻列表页面
router.back(); // 返回到上一页
};
//编辑信息要欲填信息
onMounted(async () => {
 getData();
})
//预加载的信息
const getData = async () => {
 //从后台获取信息--根据id
 const res=await axios.get(`/adminapi/product/list/${route.params.id}`)
//  console.log("获取的信息",res.data.data[0])
 Object.assign(productForm,res.data.data[0])
}
</script>
    <style lang="scss" scoped>
.el-row {
  margin-top: 20px;
  .box-card {
    text-align: center;
  }
}
</style>