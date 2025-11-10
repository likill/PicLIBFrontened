import axios from 'axios';
import { message } from 'ant-design-vue'

const DEV_BASE_URL = "http://localhost:8123";
//创建Axioxs实例
const myAxios = axios.create({
  baseURL: DEV_BASE_URL,
  timeout: 6000,
  withCredentials: true,
})

// 全局请求拦截器
myAxios.interceptors.request.use(function (config) {
  // 在发送请求之前做些什么
  return config;
}, function (error) {
  // 对请求错误做些什么
  return Promise.reject(error);
});

// 全局响应拦截器
myAxios.interceptors.response.use(function (response) {
  const {data}  = response;
  if(data.code === 40100){
    if(!response.request.responseURL.includes("user/get/login")&&
    !window.location.pathname.includes("user/login")){
      message.warning('请先登录');
      window.location.href = `/user/login?redirects = ${window.location.href}`;
    }
  }
  return response;
}, function (error) {
  // 超出 2xx 范围的状态码都会触发该函数。
  // 对响应错误做点什么
  return Promise.reject(error);
});


export default myAxios;
