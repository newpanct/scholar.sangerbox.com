import axios from "axios";
import { message } from "antd";
const baseUrl = "http://218.108.182.182:9000";
const testUrl = "http://api.sangerbox.com/mysci";
const devUrl = "http://192.168.4.166:9126";
// const API_URL = baseUrl;
const API_URL = testUrl;

// 创建axios实例时设置基础配置
const api = axios.create({
    baseURL: API_URL,
    headers: { "Content-Type": "multipart/form-data" },
    // withCredentials: true, 
    // timeout: 10000, 
});

// 取消请求的控制器
const CancelToken = axios.CancelToken;
let cancel;

// 请求拦截器：处理认证信息、请求头动态更新
api.interceptors.request.use(
    (config) => {
        const isBrowser = typeof window !== 'undefined';
        if (isBrowser) {
            const authToken = localStorage.getItem('auth');
            if (authToken) {
                config.headers.Authorization = `${authToken}`;
            }
        }
        config.cancelToken = new CancelToken(function executor(c) {
            cancel = c;
        });

        return config;
    },
    (error) => {
        // 处理请求错误（如配置错误）
        console.error('请求配置错误:', error.message);
        return Promise.reject(error);
    }
);

// 响应拦截器：处理通用响应逻辑
api.interceptors.response.use(
    (response) => {
        // console.log("code",response);
        if(response.data.code === 401){
            message.error(response.data.msg || '登录过期');
        }else if (response.data.code === 403){
            message.error(response.data.msg || '没有权限');
        }else if (response.data.code >= 500){
            message.error(response.data.msg || '请联系管理员');
        }
        return response;
    },
    (error) => {
        if (axios.isCancel(error)) {
            console.log('请求已取消:', error.message);
        } else {
            const { status } = error.response || {};
            console.log('状态码', status);
            console.error('error', error);
            if (status === 401) {
                message.error('登录过期');
                console.warn('认证失效，即将跳转登录页');
            }

            if (status === 403) {
                message.error('没有权限');
            }

            if (status >= 500) {
                // message.error('请联系管理员');
                console.error('服务器内部错误:', error.message);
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
    cancelRequest: (message = '请求被取消') => {
        if (cancel) {
            cancel(message);
        }
    }
};

export default request;
export { API_URL };