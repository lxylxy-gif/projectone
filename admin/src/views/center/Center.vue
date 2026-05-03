<template>
  <el-page-header :show-icon="false" title="企业门户管理系统">
    <template #content>
      <span class="text-large font-600 mr-3"> 个人中心 </span>
    </template>
  </el-page-header>
  <el-row :gutter="20" class="el-row">
    <el-col :span="8">
      <el-card class="box-card">
        <!-- 动态头像 -->
        <el-avatar v-if="userInfo?.avatar" style="margin-top: 30px" :src="uploadAvatarURL" />
        <h3>{{ userInfo.username }}</h3>
        <h3>{{ userInfo.role === 1 ? "管理员" : "普通用户" }}</h3>
      </el-card>
    </el-col>
    <el-col :span="16">
      <el-card class="box-card">
        <!-- <h3 style="line-height: 100px">欢迎回来{{ userInfo.username }}填写个人信息</h3> -->
        <template #header>
          <div class="card-header">
            <span>个人信息</span>
          </div>
        </template>
        <!-- //ref 校验表单是否通过，model 绑定数据，rules 绑定校验规则 -->
        <el-form
          ref="userFormRef"
          style="max-width: 600px"
          :model="userForm"
          :rules="userFormRules"
          label-width="120px"
        >
          <el-form-item label="用户名" prop="username">
            <el-input v-model="userForm.username" />
          </el-form-item>
          <el-form-item label="性别" prop="gender">
            <el-select v-model="userForm.gender" placeholder="选择你的性别">
              <el-option label="保密" value="0" />
              <el-option label="男" value="1" />
              <el-option label="女" value="2" />
            </el-select>
          </el-form-item>
          <el-form-item label="个人简介" prop="introduction">
            <el-input v-model="userForm.introduction" type="textarea" />
          </el-form-item>
          <!-- 头像要提交给后端的 -->
          <el-form-item label="头像" prop="avatar">
            <!-- <el-upload
              class="avatar-uploader"
              action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
              :show-file-list="false"
              :auto-upload="false"
              :on-change="handleChange"
            >
              <img
                v-if="userForm.avatar"
                :src="uploadAvatarURL"
                class="avatar"
              />
              <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
            </el-upload> -->
            <!-- 上面的代码是被封装的,封装成了一个Upload组件,下面的要对封装的代码进行调用 -->
             <!-- 父子传值 -->
             <Upload    :avatar="userForm.avatar" @updatechange="handleChange"></Upload>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submitForm"> 更新 </el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </el-col>
  </el-row>
</template>
<script setup>
//引入defineEmits(子父传值)defineProps(父子传值)

//引入Upload组件
// import Upload from "@/components/Upload.vue";
import Upload from '@/components/upload/Upload.vue';
//引入upload.js
import upload from "@/util/upload.js";
import { onMounted } from "vue";
// 确保导入 ElMessage
import { ElMessage } from "element-plus";
import { useRouter } from "vue-router";
import { Plus } from "@element-plus/icons-vue"; // 导入 Plus 图标
import { computed, ref, reactive } from "vue";
import { useStore } from "vuex";
import { watch } from 'vue';
const store = useStore();
//拿到后台给的数据---vuex里的数据（在组件开始渲染前，该对象已经被赋值并具备正确的结构和内容
// 这样可以避免因数据未定义导致的渲染错误【给一个默认值】）
// console.log(store.state.userInfo);
const userInfo = store.state.userInfo;
//确保userInfo在组件渲染前已经被正确初始化

//获取表单这个Dom元素
const userFormRef = ref();
//表单响应式数据
//可以发axios请求,从后端拿数据//也可以从login登录页面传过来(vuex里的数据)


// console.log("userInfo:", store.state.userInfo);
const userForm = reactive({
  username: userInfo?.username || '',
  gender: String(userInfo?.gender ?? 0),
  introduction: userInfo?.introduction || '',
  avatar: userInfo?.avatar || '', // 安全默认值
  file: null,
});
watch(
  () => store.state.userInfo,
  (newVal) => {
    if (newVal) {
      userForm.username = newVal.username || '';
      userForm.gender = String(newVal.gender ?? 0);
      userForm.introduction = newVal.introduction || '';
      userForm.avatar = newVal.avatar || null;
    }
  },
  { immediate: true }
);
// console.log("userForm:", userForm);
//对表单信息进行的刚需校验规则（不检测数据的）
const userFormRules = reactive({
  username: [
    { required: true, message: "请输入你的名字", trigger: "blur" },
    // { min: 3, max: 5, message: 'Length should be 3 to 5', trigger: 'blur' },
  ],
  gender: [{ required: true, message: "请选择你的性别", trigger: "blur" }],
  introduction: [
    { required: true, message: "请输入你的个人简介", trigger: "blur" },
  ],
  avatar: [{ required: true, message: "请传入你的头像", trigger: "blur" }],
});
//动态头像未更新
const avatarURL = computed(() => {
  return userInfo.avatar
    ? "http://localhost:3000" + userInfo.avatar
    : "https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png";
});
//更新后的动态头像
const uploadAvatarURL = computed(() => {
  if (!userForm.avatar) {
    return userInfo.value?.avatar 
      ? `http://localhost:3000${userInfo.value.avatar}`
      : "https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png";
  }
  return userForm.avatar.startsWith("blob:")
    ? userForm.avatar
    : `http://localhost:3000${userForm.avatar}`;
});
// 选择完图片的回调，上传无论成功还是失败，只要文件状态发生改变都会调用这个函数
// const handleChange = (file) => {
//   //   console.log("file:", file);   // 获取文件对象,name, size,raw, status
//   //把的头像提交给前台，到userForm.avatar里以地址形式
//   userForm.avatar = URL.createObjectURL(file.raw); // 生成本地预览地址
//   //存储一下原生的图片对象（后端要用到原生图片对象）
//   userForm.file = file.raw;
// };
//上面是没有封装upload的html的写法，现在进行封装upload-html了，要从center中拿数据，传到封装好的html中去
const handleChange = (file) => {
    userForm.avatar = URL.createObjectURL(file); // 生成本地预览地址
    userForm.file = file;
};
//更新提交表单的函数（要保证校验全部通过才可以提交到后端，通常将校验的元素命名为valid,监测数据的。且后端返回的数据也要在这里处理）
//在提交时，发送信息给后端
const submitForm = async () => {
  // 校验表单元素(userFormRef)是否通过
  try {
    const valid = await userFormRef.value.validate();
    if (valid) {
      console.log("前端开始发送更新请求的数据给后端:", userForm);
      // 确保从store获取token
      // const token = store.state.token || localStorage.getItem("token");
      // if (!token) {
      //   throw new Error("未获取到有效token");
      // }
      // // 确保正确构造FormData
      // // 确保正确添加了文件
      // const params = new FormData();
      // // 不要添加额外的file字段
      // for(let i in userForm) {
      //   params.append(i, userForm[i]);
      // }
      // // console.log('params:', params);
      // //在store中已经获取了token值，直接使用即可
      // // 修改axios请求配置，前端传出去的数据
      // const response = await axios.post('/adminapi/user/upload', params, {
      //   headers: {
      //     'Content-Type': 'multipart/form-data',
      //     'Authorization': token // 直接使用存储的token
      //   }
      // });
      //上面的upload被封装成方法了，前台调用该方法[引入upload.js],并且传入参数
      const response=await upload("/adminapi/user/upload",userForm)
      // console.log('后端返回的数据:', response.data);
      if (response.data.ActionType === "ok") {
        //后端返回的文件地址不对，返回的是后端的地址，要在前端转换一下【把目前前端文件地址，转为后端文件地址】
        try {
          // 提示成功
          ElMessage.success("更新成功");
          // 更新vuex中的数据
          store.commit("changeUserInfo", response.data);
        } catch (error) {
          console.error("更新失败:", {
            message: error.message,
            response: error.response?.data,
            config: error.config,
          });
        }
      }
    }
  } catch (error) {
    console.error("请求失败:", {
      message: error.message,
      response: error.response?.data,
      config: error.config,
    });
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
.el-main{
  overflow: auto;
  height: calc(100vh - 60px);
}
// ::v-deep .avatar-uploader .avatar {
//   width: 178px;
//   height: 178px;
//   display: block;
// }
// ::v-deep .avatar-uploader .el-upload {
//   border: 1px dashed var(--el-border-color);
//   border-radius: 6px;
//   cursor: pointer;
//   position: relative;
//   overflow: hidden;
//   transition: var(--el-transition-duration-fast);
// }

// ::v-deep .avatar-uploader .el-upload:hover {
//   border-color: var(--el-color-primary);
// }

// ::v-deep .el-icon.avatar-uploader-icon {
//   font-size: 28px;
//   color: #8c939d;
//   width: 178px;
//   height: 178px;
//   text-align: center;
// }
</style>
