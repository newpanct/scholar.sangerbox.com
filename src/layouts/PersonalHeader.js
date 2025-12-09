import { useState } from "react";
import {
  Button,
  Space,
  Dropdown,
  Row,
  Col,
  Typography,
  Modal,
  Spin,
  message,
} from "antd";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { DownOutlined, CaretDownOutlined,GlobalOutlined,CaretUpOutlined, UserOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import LoginModal from "../components/LoginModal";
import newAuthApi from "../api/newAuth";

const PersonalHeader = ({ currentLng, handleLanguageChange }) => {
  const [spinning, setSpinning] = useState(false);
  const [show, setShow] = useState();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const handleLogout = async () => {
    try {
      setSpinning(true);
      const response = await newAuthApi.logout();
      if (response.code === 200) {
        navigate("/");
        message.success(t("msg.logout_success"));
      } else {
        message.warning(response.msg || t("msg.error"));
      }
    } catch (error) {
      message.error(t("msg.error"));
      console.error(error);
    } finally {
      setSpinning(false);
    }
  };
  const productProps = {
    placement: "bottom",
    arrow: { pointAtCenter: true },
    menu: {
      items: [
        {
          key: "iThenticate",
          label: t("header.product_iThenticate"),
          align: "center",
          style: { fontSize: "20px" },
          onClick: () => navigate("/iThenticate"),
        },
        {
          key: "Imagetwin",
          label: t("header.product_imagetwin"),
          align: "center",
          style: { fontSize: "20px" },
          onClick: () => navigate("/imagetwin"),
        },
        // {
        //   key: "ai_img_detection",
        //   align: "center",
        //   label: t("header.product_sanger"),
        //   onClick: () => navigate("/check"),
        // },
      ],
    },
  };
  const solutionsProps = {
    placement: "bottom",
    arrow: { pointAtCenter: true },
    menu: {
      items: [
        {
          key: "institutions",
          label: t("header.solutions_institutions"),
          align: "center",
          onClick: () => navigate("/institutions"),
          style: { fontSize: "20px" },
        },
        {
          key: "publishers",
          align: "center",
          label: t("header.solution_publishers"),
          onClick: () => navigate("/publishers"),
          style: { fontSize: "20px" },
        },
        {
          key: "researchers",
          align: "center",
          label: t("header.solutions_researchers"),
          onClick: () => navigate("/researchers"),
          style: { fontSize: "20px" },
        },
      ],
    },
  };
  const pricingProps = {
    placement: "bottom",
    arrow: { pointAtCenter: true },
    menu: {
      items: [
        {
          key: "manual",
          align: "center",
          label: t("thesis"),
          onClick: () => navigate("/pricing/thesis"),
          style: { fontSize: "20px" },
        },
        {
          key: "about",
          label: t("img"),
          align: "center",
          onClick: () => navigate("/pricing/img"),
          style: { fontSize: "20px" },
        },
      ],
    },
  };

  const langProps = {
    arrow: true,
    placement: "bottom",
    className: "header-btn",
    menu: {
      items: [
        {
          key: "en",
          label: "English",
          align: "center",
          style: { fontSize: "20px" },
          onClick: () => handleLanguageChange("en"),
        },
        {
          key: "zh",
          label: "中文",
          align: "center",
          style: { fontSize: "20px" },
          onClick: () => handleLanguageChange("zh"),
        },
      ],
    },
  };

  const personalProps = {
    arrow: true,
    placement: "bottom",
    className: "header-btn",
    menu: {
      items: [
        {
          key: "personal",
          label: t("header.back_home"),
          align: "center",
          style: { fontSize: "20px" },
          onClick: () => navigate("/"),
        },
        {
          key: "logout",
          label: t("header.logout"),
          align: "center",
          style: { fontSize: "20px" },
          onClick: handleLogout,
        },
      ],
    },
  };

  return (
    <>
      <header>
        <div className="header">
          <Row style={{ width: "100%" }} type="flex" align="middle">
            {/* Logo区域 */}
            <Col md={4}>
              <Link to="/" className="logo-link">
                <h1>桑格查重平台</h1>
              </Link>
            </Col>

            {/* 导航菜单区域 */}
            <Col md={18}>
              <Space size="middle">
                <>
                  <Dropdown {...productProps}>
                    <Typography.Link className="nav-link">
                      {t("header.product")}
                      <CaretDownOutlined />
                    </Typography.Link>
                  </Dropdown>
                </>
                <>
                  <Dropdown {...solutionsProps}>
                    <Typography.Link className="nav-link">
                      {t("header.solutions")}
                      <CaretDownOutlined />
                    </Typography.Link>
                  </Dropdown>
                </>
                <>
                  <Dropdown {...pricingProps}>
                    <Typography.Link className="nav-link">
                      {t("header.pricing")}
                      <CaretDownOutlined />
                    </Typography.Link>
                  </Dropdown>
                </>
                <Link
                  to="/personal"
                  style={{ fontSize: "20px" }}
                  className={`${
                    currentPath.startsWith("/personal")
                      ? "mg-active"
                      : "mg-primary"
                  }`}
                >
                  {t("header.personal")}
                </Link>
              </Space>
            </Col>

            {/* 右侧语言 & 登录 */}
            <Col md={2}>
              <Space
                size="large"
                style={{ width: "100%", justifyContent: "end" }}
              >
                {/* 语言切换 Dropdown，不再包 Link */}
                <Dropdown {...langProps}>
                  <span
                    className="nav-link"
                    style={{ fontSize: "20px", cursor: "pointer" }}
                  >
                    <GlobalOutlined />
                  </span>
                </Dropdown>

                {/* 登录 / 用户菜单 */}
                  <span
                    className="header-btn"
                    style={{ fontSize: "20px", cursor: "pointer" }}
                    onClick={() => setShow(true)}
                  >
                    {t("header.sign_in")}
                  </span>
                  <Dropdown {...personalProps}>
                    <span style={{ fontSize: "20px", cursor: "pointer" }}>
                      <UserOutlined />
                    </span>
                  </Dropdown>
              </Space>
            </Col>
          </Row>
        </div>
      </header>

      <LoginModal
        show={show}
        setShow={setShow}
        onCancel={() => setShow(false)}
      />
      <Spin spinning={spinning} fullscreen />
    </>
  );
};

export default PersonalHeader;
