import { useState,useCallback } from "react";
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
export default function BindEmail({ open, onClose }) {
  const [bindEmailForm] = Form.useForm(); // 绑定邮箱表单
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
  // 发送绑定验证码
  const handleSendCodeBind = useCallback(
    async (e) => {
      const emailValue = bindEmailForm.getFieldValue("email");
      const { success } = await sendEmailVerifyCode(emailValue, 4);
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
    [bindEmailForm]
  );
  // 绑定邮箱
  const handleBindEmail = async (value) => {
    try {
      setLoading(true);
      const response = await newAuthApi.bindEmail(value);
      if (response.code === 200) {
        const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};
        userInfo.email = value.email;
        localStorage.setItem("userInfo", JSON.stringify(userInfo));
        message.success(t("msg.bind_success"));
        onClose();
      }else{
        message.warning(response.message || t("msg.error"));
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      className="mg-modal"
      open={open}      
      onCancel={onClose} 
      footer={null}
      maskClosable={false} // 禁止点击遮罩关闭
      keyboard={false} // 禁止按 ESC 关闭
    >
      <Flex vertical gap="large">
        <HeaderModal />
        <div style={{textAlign:"center"}}>{t("msg.bind_email_tip")}</div>
        <Form form={bindEmailForm} layout="vertical" onFinish={handleBindEmail}>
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
              {t("bind_email")}
            </Button>
          </Form.Item>
        </Form>
      </Flex>
    </Modal>
  );
}
