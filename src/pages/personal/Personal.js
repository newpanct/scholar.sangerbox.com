import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import {
  Button,
  ConfigProvider,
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
} from "antd";
import {
  LockOutlined,
  ShoppingCartOutlined,
  TagOutlined,
  SearchOutlined,
} from "@ant-design/icons";
const { Title, Text } = Typography;

// 功能卡片组件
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
        color: "rgb(255,107,0)",
        marginBottom: "10px",
      }}
    />
    <Card.Meta title={title} description={desc} />
  </Card>
);

// 主组件
export default function Personal() {
  const { t } = useTranslation();
  const [editVisible, setEditVisible] = useState(false);
  const [securityVisible, setSecurityVisible] = useState(false);

  return (
    <div className="page-content">
      {/* 顶部通知 */}
      <Flex justify="center" className="mg-w-100">
        <Row className="mg-home-center">
          <Col span={24}>
            <Alert
              banner
              message={
                <div className="marquee-container">
                  <div className="marquee-content">
                    重要通知：个人中心功能升级，新增账户安全设置和隐私管理功能
                    —— 悬停可暂停滚动 | 近期系统维护时间：2025年6月1日
                    00:00-02:00
                  </div>
                </div>
              }
            />
          </Col>
        </Row>
      </Flex>

      {/* 用户信息卡片 */}
      <Flex justify="center" className="mg-w-100" style={{ marginBottom: 32 }}>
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
                  src="https://picsum.photos/100/100"
                  alt="username_image"
                  style={{
                    borderRadius: "50%",
                    width: 100,
                    height: 100,
                  }}
                />
                {/* 用户信息 */}
                <div>
                  <Title level={3} style={{ margin: 0 }}>
                    {t('personal.user')}
                  </Title>
                  <Text type="secondary">ID: 20250526</Text>
                  <div style={{ marginTop: 8 }}>
                    <Button 
                      type="text" 
                      icon={t('personal.edit')}
                      onClick={() => setEditVisible(true)}
                    >
                      {t('personal.modify_profile')}
                    </Button>
                  </div>
                </div>
              </Flex>
            </div>
          </Col>
        </Row>
      </Flex>

      {/* 常用功能 */}
      <Flex justify="center" className="mg-w-100">
        <Row className="mg-home-center">
          <Col span={24}>
            <Title level={3} style={{ marginBottom: 24 }}>
            {t('personal.frequently_used')}
            </Title>
            <Flex wrap="wrap" gap={24} style={{ padding: "10px" }}>
              <Link to={"/personal/scan"}>
                <FunctionCard
                  icon={SearchOutlined}
                  title="查重"
                  desc={t('personal.submit_function')}
                />
              </Link>
              <Link to={"/personal/history"}>
                <FunctionCard
                  icon={TagOutlined}
                  title={t('header.history')}
                  desc={t('personal.view_history')}
                />
              </Link>
              <Link onClick={()=>{message.warning('我的订单')}}>
                <FunctionCard
                  icon={ShoppingCartOutlined}
                  title={t('personal.my_orders')}
                  desc={t('personal.view_services')}
                />
              </Link>
              <div 
                onClick={() => setSecurityVisible(true)}
                style={{ cursor: "pointer" }}
              >
                <FunctionCard
                  icon={LockOutlined}
                  title={t('personal.account_security')}
                  desc={t('personal.security_management')}
                />
              </div>
            </Flex>
          </Col>
        </Row>
      </Flex>

      {/* 编辑资料模态框 */}
      <Modal
        title="修改资料"
        visible={editVisible}
        onOk={() => setEditVisible(false)}
        onCancel={() => setEditVisible(false)}
        width={600}
      >
        <p>修改资料详情</p>
        <p>1. 姓名：<Input placeholder="请输入姓名" /></p>
        <p>2. 邮箱：<Input placeholder="请输入邮箱" /></p>
      </Modal>

      {/* 账户安全模态框 */}
      <Modal
        title="账户安全"
        visible={securityVisible}
        onOk={() => setSecurityVisible(false)}
        onCancel={() => setSecurityVisible(false)}
        width={600}
      >
        <p>账户安全设置</p>
        <p>1. 登录密码：138****1234 <Button type="link">修改密码</Button></p>
      </Modal>
    </div>
  );
}
    