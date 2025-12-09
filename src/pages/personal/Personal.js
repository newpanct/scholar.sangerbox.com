import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Button,
  Spin,
  Space,
  Typography,
  Flex,
  Row,
  Col,
  Alert,
  Card,
  Image,
  message,
  Modal,
  Switch,
  Input,
  Form,
  Table,
  Tag,
} from "antd";
import {
  LockOutlined,
  ShoppingCartOutlined,
  TagOutlined,
  SearchOutlined,
  MailOutlined,
  ApiOutlined,
} from "@ant-design/icons";
import logo from "../../assets/icon.png";
import logoLogin from "../../assets/SangerboxLogo.png";
import LoginModal from "../../components/LoginModal";
import newAuthApi from "../../api/newAuth";
import BindEmail from "../../components/BindEmail";
import UnbindEmail from "../../components/UnbindEmail";
import ResetPwd from "../../components/ResetPwd";
const { Title, Text } = Typography;
const HeaderModal = () => {
  return (
    <Flex justify="center">
      <img src={logoLogin} style={{ width: "220px" }} alt="logoLogin" />
    </Flex>
  );
};
const FunctionCard = ({ icon: Icon, title, desc, onClick }) => (
  <Card
    hoverable
    style={{
      width: 200,
      height: 200,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center", // 垂直居中
      alignItems: "center",
      textAlign: "center",
    }}
    onClick={onClick}
  >
    <Icon
      style={{
        fontSize: "42px",
        marginBottom: "10px",
      }}
    />
    <Card.Meta
      title={title}
      description={<div style={{ minHeight: 40 }}>{desc}</div>}
    />
  </Card>
);
export default function Personal() {
  const [show, setShow] = useState();
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [openBindEmail, setOpenBindEmail] = useState(false);
  const [openUnbindEmail, setOpenUnbindEmail] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [openReset, setOpenReset] = useState(false);
  const navigate = useNavigate();
  // 修改密码
  const handleUpdatePwd = async (values) => {
    try {
      setSpinning(true);
      const obj = {
        email: values.email,
        oldPwd: values.oldPwd,
        newPwd: values.newPwd,
        confirmPassword: values.confirmPassword,
      };
      const response = await newAuthApi.updatePassword(obj);
      if (response && response.code === 200) {
        setIsModalVisible(false);
        message.success(
          response?.message || t("msg.password_changed_successfully")
        );
        message.warning(t("msg.please_login_again"));
        navigate("/");
        // setShow(true);
      } else {
        message.warning(response.message || t("msg.error"));
      }
    } catch (error) {
      console.error(error);
      message.error(t("msg.error"));
    } finally {
      setSpinning(false);
    }
  };
  // 打开修改密码弹窗
  const updatePwdUser = () => {
    if (!userInfo.email) {
      message.warning(t("msg.please_bind_email"));
      return;
    }
    form.setFieldsValue({
      email: userInfo?.email || "",
    });
    setIsModalVisible(true);
  };
  // 绑定还是解绑邮箱
  const handleBindUnbindEmail = () => {
    if (userInfo.isBindWechat === 0) {
      message.warning(t("msg.not_bind"));
      return;
    }

    if (userInfo.email) {
      setOpenUnbindEmail(true);
    } else {
      setOpenBindEmail(true);
    }
  };

  const toHistory = () => {
    if (!userInfo?.email) {
      message.info(t("msg.please_bind"));
    }
    navigate("/personal/history");
  };
  return (
    <div className="page-content">
      <Flex justify="center" style={{ marginBottom: 32 }}>
        <Row
          className="mg-home-center"
          gutter={24}
          style={{ width: "100%", maxWidth: 1200 }}
        >
          <Col span={24}>
            <div
              style={{
                background: "#fff",
                borderRadius: 12,
                padding: "32px 0",
                width: "100%",
                margin: "0",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              }}
            >
              <Flex align="center" gap={24}>
                <Image
                  src={userInfo?.avatar || logo}
                  alt="username_image"
                  style={{
                    borderRadius: "50%",
                    width: 100,
                    height: 100,
                  }}
                />
                <Space direction="vertical">
                  <Title level={3} style={{ margin: 0 }}>
                    {userInfo?.username || "User"}
                  </Title>
                  <Text type="secondary">
                    Email: {userInfo?.email || "----"}
                  </Text>
                  <div style={{ marginTop: 8 }}>
                    <Button type="text" onClick={updatePwdUser}>
                      {t("updataPwd")}
                    </Button>
                  </div>
                </Space>
              </Flex>
            </div>
          </Col>
        </Row>
      </Flex>
      {/* 常用功能 */}
      <Flex justify="center">
        <Row className="mg-home-center">
          <Col span={24}>
            <Title level={3} style={{ marginBottom: 24 }}>
              {t("personal.frequently_used")}
            </Title>
            <Flex
              wrap="wrap"
              gap={24}
              justify="space-evenly"
              style={{ padding: "10px" }}
            >
              <Link to={"/personal/scan"}>
                <FunctionCard
                  icon={SearchOutlined}
                  title={t("plagiarism_check")}
                  desc={t("personal.submit_function")}
                />
              </Link>
              <a onClick={toHistory}>
                <FunctionCard
                  icon={TagOutlined}
                  title={t("header.history")}
                  desc={t("personal.view_history")}
                />
              </a>
              <a onClick={updatePwdUser}>
                <FunctionCard
                  icon={LockOutlined}
                  title={t("updataPwd")}
                  desc={t("updataUsPwd")}
                />
              </a>
              <a onClick={handleBindUnbindEmail}>
                <FunctionCard
                  icon={ApiOutlined}
                  title={t("bind_email")}
                  desc={t("after_bind")}
                />
              </a>
            </Flex>
          </Col>
        </Row>
      </Flex>

      {/* 修改密码 */}
      <Modal
        open={isModalVisible}
        width={500}
        icon={null}
        closable={true}
        footer={null}
        onCancel={() => setIsModalVisible(false)}
      >
        <Flex vertical gap="large">
          <HeaderModal />
          <Form
            form={form}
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
                disabled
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
              name="confirmPassword"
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
              <a
                onClick={() => {
                  setIsModalVisible(false);
                  setOpenReset(true);
                }}
              >
                {t("login.forgot_passward")}
              </a>
            </Form.Item>
            <Form.Item>
              <Flex gap="large">
                <Button
                  block
                  type="primary"
                  className="mg-btn-login"
                  htmlType="submit"
                  loading={spinning}
                >
                  {t("login.confirm")}
                </Button>
                <Button
                  block
                  className="mg-btn-login"
                  onClick={() => setIsModalVisible(false)}
                >
                  {t("login.cancel")}
                </Button>
              </Flex>
            </Form.Item>
          </Form>
        </Flex>
      </Modal>

      {/* 绑定邮箱 */}
      <BindEmail open={openBindEmail} onClose={() => setOpenBindEmail(false)} />

      {/* 解绑邮箱 */}
      <UnbindEmail
        open={openUnbindEmail}
        onClose={() => setOpenUnbindEmail(false)}
      />
      {/* 重置密码 */}
      <ResetPwd
        open={openReset}
        onClose={() => setOpenReset(false)}
        onBack={() => {
          setOpenReset(false);
          setIsModalVisible(true);
        }}
      />

      <LoginModal
        show={show}
        setShow={setShow}
        onCancel={() => setShow(false)}
      />
    </div>
  );
}
