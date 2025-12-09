import { useState, useCallback, useEffect } from "react";
import { Modal, Form, Flex, Input, Button, message } from "antd";
import {
  LockOutlined,
  MailOutlined,
  UserOutlined,
  BellOutlined,
} from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import newAuthApi from "../api/newAuth";
import logoLogin from "../assets/SangerboxLogo.png";
const { Search } = Input;
const HeaderModal = () => {
  return (
    <Flex justify="center">
      <img src={logoLogin} style={{ width: "220px" }} alt="logoLogin" />
    </Flex>
  );
};
export default function UnbindEmail({ open, onClose }) {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [captchaCountdown, setCaptchaCountdown] = useState(0);
  const [unbindEmailForm] = Form.useForm();
  // 验证码类型发送 type类型 1:注册 2:登录 3:修改密码 4:绑定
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
  // 发送解绑验证码
  const handleSendCodeBind = useCallback(
    async (e) => {
      const emailValue = unbindEmailForm.getFieldValue("email");
      const { success } = await sendEmailVerifyCode(emailValue, 7);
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
    [unbindEmailForm]
  );
  // 解绑邮箱
  const handleUnbindEmail = async (value) => {
    try {
      setLoading(true);
      const response = await newAuthApi.unbindEmail(value);
      if (response.code === 200) {
        const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};
        userInfo.email = null;
        localStorage.setItem("userInfo", JSON.stringify(userInfo));
        message.success(t("msg.unbind_success"));
        onClose();
      } else {
        message.warning(response.message || t("msg.error"));
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (open) {
      unbindEmailForm.setFieldsValue({
        email: userInfo?.email || "",
      });
    }
  }, [open]);
  return (
    <Modal
      className="mg-modal"
      open={open}
      onCancel={onClose}
      footer={null}
      maskClosable={false}
      keyboard={false}
    >
      <Flex vertical gap="large">
        <HeaderModal />
        <div style={{ textAlign: "center" }}>{t("after_unbind")}</div>
        <Form
          form={unbindEmailForm}
          layout="vertical"
          onFinish={handleUnbindEmail}
        >
          <Form.Item
            name="email"
            label={t("login.email")}
            rules={[{ required: true, message: t("login.ple_email") }]}
          >
            <Input
              disabled
              prefix={<MailOutlined />}
              placeholder={t("login.ple_email")}
            />
          </Form.Item>
          <Form.Item
            name="code"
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
                onSearch={(e) => handleSendCodeBind(e)}
              />
            </Flex>
          </Form.Item>
          <Form.Item>
            <Button
              block
              type="primary"
              className="mg-btn-login"
              loading={loading}
              htmlType="submit"
            >
              {t("unbind_email")}
            </Button>
          </Form.Item>
        </Form>
      </Flex>
    </Modal>
  );
}
