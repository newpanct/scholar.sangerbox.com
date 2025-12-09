import { API_URL } from "./Network";
import request from "./Network";
// 邮箱服务
const newAuthApi = {
  // 发送邮箱验证码 type类型 1:注册 2:登录 3:修改密码 4:绑定 5:登记 6:临时授权 7:解绑
  sendEmailCode: async (obj) => {
    try {
      const params = {
        email: obj.email,
        type: obj.type,
      };
      const response = await request.post(
        "/user/verification/send-email",
        params,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error(error);
    }
  },
  // 邮箱验证码登录
  loginByEmailCode: async (obj) => {
    try {
      const params = {
        email: obj.email,
        code: obj.code,
      };
      const response = await request.post("/user/loginByEmailCode", params, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response.data.code === 200) {
        const auth = response.data.data.token;
        const userInfo = {
          email: obj.email,
          username: response.data.data.nickname,
          isBindWechat:response.data.data.isBindWechat,
          avatar: response.data.data.avatar,
          phone: response.data.data.phone,
        };
        localStorage.removeItem("tempInfo");
        localStorage.setItem("auth", auth);
        localStorage.setItem("userInfo", JSON.stringify(userInfo));
      }
      return response.data;
    } catch (error) {
      console.error(error);
    }
  },
  // 邮箱密码登录
  loginByEmailPwd: async (obj) => {
    try {
      const params = {
        username: obj.email,
        password: obj.password,
      };
      const response = await request.post("/user/login", params, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response.data.code === 200) {
        const auth = response.data.data.token;
        const userInfo = {
          email: obj.email,
          username: response.data.data.nickname,
          isBindWechat:response.data.data.isBindWechat,
          avatar: response.data.data.avatar,
          phone: response.data.data.phone,
        };
        localStorage.removeItem("tempInfo");
        localStorage.setItem("auth", auth);
        localStorage.setItem("userInfo", JSON.stringify(userInfo));
      }
      return response.data;
    } catch (error) {
      console.error(error);
    }
  },
  // 注册
  register: async (obj) => {
    try {
      const params = {
        username: obj.email,
        password: obj.password,
        nickname: obj.username,
        code: obj.code,
      };
      const response = await request.post("/user/add", params, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error(error);
    }
  },
  // 修改密码
  updatePassword: async (obj) => {
    try {
      const params = {
        username: obj.email,
        oldPassword: obj.oldPwd,
        newPassword: obj.newPwd,
        confirmNewPassword: obj.confirmPassword,
      };
      const response = await request.post("/user/updatePassword", params, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response.data.code === 200) {
        localStorage.removeItem("auth");
        localStorage.removeItem("userInfo");
      }
      return response.data;
    } catch (error) {
      console.error(error);
    }
  },
  // 退出登录
  logout: async () => {
    try {
      const response = await request.get("/user/logout");
      if (response.data.code === 200) {
        localStorage.removeItem("auth");
        localStorage.removeItem("userInfo");
      }
      return response.data;
    } catch (error) {
      console.error(error);
    }
  },
  // 邮箱检验是否注册
  isRegister: async (email) => {
    try {
      const response = await request.get("/dedup/check/email", {
        params: { email },
      });
      return response.data;
    } catch (error) {
      console.error(error);
    }
  },
  // 邮箱登记
  // 授权码 registered 为0 有值 authCode暂时无用
  checkRegister: async (obj) => {
    try {
      const params = {
        email: obj.email,
        code: obj.captcha,
      };

      const response = await request.post("/dedup/check/register", params);

      return response.data;
    } catch (error) {
      console.error(error);
    }
  },

  //   ================== 微信登录相关 ==================
  //   微信获取state
  weChatGetState: async () => {
    try {
      const response = await request.get("/user/wechat/web/getState");
      return response.data;
    } catch (error) {
      console.error(error);
    }
  },
  // 微信登录状态查询
  weChatLoginStatus: async (state) => {
    try {
      const response = await request.get("/user/wechat/web/login/status", {
        params: { state },
      });
      if (response.data.code === 200 && response.data.data.user.token) {
        const auth = response.data.data.user.token;
        const userInfo = {
          email: response.data.data.user.email,
          username: response.data.data.user.nickname,
          avatar: response.data.data.user.avatar,
          phone: response.data.data.user.phone,
        };
        localStorage.removeItem("tempInfo");
        localStorage.setItem("auth", auth);
        localStorage.setItem("userInfo", JSON.stringify(userInfo));
      }
      return response.data;
    } catch (error) {
    //   console.error(error);
    }
  },
  // 绑定邮箱
  bindEmail: async (obj) => {
    try {
      const params = {
        email: obj.email,
        code: obj.code,
      };
      const response = await request.post("/user/binding/email", params, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error(error);
    }
  },
  // 解绑邮箱
  unbindEmail: async (obj) => {
    try {
      const params = {
        email: obj.email,
        code: obj.code,
      };
      const response = await request.post("/user/unbinding/email", params, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error(error);
    }
  },
  // 下发临时令牌 用于未登录查看历史记录
  getTempToken: async (obj) => {
    try {
      const params = {
        email: obj.email,
        code: obj.code,
      };
      const response = await request.post("/dedup/check/issueToken", params, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error(error);
    }
  },
  // 重置密码
  resetPassword: async (obj) => {
    try {
      const params = {
        email: obj.email,
        code: obj.code,
        newPassword: obj.newPassword,
      };
      const response = await request.post("/user/resetPassword", params, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response.data.code === 200) {
        localStorage.removeItem("auth");
        localStorage.removeItem("userInfo");
      }
      return response.data;
    } catch (error) {
      console.error(error);
    }
  },
};
export default newAuthApi;
