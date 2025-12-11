import { useState, useEffect, useCallback } from "react";
import {
  Modal,
  Flex,
  Form,
  Input,
  Button,
  message,
} from "antd";
import { useTranslation } from "react-i18next";
import {
  MailOutlined,
  BellOutlined,
} from "@ant-design/icons";
import LoginModal from "../components/LoginModal";
import newAuthApi from "../api/newAuth";
import CodeModal from "../components/PayCodeModal";
const { Search } = Input;
export default function TemporaryModal({ show, setShow, fileInfo, type }) {
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [forgotCount, setForgotCount] = useState(0);
  const [loginVisible, setLoginVisible] = useState(false); // 登录
  const [isSubmitting, setIsSubmitting] = useState(false); // 表单提交状态
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [codeInfo, setCodeInfo] = useState({});


  // 重置表单和状态
  const resetForm = useCallback(() => {
    setIsSubmitting(false);
    form.resetFields();
  }, [form]);

  // 打开模态框时设置表单邮箱
  useEffect(() => {
    if (show) {
      resetForm();
      form.setFieldsValue({ email: fileInfo.email });
    }
  }, [show, fileInfo, form, resetForm]);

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
  }, [forgotCount, form,t]);

  //  邮箱登记
  const handleCheckRegister = useCallback(async (obj) => {
    try {
      setIsSubmitting(true);
      const response = await newAuthApi.checkRegister(obj);
      if (response && response.code === 200) {
        message.success(response.message || t("msg.record_success"));
        setShowCodeModal(true);
        setShow(false);
      } else {
        message.warning(response.message || t("msg.error"));
      }
    } catch (error) {
      console.error(error);
      message.error(t("msg.error"));
    } finally {
      setIsSubmitting(false);
    }
  },[ t, setShow]) ;

  //表单提交处理
  const onFinish = useCallback(
    async (values) => {
      try {
        const newCodeInfo = {
          ...fileInfo,
          code: values.captcha,
        };
        setCodeInfo(newCodeInfo);
        await handleCheckRegister(values);
      } catch (error) {
        message.error(error);
      } finally {
        setIsSubmitting(false);
      }
    },
    [fileInfo,handleCheckRegister]
  );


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
                  {t("submit")}
                </Button>
              </Flex>
            </Form.Item>
          </Form>
        </Flex>
      </Modal>

      {/* 登录 */}
      <LoginModal show={loginVisible} onCancel={() => setLoginVisible(false)} />
      {/* 二维码 */}
      <CodeModal
        open={showCodeModal}
        onCancel={() => setShowCodeModal(false)}
        codeInfo={codeInfo}
      />
    </>
  );
}
