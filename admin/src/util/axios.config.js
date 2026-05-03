import axios from "axios"
import router from "@/router"
// 请求拦截器
// instance.interceptors.request.use(config => {
//   console.log('所有请求都会执行这里', config.url);
//     // 如果是登录请求，直接返回
//     if (config.url.includes('/user/login')) {
//       console.log('登录请求，不添加Authorization头');
//       return config;
//     }
//   // 在最开始添加token检查
//   const token = localStorage.getItem('token');
//    //统一获取token
//    console.log('Current token:', token);
//    //没token
//    if (!token) {
//     console.error('No token found');
//     window.location.href = '/#/login';
//     return Promise.reject(new Error('未登录'));
//   }
//   // 添加这行
//   console.log('拦截器开始执行，URL:', config.url); 
//   // 打印请求方法和参数
//   console.log('Request headers:5555');
//   config.headers.Authorization = `Bearer ${token}`;
//   console.log('Request headers:', config.headers);
//   console.log('Authorization header value:', config.headers.Authorization);
//   // // 如果是登录请求，不设置Authorization头
//   // if (!config.url.includes('/user/login')) {
//   //   console.log("我不是login")
//   //   const token = localStorage.getItem('token');
//   //   console.log('Current token:', token); // 调试日志
   
//   //   // 确保添加Bearer前缀
//   //   config.headers.Authorization = token.startsWith('Bearer ') ? token : `Bearer ${token}`;
//   //   console.log('Authorization header value:', config.headers.Authorization);
//   //   console.log('Request headers44444:');

//   // }
//   config.headers.Authorization = `Bearer ${token}`;
//   console.log('Authorization header value:', config.headers.Authorization);
//   return config;
// }, error => {
//   return Promise.reject(error)
// })


const instance = axios.create();
// 请求拦截器
// instance.interceptors.request.use(
//   config => {
//     // 如果是登录请求，直接返回
//     if (config.url.includes('/user/login')) {
//       console.log('登录请求，不添加Authorization头');
//       return config;
//     }
//     console.log('当前localStorage中的token:', localStorage.getItem('token'));
//     const token = localStorage.getItem('token');


//     if (token  && !config.url.includes('/user/login') ) {
//       console.log("[AXIOS] 设置请求头Token:", token); // 添加调试日志
//       config.headers = config.headers || {};
//       // 确保添加Bearer前缀
//       config.headers.Authorization = `Bearer ${token}`;
//       console.log('实际发送的Authorization头:', config.headers.Authorization);
//       // config.headers.Authorization = `Bearer ${localStorage.getItem('token')}`; // 第51行
//     }else {
//      // 添加明确的未登录处理
//      console.error('未登录用户尝试访问需要认证的接口');
//      return Promise.reject(new Error('请先登录'));
//   }
//     // 统一添加 /adminapi 前缀
//     // if (!config.url.startsWith('/adminapi') && !config.url.includes('/user/login')) {
//     //   config.url = `/adminapi${config.url}`;
//     // }
//     return config;
//   },
//   error => {
//     console.error('[ERROR] Request interceptor error:', error);
//     return Promise.reject(error);
//   }
// );

// 请求拦截器示例
axios.interceptors.request.use(config => {
  if (!config.url.includes('/login')) {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      // 调试日志
      console.log('请求拦截器 - 设置Authorization头:', config.headers.Authorization);
    }else {
      console.error('Token不存在，重定向到登录页');
      window.location.href = '/login';
      return Promise.reject(new Error('请先登录'));
  }
  }
  return config;
}, error => {
  return Promise.reject(error);
});


axios.defaults.baseURL = 'http://localhost:3000';
// 响应拦截器
instance.interceptors.response.use(function (response) {
  console.log('响应状态码:', response.status)
  console.log('响应数据:', response.data)
  console.log('响应头:', response.headers)
console.log('[AXIOS] 完整响应头:', response.headers);
  // 在响应拦截器中添加
console.log('完整响应头:', JSON.stringify(response.headers));
  // 在响应拦截器中增强token处理
  const token = response.headers.authorization || 
                response.headers.Authorization ||
                (response.data && response.data.token);
  if (token) {
    console.log('存储token到localStorage:', token);
    if (response.status === 200) {
      // 确保此处正确存储token
      localStorage.setItem('token', token); // 可能未定义
      router.push('/index');
    }
  }
  return response;
}, function (error) {
  if (error.response) {
      // console.log("=== 响应错误开始 ===");
      if (error.response.status === 401) {
          console.log("检测到401错误，执行登出操作");
          localStorage.removeItem("token");
          window.location.href = "/#/login";
      }
  }
  return Promise.reject(error);
});

// 导出实例
export default instance;
