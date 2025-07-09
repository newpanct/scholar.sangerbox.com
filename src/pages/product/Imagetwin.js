import { Typography, Flex, Row, Col, Space, Button, Card, Image } from "antd";
import FeatureLayout from "../../views/FeatureLayout";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import viewImg from "../../assets/imagetwin/real-1.webp";
import {
  VideoCameraOutlined,
  ClockCircleOutlined,
  ApiOutlined,
  SearchOutlined,
  DatabaseOutlined,
  LockOutlined,
} from "@ant-design/icons";
import CardLayout from "../../components/CardLayout";
import img1 from "../../assets/imagetwin/1.webp";
import img2 from "../../assets/imagetwin/2.webp";
import img3 from "../../assets/imagetwin/3.webp";
import logo1 from "../../assets/imagetwin/logo1.webp";
import logo2 from "../../assets/imagetwin/logo2.webp";
import logo3 from "../../assets/imagetwin/logo3.webp";
import logo4 from "../../assets/imagetwin/logo4.webp";
import SectionLayout from "../../components/SectionLayout";
import "../../css/imagetwin.css";
const { Title, Paragraph } = Typography;

export default function Imagetwin() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const features = [
    {
      icon: VideoCameraOutlined,
      title: t("imagetwin.seconds"),
      desc: t("imagetwin.seconds_desc"),
    },
    {
      icon: ClockCircleOutlined,
      title: t("imagetwin.scores"),
      desc: t("imagetwin.scores_desc"),
    },
    {
      icon: ApiOutlined,
      title: t("imagetwin.reports"),
      desc: t("imagetwin.reports_desc"),
    },
  ];
  const cardList1 = [
    {
      title: t("imagetwin.detect_image_detection"),
      img: img1,
      id: 1,
      text: [
        t("imagetwin.detect_1"),
        t("imagetwin.detect_2"),
        t("imagetwin.detect_3"),
      ],
    },
    {
      title: t("imagetwin.manipulations"),
      img: img2,
      id: 2,
      text: [t("imagetwin.manipulations_1"), t("imagetwin.manipulations_2")],
    },
    {
      title: t("imagetwin.AI-Generated"),
      img: img3,
      id: 3,
      text: [t("imagetwin.AI-Generated_1"), t("imagetwin.AI-Generated_2")],
    },
  ];
  const partnerships = [
    {
      logo: logo1,
      url: "https://www.morressier.com/post/morressier-partners-with-imagetwin-to-provide-ai-based-image-analysis-to-protect-research-integrity",
      name: "Morressier",
      desc: "使用 AI 驱动的图像完整性工具支持虚拟会议和研究工作流程",
    },
    {
      logo: logo2,
      url: "https://tnqtech.com/tnqtech-partners-with-imagetwin-to-screen-images-for-asm/",
      name: "TNQ Tech",
      desc: "为学术出版提供先进的图像筛查解决方案，保障研究数据真实性",
    },
    {
      logo: logo3,
      url: "https://www.kriyadocs.com/news/promoting-research-integrity-at-scale-kriyadocs-joins-forces-with-imagetwin-for-advanced-image-screening",
      name: "Kriyadocs",
      desc: "通过先进图像筛查技术，在大规模研究中提升数据完整性",
    },
    {
      logo: logo4,
      url: "https://rivervalley.io/",
      name: "River Valley",
      desc: "结合图像验证工具，优化学术出版流程与内容审核机制",
    },
  ]
  return (
    <div className="page-content">
      <SectionLayout
        ele={{
          title: t("imagetwin.tools"),
          txt: t("imagetwin.ensure"),
          btnTxt: t("header.get_started"),
          img: viewImg,
        }}
        onBtnOnClick={() => {
          navigate("/personal/scan");
        }}
      />

      <Flex justify="center" className="mg-w-100">
        <Row className="mg-container">
          <Col span={24}>
            <div className="feature-container">
              <Row gutter={[30, 60]} style={{ padding: "40px" }}>
                {features.map((item, index) => (
                  <Col key={index} span={8}>
                    <Card
                      className="mg-card-shadow"
                      cover={
                        <div style={{ padding: "24px 0 0" }}>
                          <item.icon
                            style={{
                              fontSize: "32px",
                              marginBottom: "16px",
                            }}
                          />
                        </div>
                      }
                    >
                      <Card.Meta
                        title={
                          <h3
                            style={{
                              fontSize: "18px",
                              color: "#333",
                              marginBottom: "12px",
                            }}
                          >
                            {item.title}
                          </h3>
                        }
                        description={
                          <p
                            style={{
                              fontSize: "16px",
                              lineHeight: "1.6",
                              color: "rgba(0,0,0,0.88)",
                              minHeight: "80px", // 保持描述区域高度一致
                            }}
                          >
                            {item.desc}
                          </p>
                        }
                      />
                    </Card>
                  </Col>
                ))}
              </Row>
            </div>
          </Col>
        </Row>
      </Flex>

      <Flex justify="center" className="mg-w-100 mg-bg">
        <Row className="mg-container">
          <Col span={24}>
            <CardLayout
              cardList={cardList1}
              title={t("imagetwin.image_detection")}
            />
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
                我们的合作伙伴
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
                {
                  "通过与出版和学术工作流程的行业领导者合作，我们正在改变研究的提交、审查和发表方式。我们共同使出版商、研究人员和机构更容易维护诚信。"
                }
              </Paragraph>
            </div>

            {/* 合作伙伴卡片区域 - 响应式布局 */}
            <Row gutter={16}>
              {partnerships.map((partner, index) => (
                <Col key={index} span={6} className="partner-col">
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="partner-link"
                  >
                    <Card
                      className="partner-card"
                      hoverable
                    >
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
