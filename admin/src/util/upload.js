import axios from "axios";
import store from '@/store'
async function upload(path, userForm) {
      // 确保从store获取token
      const token = store.state.token || localStorage.getItem("token");
      if (!token) {
        throw new Error("未获取到有效token");
      }
      // 确保正确构造FormData
      // 确保正确添加了文件
      const params = new FormData();
      // 不要添加额外的file字段
      for(let i in userForm) {
        params.append(i, userForm[i]);
      }

    //   const response = await axios.post('/adminapi/user/upload', params, {
    const response = await axios.post(path, params, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': token // 直接使用存储的token
        }
    });
    //封装要记得把信息return出去
    return response.data;
}
export default upload;
