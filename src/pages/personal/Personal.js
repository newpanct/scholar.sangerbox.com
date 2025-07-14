import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import {
  Button,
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
} from "@ant-design/icons";
import logo from "../../assets/icon.png";
const { Title, Text } = Typography;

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
  const { t } = useTranslation();
  const columns = [
    {
      title: '订单编号',
      dataIndex: 'orderId',
      key: 'orderId',
      render: text => <a>{text}</a>,
    },
    {
      title: '下单时间',
      dataIndex: 'create_time',
      key: 'create_time',
    },
    {
      title: '商品名称',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: '总金额',
      key: 'tags',
      dataIndex: 'tags',
      render: (_, { tags }) => (
        <>
          {tags.map(tag => {
            let color = tag.length > 5 ? 'geekblue' : 'green';
            if (tag === 'loser') {
              color = 'volcano';
            }
            return (
              <Tag color={color} key={tag}>
                {tag.toUpperCase()}
              </Tag>
            );
          })}
        </>
      ),
    },
    {
      title: '状态',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <a>已支付</a>
        </Space>
      ),
    },
    {
      title: '操作',
      key: 'del',
      render: (_, record) => (
        <Space size="middle">
          <a>删除</a>
        </Space>
      ),
    },
  ];
  const data = [
    {
      key: '1',
      orderId: '3423sfaf32h2h42gcb94823ciodwie93jjks',
      create_time: "2025-7-37 16:31",
      type: '论文查重',
      tags: ['￥23.31'],
    },
  ];
  const handleOrder = () => {
    Modal.confirm({
      title:"我的订单",
      icon: null,
      width: 800,
      closable: true,
      content:(<>
        <Table 
          columns={columns}
          dataSource={data}
        />
      </>),
      footer:null,
    });
  }
  return (
    <div className="page-content">
      <Flex justify="center">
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
                <div>
                  <Title level={3} style={{ margin: 0 }}>
                    {t('personal.user')}
                  </Title>
                  <Text type="secondary">ID: 20250526</Text>
                  <div style={{ marginTop: 8 }}>
                    <Button  type="text" >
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
      <Flex justify="center">
        <Row className="mg-home-center">
          <Col span={24}>
            <Title level={3} style={{ marginBottom: 24 }}>
            {t('personal.frequently_used')}
            </Title>
            <Flex wrap="wrap" gap={24} justify="space-evenly" style={{ padding: "10px" }}>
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
              <Link onClick={handleOrder}>
                <FunctionCard
                  icon={ShoppingCartOutlined}
                  title={t('personal.my_orders')}
                  desc={t('personal.view_services')}
                />
              </Link>
              <a onClick={()=>{message.warning('账号安全')}}>
                <FunctionCard
                  icon={LockOutlined}
                  title={t('personal.account_security')}
                  desc={t('personal.security_management')}
                />
              </a>
            </Flex>
          </Col>
        </Row>
      </Flex>
    </div>
  );
}
    