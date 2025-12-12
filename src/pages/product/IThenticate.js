import { Typography, Flex, Row, Col, Card } from "antd";
import viewImg from "../../assets/product/view.webp";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import SectionLayout from "../../components/SectionLayout";
import cate1 from "../../assets/iThenticate/1.webp";
import cate2 from "../../assets/iThenticate/2.webp";
import cate3 from "../../assets/iThenticate/3.webp";
import cate4 from "../../assets/iThenticate/4.webp";
const { Title, Paragraph } = Typography;

export default function IThenticate() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const cardContents = ["content_1", "content_2", "content_3", "content_4"];
  const partnerships = [
    {
      logo: cate1,
    },
    {
      logo: cate2,
    },
    {
      logo: cate3,
    },
    {
      logo: cate4,
    },
  ];
  return (
    <div className="page-content">
      <SectionLayout
        ele={{
          title: t("iThenticate.detection"),
          txt: t("iThenticate.system"),
          btnTxt: t("header.get_started"),
          img: viewImg,
        }}
        onBtnOnClick={() => {
          navigate("/paper");
        }}
      />
      <Flex justify="center" className="mg-w-100">
        <Row className="mg-container">
          <Col span={24}>
            <Title style={{ textAlign: "center" }}>
              {t("iThenticate.about")}
            </Title>
            <Paragraph style={{ textAlign: "center", fontSize: "16px" }}>
              {t("iThenticate.content")}
            </Paragraph>
            <Flex
              style={{
                flexWrap: "wrap",
                gap: "20px",
                justifyContent: "center",
              }}
            >
              {cardContents.map((contentKey) => (
                <Card
                  key={contentKey}
                  style={{ width: 260, boxShadow: "0 0 5px 0 rgba(0,0,0,0.5)" }}
                >
                  <Title level={4} style={{ textAlign: "center" }}>
                    {t(`iThenticate.${contentKey}`)}
                  </Title>
                  <Paragraph style={{ textAlign: "center", fontSize: "16px" }}>
                    {t(`iThenticate.${contentKey}_desc`)}
                  </Paragraph>
                </Card>
              ))}
            </Flex>
          </Col>
        </Row>
      </Flex>
      <Flex justify="center" className="mg-w-100">
        <Row className="mg-container">
          <Col span={24}>
            <div>
              <Title
                level={2}
                style={{ textAlign: "center", marginBottom: 24 }}
              >
                {t("coverage.title")}
              </Title>
              <Paragraph
                style={{
                  textAlign: "center",
                  maxWidth: 800,
                  margin: "0 auto",
                  fontSize: 16,
                  lineHeight: 1.8,
                }}
              >
                {t("coverage.desc")}
              </Paragraph>
            </div>
            <Row gutter={16} style={{marginTop:"20px"}}>
              {partnerships.map((partner, index) => (
                <Col key={index} span={6} className="partner-col">
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="partner-link"
                  >
                    <Card className="partner-card" hoverable>
                      <div className="partner-logo-container">
                        <img
                          src={partner.logo}
                          alt={`${partner.name} logo`}
                          className="partner-logo"
                        />
                      </div>
                      <div className="partner-info">
                        <h3 className="partner-name">{partner.name}</h3>
                        <Paragraph className="partner-desc">
                          {partner.desc}
                        </Paragraph>
                      </div>
                    </Card>
                  </a>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Flex>
    </div>
  );
}
