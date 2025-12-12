import { Row, Col, Space } from "antd";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import logo from "../assets/SangerboxLogo.png";

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer>
      <div className="footer">
        <Row>
          <Col
            md={4}
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Link to={"/"}>
              <img src={logo} alt="Logo" style={{ height: "44px" }} />
            </Link>
          </Col>
          <Col md={20}>
            <Row>
              <Col md={6}>
                <Space direction="vertical">
                  <div style={{ fontSize: "20px" }}>{t("header.product")}</div>
                  <Link className="footer-link" to={"/product/crosscheck"}>
                    CrossCheck
                  </Link>
                  <Link className="footer-link" to={"/product/imagetwin"}>
                    imagetwin
                  </Link>
                  <Link className="footer-link" to={"/pricing/paper"}>
                    {t("header.pricing")}
                  </Link>
                </Space>
              </Col>
              <Col md={6}>
                <Space direction="vertical">
                  <div style={{ fontSize: "20px" }}>
                    {t("header.solutions")}
                  </div>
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
                  <div style={{ fontSize: "20px" }}>
                    {t("header.resources")}
                  </div>
                  <Link
                    className="footer-link"
                    to={`${
                      localStorage.getItem("auth")
                        ? "/personal/history"
                        : "records"
                    }`}
                  >
                    {t("header.history")}
                  </Link>
                </Space>
              </Col>
              <Col md={6}>
                <Space direction="vertical">
                  <div style={{ fontSize: "20px" }}>{t("header.company")}</div>
                  <Link className="footer-link" to={"/contact"}>
                    {t("header.contact")}
                  </Link>
                </Space>
              </Col>
            </Row>
          </Col>
        </Row>
        <Space align="center" style={{ marginTop: "10px" }}>
          <Space
            style={{ fontSize: "12px", display: "flex", alignItems: "center" }}
          >
            版权所有：Copyright © 2017 - 2021 杭州慕谷科技有限公司{" "}
            <a
              href="https://beian.miit.gov.cn/"
              target="_blank"
              rel="noreferrer"
            >
              SangerBox研发部浙ICP备18023291号
            </a>
          </Space>
        </Space>
      </div>
    </footer>
  );
};

export default Footer;
