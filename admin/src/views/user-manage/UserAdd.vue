<template>
  <el-page-header :show-icon="false" title="用户管理">
    <template #content>
      <span class="text-large font-600 mr-3"> 添加用户</span>
    </template>
  </el-page-header>
  <el-row :gutter="20" class="el-row">
    <el-col :span="24">
      <el-card class="box-card">
        <el-form
          ref="userFormRef"
          style="max-width: 600px; margin-top: 30px"
          :model="userForm"
          :rules="userFormRules"
          label-width="120px"
        >
          <el-form-item label="用户名" prop="username">
            <el-input v-model="userForm.username" />
          </el-form-item>
          <el-form-item label="密码" prop="password">
            <el-input
              v-model="userForm.password"
              type="password"
              show-password
            />
          </el-form-item>
          <el-form-item label="角色" prop="role">
            <el-select v-model="userForm.role" placeholder="选择你的角色">
              <el-option
                v-for="item in options"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="个人简介" prop="introduction">
            <el-input v-model="userForm.introduction" type="textarea" />
          </el-form-item>
          <el-form-item label="头像" prop="avatar">
            <Upload
              :avatar="userForm.avatar"
              @updatechange="handleChange"
            ></Upload>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submitForm"> 添加用户 </el-button>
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
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { ElMessage } from "element-plus";

const router = useRouter();
// 表单引用
const userFormRef = ref();
// 初始化表单数据
const userForm = reactive({
  username: "",
  password: "",
  role: 2,
  introduction: "",
  avatar: "",
  file: "",
});
// 表单校验规则（示例）
const userFormRules = {
  username: [{ required: true, message: "用户名为必填项", trigger: "blur" }],
  password: [{ required: true, message: "密码为必填项", trigger: "blur" }],
  role: [{ required: true, message: "请选择角色", trigger: "change" }],
  introduction: [
    {
      required: true,
      max: 200,
      message: "简介不能超过200个字符",
      trigger: "blur",
    },
  ],
  avatar: [{ required: true, message: "请传入你的头像", trigger: "blur" }],
};
// 角色选项
const options = [
  { value: 1, label: "管理员" },
  { value: 2, label: "普通用户" },
];
// 头像上传处理函数
const handleChange = (file) => {
  const fileObj = file.raw || file; // 兼容两种文件对象结构

  if (!fileObj || !(fileObj instanceof Blob)) {
    console.error("Invalid file object:", fileObj);
    return;
  }
  try {
    userForm.avatar = URL.createObjectURL(fileObj);
    userForm.file = fileObj; // 确保文件对象也被保存
  } catch (error) {
    console.error("Failed to create object URL:", error);
    // 提供默认头像或错误处理
    userForm.avatar = "/default-avatar.png";
  }
};
// 提交表单方法
const submitForm = async () => {
  try {
    const valid = await userFormRef.value.validate();
    if (valid) {
      const token = localStorage.getItem("token");
      if (!token) {
        ElMessage.error("请先登录");
        return router.push("/login");
      }
      
      try {
        console.log("准备提交数据到后端",userForm);      
        const response = await upload("/adminapi/user/adduser", userForm, {
          headers: {
            "Content-Type": "multipart/form-data",
            "Authorization": `Bearer ${token}`
          }
        });
        
        if (response.data && response.data.code === '200') {
          ElMessage.success(response.data.message || "添加用户成功");
          console.log("新创建的用户数据:", response.data.user);
          return router.push("/user-manage/userlist");
        } else {
          console.warn("后端返回数据:", response.data);
          ElMessage.success("用户添加成功");
          return router.push("/user-manage/userlist");
        }
      } catch (error) {
        console.error("请求异常:", error);
        ElMessage.error(error.response?.data?.message || "请求失败");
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
</script>
<style lang="scss" scoped>
.el-row {
  margin-top: 20px;
  .box-card {
    text-align: center;
  }
}
</style>