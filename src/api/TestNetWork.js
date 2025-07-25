import axios from "axios";

// 创建axios实例时设置基础配置
const adminApi = axios.create({
    baseURL: "https://www.lzjgjkglpt.top/api",
    // timeout: 15000, // 默认15秒超时
    // withCredentials: true, // 跨域携带cookie
    // 可根据实际需求调整，或在具体请求中覆盖此配置
    headers: { "Content-Type": "multipart/form-data" },
    credentials: 'include'  
});

// 请求拦截器：处理认证信息、请求头动态更新
adminApi.interceptors.request.use(
    (config) => {
        // 服务端渲染（SSR）环境判断
        const isBrowser = typeof window !== 'undefined';
        
        // 动态获取最新token（每次请求前都会获取）
        if (isBrowser) {
            const authToken = localStorage.getItem('auth');
            if (authToken) {
                config.headers.Authorization = `${authToken}`;
            }
        }
        
        return config;
    },
    (error) => {
        // 处理请求错误（如配置错误）
        console.error('请求配置错误:', error.message);
        return Promise.reject(error);
    }
);

// 响应拦截器：处理通用响应逻辑
adminApi.interceptors.response.use(
    (response) => {
        // 可以在此处理通用成功逻辑（如数据解构）
        // 示例：如果后端返回统一格式，可直接返回data部分
        // return response.data;
        console.log('状态码',response.status);
        return response;
    },
    (error) => {
        // 处理响应错误（如401/500等状态码）
        const { status } = error.response || {};

        console.log('状态码',status);
        console.error('error',error);
        
        
        if (status === 401) {
            setTimeout(()=>{
                console.warn('没有权限或权限失效，5秒后返回登录页面');
                localStorage.clear();
                window.location.href = '/login';
            },2000)

            // token失效处理（示例）
            console.warn('认证失效，即将跳转登录页');
        }

        if(status === 403){
            console.warn('没有权限或权限失效，5秒后返回登录页面');
            setTimeout(()=>{
                localStorage.clear();
                window.location.href = '/login';
            },2000)
        }
        
        if (status >= 500) {
            console.error('服务器内部错误:', error.message);
        }
        
        return Promise.reject(error);
    }
);

export default adminApi;
