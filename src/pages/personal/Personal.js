import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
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
} from "@ant-design/icons";
import { useAuth } from "../../context/AuthContext";
import logo from "../../assets/icon.png";
import authApi from "../../api/auth";
import logoLogin from "../../assets/SangerboxLogo.png";
import LoginModal from "../../views/Login";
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
    <Card.Meta title={title} description={desc} />
  </Card>
);
export default function Personal() {
  const [show, setShow] = useState();// 登录
  const { isLoggedIn,setIsLoggedIn } = useAuth();
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false); 
  const [spinning, setSpinning] = useState(false);
  const handleUpdatePwd = async (values) => {
    try {
      const obj = {
        email:values.email,
        oldPwd:values.oldPwd,
        newPwd:values.newPwd,
      };
      setSpinning(true);
      const response = await authApi.updatePwdUser(obj);
      if(response && response.code === 200){
        setIsModalVisible(false);
        message.success(response.msg || t('msg.success'));
        message.success(t("login.tip"));
        setShow(true);
        setIsLoggedIn(false);
      }else{
        message.warning(response.msg || t('msg.error'));
      }
    } catch (error) {
      console.error(error);
      message.error(t('msg.error'));
    } finally{
      setSpinning(false);
    }
  };
  const updatePwdUser = () => {
    form.setFieldsValue({
      email: userInfo?.email || "",
      oldPwd: "",
      newPwd: "",
      confirmPassword: ""
    });
    setIsModalVisible(true);
  };
  const handleCancel = () => {
    setIsModalVisible(false);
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
                padding: 32,
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              }}
            >
              <Flex align="center" gap={24}>
                <Image
                  src={logo}
                  alt="username_image"
                  style={{
                    borderRadius: "50%",
                    width: 100,
                    height: 100,
                  }}
                />
                <Space direction="vertical">
                  <Title level={3} style={{ margin: 0 }}>
                    {userInfo.username}
                  </Title>
                  <Text type="secondary">Email: {userInfo.email}</Text>
                  <div style={{ marginTop: 8 }}>
                    <Button type="text" onClick={updatePwdUser}>{t('updataPwd')}</Button>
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
                  title={t('check_mine')}
                  desc={t("personal.submit_function")}
                />
              </Link>
              <Link to={"/personal/history"}>
                <FunctionCard
                  icon={TagOutlined}
                  title={t("header.history")}
                  desc={t("personal.view_history")}
                />
              </Link>
              <a onClick={updatePwdUser}>
                <FunctionCard
                  icon={LockOutlined}
                  title={t('updataPwd')}
                  desc={t('updataUsPwd')}
                />
              </a>
            </Flex>
          </Col>
        </Row>
      </Flex>
      
      <Modal
        open={isModalVisible}
        width={500}
        icon={null}
        closable={true}
        footer={null}
        onCancel={handleCancel}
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
              rules={[{ required: true, message: t("login.ple_newPwd") }]}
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
                  message: t("login.password_again") 
                },
                {
                  validator: (rule, value) => {
                    const password = form.getFieldValue('newPwd');
                    if (value && password && value !== password) {
                      return Promise.reject(new Error(t("login.inconsistent")));
                    }
                    return Promise.resolve();
                  }
                }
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
                  htmlType="submit"
                >
                  {t("login.confirm")}
                </Button>
                <Button block className="mg-btn-login" onClick={handleCancel}>
                {t("login.cancel")}
                </Button>
              </Flex>
            </Form.Item>
          </Form>
        </Flex>
      </Modal>
      <Spin spinning={spinning} fullscreen />
      <LoginModal
        visible={show}
        setShow={setShow}
        onCancel={() => setShow(false)}
      />
    </div>
  );
}
