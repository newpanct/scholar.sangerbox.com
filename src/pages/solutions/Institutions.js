import {
  Typography,
  Flex,
  Row,
  Col,
  Button,
  Space,
  Image,
  Collapse,
} from "antd";
import viewImg from "../../assets/solutions/students-working-study-group-1.webp";
import viewImg1 from "../../assets/product/duplicate-mistake.webp";
import FeatureLayout from "../../views/FeatureLayout";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { RightOutlined } from "@ant-design/icons";
import SectionLayout from "../../components/SectionLayout";
const { Title, Text } = Typography;
export default function Institutions() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const items = [
    {
      key: t("publishers.Q_1"),
      label: t("publishers.Q_1"),
      children: <p>{t("publishers.back_1")}</p>,
    },
    {
      key: t("publishers.Q_2"),
      label: t("publishers.Q_2"),
      children: <p>{t("publishers.back_2")}</p>,
    },
    {
      key: t("publishers.Q_3"),
      label: t("publishers.Q_3"),
      children: <p>{t("publishers.back_3")}</p>,
    },
    {
      key: t("publishers.Q_4"),
      label: t("publishers.Q_4"),
      children: <p>{t("publishers.back_4")}</p>,
    },
    {
      key: t("publishers.Q_5"),
      label: t("publishers.Q_5"),
      children: <p>{t("publishers.back_5")}</p>,
    },
  ];
  return (
    <div className="page-content">
      <SectionLayout
        ele={{
          title: t("solutions.tools"),
          txt: t("solutions.platform"),
          btnTxt: t("header.contact"),
          img: viewImg,
        }}
        onBtnOnClick={() => {
          navigate("/contact");
        }}
      />

      <Flex justify="center" className="mg-w-100">
        <Row className="mg-container" gutter={10}>
          <Col span={24}>
            <Title style={{ textAlign: "center" }}>
              {t("solutions.solution")}
            </Title>
            <Row justify="space-between">
              <Col span={11}>
                <div className="right-img">
                  <Image alt="right" preview={false} src={viewImg1} />
                </div>
              </Col>
              <Col span={11}>
                <Space direction="vertical">
                  <Text style={{ fontSize: "16px" }}>
                    {t("solutions.solution_desc")}
                    {t("solutions.solution_desc1")}
                  </Text>
                  {[1, 2, 3].map((index) => (
                    <Space key={`solution-${index}`}>
                      <RightOutlined />
                      <Text style={{ fontSize: "16px" }}>
                        {t(`solutions.solution_${index}`)}
                      </Text>
                    </Space>
                  ))}
                </Space>
              </Col>
            </Row>
          </Col>
        </Row>
      </Flex>

      <Flex justify="center" className="mg-w-100 mg-bg">
        <Row className="mg-home-center" style={{ padding: "60px 0" }}>
          <Col span={24}>
            <Title style={{ textAlign: "center" }}>
              {t("publishers.FAQS")}
            </Title>
            <Collapse style={{ fontSize: "16px" }} items={items} />
          </Col>
        </Row>
      </Flex>
    </div>
  );
}
