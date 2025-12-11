import axios from "axios";
import { message } from "antd";
const baseUrl = "https://api.sangerbox.com/api";
const API_URL = baseUrl;
// 创建axios实例时设置基础配置
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  timeout: 10000,
});

// 取消请求的控制器
const CancelToken = axios.CancelToken;
let cancel;

// 请求拦截器：处理认证信息、请求头动态更新
api.interceptors.request.use(
  (config) => {
    const isBrowser = typeof window !== "undefined";
    if (isBrowser) {
      const authToken = localStorage.getItem("auth");
      const tempToken = JSON.parse(localStorage.getItem("tempInfo"))?.tempToken;
      if (authToken) {
        config.headers.Authorization = `${authToken}`;
      }

      // tempToken 放在自定义头 X-Temp-Token
      if (!authToken && tempToken) {
        config.headers["X-Temp-Token"] = tempToken;
      }
    }
    config.cancelToken = new CancelToken(function executor(c) {
      cancel = c;
    });

    return config;
  },
  (error) => {
    // 处理请求错误（如配置错误）
    console.error("请求配置错误:", error.message);
    return Promise.reject(error);
  }
);

// 响应拦截器：处理通用响应逻辑
api.interceptors.response.use(
  (response) => {
    const newToken = response.headers["refresh-token"];
    if (newToken) {
      localStorage.setItem("auth", newToken);
    }
    // 拿不到
    if (response.data.code === 401) {
      localStorage.removeItem("auth");
      localStorage.removeItem("userInfo");
      localStorage.removeItem("tempInfo");
    } else if (response.data.code === 403) {
      localStorage.removeItem("auth");
      localStorage.removeItem("userInfo");
      localStorage.removeItem("tempInfo");
    } else if (response.data.code >= 500) {
    }
    return response;
  },
  (error) => {
    if (axios.isCancel(error)) {
    } else {
      const { status } = error.response || {};
      if (status === 401) {
        localStorage.removeItem("auth");
        localStorage.removeItem("userInfo");
        localStorage.removeItem("tempInfo");

        const lng = localStorage.getItem("i18nextLng");
        const msg = lng === "zh"
          ? "登录过期，请重新登录"
          : "Your login session has expired. Please log in again.";
      
        message.error(msg);
      
        // 延迟跳转，让提示能显示出来
        setTimeout(() => {
          window.location.href = "/";
        }, 800);
      
        return Promise.reject(error);
      }

      if (status === 403) {
        localStorage.removeItem("auth");
        localStorage.removeItem("userInfo");
        localStorage.removeItem("tempInfo");
      }

      if (status >= 500) {
        console.error("服务器内部错误:", error.message);
      }
    }
    return Promise.reject(error);
  }
);

// 封装通用的请求方法
const request = {
  get: (url, config = {}) => api.get(url, config),
  post: (url, data = {}, config = {}) => api.post(url, data, config),
  put: (url, data = {}, config = {}) => api.put(url, data, config),
  delete: (url, config = {}) => api.delete(url, config),
  cancelRequest: (message = "请求被取消") => {
    if (cancel) {
      cancel(message);
    }
  },
};

export default request;
export { API_URL };
