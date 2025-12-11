import {
  Typography,
  Flex,
  Row,
  Col,
  Space,
  Card,
  Button,
  Collapse,
} from "antd";
import { CheckCircleFilled } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import imagetwin from "../../assets/login.svg";
const { Title, Paragraph, Text } = Typography;

const PricingCard = ({ title, price, priceSubtext, features }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div style={{ position: "relative" }}>
      <div
        style={{
          position: "absolute",
          top: "6px",
          right: "-10px",
          background: "#FF6B00",
          color: "#fff",
          padding: "4px 10px",
          borderRadius: "8px",
          fontSize: "12px",
          fontWeight: "bold",
          zIndex: 10,
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        }}
      >
        {t("pricing.limited_offer") || "限时优惠"}
      </div>

      {/* 原卡片内容 */}
      <Flex
        vertical="vertical"
        className="mg-pricing-card"
        style={{
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        <Title level={2} style={{ margin: "0" }}>
          {title}
        </Title>

        <div>
          <Title style={{ fontSize: "0.6rem", margin: "0" }}>{price}</Title>
          <Title level={3} style={{ margin: "0" }}>
            <Paragraph>{priceSubtext}</Paragraph>
          </Title>
        </div>

        <Title level={3} style={{ textAlign: "center" }}>
          {features.map((feature, index) => (
            <Paragraph key={index}>
              <CheckCircleFilled /> {feature}
            </Paragraph>
          ))}
        </Title>

        <Button
          className="mg-btn"
          type="primary"
          onClick={() => {
            price !== "￥49" ? navigate("/paper") : navigate("/image");
          }}
        >
          {t("header.get_started")}
        </Button>
      </Flex>
    </div>
  );
};

export default function Pricing() {
  const { t } = useTranslation();
  const items = [
    {
      key: t("pricing.Q_1"),
      label: t("pricing.Q_1"),
      children: <p>{t("pricing.back_1")}</p>,
    },
    {
      key: t("pricing.Q_2"),
      label: t("pricing.Q_2"),
      children: <p>{t("pricing.back_2")}</p>,
    },
    {
      key: t("pricing.Q_3"),
      label: t("pricing.Q_3"),
      children: <p>{t("pricing.back_3")}</p>,
    },
  ];

  const imgsCards = [
    {
      key: 1,
      title: t("pricing.images"),
      price: "￥49",
      priceSubtext: t("pricing.per_scan"),
      features: [t("pricing.limits_imgs")],
    },
  ];

  const paperCards = [
    {
      key: 2,
      title: t("pricing.word"),
      price: "￥49",
      priceSubtext: t("pricing.per_scan"),
      features: [t("pricing.limits_paper")],
    },
  ];

  return (
    <div className="page-content">
      <Flex justify="center" className="mg-w-100">
        <Row className="mg-container">
          <Col span={24}>
            <Space
              direction="vertical"
              style={{ width: "100%", textAlign: "center" }}
            >
              <img src={imagetwin} style={{ width: "260px" }} alt="imagetwin" />
            </Space>
          </Col>
        </Row>
      </Flex>

      <Flex justify="center" className="mg-w-100">
        <Row className="mg-container">
          <Col span={24}>
            <Flex vertical>
              <Card hoverable style={{ marginBottom: "16px" }}>
                <Space direction="vertical" style={{ width: "100%" }}>
                  <Flex vertical>
                    <Flex justify="space-evenly" gap="50px">
                      {paperCards.map((card, index) => (
                        <div key={index} style={{ width: "35%" }}>
                          <PricingCard {...card} />
                        </div>
                      ))}
                      <div style={{ fontSize: "16px", width: "30%" }}>
                        <Paragraph style={{ fontSize: "16px" }}>
                          {t("pricing.limits_paper")}
                        </Paragraph>
                        <Paragraph>
                          <Text strong>
                            {t("pricing.applicable_groups_title")}
                          </Text>
                          {t("pricing.applicable_groups_list")}
                        </Paragraph>
                        <Paragraph>
                          <Text strong>{t("pricing.warm_tip_title")}</Text>
                          {t("pricing.warm_tip_content_img")}
                        </Paragraph>
                      </div>
                    </Flex>
                  </Flex>
                </Space>
              </Card>
              <Card hoverable>
                <Space direction="vertical" style={{ width: "100%" }}>
                  <Flex vertical>
                    <Flex justify="space-evenly" gap="50px">
                      {imgsCards.map((card, index) => (
                        <div key={index} style={{ width: "35%" }}>
                          <PricingCard {...card} />
                        </div>
                      ))}
                      <div style={{ fontSize: "16px", width: "30%" }}>
                        <Paragraph style={{ fontSize: "16px" }}>
                          {t("pricing.limits_imgs")}
                        </Paragraph>
                        <Paragraph>
                          <Text strong>
                            {t("pricing.applicable_groups_title")}
                          </Text>
                          {t("pricing.applicable_groups_list")}
                        </Paragraph>
                        <Paragraph>
                          <Text strong>{t("pricing.warm_tip_title")}</Text>
                          {t("pricing.warm_tip_content_img")}
                        </Paragraph>
                      </div>
                    </Flex>
                  </Flex>
                </Space>
              </Card>
            </Flex>
          </Col>
        </Row>
      </Flex>

      <Flex justify="center" className="mg-w-100">
        <Row className="mg-container">
          <Col span={24}>
            <Title style={{ textAlign: "center" }}>{t("pricing.FAQS")}</Title>
            <Collapse style={{ fontSize: "16px" }} items={items} />
          </Col>
        </Row>
      </Flex>
    </div>
  );
}
