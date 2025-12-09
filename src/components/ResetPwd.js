import { useState, useCallback, useEffect } from "react";
import { Modal, Form, Flex, Input, Button, message } from "antd";
import { useTranslation } from "react-i18next";
import {
  LockOutlined,
  MailOutlined,
  UserOutlined,
  BellOutlined,
} from "@ant-design/icons";
import logoLogin from "../assets/SangerboxLogo.png";
import newAuthApi from "../api/newAuth";
const { Search } = Input;
const HeaderModal = () => {
  return (
    <Flex justify="center">
      <img src={logoLogin} style={{ width: "220px" }} alt="logoLogin" />
    </Flex>
  );
};
export default function ResetPwd({ open, onClose, onBack }) {
  const [form] = Form.useForm();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [captchaCountdown, setCaptchaCountdown] = useState(0);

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
  // 发送重置验证码
  const handleSendCode = useCallback(
    async (e) => {
      const emailValue = form.getFieldValue("email");
      const { success } = await sendEmailVerifyCode(emailValue, 3);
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
    [form]
  );

  //   重置密码
  const handleResetPwd = async (value) => {
    try {
      setLoading(true);
      const response = await newAuthApi.resetPassword(value);
      if (response.code === 200) {
        message.success(
          response?.message || t("msg.password_changed_successfully")
        );
        setTimeout(() => {
          window.location.href = "/";
        }, 800);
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
  return (
    <>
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
          <Form form={form} layout="vertical" onFinish={handleResetPwd}>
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
                  onSearch={(e) => handleSendCode(e)}
                />
              </Flex>
            </Form.Item>
            <Form.Item
              name="newPwd"
              label={t("login.newPwd")}
              rules={[
                { required: true, message: t("login.ple_newPwd") },
                { min: 6, message: t("login.password_min_6") },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder={t("login.ple_newPwd")}
              />
            </Form.Item>
            <Form.Item
              name="newPassword"
              label={t("login.password_again")}
              dependencies={["newPwd"]}
              rules={[
                {
                  required: true,
                  message: t("login.password_again"),
                },
                {
                  validator: (rule, value) => {
                    const password = form.getFieldValue("newPwd");
                    if (value && password && value !== password) {
                      return Promise.reject(new Error(t("login.inconsistent")));
                    }
                    return Promise.resolve();
                  },
                },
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
                  loading={loading}
                  htmlType="submit"
                >
                  {t("personal.reset_password")}
                </Button>
                <Button block className="mg-btn-login" onClick={onBack}>
                  {t("go_back")}
                </Button>
              </Flex>
            </Form.Item>
          </Form>
        </Flex>
      </Modal>
    </>
  );
}
