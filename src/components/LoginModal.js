/* global WxLogin */
import { useState, useCallback, useEffect } from "react";
import logoLogin from "../assets/SangerboxLogo.png";
import { useTranslation } from "react-i18next";
import {
  Modal,
  Form,
  Flex,
  Checkbox,
  Input,
  Button,
  Divider,
  message,
  Spin,
} from "antd";
import {
  LockOutlined,
  MailOutlined,
  UserOutlined,
  BellOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import authApi from "../api/auth";
import newAuthApi from "../api/newAuth";
import BindEmail from "./BindEmail";
import ResetPwd from "./ResetPwd";
const { Search } = Input;
// 弹窗头部
const HeaderModal = () => {
  return (
    <Flex justify="center">
      <img src={logoLogin} style={{ width: "220px" }} alt="logoLogin" />
    </Flex>
  );
};

const LoginModal = ({ show, onCancel, setShow }) => {
  const navigator = useNavigate();
  const { t } = useTranslation();
  // 表单
  const [form] = Form.useForm(); // 邮箱密码表单
  const [registerForm] = Form.useForm(); // 注册表单
  const [captchaForm] = Form.useForm(); // 邮箱验证码表单
  const [bindEmailForm] = Form.useForm(); // 绑定邮箱表单
  // 微信登录 state
  const [wxState, setWxState] = useState(null);
  // 弹窗状态 setShow控制邮箱密码登录弹窗
  const [showRegister, setShowRegister] = useState(false);
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showBindEmail, setShowBindEmail] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [loading, setLoading] = useState(false);
  // 倒计时
  const [captchaCountdown, setCaptchaCountdown] = useState(0);
  const [registerCount, setRegisterCount] = useState(0);

  // 控制模态框显示隐藏 关闭当前 打开对应
  const modalState = {
    captcha: setShowCaptcha,
    register: setShowRegister,
    password: setShowPassword,
    wechat: setShow,
  };
  // 关闭和打开模态框
  const handleOpenModal = (open, hidden) => {
    if (open && modalState[open]) {
      modalState[open](true);
    }
    if (hidden && modalState[hidden]) {
      modalState[hidden](false);
    }
  };

  // 验证码类型发送 type类型 1:注册 2:登录 3:修改密码 4:绑定 5:登记
  const sendEmailVerifyCode = async (email, type) => {
    if (!email) {
      message.error(t("login.ple_email"));
      return { success: false };
    }

    try {
      const obj = { email, type };
      const response = await newAuthApi.sendEmailCode(obj);

      if (response?.code === 200) {
        message.success(`${t("msg.successfully_email")}${email}`);
        return { success: true, data: response };
      } else {
        message.warning(response?.message || t("msg.error"));
        return { success: false };
      }
    } catch (error) {
      message.error(t("msg.error"));
      return { success: false };
    }
  };

  // 发送注册验证码
  const handleSendCodeRegister = useCallback(
    async (e) => {
      const emailValue = registerForm.getFieldValue("email");
      const { success } = await sendEmailVerifyCode(emailValue, 1);
      if (!success) return;
      setRegisterCount(60);
      const timer = setInterval(() => {
        setRegisterCount((prev) => {
          if (prev > 0) return prev - 1;
          clearInterval(timer);
          return 0;
        });
      }, 1000);
    },
    [registerForm]
  );

  // 发送登录验证码
  const handleSendCodeCaptcha = useCallback(
    async (e) => {
      const emailValue = captchaForm.getFieldValue("email");
      const { success } = await sendEmailVerifyCode(emailValue, 2);
      if (!success) return;
      setCaptchaCountdown(60);
      const timer = setInterval(() => {
        setCaptchaCountdown((prev) => {
          if (prev > 0) return prev - 1;
          clearInterval(timer);
          return 0;
        });
      }, 1000);
    },
    [captchaForm]
  );

  // 点击注册
  const handleRegister = async (values) => {
    if (values.password !== values.confirmPassword) {
      message.warning(t("do_not_match"));
      return;
    }
    const obj = {
      username: values.username,
      email: values.email,
      password: values.password,
      code: values.captcha,
    };
    try {
      const response = await newAuthApi.register(obj);
      if (response && response.code === 200) {
        message.success(t("msg.registration_successful"));
        handleOpenModal("password", "register");
        registerForm.resetFields();
      } else {
        message.warning(response.message || t("msg.error"));
      }
    } catch (error) {
      message.error(t("msg.error"));
    } finally {
    }
  };

  // 邮箱及密码登录
  const handleLogin = async (value) => {
    try {
      const obj = {
        email: value.email,
        password: value.password,
      };
      setLoading(true);
      const response = await newAuthApi.loginByEmailPwd(obj);
      if (response && response.code === 200) {
        message.success(response.message || t("msg.login_success"));
        handleOpenModal(null, "password");
        form.resetFields();
        navigator("/personal");
      } else {
        message.error(response.message || t("msg.error"));
      }
    } catch (error) {
      message.error(t("msg.error"));
    } finally {
      setLoading(false);
    }
  };

  // 邮箱及验证码登录
  const handleCaptchaLogin = async (values) => {
    try {
      setLoading(true);
      const obj = {
        email: values.email,
        code: values.captcha,
      };
      const response = await newAuthApi.loginByEmailCode(obj);
      if (response && response.code === 200) {
        message.success(response.message || t("msg.login_success"));
        handleOpenModal(null, "captcha");
        captchaForm.resetFields();
        navigator("/personal");
      } else {
        message.warning(response.message || t("msg.error"));
      }
    } catch (error) {
      message.error(t("msg.error"));
    } finally {
      setLoading(false);
    }
  };

  // 获取微信唯一标识state
  const getWeChatState = async () => {
    try {
      const response = await newAuthApi.weChatGetState();
      if (response && response.code === 200) {
        return response.data;
      } else {
        message.warning(response.message || t("msg.error"));
        return null;
      }
    } catch (error) {
      message.error(t("msg.error"));
      return null;
    }
  };

  // 轮询获取登录状态
  const getWeChatLoginStatus = async (state) => {
    try {
      const response = await newAuthApi.weChatLoginStatus(state);
      if (response && response.code === 200 && response.data.user.token) {
        handleOpenModal(null, "wechat");
        navigator("/personal");
        message.success(t("msg.login_success"));
        if (!response.data.user.email) {
          // message.success(t("msg.bind_email_tip"));
          // setShowBindEmail(true);
        }
      } else if (response.data.status === "expired") {
        handleOpenModal(null, "wechat");
      }
    } catch (error) {
      // console.error(error);
    }
  };

  // 获取微信 state
  useEffect(() => {
    if (!show) return;

    const fetchState = async () => {
      const res = await getWeChatState();
      if (res) setWxState(res); // 保存真实 state
    };

    fetchState();
  }, [show]);

  // 生成微信登录二维码
  useEffect(() => {
    const container = document.getElementById("wxLoginContainer");
    if (!container) return;
    container.innerHTML = "";
    if (window.WxLogin && show && wxState) {
      new WxLogin({
        self_redirect: true,
        id: "wxLoginContainer",
        appid: "wx214d2ccc7c0b3d3b",
        scope: "snsapi_login",
        redirect_uri: "http://sangerbox.com/api/v2/user/wechat/web/callback",
        state: wxState,
        style: "",
        href: "",
        onReady: function (isReady) {},
      });
    }
  }, [show, wxState]);

  // 微信轮询登录状态
  useEffect(() => {
    if (!show || !wxState) return;

    const timer = setInterval(() => {
      getWeChatLoginStatus(wxState);
    }, 2000);

    return () => clearInterval(timer);
  }, [show, wxState]);

  return (
    <>
      {/* 作废 注册模态框 */}
      <Modal
        className="mg-modal"
        open={showRegister}
        onCancel={() => {
          handleOpenModal(null, "register");
        }}
        footer={null}
        maskClosable={false} // 禁止点击遮罩关闭
        keyboard={false} // 禁止按 ESC 关闭
      >
        <Flex vertical gap="large">
          <HeaderModal />
          <Form
            form={registerForm}
            onFinish={handleRegister}
            layout="vertical"
            validateTrigger={["onBlur", "onChange"]}
          >
            <Form.Item
              name="username"
              label={t("login.username")}
              rules={[{ required: true, message: t("login.ple_account") }]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder={t("login.ple_account")}
              />
            </Form.Item>
            <Form.Item
              name="email"
              label={t("login.email")}
              rules={[
                {
                  required: true,
                  type: "email",
                  message: t("login.ple_email"),
                },
              ]}
            >
              <Input
                prefix={<MailOutlined />}
                placeholder={t("login.ple_email")}
              />
            </Form.Item>
            <Form.Item
              name="password"
              label={t("login.password")}
              rules={[
                { required: true, min: 6, message: t("login.ple_password") },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder={t("login.ple_password")}
              />
            </Form.Item>
            {/* 再次确认密码 */}
            <Form.Item
              name="confirmPassword"
              label={t("login.password_again")}
              dependencies={["password"]}
              rules={[
                {
                  required: true,
                  message: t("login.password_again"),
                },
                {
                  validator: (rule, value, callback) => {
                    const password = registerForm.getFieldValue("password");
                    if (value && password && value !== password) {
                      callback(t("login.inconsistent")); // "密码不一致"的提示
                    } else {
                      callback(); // 校验通过
                    }
                  },
                },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder={t("login.ple_password")}
              />
            </Form.Item>
            <Form.Item
              name="captcha"
              label={t("login.code")}
              rules={[{ required: true, message: t("login.ple_captcha") }]}
            >
              <Flex>
                <Search
                  enterButton={
                    <Button type="primary" disabled={registerCount > 0}>
                      {registerCount > 0
                        ? `${registerCount}s`
                        : t("login.send_code")}
                    </Button>
                  }
                  prefix={<BellOutlined />}
                  placeholder={t("login.ple_captcha")}
                  onSearch={(e) => handleSendCodeRegister(e)}
                />
              </Flex>
            </Form.Item>
            <Form.Item>
              <Flex gap="large">
                <Button
                  block
                  type="primary"
                  className="mg-btn-login"
                  htmlType="submit"
                >
                  {t("login.register")}
                </Button>
                <Button
                  block
                  type="primary"
                  className="mg-btn-login"
                  onClick={() => {
                    handleOpenModal("wechat", "register");
                  }}
                >
                  {t("wechat_login")}
                </Button>
              </Flex>
            </Form.Item>
          </Form>
        </Flex>
      </Modal>
      {/* 作废 验证码登录模态框 */}
      <Modal
        className="mg-modal"
        open={showCaptcha}
        onCancel={() => {
          handleOpenModal(null, "captcha");
        }}
        footer={null}
        maskClosable={false} // 禁止点击遮罩关闭
        keyboard={false} // 禁止按 ESC 关闭
      >
        <HeaderModal />
        <Flex vertical gap="large">
          <Form
            form={captchaForm}
            onFinish={handleCaptchaLogin}
            layout="vertical"
          >
            <Form.Item
              name="email"
              label={t("login.email")}
              rules={[{ required: true, message: t("login.ple_email") }]}
            >
              <Input
                prefix={<MailOutlined />}
                placeholder={t("login.ple_email")}
              />
            </Form.Item>
            <Form.Item
              name="captcha"
              label={t("login.code")}
              rules={[{ required: true, message: t("login.ple_captcha") }]}
            >
              <Flex>
                <Search
                  enterButton={
                    <Button type="primary" disabled={captchaCountdown > 0}>
                      {captchaCountdown > 0
                        ? `${captchaCountdown}s`
                        : t("login.send_code")}
                    </Button>
                  }
                  prefix={<BellOutlined />}
                  placeholder={t("login.ple_captcha")}
                  onSearch={(e) => handleSendCodeCaptcha(e)}
                />
              </Flex>
            </Form.Item>
            <Form.Item>
              <Flex justify="space-between" align="center">
                {/* <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>{t('login.remember')}</Checkbox>
              </Form.Item> */}
                <Flex align="center">
                  {/* <a onClick={()=>{}}>{t('updataPwd')}</a>
                <Divider type="vertical" />    */}
                  {/* <a
                    onClick={() => {
                      handleOpenModal("register", "captcha");
                    }}
                  >
                    {t("login.register")}
                  </a>
                  <Divider type="vertical" /> */}
                  <a
                    onClick={() => {
                      handleOpenModal("wechat", "captcha");
                    }}
                  >
                    {t("wechat_login")}
                  </a>
                </Flex>
              </Flex>
            </Form.Item>
            <Form.Item>
              <Flex gap="large">
                <Button
                  block
                  type="primary"
                  className="mg-btn-login"
                  htmlType="submit"
                  loading={loading}
                >
                  {t("login.login")}
                </Button>
                <Button
                  block
                  type="primary"
                  className="mg-btn-login"
                  onClick={() => {
                    handleOpenModal("password", "captcha");
                  }}
                >
                  {t("login.account_login")}
                </Button>
              </Flex>
            </Form.Item>
          </Form>
        </Flex>
      </Modal>
      {/* 账号密码登录模态框 */}
      <Modal
        className="mg-modal"
        open={showPassword}
        onCancel={() => {
          handleOpenModal(null, "password");
        }}
        footer={null}
        maskClosable={false} // 禁止点击遮罩关闭
      >
        <Flex vertical gap="large">
          <HeaderModal />
          <Form
            name="login"
            initialValues={{ remember: true }}
            layout="vertical"
            form={form}
            onFinish={handleLogin}
          >
            <Form.Item
              name="email"
              label={t("login.email")}
              rules={[
                {
                  required: true,
                  type: "email",
                  message: t("login.ple_email"),
                },
              ]}
            >
              <Input
                prefix={<MailOutlined />}
                placeholder={t("login.ple_email")}
              />
            </Form.Item>
            <Form.Item
              name="password"
              label={t("login.password")}
              rules={[{ required: true, message: t("login.ple_password") }]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder={t("login.ple_password")}
              />
            </Form.Item>
            <Form.Item>
              <Flex justify="flex-end" align="center">
                {/* <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>{t('login.remember')}</Checkbox>
              </Form.Item> */}
                <Flex align="center">
                  {/* <a onClick={()=>{}}>{t('updataPwd')}</a>
                <Divider type="vertical" />    */}
                  {/* 取消注册 */}
                  <a
                    onClick={() => {
                      handleOpenModal(null, "password");
                      setShowReset(true)
                    }}
                  >
                    {t("login.forgot_passward")}
                  </a>
                  <Divider type="vertical" />
                  <a
                    onClick={() => {
                      handleOpenModal(null, "password");
                      navigator("/records");
                    }}
                  >
                    {t("check_records")}
                  </a>
                </Flex>
              </Flex>
            </Form.Item>
            <Form.Item>
              <Flex gap="large">
                <Button
                  block
                  type="primary"
                  className="mg-btn-login"
                  htmlType="submit"
                  loading={loading}
                >
                  {t("login.login")}
                </Button>
                <Button
                  block
                  type="primary"
                  className="mg-btn-login"
                  // onClick={() => {
                  //   handleOpenModal("captcha", "password");
                  // }}
                  onClick={() => {
                    handleOpenModal("wechat", "password");
                  }}
                >
                  {/* {t("login.captcha_login")} */}
                  {t("wechat_login")}
                </Button>
              </Flex>
            </Form.Item>
          </Form>
        </Flex>
      </Modal>
      {/* 微信二维码登录 */}
      <Modal
        className="mg-modal"
        open={show}
        onCancel={() => {
          handleOpenModal(null, "wechat");
        }}
        footer={null}
        maskClosable={false} // 禁止点击遮罩关闭
        keyboard={false} // 禁止按 ESC 关闭
      >
        <Flex vertical gap="large">
          <HeaderModal />
          <Flex justify="center">
            <div
              id="wxLoginContainer"
              style={{ width: 300, height: 400 }}
            ></div>
          </Flex>
          <Flex gap="large">
            <Button
              block
              type="primary"
              className="mg-btn-login"
              onClick={() => {
                handleOpenModal("password", "wechat");
              }}
            >
              {t("login.account_login")}
            </Button>
            <Button
              block
              type="primary"
              className="mg-btn-login"
              onClick={() => {
                handleOpenModal(null, "wechat");
                navigator("/records");
              }}
            >
              {/* {t("login.captcha_login")} */}
              {t("check_records")}
            </Button>
          </Flex>
        </Flex>
      </Modal>

      <BindEmail open={showBindEmail} onClose={() => setShowBindEmail(false)} />
      <ResetPwd
        open={showReset}
        onClose={() => setShowReset(false)}
        onBack={() => {
          handleOpenModal("password", null);
          setShowReset(false);
        }}
      />
    </>
  );
};

export default LoginModal;
