import { Row, Col, Card, Button, Space, Flex } from "antd";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import iThenticate from "../../assets/home/iThenticate.png";
import imagetwin from "../../assets/login.svg";
import AppBreadcrumb from "../../components/AppBreadcrumb";

export default function ScanHome() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="page-content">
      <Flex justify="center" className="mg-w-100">
        <Space
          direction="vertical"
          style={{ width: "1240px", marginTop: "10px", paddingBottom: "20px" }}
        >
          <AppBreadcrumb />
          <Row gutter={[16, 16]}>
            {/* 论文查重 */}
            <Col span={12} style={{ display: "flex" }}>
              <Card
                hoverable
                style={{ width: "100%", padding: "20px" }}
                onClick={() => {
                  navigate("/personal/scan/paper");
                }}
              >
                <div className="dom-img">
                  <img
                    alt="iThenticate"
                    style={{ width: 260 }}
                    src={iThenticate}
                  />
                </div>
                <p style={{ fontSize: "30px" }}>{t("iThenticate_home")}</p>
                <Flex justify="center">
                  <Button type="primary" size="large">
                    {t("thesis")}
                  </Button>
                </Flex>
              </Card>
            </Col>

            {/* 图片查重 */}
            <Col span={12} style={{ display: "flex" }}>
              <Card
                hoverable
                style={{ width: "100%", padding: "20px" }}
                onClick={() => {
                  navigate("/personal/scan/image");
                }}
              >
                <div className="dom-img">
                  <img alt="imagetwin" style={{ width: 260 }} src={imagetwin} />
                </div>
                <p style={{ fontSize: "30px" }}>{t("imagetwin_sangerbox")}</p>
                <Flex justify="center">
                  <Button type="primary" size="large">
                    {t("img")}
                  </Button>
                </Flex>
              </Card>
            </Col>
          </Row>
        </Space>
      </Flex>
    </div>
  );
}
