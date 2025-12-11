import { useState } from "react";
import {
  Space,
  Dropdown,
  Row,
  Col,
  Typography,
  message,
  Spin,
} from "antd";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  CaretDownOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import logo from "../assets/SangerboxLogo.png";
import LoginModal from "../components/LoginModal";
import newAuthApi from "../api/newAuth";
import { Flex } from "antd";

const Header = ({ currentLng, handleLanguageChange }) => {
  const [openMenu, setOpenMenu] = useState("");
  const [spinning, setSpinning] = useState(false);
  const [show, setShow] = useState(false);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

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
          onClick: () => navigate("/product/iThenticate"),
        },
        {
          key: "Imagetwin",
          label: t("header.product_imagetwin"),
          align: "center",
          style: { fontSize: "20px" },
          onClick: () => navigate("/product/imagetwin"),
        },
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
          onClick: () => navigate("/solutions/institutions"),
          style: { fontSize: "20px" },
        },
        {
          key: "publishers",
          align: "center",
          label: t("header.solution_publishers"),
          onClick: () => navigate("/solutions/publishers"),
          style: { fontSize: "20px" },
        },
        {
          key: "researchers",
          align: "center",
          label: t("header.solutions_researchers"),
          onClick: () => navigate("/solutions/researchers"),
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
          onClick: () => navigate("/pricing/paper"),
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
  const personalProps = {
    arrow: true,
    placement: "bottom",
    className: "header-btn",
    menu: {
      items: [
        {
          key: "personal",
          label: t("header.personal"),
          align: "center",
          style: { fontSize: "20px" },
          onClick: () => {
            navigate("/personal");
          },
        },
        {
          key: "logout",
          label: t("header.logout"),
          align: "center",
          style: { fontSize: "20px" },
          onClick: () => {
            handleLogout();
          },
        },
      ],
    },
  };
  const handleLogout = async () => {
    try {
      setSpinning(true);
      navigate("/");
      const response = await newAuthApi.logout();
      if (response.code === 200) {
        message.success(t("msg.logout_success"));
      } else {
        message.warning(response.msg || t("msg.error"));
      }
    } catch (error) {
      console.error(error);
      message.error(t("msg.error"));
    } finally {
      setSpinning(false);
    }
  };

  return (
    <>
      <header>
        <div className="header">
          <Row style={{ width: "100%" }} type="flex" align="middle">
            {/* Logo区域 */}
            <Col md={4}>
              {/* 响应式列宽 */}
              <a href="/" className="logo-link" alt="logo">
                <img
                  src={logo}
                  alt="sangerbox Logo"
                  style={{ height: "44px" }}
                />
                {/* <h1>桑格查重平台</h1> */}
              </a>
            </Col>

            {/* 导航菜单区域 */}
            <Col md={12}>
              <Flex gap={20} style={{ paddingLeft: "20px" }}>
                <Dropdown
                  {...productProps}
                  open={openMenu === "product"}
                  onOpenChange={(flag) => setOpenMenu(flag ? "product" : "")}
                >
                  <Typography.Link
                    className={`nav-link ${
                      openMenu === "product" ? "active" : ""
                    }`}
                  >
                    {t("header.product")}
                    <CaretDownOutlined />
                  </Typography.Link>
                </Dropdown>
                <Dropdown
                  {...solutionsProps}
                  open={openMenu === "solutions"}
                  onOpenChange={(flag) => setOpenMenu(flag ? "solutions" : "")}
                >
                  <Typography.Link
                    className={`nav-link ${
                      openMenu === "solutions" ? "active" : ""
                    }`}
                  >
                    {t("header.solutions")}
                    <CaretDownOutlined />
                  </Typography.Link>
                </Dropdown>
                <Dropdown
                  {...pricingProps}
                  open={openMenu === "pricing"}
                  onOpenChange={(flag) => setOpenMenu(flag ? "pricing" : "")}
                >
                  <Typography.Link
                    className={`nav-link ${
                      openMenu === "pricing" ? "active" : ""
                    }`}
                  >
                    {t("header.pricing")}
                    <CaretDownOutlined />
                  </Typography.Link>
                </Dropdown>
              </Flex>
            </Col>

            {/* 操作按钮区域 */}
            <Col md={8}>
              <Space
                size="large"
                style={{ width: "100%", justifyContent: "end" }}
              >
                {!localStorage.getItem("auth") ? (
                  <>
                    <Link
                      to="/records"
                      style={{ fontSize: "20px" }}
                      className={`${
                        currentPath.startsWith("/records")
                          ? "mg-active"
                          : "mg-primary"
                      }`}
                    >
                      {t("header.history")}
                    </Link>
                  </>
                ) : (
                  <>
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
                  </>
                )}
                <span
                  style={{ fontSize: "20px", cursor: "pointer" }}
                  onClick={() => {
                    const newLang = currentLng === "zh" ? "en" : "zh";
                    handleLanguageChange(newLang);
                  }}
                >
                  {currentLng === "zh" ? "English" : "中文"}
                </span>

                {!localStorage.getItem("auth") ? (
                  <span
                    style={{ fontSize: "20px", cursor: "pointer" }}
                    onClick={() => setShow(true)}
                  >
                    {t("header.sign_in")}
                  </span>
                ) : (
                  <Dropdown {...personalProps}>
                    <Link type="text" style={{ fontSize: "20px" }}>
                      <UserOutlined />
                    </Link>
                  </Dropdown>
                )}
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

export default Header;
