import { API_URL } from "./Network";
import request from "./Network";
const authApi = {
    // 注册
    register:async (obj) => {
        try {
            const params= {
                'username': obj.username, 
                'email': obj.email, 
                'password': obj.password, 
                'code': obj.code
            };
            const response = await request.post('/register', params,{
            headers: {
                'Content-Type': 'application/json'
            }});
            return response.data;
        } catch (error) {
            console.error(error)
        }
    },
    // 账号密码登录
    pwdLogin: async (obj) => {
        try {
            const formData = new FormData();
            formData.append("email",obj.email);
            formData.append("password",obj.password);
            const response = await request.post('/pwdLogin', formData);
            if(response.data.code === 200){
                const auth = response.headers.authorization;
                const userInfo = { 
                    email: obj.email,
                    username: response.data.data.username,
                };
                localStorage.setItem("auth",auth);
                localStorage.setItem("userInfo",JSON.stringify(userInfo));
            }
            return response.data
        } catch (error) {
            console.error(error)
        }
    },
    // 验证码登录
    emailLogin:async (obj) => {
        try {
            const formData = new FormData();
            formData.append("email",obj.email);
            formData.append("code",obj.code);
            const response = await request.post('/emailLogin', formData);
            if(response.data.code === 200){
                const auth = response.headers.authorization;
                const userInfo = { 
                    email: obj.email,
                    username: response.data.data.username,
                };
                localStorage.setItem("auth",auth);
                localStorage.setItem("userInfo",JSON.stringify(userInfo));
            }
            return response.data;
        } catch (error) {
            console.error(error)
        } 
    },
    // 获取邮箱验证码
    getEmailCode:async (email) => {
        try {
            const formData = new FormData();
            formData.append("email",email);
            const response = await request.post('/getEmailCode', formData );
            return response.data;
        } catch (error) {
            console.error(error)
        }
    },
    // 修改密码
    updatePwdUser:async (obj) => {
        try {
            const formData = new FormData();
            formData.append("email",obj.email);
            formData.append("oldPwd",obj.oldPwd);
            formData.append("newPwd",obj.newPwd);
            const response = await request.post('/updatePwdUser', formData );
            return response.data;
        } catch (error) {
            console.error(error)
        }
    },
    // 退出登录
    loginout:async () => {
        try {
            const response = await request.get('/loginout');
            if(response.data.code === 200){
                localStorage.removeItem("auth");
                localStorage.removeItem("userInfo");
            }
            return response.data;
        } catch (error) {
            console.error(error)
        }
    },
};
export default authApi;