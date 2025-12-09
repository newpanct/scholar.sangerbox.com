import { Typography, Flex, Row, Col, Image } from "antd";
import { useTranslation } from "react-i18next";
import img from "../assets/contact/contactus-stock.webp";

const { Title, Paragraph } = Typography;

export default function Contact() {
  const { t } = useTranslation();

  return (
    <div className="page-content">
      <Flex justify="center" className="mg-w-100">
        <Row className="mg-container">
          <div></div>
          <Col span={24}>
            <Title level={2} style={{ fontSize: "32px" }}>
              {t("header.contact")}
            </Title>

            <Row justify="space-between">
              {/* 左侧介绍区域 */}
              <Col span={11}>
                <Title level={4} style={{ fontSize: "24px" }}>
                  {t("contact.contact_title")}
                </Title>

                <Paragraph style={{ fontSize: "16px" }}>
                  {t("contact.contact_intro")}
                </Paragraph>

                <Paragraph style={{ fontSize: "17px", fontWeight: 600 }}>
                  {t("contact.contact_services_title")}
                </Paragraph>

                <ul style={{ lineHeight: "2", fontSize: "16px" }}>
                  <li>{t("contact.service_1")}</li>
                  <li>{t("contact.service_2")}</li>
                  <li>{t("contact.service_3")}</li>
                  <li>{t("contact.service_4")}</li>
                  <li>{t("contact.service_5")}</li>
                </ul>

                <Paragraph style={{ fontSize: "16px", marginTop: "14px" }}>
                  {t("contact.contact_end")}
                </Paragraph>
              </Col>

              {/* 右侧二维码或图片区域 */}
              <Col span={11} style={{ textAlign: "center" }}>
                {/* <Image
                  src={img}
                  alt="contact-us"
                  preview={false}
                  style={{
                    borderRadius: "10px",
                    maxWidth: "70%",
                  }}
                /> */}

                {/* <Paragraph style={{ marginTop: "12px", fontSize: "18px" }}>
                  {t("contact.scan_tip")}
                </Paragraph> */}
              </Col>
            </Row>
          </Col>
        </Row>
      </Flex>
    </div>
  );
}
