import { useState, useEffect, useCallback } from "react";
import { Modal, Flex, Form, Input, Button, Checkbox, Alert, message } from "antd";
import { useTranslation } from 'react-i18next';
import { LockOutlined, MailOutlined, BellOutlined,UserOutlined } from "@ant-design/icons";
import logoLogin from "../assets/login.svg";
import LoginModal from "./Login";
import btnImg from '../assets/btn.png';
import authApi from "../api/auth";
import { Space } from "antd";
import CodeModal from "../components/CodeModal";
const { Search } = Input;
export default function TemporaryModal({ show, setShow,fileInfo,type }) { 
    const { t } = useTranslation();
    const [form] = Form.useForm();
    const [forgotCount, setForgotCount] = useState(0);
    const [count, setCount] = useState(0);
    const [loginVisible, setLoginVisible] = useState(false);// 登录
    const [isRegister, setIsRegister] = useState(false);// 是否要注册
    const [isSubmitting, setIsSubmitting] = useState(false);// 表单提交状态
    const [showCodeModal, setShowCodeModal] = useState(false);
    const [codeInfo, setCodeInfo] = useState({});
    
    useEffect(() => {
        if (show) {
            resetForm();
            form.setFieldsValue({email:fileInfo.email});
        }
    }, [show,fileInfo]);

    useEffect(() => {
        if (isRegister) {
            form.setFieldsValue({ password: undefined, confirmPassword: undefined });
        }
    }, [isRegister, form]);

    // 重置表单和状态
    const resetForm = useCallback(() => {
        setIsRegister(false);
        setForgotCount(0);
        setIsSubmitting(false);
        form.resetFields();
    }, [form]);

    // 验证码倒计时
    const handleCaptcha = useCallback(async () => {
        if (forgotCount > 0) return;
        
        const emailValue = form.getFieldValue('email');
        if (!emailValue) {
            message.error(t("login.ple_email"));
            return;
        }
        try {
            const response = await authApi.getEmailCode(emailValue);
            if(response && response.code === 200){
                setForgotCount(60);
                const timer = setInterval(() => {
                    setForgotCount(prev => {
                        if (prev > 0) {
                            return prev - 1;
                        }
                        clearInterval(timer);
                        return 0;
                    });
                }, 1000);
                message.success("测试");
            }else{
                message.warning(response.message || t("msg.error"));
            }
        } catch (error) {
            message.error(t('login.code_error'));
            setForgotCount(0);
        }
    }, [forgotCount, form, t]);

    // 表单提交处理
    const onFinish = useCallback(async (values) => {
        try {
            const newObj = fileInfo.code = values.captcha;
            const newCodeInfo = {
                ...fileInfo,      
                code: values.captcha, 
                isRegister,       
                ...(isRegister && { 
                    password: values.password 
                })
            };
            setCodeInfo(newCodeInfo);
            setIsSubmitting(true);
            AlertModal();// 提示弹窗
            const action = isRegister ? '要注册' : '不要注册';
            // message.success(t(`${action}`));
            if(isRegister){
                const obj = {
                    email: values.email,
                    code: values.captcha,
                    password: values.password,
                    username: values.username,
                }
                await register(obj);
            }
        } catch (error) {
            message.error(error);
        } finally {
            setIsSubmitting(false);
        }
    }, [isRegister, setShow, t,fileInfo]);

    const handleSubmit = async () => {
        setShowCodeModal(true);
    }
    // 注册
    const register = async (obj) => {
        try {
            const response = await authApi.register(obj);
            if(response && response.code === 200){
                message.success(response.msg || t('msg.success'));
            }else{
                message.warning('注册失败，验证码可能错误');
            }
        } catch (error) {
          console.error(error);  
        } 
    }

    // 温馨提示 提示弹窗
    const AlertModal = () => {
        // 保存 Modal.confirm 的实例
        const alertModal = Modal.confirm({
            title: t('pricing.warm_tip_title'),
            width: 500,
            icon: null,
            closable: true,
            maskClosable: true,
            footer: null,
            content: (
                <Space direction="vertical">
                    <Alert
                        description={
                            <div style={{
                                fontSize: '14px',
                                lineHeight: '1.8',
                                color: '#333',
                            }}>
                                <ul style={{ listStyleType: 'disc', margin: 0 }}>
                                    <li style={{ marginBottom: '8px' }}>
                                        该账号之前并未注册，在生成订单时默认注册并且密码是123456
                                    </li>
                                    <li style={{ marginBottom: '8px' }}>
                                        {t('personal.alert_1')}
                                    </li>
                                    <li style={{ marginBottom: '8px' }}>
                                        {t('personal.alert_2_header')}<img src={btnImg} style={{ height: "20px" }} />{t('personal.alert_2_footer')}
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
                    <Flex justify="center">
                        <Button 
                            type="primary" 
                            onClick={() => {
                                alertModal.destroy();
                                handleSubmit();
                            }}
                        >
                            我已知晓并提交
                        </Button>
                    </Flex>
                </Space>
            ),
        });
    };

    // 表单验证失败处理
    const onFinishFailed = useCallback((errorInfo) => {
        console.log('Failed:', errorInfo);
        const firstError = Object.values(errorInfo.errorFields)[0];
        if (firstError) {
            message.error(firstError.errors[0]);
        }
    }, []);

    return (
        <>
            <Modal
                open={show}
                onCancel={() => setShow(false)}
                footer={null}
                width={500}
            >
                <Flex vertical gap="large">
                    <Flex justify="center" align="center">
                        {/* {t('personal.modal_title')} */}
                        当前邮箱并未注册过，请输入验证码后可提交
                    </Flex>
                    <div>
                        当前论文标题：{fileInfo && fileInfo.title}
                    </div>
                    <Form
                        name="temporaryForm"
                        initialValues={{ remember: false }}
                        layout="vertical"
                        form={form}
                        onFinish={onFinish}
                        onFinishFailed={onFinishFailed}
                        scrollToFirstError
                    >
                        <Form.Item
                            name="email"
                            label={t("login.email")}
                            rules={[
                                { required: true, message: t("login.ple_email") },
                                { type: 'email', message: t("login.invalid_email") }
                            ]}
                        >
                            <Input 
                            disabled 
                            prefix={<MailOutlined />}/>
                        </Form.Item>
                        
                            <Form.Item
                                name="captcha"
                                label={t('login.code')}
                                rules={[
                                    { required: true, message: t("login.ple_captcha") },
                                ]}
                            >
                            <Search
                                enterButton={
                                    <Button
                                        type="primary" 
                                        disabled={forgotCount > 0 || isSubmitting}
                                        loading={isSubmitting}
                                    >
                                        {forgotCount > 0 ? `${forgotCount}s` : t("login.send_code")}
                                    </Button>
                                }
                                prefix={<BellOutlined />}
                                placeholder={t("login.ple_captcha")}
                                onSearch={handleCaptcha}
                            />
                            </Form.Item>
                            
                            {/* <Form.Item>
                                <Checkbox onChange={(e) => setIsRegister(e.target.checked)}>
                                    {t('personal.is_registered')} 
                                    邮箱注册密码
                                </Checkbox>
                            </Form.Item> */}
                        
                        {/* 密码输入框仅在注册时显示 */}
                        {isRegister && (
                            <>
                                <Form.Item
                                name="username"
                                label={t('login.username')}
                                rules={[{ required: true,  message: t("login.ple_account") }]}
                                >
                                    <Input 
            prefix={<UserOutlined />} placeholder={t("login.ple_account")}/>
                                </Form.Item>

                                <Form.Item
                                    name="password"
                                    label={t("login.password")}
                                    rules={[
                                        { required: true, message: t("login.ple_password") },
                                        { min: 6, message: t("login.code_length") }
                                    ]}
                                >
                                    <Input.Password
                                        prefix={<LockOutlined />}
                                        placeholder={t("login.ple_password")}
                                    />
                                </Form.Item>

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
                        {/* 提交注册按钮 */}
                        <Form.Item>
                            <Flex gap="large">
                                <Button 
                                    block 
                                    type="primary" 
                                    htmlType="submit"
                                    loading={isSubmitting}
                                    disabled={isSubmitting}
                                >
                                    {isRegister ? t('submit_sign') : t('submit')}
                                </Button>
                            </Flex>
                        </Form.Item> 
                    </Form>
                    


                </Flex>
            </Modal>

            <LoginModal
                visible={loginVisible}
                onCancel={() => setLoginVisible(false)}
            />
            <CodeModal 
                open={showCodeModal} 
                onCancel={() => setShowCodeModal(false)} 
                codeInfo={codeInfo}
                type={type}
            />

        </>
    );
}    