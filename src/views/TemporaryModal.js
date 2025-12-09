import { useState, useEffect, useCallback } from "react";
import {
  Modal,
  Flex,
  Form,
  Input,
  Button,
  Checkbox,
  Alert,
  message,
} from "antd";
import { useTranslation } from "react-i18next";
import {
  LockOutlined,
  MailOutlined,
  BellOutlined,
  UserOutlined,
} from "@ant-design/icons";
import logoLogin from "../assets/login.svg";
import LoginModal from "../components/LoginModal";
import btnImg from "../assets/btn.png";
import authApi from "../api/auth";
import newAuthApi from "../api/newAuth";
import { Space } from "antd";
import CodeModal from "../components/PayCodeModal";
const { Search } = Input;
export default function TemporaryModal({ show, setShow, fileInfo, type }) {
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [forgotCount, setForgotCount] = useState(0);
  const [count, setCount] = useState(0);
  const [loginVisible, setLoginVisible] = useState(false); // 登录
  const [isRegister, setIsRegister] = useState(false); // 是否要注册
  const [isSubmitting, setIsSubmitting] = useState(false); // 表单提交状态
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [codeInfo, setCodeInfo] = useState({});

  // 打开模态框时设置表单邮箱
  useEffect(() => {
    if (show) {
      resetForm();
      form.setFieldsValue({ email: fileInfo.email });
    }
  }, [show, fileInfo]);

  // 如果要注册，清除密码字段
  useEffect(() => {
    if (isRegister) {
      form.setFieldsValue({ password: undefined, confirmPassword: undefined });
    }
  }, [isRegister, form]);

  // 重置表单和状态
  const resetForm = useCallback(() => {
    // setIsRegister(false);
    // setForgotCount(0);
    setIsSubmitting(false);
    form.resetFields();
  }, [form]);

  // 验证码倒计时 发送验证码
  const handleCaptcha = useCallback(async () => {
    if (forgotCount > 0) return;

    const emailValue = form.getFieldValue("email");
    if (!emailValue) {
      message.error(t("login.ple_email"));
      return;
    }
    const obj = {
      email: emailValue,
      type: 5,
    };
    try {
      const response = await newAuthApi.sendEmailCode(obj);
      if (response && response.code === 200) {
        setForgotCount(60);
        const timer = setInterval(() => {
          setForgotCount((prev) => {
            if (prev > 0) {
              return prev - 1;
            }
            clearInterval(timer);
            return 0;
          });
        }, 1000);
        message.success(t("msg.code_success"));
      } else {
        message.warning(response.message || t("msg.error"));
      }
    } catch (error) {
      message.error(t("login.code_error"));
      setForgotCount(0);
    }
  }, [forgotCount, form]);

  //表单提交处理
  const onFinish = useCallback(
    async (values) => {
      try {
        const newCodeInfo = {
          ...fileInfo,
          code: values.captcha,
          isRegister,
          ...(isRegister && {
            password: values.password,
          }),
        };
        setCodeInfo(newCodeInfo);
        await handleCheckRegister(values);
        // 是否注册 选择注册已取消 不执行
        if (isRegister) {
          const obj = {
            email: values.email,
            code: values.captcha,
            password: values.password,
            username: values.username,
          };
        }
      } catch (error) {
        message.error(error);
      } finally {
        setIsSubmitting(false);
      }
    },
    [isRegister, fileInfo]
  );

  //  邮箱登记
  const handleCheckRegister = async (obj) => {
    try {
      setIsSubmitting(true);
      const response = await newAuthApi.checkRegister(obj);
      if (response && response.code === 200) {
        message.success(response.message || t("msg.record_success"));
        setShowCodeModal(true);
        setShow(false);
      } else {
        message.warning(response.message || t("msg.error"));
        // AlertModal();
      }
    } catch (error) {
      console.error(error);
      message.error(t("msg.error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  // 温馨提示 提示弹窗 确认之后打开温馨提示
  const AlertModal = () => {
    // 保存 Modal.confirm 的实例
    const alertModal = Modal.confirm({
      title: t("pricing.warm_tip_title"),
      width: 500,
      icon: null,
      closable: true,
      maskClosable: true,
      footer: null,
      content: (
        <Space direction="vertical">
          <Alert
            description={
              <div
                style={{
                  fontSize: "14px",
                  lineHeight: "1.8",
                  color: "#333",
                }}
              >
                <ul style={{ listStyleType: "disc", margin: 0 }}>
                  <li style={{ marginBottom: "8px" }}>
                    {t("personal.alert_1")}
                  </li>
                  <li style={{ marginBottom: "8px" }}>
                    {t("personal.alert_2_header")}
                    <img src={btnImg} style={{ height: "20px" }} />
                    {t("personal.alert_2_footer")}
                  </li>
                  <li style={{ marginBottom: "8px" }}>
                    {t("personal.alert_3")}
                  </li>
                  <li style={{ marginBottom: "8px" }}>
                    {t("personal.alert_4")}
                  </li>
                  <li style={{ marginBottom: "8px" }}>
                    {t("personal.alert_5")}
                  </li>
                  <li style={{ marginBottom: "8px" }}>
                    {t("personal.alert_6")}
                  </li>
                  <li>{t("personal.alert_7")}</li>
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
                setShowCodeModal(true);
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
        maskClosable={false}
        centered
        keyboard={false}
      >
        <Flex vertical gap="large">
          <Flex justify="center" align="center">
            {t("tip_submit")}
          </Flex>
          <div>
            {t("current_paper_title")}
            {fileInfo && fileInfo.title}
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
                { type: "email", message: t("login.invalid_email") },
              ]}
            >
              <Input disabled prefix={<MailOutlined />} />
            </Form.Item>

            <Form.Item
              name="captcha"
              label={t("login.code")}
              rules={[{ required: true, message: t("login.ple_captcha") }]}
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

            {/* 选择框 （登记时需要是否注册） */}
            {/* <Form.Item>
              <Checkbox onChange={(e) => setIsRegister(e.target.checked)}>
                {t("personal.is_registered")}
              </Checkbox>
            </Form.Item> */}

            {/* 密码输入框仅在注册时显示 */}
            {isRegister && (
              <>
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
                  name="password"
                  label={t("login.password")}
                  rules={[
                    { required: true, message: t("login.ple_password") },
                    { min: 6, message: t("login.code_length") },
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
                  dependencies={["password"]}
                  rules={[
                    {
                      required: true,
                      validator: (_, value) =>
                        value === form.getFieldValue("password")
                          ? Promise.resolve()
                          : Promise.reject(new Error(t("login.inconsistent"))),
                    },
                  ]}
                >
                  <Input.Password
                    prefix={<LockOutlined />}
                    placeholder={t("login.ple_password")}
                  />
                </Form.Item>
              </>
            )}

            {/* 提交按钮 */}
            <Form.Item>
              <Flex gap="large">
                <Button
                  block
                  type="primary"
                  htmlType="submit"
                  loading={isSubmitting}
                  disabled={isSubmitting}
                >
                  {isRegister ? t("submit_sign") : t("submit")}
                </Button>
              </Flex>
            </Form.Item>
          </Form>
        </Flex>
      </Modal>

      {/* 登录 */}
      <LoginModal
        show={loginVisible}
        onCancel={() => setLoginVisible(false)}
      />
      {/* 二维码 */}
      <CodeModal
        open={showCodeModal}
        onCancel={() => setShowCodeModal(false)}
        codeInfo={codeInfo}
      />
    </>
  );
}
