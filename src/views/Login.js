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
} from "antd";
import { LockOutlined, MailOutlined, UserOutlined, BellOutlined } from "@ant-design/icons";
import logoLogin from "../assets/SangerboxLogo.png";
import { useState ,useCallback } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from 'react-router-dom';
const { Search } = Input;
// 弹窗头部
const HeaderModal = () => {
  return (
    <Flex justify="center">
      <img src={logoLogin} style={{ width: "220px" }} alt="logoLogin" />
    </Flex>
  )
}
// 弹窗尾部
const FooterModal = () => {
  const { t } = useTranslation();
  return (
    // 废弃
    // <Flex vertical justify="center" align="center">
    //   <Flex align="center">
    //     <a href="/contact">{t('header.contact')}</a>
    //     <Divider type="vertical" />   
    //     <a href="/pricing">{t('header.pricing')}</a>
    //     <Divider type="vertical" />   
    //     <a href="/terms">{t('terms')}</a>
    //     <Divider type="vertical" />   
    //     <a href="/privacy">{t('privacy')}</a>
    //   </Flex>
    //   <div style={{ color: "gray",fontSize:"12px" }}>
    //     版权所有 © 杭州xxx有限公司 2025
    //   </div>
    // </Flex> 
    <></>
  )
}

const LoginModal = ({ visible, onCancel,setShow }) => {
  const navigator = useNavigate();
  const { setIsLoggedIn } = useAuth(); // 获取全局状态更新方法
  const { t } = useTranslation();
  // 表单
  const [form] = Form.useForm();
  const [registerForm] = Form.useForm();
  const [forgotForm] = Form.useForm();
  const [captchaForm] = Form.useForm();
  // 弹窗状态 setShow控制邮箱密码登录弹窗
  const [showRegister,setShowRegister] = useState(false);
  const [showForgot,setShowForgot] = useState(false);
  const [showCaptcha,setShowCaptcha] = useState(false);

  const [captchaCountdown, setCaptchaCountdown] = useState(0);
  const [forgotCount, setForgotCount] = useState(0);
  const [registerCount, setRegisterCount] = useState(0);
  // 邮箱及密码登录
  const handleLogin = (value) => {
    if (value.email === "admin@email.com" && value.password === "12345") {
      const userInfo = {
        email: value.email,
        password: value.password,
      };
      localStorage.setItem("userInfo", JSON.stringify(userInfo));
      localStorage.setItem("auth", "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJVU0VSIiwiZXhwIjoxNzUxOTU4NzAxLCJpYXQiOjE3NTE5NTE1MDEsInVzZXJuYW1lIjoiMTcyNjUxNzg0MjQifQ.2MPOHorJOuvqQTukPwsRG4RtuACgCiHHxEK2QKYgWMo");
      setIsLoggedIn(true); // 触发全局状态更新
      onCancel();
      message.success(t("msg.login_success"));
      form.resetFields();
      navigator('/personal/scan');
    } else {
      message.warning(`
        email:admin@email.com,
        password:12345,
        `);
    }
  };
  // 忘记密码提交逻辑
  const handleForgot = (values) => {
    console.log('handleForgot',values);
    message.success(`重置邮箱密码已发送至${values.email}邮箱，请注意查收`);
  };

  const handleSendCodeForgot = useCallback((e) => {
    // 从表单中获取邮箱值
    const emailValue = forgotForm.getFieldValue('email');
    
    // 验证邮箱是否填写
    if (!emailValue) {
      // 可以使用Ant Design的Message提示
      message.error(t("login.ple_email"));
      return; // 阻止后续发送验证码的操作
    }
    message.success(`发送验证码到邮箱: ${emailValue}`);
    setForgotCount(60);
    const timer = setInterval(() => {
      setForgotCount(prev => {
        if (prev > 0) {
          return prev - 1;
        }
        // 倒计时结束时清除定时器
        clearInterval(timer);
        return 0;
      });
    }, 1000);
  }, [forgotForm]);

  
  const handleSendCodeCaptcha = useCallback((e) => {
    // 从表单中获取邮箱值
    const emailValue = captchaForm.getFieldValue('email');
    
    // 验证邮箱是否填写
    if (!emailValue) {
      // 可以使用Ant Design的Message提示
      message.error(t("login.ple_email"));
      return; // 阻止后续发送验证码的操作
    }
    message.success(`发送验证码到邮箱: ${emailValue}`);
    setCaptchaCountdown(60);
    const timer = setInterval(() => {
      setCaptchaCountdown(prev => {
        if (prev > 0) {
          return prev - 1;
        }
        // 倒计时结束时清除定时器
        clearInterval(timer);
        return 0;
      });
    }, 1000);
  }, [captchaForm]);

  const handleSendCodeRegister = useCallback((e) => {
    // 从表单中获取邮箱值
    const emailValue = registerForm.getFieldValue('email');
    
    // 验证邮箱是否填写
    if (!emailValue) {
      // 可以使用Ant Design的Message提示
      message.error(t("login.ple_email"));
      return; // 阻止后续发送验证码的操作
    }
    message.success(`发送验证码到邮箱: ${emailValue}`);
    setRegisterCount(60);
    const timer = setInterval(() => {
      setRegisterCount(prev => {
        if (prev > 0) {
          return prev - 1;
        }
        // 倒计时结束时清除定时器
        clearInterval(timer);
        return 0;
      });
    }, 1000);
  }, [registerForm]);

  // 注册提交逻辑
  const handleRegister = (values) => {
    if (values.password !== values.confirmPassword) {
      message.warning('两次输入的密码不一致');
      return;
    }
    // 这里调用实际的注册接口
    message.success('注册成功，请登录');
    setShowRegister(false);
    registerForm.resetFields();
  };


  // 验证码登录提交逻辑
  const handleCaptchaLogin = (values) => {
    // 这里调用实际的验证码登录接口
    message.success('验证码登录成功');
    // setShowCaptcha(false);
    // captchaForm.resetFields();
    // isLoggedIn();
    // onCancel();
  };

  // 打开对应模态框
  const handleModal = (type) => {
    onCancel()
    if(type === "captcha"){
      setShowCaptcha(true);
    } else if(type === "forgot"){
      setShowForgot(true);
    } else if(type === "register"){
      setShowRegister(true);
    }
  }

  // 返回账号密码登录
  const handleBackLogin = (type) => {
    setShow(true);
    if(type === "captcha"){
      setShowCaptcha(false);
    } else if(type === "forgot"){
      setShowForgot(false);
    } else if(type === "register"){
      setShowRegister(false);
    }
  }
  
  return (
    <>
    {/* 账号密码登录模态框 */}
      <Modal
        // title={t('login.account_login')}
        className="mg-modal"
        open={visible}
        onOk={onCancel}
        onCancel={onCancel}
        footer={null}
      >
        <Flex vertical gap="large">
          <HeaderModal/>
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
              rules={[{ required: true, type: 'email', message: t("login.ple_email") }]}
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
              <Flex justify="space-between" align="center">
                <Form.Item name="remember" valuePropName="checked" noStyle>
                  <Checkbox>{t('login.remember')}</Checkbox>
                </Form.Item>
                <Flex align="center">
                  <a onClick={()=>{handleModal('forgot')}}>{t('login.forgot_passward')}</a>
                  <Divider type="vertical" />   
                  <a onClick={()=>{handleModal('register')}}>{t('login.register')}</a>
                </Flex>
              </Flex>
            </Form.Item>
            <Form.Item>
              <Flex gap="large">
                <Button block type="primary" className="mg-btn-login" htmlType="submit">
                {t('login.login')}
                </Button>
                <Button block type="primary" className="mg-btn-login"
                onClick={()=>{handleModal('captcha')}}
                >
                {t('login.captcha_login')}
                </Button>
              </Flex>
            </Form.Item>
            <FooterModal/>
          </Form>
        </Flex>
      </Modal>

      {/* 忘记密码模态框 */}
      <Modal
        className="mg-modal"
        open={showForgot}
        onCancel={() => setShowForgot(false)}
        footer={null}
      >
      <Flex vertical gap="large">
        <HeaderModal/>
        <Form
          form={forgotForm}
          onFinish={handleForgot}
          layout="vertical"
        >
          <Form.Item
            name="email"
            label={t('login.email')}
            rules={[{ required: true, type: 'email', message:  t("login.ple_email") }]}
          >
            <Input
              prefix={<MailOutlined />}
              placeholder={ t("login.ple_email")}
            />
          </Form.Item>
          <Form.Item
            name="captcha"
            label={t('login.code')}
            rules={[{ required: true, message: t("login.ple_captcha") }]}
          >
            <Search
              enterButton={
                <Button
                  type="primary" 
                  disabled={forgotCount > 0}  
                >
                  {forgotCount > 0 ? `${forgotCount}s后重试` : t('login.send_code')}
                </Button>
              }
              prefix={<BellOutlined />}
              placeholder={t("login.ple_captcha")}
              onSearch={(e)=>handleSendCodeForgot(e)}
            />
          </Form.Item>
          <Form.Item>
            <Flex gap="large">
              <Button block type="primary" className="mg-btn-login" htmlType="submit">
              {t('login.confirm')}
              </Button>
              <Button block type="primary" className="mg-btn-login"
              onClick={()=>{handleBackLogin('forgot')}}
              >
              {t('login.account_login')}
              </Button>
            </Flex>
          </Form.Item> 
          <FooterModal/>
        </Form>
      </Flex>
      </Modal>

     {/* 验证码登录模态框 */}
     <Modal
        className="mg-modal"
        open={showCaptcha}
        onCancel={() => setShowCaptcha(false)}
        footer={null}
      >
      <Flex vertical gap="large">
        <Flex justify="center"><img src={logoLogin} style={{ width: "220px" }} alt="logoLogin" /></Flex>
        <Form
          form={captchaForm}
          onFinish={handleCaptchaLogin}
          layout="vertical"
        >
          <Form.Item
            name="email"
            label={t('login.email')}
            rules={[{ required: true, 
              message: t("login.ple_email") }]}
          >
            <Input
              prefix={<MailOutlined />}
              placeholder={t("login.ple_email")}
            />
          </Form.Item>
          <Form.Item
            name="captcha"
            label={t('login.code')}
            rules={[{ required: true, message: t("login.ple_captcha") }]}
          >
            <Flex>
              <Search
              enterButton={
                <Button
                  type="primary" 
                  disabled={captchaCountdown > 0}  
                >
                  {captchaCountdown > 0 ? `${captchaCountdown}s后重试` : t('login.send_code')}
                </Button>
              }
                prefix={<BellOutlined />}
                placeholder={t("login.ple_captcha")}
                onSearch={(e)=>handleSendCodeCaptcha(e)}
              />
            </Flex>
          </Form.Item>
          <Form.Item>
            <Flex gap="large">
              <Button block type="primary" className="mg-btn-login" htmlType="submit">
              {t('login.login')}
              </Button>
              <Button block type="primary" className="mg-btn-login"
              onClick={()=>{handleBackLogin('captcha')}}
              >
             {t('login.account_login')}
              </Button>
            </Flex>
          </Form.Item> 
                      
              <FooterModal/>
        </Form>
      </Flex>
      </Modal>

      {/* 注册模态框 */}
      <Modal
        className="mg-modal"
        open={showRegister}
        onCancel={() => setShowRegister(false)}
        footer={null}
      >
      <Flex vertical gap="large">
        <HeaderModal/>
        <Form
          form={registerForm}
          onFinish={handleRegister}
          layout="vertical"
          validateTrigger={['onBlur', 'onChange']}
        >
          {/* <Form.Item
            name="username"
            label={t('login.username')}
            rules={[{ required: true,  message: t("login.ple_account") }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder={t("login.ple_account")}
            />
          </Form.Item> */}
          <Form.Item
            name="email"
            label={t('login.email')}
            rules={[{ required: true,message: t("login.ple_email") }]}
          >
            <Search
              enterButton={
                <Button
                  type="primary" 
                  disabled={registerCount > 0}  
                >
                  {registerCount > 0 ? `${registerCount}s` : t('login.send_code')}
                </Button>
              }
              prefix={<MailOutlined />}
              placeholder={t("login.ple_email")}
              onSearch={(e)=>handleSendCodeRegister(e)}
            />
          </Form.Item>
          <Form.Item
            name="password"
            label={t("login.password")}
            rules={[{ required: true, 
              // min: 6,
              message: t("login.ple_password") }]}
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
            dependencies={['password']}
            rules={[{ 
              required: true, 
              message: t("login.inconsistent") 
            }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder={t("login.ple_password")}
            />
          </Form.Item>
          <Form.Item
            name="captcha"
            label={t('login.code')}
            rules={[{ required: true, message: t("login.ple_captcha") }]}
          >
            <Flex>
              <Input
                prefix={<BellOutlined />}
                placeholder={t("login.ple_captcha")}
              />
            </Flex>
          </Form.Item>

          {/* <Form.Item
            name="agreement"
            valuePropName="checked"
            rules={[{ required: true, message: t('read') }]}
          >
            <Checkbox>
              {t("agree")} <a href="/terms">{t("terms")}</a> {t("and")} <a href="/privacy"> {t("privacy")}</a>
            </Checkbox>
          </Form.Item> */}

          <Form.Item>
            <Flex gap="large">
              <Button block type="primary" className="mg-btn-login" htmlType="submit">
              {t("login.register")}
              </Button>
              <Button block type="primary" className="mg-btn-login"
              onClick={()=>{handleBackLogin('register')}}
              >
              {t("login.account_login")}
              </Button>
            </Flex>
          </Form.Item>
          <FooterModal/>
        </Form>
      </Flex>
      </Modal>

    </>
  );
};

export default LoginModal;
