import axios from 'axios';
import { message } from 'ant-design-vue';

// 创建 axios 实例
const request = axios.create({
  baseURL: '/api', // API 基础路径，通过代理转发到 localhost:8082
  timeout: 30000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    // 可以在这里添加 token 等认证信息
    const token = sessionStorage.getItem('adminToken');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error('请求错误：', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    const res = response.data;

    // 如果返回的状态码不是 200，则判断为错误
    if (response.status !== 200) {
      message.error(res.msg || res.message || '请求失败');
      return Promise.reject(new Error(res.msg || res.message || '请求失败'));
    }

    // 如果接口返回 code 不是 200，判断为错误
    if (res.code && res.code !== 200) {
      message.error(res.msg || res.message || '操作失败');
      return Promise.reject(new Error(res.msg || res.message || '操作失败'));
    }

    // 只返回 data 字段
    return res.data;
  },
  (error) => {
    console.error('响应错误：', error);

    // 处理不同的错误状态码
    if (error.response) {
      const status = error.response.status;
      switch (status) {
        case 401:
          message.error('未授权，请重新登录');
          // 可以在这里跳转到登录页
          break;
        case 403:
          message.error('拒绝访问');
          break;
        case 404:
          message.error('请求的资源不存在');
          break;
        case 500:
          message.error('服务器错误');
          break;
        default:
          message.error(error.response.data?.msg || error.response.data?.message || '请求失败');
      }
    } else if (error.request) {
      message.error('网络错误，请检查网络连接');
    } else {
      message.error('请求配置错误');
    }

    return Promise.reject(error);
  }
);

// 封装统一的 POST 请求方法
const post = (url, data = {}, config = {}) => {
  return request.post(url, data, config);
};

// 导出 POST 方法作为默认导出
export default post;

// 也可以导出原始的 request 实例，以备特殊需求
export { request };
