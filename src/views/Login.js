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
import { LockOutlined, MailOutlined, UserOutlined, BellOutlined } from "@ant-design/icons";
import logoLogin from "../assets/SangerboxLogo.png";
import { useState ,useCallback, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from 'react-router-dom';
import authApi from "../api/auth";
const { Search } = Input;
// 弹窗头部
const HeaderModal = () => {
  return (
    <Flex justify="center">
      <img src={logoLogin} style={{ width: "220px" }} alt="logoLogin" />
    </Flex>
  )
}

const LoginModal = ({ visible, onCancel,setShow }) => {
  const [loading, setLoading] = useState(false);
  const navigator = useNavigate();
  const { isLoggedIn,setIsLoggedIn } = useAuth(); // 获取全局状态更新方法
  const { t } = useTranslation();
  // 表单
  const [form] = Form.useForm();// 邮箱密码表单
  const [registerForm] = Form.useForm();// 注册表单
  const [forgotForm] = Form.useForm();// 忘记密码表单
  const [captchaForm] = Form.useForm();// 邮箱验证码表单
  // 弹窗状态 setShow控制邮箱密码登录弹窗
  const [showRegister,setShowRegister] = useState(false);
  const [showForgot,setShowForgot] = useState(false);
  const [showCaptcha,setShowCaptcha] = useState(false);

  const [captchaCountdown, setCaptchaCountdown] = useState(0);
  const [forgotCount, setForgotCount] = useState(0);
  const [registerCount, setRegisterCount] = useState(0);

  // 发送注册验证码
  const handleSendCodeRegister = useCallback( async (e) => {
    // 从表单中获取邮箱值
    const emailValue = registerForm.getFieldValue('email');
    // 验证邮箱是否填写
    if (!emailValue) {
      message.error(t("login.ple_email"));
      return; 
    }
    const timer = setInterval(() => {
      setRegisterCount(prev => {
        if (prev > 0) {
          return prev - 1;
        }
        clearInterval(timer);
        return 0;
      });
    }, 6000);
    try {
      const response = await authApi.getEmailCode(emailValue);
      if(response && response.code === 200){
        message.success(`已发送验证码到邮箱${emailValue}`);
        setRegisterCount(60);
      }else{
        message.warning(response.msg || t('msg.error'));
      }
    } catch (error) {
      message.error(t('msg.error'));
    } 
  }, [registerForm]);

  // 点击注册
  const handleRegister = async (values) => {
    if (values.password !== values.confirmPassword) {
      message.warning('两次输入的密码不一致');
      return;
    }
    const obj = {
      username:values.username,
      email:values.email,
      password:values.password,
      code:values.captcha,
    }
    try {
      const response = await authApi.register(obj);
      if(response && response.data === 200){
        message.success(t('msg.success'));
        setShowRegister(false);
        handleBackLogin('captcha');
        registerForm.resetFields();
      }else{
        message.warning(response.msg || t('msg.error'));
      }
    } catch (error) {
      message.error(t('msg.error'));
    } finally{
    }
  };

  // 邮箱及密码登录
  const handleLogin = async (value) => {
    try {
      const obj = {
        email:value.email,
        password:value.password,
      }
      setLoading(true);
      const response = await authApi.pwdLogin(obj);
      if(response && response.code === 200){
        message.success(response.msg || t("msg.success"));
        setIsLoggedIn(true);
        onCancel();
        form.resetFields();
        navigator('/personal/scan');
      }else{
        message.error(response.msg || t('msg.error'));
      }
    } catch (error) {
      message.error(t('msg.error'));
    } finally{
      setLoading(false);
    }
  };

  // 验证码登录发送验证码
  const handleSendCodeCaptcha = useCallback( async (e) => {
    const emailValue = captchaForm.getFieldValue('email');
    // console.log('验证码登录发送验证码',emailValue);
    if (!emailValue) {
      message.error(t("login.ple_email"));
      return; 
    }
    const timer = setInterval(() => {
      setCaptchaCountdown(prev => {
        if (prev > 0) {
          return prev - 1;
        }
        clearInterval(timer);
        return 0;
      });
    }, 6000);
    const response = await authApi.getEmailCode(emailValue);
    if(response && response.code === 200){
      message.success(`发送验证码到邮箱: ${emailValue}`);
      setCaptchaCountdown(60);
    }else{
      message.warning(response.msg || t("msg.error"));
    }
  }, [captchaForm]);

  // 邮箱及验证码登录
  const handleCaptchaLogin = async (values) => {
    try {
      setLoading(true);
      const obj = {
        email:values.email,
        code:values.captcha,
      }
      const response = await authApi.emailLogin(obj);
      if(response && response.code === 200){
        message.success(response.msg || t('msg.success'));
        setIsLoggedIn(true);
        onCancel();
        captchaForm.resetFields();
        navigator('/personal/scan');
      }else{
        message.warning(response.msg || t('msg.error'));
      }
    } catch (error) {
      message.error(t('msg.error'));
    } finally{
      setLoading(false);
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
      message.error(t("login.ple_email"));
      return; 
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
    }, 6000);
  }, [forgotForm]);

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
  
  const handleUpdatePwd = async (values) => {
    try {
      const obj = {
        email:values.email,
        oldPwd:values.oldPwd,
        newPwd:values.newPwd,
      };
      const response = await authApi.updatePwdUser(obj);
      if(response && response.code === 200){
        message.success(response.msg || t('msg.success'));
        message.success(t("login.tip"));
        setIsLoggedIn(false);
      }else{
        message.warning(response.msg || t('msg.error'));
      }
    } catch (error) {
      console.error(error);
      message.error(t('msg.error'));
    } finally{
    }
  };
  return (
    <>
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
        <Form.Item
          name="username"
          label={t('login.username')}
          rules={[{ required: true,  message: t("login.ple_account") }]}
        >
          <Input
            prefix={<UserOutlined />}
            placeholder={t("login.ple_account")}
          />
        </Form.Item>
        <Form.Item
          name="email"
          label={t('login.email')}
          rules={[{ required: true,type:"email",message: t("login.ple_email") }]}
        >
        <Input
          prefix={<MailOutlined />}
          placeholder={t("login.ple_email")}
        />
        </Form.Item>
        <Form.Item
          name="password"
          label={t("login.password")}
          rules={[{ required: true, 
            min: 6,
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
          rules={[
            { 
              required: true, 
              message: t("login.password_again") 
            },
            {
              validator: (rule, value, callback) => {
                const password = registerForm.getFieldValue('password');
                if (value && password && value !== password) {
                  callback(t("login.inconsistent")); // "密码不一致"的提示
                } else {
                  callback(); // 校验通过
                }
              }
            }
          ]}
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
            <Search
              enterButton={
                <Button
                  type="primary" 
                  disabled={registerCount > 0}  
                >
                  {registerCount > 0 ? `${registerCount}s` : t('login.send_code')}
                </Button>
              }
              prefix={<BellOutlined />}
              placeholder={t("login.ple_captcha")}
              onSearch={(e)=>handleSendCodeRegister(e)}
            />
          </Flex>
        </Form.Item>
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
      </Form>
    </Flex>
    </Modal>
    {/* 账号密码登录模态框 */}
    <Modal
      className="mg-modal"
      open={visible}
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
              {/* <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>{t('login.remember')}</Checkbox>
              </Form.Item> */}
              <Flex align="center">
                {/* <a onClick={()=>{}}>{t('updataPwd')}</a>
                <Divider type="vertical" />    */}
                <a onClick={()=>{handleModal('register')}}>{t('login.register')}</a>
              </Flex>
            </Flex>
          </Form.Item>
          <Form.Item>
            <Flex gap="large">
              <Button block type="primary" className="mg-btn-login" htmlType="submit"
              loading={loading} >
              {t('login.login')}
              </Button>
              <Button block type="primary" className="mg-btn-login"
              onClick={()=>{handleModal('captcha')}}
              >
              {t('login.captcha_login')}
              </Button>
            </Flex>
          </Form.Item>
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
                  {captchaCountdown > 0 ? `${captchaCountdown}s` : t('login.send_code')}
                </Button>
              }
                prefix={<BellOutlined />}
                placeholder={t("login.ple_captcha")}
                onSearch={(e)=>handleSendCodeCaptcha(e)}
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
                <a onClick={()=>{setShowCaptcha(false);setShowRegister(true)}}>{t('login.register')}</a>
              </Flex>
            </Flex>
          </Form.Item>
          <Form.Item>
            <Flex gap="large">
              <Button block type="primary" className="mg-btn-login" htmlType="submit"
              loading={loading}>
              {t('login.login')}
              </Button>
              <Button block type="primary" className="mg-btn-login"
              onClick={()=>{handleBackLogin('captcha')}}
              >
             {t('login.account_login')}
              </Button>
            </Flex>
          </Form.Item> 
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
            layout="vertical"
            onFinish={handleUpdatePwd}
            autoComplete="off"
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
              name="oldPwd"
              label={t("login.oldPwd")}
              rules={[{ required: true, message: t("login.ple_oldPwd") }]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder={t("login.ple_oldPwd")}
              />
            </Form.Item>
            <Form.Item
              name="newPwd"
              label={t("login.newPwd")}
              rules={[{ required: true, message: t("login.ple_newPwd") }]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder={t("login.ple_newPwd")}
              />
            </Form.Item>
            <Form.Item
              name="confirmPassword"
              label={t("login.password_again")}
              dependencies={["newPwd"]}
              rules={[
                { 
                  required: true, 
                  message: t("login.password_again") 
                },
                {
                  validator: (rule, value) => {
                    const password = form.getFieldValue('newPwd');
                    if (value && password && value !== password) {
                      return Promise.reject(new Error(t("login.inconsistent")));
                    }
                    return Promise.resolve();
                  }
                }
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder={t("login.ple_password")}
              />
            </Form.Item>
            <Form.Item>
              <Flex gap="large">
                <Button
                  block
                  type="primary"
                  className="mg-btn-login"
                  htmlType="submit"
                >
                  {t("login.login")}
                </Button>
                <Button block 
                  type="primary" className="mg-btn-login" onClick={()=>handleBackLogin('forgot')}>
                {t('login.account_login')}
                </Button>
              </Flex>
            </Form.Item>
          </Form>
      </Flex>
      </Modal>

    </>
  );
};

export default LoginModal;
