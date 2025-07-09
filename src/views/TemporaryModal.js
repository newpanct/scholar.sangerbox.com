import { useState,useEffect,useCallback } from "react";
import { Modal, Flex, Form, Input, Button, Checkbox,Alert, message } from "antd";
import { useTranslation } from 'react-i18next';
import { LockOutlined, MailOutlined, BellOutlined } from "@ant-design/icons";
import logoLogin from "../assets/login.svg";
import LoginModal from "./Login";
import btnImg from '../assets/btn.png';
const { Search } = Input;

export default function TemporaryModal({ show, setShow }) { 
    const { t } = useTranslation();
    const [form] = Form.useForm();
    const [forgotCount, setForgotCount] = useState(0);
    // 登录
    const [visible,setVisible] = useState(false);
    // 是否已注册
    const [isUser,setIsUser] = useState(false);
    // 是否要注册
    const [isRegister, setIsRegister] = useState(false);

    // 新增：监听模态框显示状态，重置表单
    useEffect(() => {
        if (show) {
            setIsUser(false);
            form.resetFields(); // 清空所有表单字段
            setIsRegister(false); // 重置注册状态
            setForgotCount(0); // 重置验证码倒计时
        }
    }, [show, form]);

    // 注册状态变化时清空密码字段（解决勾选/取消勾选后残留旧值问题）
    useEffect(() => {
        form.setFieldsValue({       
            password: undefined,      // 清空密码字段
            confirmPassword: undefined // 清空确认密码字段
        });
    }, [isRegister, form]);
    const onFinish = () => {
        message.success('可以提交')
    };

    const handleCaptcha = useCallback((e) => {
        const emailValue = form.getFieldValue('email');
        // 验证邮箱是否填写
        if (!emailValue) {
          // 可以使用Ant Design的Message提示
          message.error(t("login.ple_email"));
          return; // 阻止后续发送验证码的操作
        }
        if(emailValue !== "admin@email.com"){
            setIsUser(true);
        }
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
    },[]);

    return (
        <>
            <Modal
                open={show}
                onCancel={() => setShow(false)}
                footer={null}
                width={900}
                style={{ top: 20 }}
            >
            <Flex vertical gap="large">
                <Flex justify="center" style={{fontSize:"30px"}}>
                    {t('personal.modal_title')}
                </Flex>
                <Form
                    name="login"
                    initialValues={{ remember: false }} // 默认不勾选注册
                    layout="vertical"
                    form={form}
                    onFinish={onFinish}
                >
                    <Form.Item
                        name="email"
                        label={t("login.email")}
                        rules={[{ required: true, type: 'email', message: t("login.ple_email") }]}
                    >
                        <Search
                            enterButton={
                                <Button
                                    type="primary" 
                                    disabled={forgotCount > 0}  
                                >
                                    {forgotCount > 0 ? `${forgotCount}s` : t('login.send_code')}
                                </Button>
                            }
                            prefix={<MailOutlined />}
                            placeholder={t("login.ple_email")}
                            onSearch={handleCaptcha}
                        />
                    </Form.Item>

                    <Form.Item
                        name="captcha"
                        label={t('login.code')}
                        rules={[{ required: true, message: t("login.ple_captcha") }]}
                    >
                        <Input
                            prefix={<BellOutlined />}
                            placeholder={t("login.ple_captcha")}
                        />
                    </Form.Item>


                    {isUser && (
                        <>
                        <Form.Item
                            style={{ margin: "0" }}
                            name="remember" 
                            valuePropName="checked"
                            label={t('personal.registration_prompt')}
                        >
                            <Checkbox 
                                onChange={(e) => setIsRegister(e.target.checked)} // 勾选状态同步到isRegister
                            >
                                {t('personal.is_registered')}
                            </Checkbox>
                        </Form.Item>
                        </>
                    )}
                    
                    {/* 密码输入框仅在注册时显示 */}
                    {isRegister && (
                        <>
                            <Form.Item
                                name="password"
                                label={t("login.password")}
                                rules={[{ 
                                    required: true, 
                                    // min: 6,
                                    message: t("login.ple_password") 
                                }]}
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
                                    validator: (_, value) => 
                                        value === form.getFieldValue('password') 
                                            ? Promise.resolve() 
                                            : Promise.reject(new Error(t("login.inconsistent")))
                                }]}
                            >
                                <Input.Password
                                    prefix={<LockOutlined />}
                                    placeholder={t("login.ple_password")}
                                />
                            </Form.Item>
                        </>
                    )}

                    <Form.Item style={{margin:"0"}}>
                        <Flex gap="large">
                            <Button block type="primary" className="mg-btn-login" htmlType="submit">
                                {isRegister ? t('submit_sign') : t('submit')}
                            </Button>
                            <Button block type="primary"
                            onClick={()=>{setVisible(true)}}
                            className="mg-btn-login">
                            {t('go_to')}
                            </Button>
                        </Flex>
                    </Form.Item> 

                </Form>
                
                <Alert
                message={t('pricing.warm_tip_title')}
                description={
                    <div style={{
                      fontSize: '14px',
                      lineHeight: '1.8',
                      color: '#333',
                      paddingLeft: '20px' 
                    }}>
                      <ul style={{ listStyleType: 'disc', margin: 0 }}>
                        <li style={{ marginBottom: '8px' }}>
                        {t('personal.alert_1')}
                        </li>
                        <li style={{ marginBottom: '8px' }}>
                        {t('personal.alert_2_header')}<img src={btnImg} style={{height:"20px"}}/>{t('personal.alert_2_footer')}
                        </li>
                        <li style={{ marginBottom: '8px' }}>
                        {t('personal.alert_3')}
                        </li>
                        <li style={{ marginBottom: '8px' }}>
                        {t('personal.alert_4')}
                        </li>
                        <li style={{ marginBottom: '8px' }}>
                        {t('personal.alert_5')}
                        </li>
                        <li style={{ marginBottom: '8px' }}>
                        {t('personal.alert_6')}
                        </li>
                        <li>
                        {t('personal.alert_7')}
                        </li>
                      </ul>
                    </div>
                  }
                type="info"
                />
            </Flex>
            </Modal>
            <LoginModal
                visible={visible}
                setShow={setVisible}
                onCancel={() => setVisible(false)}
            />
        </>
    )
}
