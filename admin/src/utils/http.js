// 创建axios实例
const service = axios.create({
  // ... existing code ...
  transformRequest: [(data, headers) => {
    if (headers.Authorization) {
      headers.Authorization = headers.Authorization.replace(/^(Bearer\s+)+/i, '');
      headers.Authorization = `Bearer ${headers.Authorization.trim()}`;
    }
    return data;
  }]
});