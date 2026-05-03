<template>
  <el-page-header :show-icon="false" title="企业门户管理系统">
    <template #content>
      <span class="text-large font-600 mr-3"> 首页 </span>
    </template>
  </el-page-header>

  <el-card class="box-card">
    <el-row>
      <el-col :span="4">
        <!-- //动态头像：做成计算属性-->
        <el-avatar style="margin-top: 30px" :src="avatarURL" />
      </el-col>
      <el-col :span="20">
        <!-- //动态提示：时间12：00时，你可能有些累了，喝杯咖啡提提神吧
                   动态提示：时间8：00时，要加油呀  -->
        <h3 style="line-height: 100px">
          欢迎回来{{ userInfo.username }},{{ welcomText }}。
        </h3>
      </el-col>
    </el-row>
  </el-card>
  <el-card class="box-card">
    <template #header>
      <div class="card-header">
        <span>公司产品</span>
        <el-carousel v-if="loopList.length" :interval="4000" type="card" height="200px">
          <el-carousel-item v-for="item in loopList" :key="item._id">
            <h3 text="2xl" justify="center">
              <!-- 添加图片,把图片设置为背景 -->
              <div :style="{
                backgroundImage:`url(http://localhost:3000${item.cover || '/default-product.png'})`,
                backgroundSize:'cover',
                backgroundPosition:'center',
                width:'100%',
                height:'100%'
              }">
              </div>
            </h3>
          </el-carousel-item>
        </el-carousel>
      </div>
    </template>
  </el-card>
</template>

<script setup>
import { ElMessage } from "element-plus";
import { onMounted,ref } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";
import { computed } from "vue";
const router = useRouter();
import { useStore } from "vuex";
const store = useStore();
//定义变量，用于存储新闻列表的数据，用于渲染到for
const loopList=ref([])
onMounted(async () => {
  // 先清除可能损坏的token
  const token = localStorage.getItem("token");
  if(token && (token.includes('�') || !token.includes('.'))) {
    console.error("检测到损坏的token:", token);
    localStorage.removeItem("token");
    router.push("/login");
    return;
  }
  if(token) {
    try {
      // 先验证token格式是否正确
      if(!token || typeof token !== 'string' || token.split('.').length !== 3) {
        throw new Error('Invalid token format');
      }
      
      const [headerEncoded, payloadEncoded] = token.split('.');
      
      // 更安全的base64解码
      const decodeBase64 = (str) => {
        try {
          // 移除可能的Bearer前缀
          if(str.startsWith('Bearer ')) {
            str = str.substring(7);
          }
          // 处理URL安全的Base64编码
          str = str.replace(/-/g, '+').replace(/_/g, '/');
          // 添加必要的padding
          while (str.length % 4) {
            str += '=';
          }
          return decodeURIComponent(escape(atob(str)));
        } catch(e) {
          console.error("Base64解码详细错误:", e);
          throw new Error('Base64解码失败: ' + e.message);
        }
      };
      
      const header = JSON.parse(decodeBase64(headerEncoded));
      const payload = JSON.parse(decodeBase64(payloadEncoded));
      
      console.log("Token解析结果:", {
        header,
        payload,
        signature: token.split('.')[2]
      });
    } catch(e) {
      console.error("Token解析失败:", {
        error: e.message,
        token: token?.substring(0, 20) + '...'
      });
      localStorage.removeItem("token");
      ElMessage.error("登录凭证已失效，请重新登录");
      router.push("/login");
      return;
    }
  }
  try {
    let token = localStorage.getItem("token");
    // 这里缺少对token是否为null的检查
    if (!token) {
    // 应该处理token不存在的情况
    await router.push("/login");
    return;
    }
    console.log("原始Token值:", token);

    // 添加修改前的检查
    console.log("修改前Token格式检查:", {
        rawToken: token,
        hasBearerPrefix: token.startsWith('Bearer '),
        bearerCount: (token.match(/Bearer/g) || []).length
    });

    // 确保token格式正确 - 只移除所有Bearer前缀，不重新添加
    token = token.replace(/^(Bearer\s+)+/i, '').trim();
    
    console.log("存储前的最终Token格式:", token);
    localStorage.setItem("token", token);
    const response = await axios.get("/adminapi/user/home", {
      headers: {
        // 移除手动添加的Bearer前缀，由拦截器统一处理
        Authorization: `Bearer ${token}`,
        // 'X-Override-Authorization': token 
      },
  
    },
    
  ).catch(async error => {
    console.error("详细错误信息:", {
        url: error.config.url,
        method: error.config.method,
        headers: error.config.headers,
        status: error.response?.status,
        data: error.response?.data
    });
        if(error.response?.status === 401) {
            // 尝试清除token并重新登录
            localStorage.removeItem("token");
            await router.push("/login");
        }
        throw error;
    });
    // 打印响应状态和数据
    console.log("Home页面请求状态:", response.status);
    console.log("Home页面请求成功:", response.data);
    console.log("=== Home页面加载结束 ===");
  } catch (error) {
    // 可以添加更详细的错误日志
    console.error('请求失败详情:', {
        url: error.config?.url,
        status: error.response?.status,
        message: error.message
    });
    console.error("Home页面请求失败:", error);
    console.error("完整错误详情:", {
      status: error.response?.status,
        data: error.response?.data,
        headers: error.response?.headers,
        config: error.config,
        message: error.message,
      requestHeaders: error.config?.headers
    });
    if (error.response?.status === 401) {
      ElMessage.error(`认证失败: ${error.response?.data?.message || '未知错误'}`);
      localStorage.removeItem("token");
      router.push("/login");
    }
  }

//获取tableData中的数据(从后端拿数据)
getTableData();

});

//拿到后台给的数据---vuex里的数据
// console.log(store.state.userInfo);
const userInfo = store.state.userInfo;
//动态头像--后台给的图片地址
// const avatarURL = userInfo.avatar ? userInfo.avatar : 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png';
//动态头像--计算属性
const avatarURL = computed(() => {
  return userInfo.avatar
    ? 'http://localhost:3000'+userInfo.avatar
    : 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png';
});

//动态提示--计算属性
const welcomText = computed(() => {
  return new Date().getHours() < 12
    ? "早上好，要加油呀"
    : "下午好，你可能有些累了，喝杯咖啡提提神吧";
});
axios.interceptors.request.use(config => {
    if (config.headers?.Authorization) {
        // 彻底移除所有Bearer前缀
        let authHeader = config.headers.Authorization;
        authHeader = authHeader.replace(/^(Bearer\s+)+/i, '');
        // 确保只添加一个Bearer前缀
        config.headers.Authorization = `Bearer ${authHeader.trim()}`;
        console.log('最终修正后的Authorization头部:', config.headers.Authorization);
    }
    return config;
});

//获取新闻的列表数据
const getTableData = async () => {
  //从后端中拿到了数据，并且赋值给tableData
  const res = await axios.get("/adminapi/product/list");
  //console.log(res.data.data);
  loopList.value = res.data.data;
  console.log(loopList.value);
};
</script>
<style scoped>
.box-card {
  margin: 20px;
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
.el-carousel__item h3 {
  height: 100%;
  margin: 0;
  color: #475669;
  opacity: 0.75;
  line-height: 200px;
  text-align: center;
}

.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
</style>
