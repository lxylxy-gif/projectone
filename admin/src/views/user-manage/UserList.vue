<template>
  <el-page-header :show-icon="false" title="用户管理">
    <template #content>
      <span class="text-large font-600 mr-3"> 用户列表</span>
    </template>
  </el-page-header>
  <el-row :gutter="20" class="el-row">
    <el-col :span="24">
      <el-card class="box-card">
        <el-table :data="tableData" style="width: 100%">
          <el-table-column prop="username" label="用户名" />
          <el-table-column label="头像">
            <template #default="scope">
              <div v-if="scope.row.avatar">
                <el-avatar
                  :size="50"
                  :src="'http://localhost:3000' + scope.row.avatar"
                ></el-avatar>
              </div>
              <div v-else>
                <el-avatar
                  :size="50"
                  src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
                >
                </el-avatar>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="address" label="角色">
            <template #default="scope">
              <div class="flex gap-2">
                <el-tag v-if="scope.row.role === 1" type="success"
                  >管理员</el-tag
                >
                <el-tag v-else type="warning">普通用户</el-tag>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作">
            <template #default="scope">
              <el-button plain size="small" @click="handleEdit(scope.row)">
                编辑
              </el-button>
              <el-dialog v-model="dialogVisible" title="编辑用户" width="500">
                <span>编辑用户1111111111111111111</span>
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
                    <el-select
                      v-model="userForm.role"
                      placeholder="选择你的角色"
                    >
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
                </el-form>
                <template #footer>
                  <div class="dialog-footer">
                    <el-button @click="dialogVisible = false">取消</el-button>
                    <el-button type="primary" @click="handleEditConfirm()">
                      确认
                    </el-button>
                  </div>
                </template>
              </el-dialog>
              <el-popover :visible="visible" placement="top" :width="180">
                <p>你确定要删除吗?</p>
                <div style="text-align: right; margin: 0">
                  <el-button size="small" text @click="cancel">取消</el-button>
                  <el-button
                    size="small"
                    type="primary"
                    @click="handleDelete(scope.row)"
                    >确定</el-button
                  >
                </div>
                <template #reference>
                  <el-button size="small" type="danger"> 删除 </el-button>
                </template>
              </el-popover>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </el-col>
  </el-row>
</template>
<script setup>
import { ref, reactive, onMounted } from "vue";
import axios from "axios";
import { ElMessage } from "element-plus";
import { useStore } from "vuex";
import Upload from "@/components/upload/Upload.vue";
const dialogVisible = ref();
const store = useStore();
const visible = ref();
const tableData = ref([]);
const userFormRef = ref();
const userForm = ref({
  username: "",
  password: "",
  role: 2,
  introduction: "",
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
};
// 角色选项
const options = [
  { value: 1, label: "管理员" },
  { value: 2, label: "普通用户" },
];
onMounted(() => {
  getTableData();
});
// 获取用户列表数据从后端获取
const getTableData = async () => {
  const token = localStorage.getItem("token");
  if (!token) {
    ElMessage.error("请先登录");
    return router.push("/login");
  }

  try {
    const response = await axios.get("/adminapi/user/getlist", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      timeout: 10000, // 设置超时时间
    });
    console.log("用户数据详情:", response.data.data); // 添加这行查看完整数据
    tableData.value = response.data.data;
  } catch (error) {
    if(error.code === 'ECONNABORTED') {
      ElMessage.warning("请求超时，请检查网络连接");
    } else {
      console.error("获取用户列表失败:", error);
      ElMessage.error("获取用户列表失败");
    }
  }
};
// 编辑按钮
const handleEdit = async (data) => {
  // console.log("编辑用户:", data);
  dialogVisible.value = true; // 添加这行代码
  // 在这里可以跳转到编辑页面，传递用户数据
  //从后端拿到密码
  try{
    const res=await axios.get(`/adminapi/user/getlist/${data._id}`)
    // console.log("res的值",res)
    if(res.data.data && res.data.data.length > 0) {
    userForm.value = {
      ...res.data.data[0],
      // 确保必填字段都有值
      role: res.data.data[0].role || 2
    }
  }
  }catch(error){
    console.error("获取失败",error)
  }
};
const handleDelete = async (data) => {
  try {
    // 先本地删除
    tableData.value = tableData.value.filter((item) => item._id !== data._id);
    await axios.delete(`/adminapi/user/dellist/${data._id}`);
    // 删除成功后刷新列表1.reload页面2.reload数据3.tabledata本地删除，刷新数据
    await getTableData();
  } catch (error) {
    console.error("删除用户失败:", error);
    ElMessage.error("删除用户失败");
  }
};
const cancel = () => {
  visible.value = false;
};
//编辑的确认按钮
const handleEditConfirm = async () => {
  userFormRef.value.validate(async (valid) => {
    try {
      if (valid) {
        //更新后端
        await axios.put(`/adminapi/user/getlist/${userForm.value._id}`,userForm.value);
        //弹出框隐藏
        dialogVisible.value = false;
        //重新获取table数据
        await getTableData();
        ElMessage.success("用户信息更新成功");
      }
    }catch(error){
      console.error("编辑用户失败:", error);
      ElMessage.error("编辑用户失败");
    }
  });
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