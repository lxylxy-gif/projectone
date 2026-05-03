<template>
      <el-upload
              class="avatar-uploader"
              action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
              :show-file-list="false"
              :auto-upload="false"
              :on-change="handleChange"
            >
              <img
                v-if="props.avatar"
                :src="uploadAvatarURL"
                class="avatar"
              />
              <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
            </el-upload>
</template>
<script setup>
// Upload.vue 或 upload.js 中
console.log("✅ Upload 模块已加载");
import { Plus } from "@element-plus/icons-vue"; // 导入 Plus 图标
//引入defineEmits(子父传值)defineProps(父子传值)
import { defineEmits,defineProps } from "vue";
//引入computed
import { computed } from "vue";
//接收父传过来的值
const props = defineProps({
  avatar: String, // 接收父组件传递的头像地址
});
//子要传值给父组件,在子组件身上监听updatechange事件
const emit = defineEmits(["updatechange"]);

const handleChange = (file) => {
//但是userform获取不到，要修改成子父传值了！！！！从center中调用
//触发updatechange事件，把file.raw传给父组件
console.log('File object:', file); // 打印整个 file 对象
  console.log('File raw:', file.raw); // 打印 file.raw
    emit("updatechange", file.raw);
};

const uploadAvatarURL = computed(() => {
  if (!props.avatar) {
    return "https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png";
  }
  return props.avatar.startsWith("blob:")
    ? props.avatar
    : `http://localhost:3000${props.avatar}`;
});

</script>
<style lang="scss" scoped>
.el-row {
  margin-top: 20px;
  .box-card {
    text-align: center;
  }
}
.avatar-uploader {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  width: 178px;
  height: 178px;
}
::v-deep .avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
  object-fit: cover;
}

/* 或者更具体的选择器 */
::v-deep .avatar-uploader img.avatar {
  width: 178px !important;
  height: 178px !important;
  display: block !important;
  object-fit: cover !important;
}
::v-deep .avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
  width: 178px;
  height: 178px;
}

::v-deep .avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

::v-deep .el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>