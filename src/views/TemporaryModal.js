import { useState, useEffect, useCallback } from "react";
import { Modal, Flex, Form, Input, Button, Checkbox, Alert, message } from "antd";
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
    const [loginVisible, setLoginVisible] = useState(false);
    // 是否已注册
    const [isUser, setIsUser] = useState(false);
    // 是否要注册
    const [isRegister, setIsRegister] = useState(false);
    // 表单提交状态
    const [isSubmitting, setIsSubmitting] = useState(false);

    // 监听模态框显示状态，重置表单
    useEffect(() => {
        if (show) {
            resetForm();
        }
    }, [show]);

    // 注册状态变化时清空密码字段
    useEffect(() => {
        if (isRegister) {
            form.setFieldsValue({ password: undefined, confirmPassword: undefined });
        }
    }, [isRegister, form]);

    // 重置表单和状态
    const resetForm = useCallback(() => {
        setIsUser(false);
        setIsRegister(false);
        setForgotCount(0);
        setIsSubmitting(false);
        form.resetFields();
    }, [form]);

    // 验证码倒计时
    const handleCaptcha = useCallback(async (e) => {
        if (forgotCount > 0) return;
        
        const emailValue = form.getFieldValue('email');
        if (!emailValue) {
            message.error(t("login.ple_email"));
            return;
        }
        
        try {
            // 模拟API调用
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
            
            // 检查邮箱是否已注册（模拟）
            const isRegistered = emailValue === "admin@email.com";
            setIsUser(isRegistered);
            
            message.success(t('login.code_sent'));
        } catch (error) {
            message.error(t('login.code_error'));
            setForgotCount(0);
        }
    }, [forgotCount, form, t]);

    // 表单提交处理
    const onFinish = useCallback(async (values) => {
        try {
            setIsSubmitting(true);
            
            // 根据注册状态决定提交类型
            const action = isRegister ? 'register' : 'verify';
            
            // 模拟API调用
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            message.success(t(`${action}.success`));
            setShow(false);
            
            // 这里可以添加成功后的回调
        } catch (error) {
            message.error(error);
        } finally {
            setIsSubmitting(false);
        }
    }, [isRegister, setShow, t]);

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
                width={900}
                style={{ top: 20 }}
                destroyOnClose
            >
                <Flex vertical gap="large">
                    <Flex justify="center" style={{ fontSize: "30px" }}>
                        {t('personal.modal_title')}
                    </Flex>
                    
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
                            <Search
                                enterButton={
                                    <Button
                                        type="primary" 
                                        disabled={forgotCount > 0 || isSubmitting}
                                        loading={isSubmitting}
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
                            rules={[
                                { required: true, message: t("login.ple_captcha") },
                                { min: 6, message: t("login.code_length") }
                            ]}
                        >
                            <Input
                                prefix={<BellOutlined />}
                                placeholder={t("login.ple_captcha")}
                                maxLength={6}
                                autoComplete="off"
                            />
                        </Form.Item>

                        {isUser && (
                            <Form.Item
                                name="remember" 
                                valuePropName="checked"
                                label={t('personal.registration_prompt')}
                            >
                                <Checkbox onChange={(e) => setIsRegister(e.target.checked)}>
                                    {t('personal.is_registered')}
                                </Checkbox>
                            </Form.Item>
                        )}
                        
                        {/* 密码输入框仅在注册时显示 */}
                        {isRegister && (
                            <>
                                <Form.Item
                                    name="password"
                                    label={t("login.password")}
                                    rules={[
                                        { required: true, message: t("login.ple_password") },
                                        { min: 6, message: t("login.password_length") }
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
                                <Button 
                                    block 
                                    type="primary"
                                    onClick={() => setLoginVisible(true)}
                                    disabled={isSubmitting}
                                >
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
                visible={loginVisible}
                onCancel={() => setLoginVisible(false)}
            />
        </>
    );
}    