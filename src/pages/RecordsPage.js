import { useEffect, useState } from "react";
import { Form, Input, Button, Card, message } from "antd";
import {
  MailOutlined,
  BellOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import History from "../components/History";
import newAuthApi from "../api/newAuth";

export default function RecordsPage() {
  const { t } = useTranslation();
  const [showPopup, setShowPopup] = useState(false);
  const [form] = Form.useForm();
  const [countdown, setCountdown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [shouldRefresh, setShouldRefresh] = useState(false);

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

  // 初次检查是否需要弹窗
  useEffect(() => {
    const tempInfo = localStorage.getItem("tempInfo");
    if (!tempInfo) {
      setShowPopup(true);
    }
  }, []);

  // 发送验证码
  const handleSendCode = async () => {
    const email = form.getFieldValue("email");
    if (!email) return message.warning(t("login.ple_email"));

    const { success } = await sendEmailVerifyCode(email, 6);
    if (!success) return;
    setCountdown(60);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // 验证成功
  const handleFinish = async (values) => {
    try {
      setLoading(true);
      const response = await newAuthApi.getTempToken(values);
      if (response.code === 200) {
        const tempInfo = {
          email: values.email,
          tempToken: response.data.tempToken,
        };
        localStorage.setItem("tempInfo", JSON.stringify(tempInfo));
        setShowPopup(false);
        setShouldRefresh(true);
        message.success(t("msg.success"));
      } else {
        message.warning(response.message || t("msg.error"));
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // 查看其他邮箱
  const openEmailPopup = () => {
    setShowPopup(true);
  };

  useEffect(() => {
    if (!showPopup && shouldRefresh) {
      setRefreshKey((v) => v + 1);
      setShouldRefresh(false);
    }
  }, [showPopup,shouldRefresh]);

  useEffect(() => {
    if (!showPopup) {
      setRefreshKey((v) => v + 1);
    }
  }, [showPopup]);

  return (
    <div style={{ position: "relative" }}>
      {/* === 局部弹窗覆盖层 === */}
      {showPopup && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(255,255,255,0.7)",
            backdropFilter: "blur(2px)",
            zIndex: 10,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Card
            title={t("table.verify_email")}
            style={{ width: 360, border: "1px solid", marginTop: "-200px" }}
            variant={false}
          >
            {localStorage.getItem("tempInfo") && (
              <Button
                type="text"
                style={{ position: "absolute", top: 10, right: 10 }}
                icon={<CloseOutlined />}
                onClick={() => {
                  setShouldRefresh(false);
                  setShowPopup(false);
                }}
              />
            )}
            <Form form={form} layout="vertical" onFinish={handleFinish}>
              <Form.Item
                name="email"
                label={t("login.email")}
                rules={[
                  { required: true, message: t("login.ple_email") },
                  { type: "email", message: t("login.invalid_email") },
                ]}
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
                <Input.Search
                  placeholder={t("login.ple_captcha")}
                  prefix={<BellOutlined />}
                  enterButton={
                    <Button type="primary" disabled={countdown > 0}>
                      {countdown > 0 ? `${countdown}s` : t("login.send_code")}
                    </Button>
                  }
                  onSearch={handleSendCode}
                />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  block
                  loading={loading}
                >
                  {t("submit")}
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </div>
      )}

      {/* 正常页面内容 */}
      <History
        autoLoad={false}
        refreshKey={refreshKey}
        onCheckOtherEmail={openEmailPopup}
      />
    </div>
  );
}
