import {
  Typography,
  Flex,
  Row,
  Col,
  Button,
  Space,
  Image,
  Avatar,
  List,
  Collapse,
} from "antd";
import viewImg from "../../assets/solutions/researcher.webp";
import viewImg_1 from "../../assets/researchers/view.webp";
import view1 from "../../assets/researchers/1.webp";
import view2 from "../../assets/product/duplicate-mistake2.webp";
import FeatureLayout from "../../views/FeatureLayout";
import ViewLayout from "../../views/ViewLayout";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { RightOutlined } from "@ant-design/icons";
import SectionLayout from "../../components/SectionLayout";
const { Title, Text } = Typography;
export default function Researchers() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const items = [
    {
      key: t("researchers.Q_1"),
      label: t("researchers.Q_1"),
      children: <p>{t("researchers.back_1")}</p>,
    },
    {
      key: t("researchers.Q_2"),
      label: t("researchers.Q_2"),
      children: <p>{t("researchers.back_2")}</p>,
    },
    {
      key: t("researchers.Q_3"),
      label: t("researchers.Q_3"),
      children: <p>{t("researchers.back_3")}</p>,
    },
    {
      key: t("researchers.Q_4"),
      label: t("researchers.Q_4"),
      children: <p>{t("researchers.back_4")}</p>,
    },
    {
      key: t("researchers.Q_5"),
      label: t("researchers.Q_5"),
      children: <p>{t("researchers.back_5")}</p>,
    },
  ];
  return (
    <div className="page-content">
      <SectionLayout
        ele={{
          title: t("researchers.tools"),
          txt: t("researchers.desc"),
          btnTxt: t("header.contact"),
          img: viewImg_1,
        }}
        onBtnOnClick={() => {
          navigate("/contact");
        }}
      />

      <Flex justify="center" className="mg-w-100">
        <Row className="mg-container" gutter={10}>
          <Col span={24}>
            <Title style={{ textAlign: "center" }}>
              {t("researchers.solution")}
            </Title>
            <Row justify="space-between">
              <Col span={11}>
                <div className="right-img">
                  <Image alt="viewImg" preview={false} src={view2} />
                </div>
              </Col>
              <Col span={11}>
                <Space direction="vertical">
                  <Text style={{ fontSize: "16px" }}>
                    {t("researchers.platform_text")}
                  </Text>
                </Space>
              </Col>
            </Row>
          </Col>
        </Row>
      </Flex>
      <Flex justify="center" className="mg-w-100 mg-bg">
        <Row className="mg-container">
          <Col span={24}>
            <Title style={{ textAlign: "center" }}>
              {t("researchers.why")}
            </Title>
            <Text style={{ fontSize: "16px" }}>
              {t("researchers.why_desc")}
            </Text>
          </Col>
        </Row>
      </Flex>
      <Flex justify="center" className="mg-w-100">
        <Row className="mg-container">
          <Col span={24}>
            <Title style={{ textAlign: "center" }}>
              {t("researchers.FAQS")}
            </Title>
            <Collapse items={items} />
          </Col>
        </Row>
      </Flex>
    </div>
  );
}
