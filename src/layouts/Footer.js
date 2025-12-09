import { Typography, Row, Col, Space } from "antd";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import logo from "../assets/SangerboxLogo.png";
import {
  YoutubeOutlined,
  LinkedinOutlined,
  XOutlined,
} from "@ant-design/icons";
const { Paragraph } = Typography;

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer>
      <div className="footer">
        <Row>
          <Col md={4} style={{
            display:"flex",
            justifyContent:"center",
            alignItems:"center"
          }}>
            <a href="/">
              <img src={logo} alt="Imagetwin Logo" style={{ height: "44px" }} />
              {/* <h1>桑格查重平台</h1> */}
            </a>
          </Col>
          <Col md={20}>
            <Row>
              <Col md={6}>
                <Space direction="vertical">
                  <div>{t("header.product")}</div>
                  <Link className="footer-link" to={"/product/iThenticate"}>
                    {t("header.product_iThenticate")}
                  </Link>
                  <Link className="footer-link" to={"/product/imagetwin"}>
                    {t("header.product_imagetwin")}
                  </Link>
                  {/* <Link className="footer-link" to={"/check"}>
                    {t("header.product_sanger")}
                  </Link> */}
                  <Link className="footer-link" to={"/pricing/thesis"}>
                    {t("header.pricing")}
                  </Link>
                </Space>
              </Col>
              <Col md={6}>
                <Space direction="vertical">
                  <div>{t("header.solutions")}</div>
                  <Link className="footer-link" to={"/solutions/institutions"}>
                    {t("header.solutions_institutions")}
                  </Link>
                  <Link className="footer-link" to={"/solutions/publishers"}>
                    {t("header.solution_publishers")}
                  </Link>
                  <Link className="footer-link" to={"/solutions/researchers"}>
                    {t("header.solutions_researchers")}
                  </Link>
                </Space>
              </Col>
              <Col md={6}>
                <Space direction="vertical">
                  <div>{t("header.resources")}</div>
                  {/* <Link className="footer-link" to={"/about"}>
                    {t("header.about")}
                  </Link> */}
                  <Link className="footer-link" to={`${
                    localStorage.getItem("auth")?"/personal/history":"records"
                  }`}>
                    {t("header.history")}
                  </Link>
                </Space>
              </Col>
              <Col md={6}>
                <Space direction="vertical">
                  <div>{t("header.company")}</div>
                  <Link className="footer-link" to={"/contact"}>
                    {t("header.contact")}
                  </Link>
                  {/* <Link className="footer-link" to={"/"}>
                    {t("header.address")}
                  </Link>
                  <Link className="footer-link" to={"/"}>
                    {t("header.other")}
                  </Link> */}
                </Space>
              </Col>
            </Row>
          </Col>
        </Row>
        <Space align="center" style={{marginTop:"10px"}}>
          <Space style={{ fontSize: "12px", display: 'flex', alignItems: 'center' }}>
          版权所有：Copyright © 2017 - 2021 杭州慕谷科技有限公司 <a href="https://beian.miit.gov.cn/" target="_blank">SangerBox研发部浙ICP备18023291号</a>
          </Space>
        </Space>
      </div>
    </footer>
  );
};

export default Footer;
