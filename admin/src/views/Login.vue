<template>
  <div>
    <vue-particles
      id="tsparticles"
      :particlesInit="particlesInit"
      :options="options"
    />

    <div class="formContainer">
      <h3>企业门户网站管理系统</h3>
      <el-form
        ref="loginFormRef"
        style="max-width: 600px"
        :model="loginForm"
        status-icon
        :rules="loginRules"
        label-width="80px"
        class="loginForm"
      >
        <el-form-item label="用户名" prop="username">
          <el-input
            v-model="loginForm.username"
            type="text"
            autocomplete="off"
          />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            autocomplete="off"
          />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="submitForm"> 登录 </el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>
  
  <script setup>
// import  {router, ConfigRouter } from '@/router';  // 修改导入方式
import { nextTick } from "vue";
// 确保导入 ElMessage
import { ElMessage } from "element-plus";
// 导入粒子库loadFull方法
import { loadFull } from "tsparticles";
// 初始化粒子库
const particlesInit = async (engine) => {
  await loadFull(engine);
};
//导入usestore
import { useStore } from "vuex";
const store = useStore();
//导入axios拦截器
import axios from "../util/axios.config.js";
// //路由跳转
import { useRouter } from "vue-router";
const router = useRouter();

//ElementUI文档中提到form表单中的一些配置要用reactive来定义
import { reactive, ref } from "vue";
//表单绑定的响应式对象（输入框中输入的数据放到loginForm中）页面的数据和代码的数据相互影响
const loginForm = reactive({
  username: "",
  password: "",
});
//表单的引用对象,为了对表单进行手动校验，就是为了拿到valid的值
const loginFormRef = ref();
//表单的校验规则loginRules用在form-item中
// 此时的表单校验，只是对点击页面的输入框后，才对输入框是否输入内容进行校验。
// 如果没填写表单，直接点击提交，也可以提交信息给后台
const loginRules = reactive({
  username: [{ required: true, message: "请输入用户名", trigger: "blur" }],
  password: [{ required: true, message: "请输入密码", trigger: "blur" }],
});
//提交表单的函数(再提交表单的时候设置token)！核心方法！！！提交数据给后台的方法
// 存储用户信息到Vuex的方法，也是在这里进行的
const submitForm = async () => {
  try {
    const valid = await loginFormRef.value.validate();
    if (valid) {
      const response = await axios.post("/adminapi/user/login", {
        username: loginForm.username,
        password: loginForm.password,
      });

      if (response.data.token) { // 改为直接检查token
        const rawToken = response.data.token;
        const finalToken = rawToken.startsWith('Bearer ') ? rawToken : `Bearer ${rawToken}`;
        localStorage.setItem("token", finalToken);

        // 确保axios实例也更新了token
        axios.defaults.headers.common["Authorization"] = finalToken;
        store.commit("changeUserInfo", response.data.data);
        await router.push("/index"); // 直接跳转到/index
        ElMessage.success("登录成功");
      }
    }
  } catch (error) {
    console.error("完整错误信息:", {
      message: error.message,
      response: error.response?.data,
      config: error.config,
      request: error.request, // 添加请求对象信息
      stack: error.stack, // 添加错误堆栈
    });
    localStorage.removeItem("token");
    ElMessage.error(error.response?.data?.message || "登录失败，请检查凭证");
  }
};
// //权限
// const handleLogin = () => {
//   // localStorage.setItem("token", "setuplatterBymyself");
//   //   axios.get("http://localhost:3000/users");
// };
//配置particals粒子库
const options = {
  background: {
    color: {
      value: "#2d3a4b",
    },
  },
  fpsLimit: 120,
  interactivity: {
    events: {
      onClick: {
        enable: true,
        mode: "push",
      },
      onHover: {
        enable: true,
        mode: "repulse",
      },
      resize: true,
    },
    modes: {
      bubble: {
        distance: 400,
        duration: 2,
        opacity: 0.8,
        size: 40,
      },
      push: {
        quantity: 4,
      },
      repulse: {
        distance: 200,
        duration: 0.4,
      },
    },
  },
  particles: {
    color: {
      value: "#ffffff",
    },
    links: {
      color: "#ffffff",
      distance: 150,
      enable: true,
      opacity: 0.5,
      width: 1,
    },
    collisions: {
      enable: true,
    },
    move: {
      direction: "none",
      enable: true,
      outModes: {
        default: "bounce",
      },
      random: false,
      speed: 6,
      straight: false,
    },
    number: {
      density: {
        enable: true,
        area: 800,
      },
      value: 80,
    },
    opacity: {
      value: 0.5,
    },
    shape: {
      type: "circle",
    },
    size: {
      value: { min: 1, max: 5 },
    },
  },
  detectRetina: true,
};
</script>
  <style lang="scss" scoped>
.formContainer {
  width: 500px;
  height: 300px;
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background: rgba($color: #000000, $alpha: 0.5);
  color: white;
  text-align: center;
  padding: 20px;

  h3 {
    font-size: 30px;
  }
  .loginForm {
    margin-top: 20px;
  }
}
::v-deep .el-form-item__label {
  color: white;
}
::v-deep .el-button--primary {
  color: red;
  margin: auto;
}
</style>