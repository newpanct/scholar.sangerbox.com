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
import PartnershipsLayout from "../../components/PartnershipsLayout";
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

      <PartnershipsLayout status="win"/>
    </div>
  );
}
