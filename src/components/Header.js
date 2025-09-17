import { useState } from "react";
import {
  Button,
  Space,
  Dropdown,
  Row,
  Col,
  Typography,
  Modal,
  Form,
  Input,
  message,
  Spin
} from "antd";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  CaretDownOutlined,
  UserOutlined,
  GlobalOutlined,
  CaretUpOutlined,
} from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import logo from "../assets/SangerboxLogo.png";
import LoginModal from "../views/Login";
import { useAuth } from "../context/AuthContext";
import authApi from "../api/auth";

const Header = ({ currentLng, handleLanguageChange }) => {
  const [spinning, setSpinning] = useState(false);
  const [show, setShow] = useState(false);
  const { isLoggedIn ,setIsLoggedIn} = useAuth(); // 获取全局登录状态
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
          onClick: () => navigate("/iThenticate"),
        },
        {
          key: "Imagetwin",
          label: t("header.product_imagetwin"),
          align: "center",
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
        },
        {
          key: "publishers",
          align: "center",
          label: t("header.solution_publishers"),
          onClick: () => navigate("/publishers"),
        },
        {
          key: "researchers",
          align: "center",
          label: t("header.solutions_researchers"),
          onClick: () => navigate("/researchers"),
        },
      ],
    },
  };
  const resourcesProps = {
    placement: "bottom",
    arrow: { pointAtCenter: true },
    menu: {
      items: [
        {
          key: "about",
          label: t("header.about"),
          align: "center",
          onClick: () => navigate("/about"),
        },
        {
          key: "manual",
          align: "center",
          label: t("header.manual"),
          onClick: () => navigate("/manual"),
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
          label: t('thesis'),
          onClick: () => navigate("/pricing/thesis"),
        },
        {
          key: "about",
          label: t('img'),
          align: "center",
          onClick: () => navigate("/pricing/img"),
        },
      ],
    },
  };

  const handleLogout = async () => {
    try {
      setSpinning(true);
      const response = await authApi.loginout();
      if(response.code === 200){
        message.success(t("msg.logout_success"));
        navigate('/');
        setIsLoggedIn(false);
      }else{
        message.warning(response.msg || t('msg.error'));
      }
    } catch (error) {
      console.error(error);
      message.error(t('msg.error'));
    } finally{
      setSpinning(false);
    }
  };

  const personalProps = {
    arrow: true,
    placement: "bottom",
    className: "header-btn",
    menu: {
      items: [
        {
          key: "scan",
          label: t("submit"),
          align: "center",
          onClick: () => {
            navigate("/personal/scan");
          },
        },
        {
          key: "history",
          label: t("header.history"),
          onClick: () => {
            navigate("/personal/history");
          },
        },
        {
          key: "personal",
          label: t("header.personal"),
          onClick: () => {
            navigate("/personal");
          },
        },
        {
          key: "logout",
          label: t("header.logout"),
          align: "center",
          onClick: () => {
            handleLogout();
          },
        },
      ],
    },
  };

  const langProps  = {
    arrow:true,
    placement:"bottom",
    className:"header-btn",
    menu:{
      items: [
        {
          key: "en",
          label: "English",
          align: "center",
          onClick: () => handleLanguageChange("en"),
        },
        {
          key: "zh",
          label: "中文",
          align: "center",
          onClick: () => handleLanguageChange("zh"),
        },
      ],
    }
  }

  return (
    <>
      <header>
        <div className="header">
          <Row
            style={{ width: "100%" }}
            type="flex"
            justify="space-between"
            align="middle"
          >
            {/* Logo区域 */}
            <Col md={4}>
              {/* 响应式列宽 */}
              <a href="/" className="logo-link" alt="logo">
                {/* <img
                  src={logo}
                  alt="sangerbox Logo"
                  style={{ height: "44px" }}
                /> */}
                <h1>桑格查重平台</h1>
              </a>
            </Col>

            {/* 导航菜单区域 */}
            <Col md={8}>
              <Space size="middle" style={{ marginLeft: "16px" }}>
                <Dropdown {...productProps}>
                  <Typography.Link className="nav-link">
                    <Space>
                      {t("header.product")}
                      <CaretDownOutlined />
                    </Space>
                  </Typography.Link>
                </Dropdown>
                <Dropdown {...solutionsProps}>
                  <Typography.Link className="nav-link">
                    <Space>
                      {t("header.solutions")}
                      <CaretDownOutlined />
                    </Space>
                  </Typography.Link>
                </Dropdown>
                {/* <Dropdown {...resourcesProps}>
                  <Typography.Link className="nav-link">
                    <Space>
                      {t("header.resources")}
                      <CaretDownOutlined />
                    </Space>
                  </Typography.Link>
                </Dropdown> */}
              </Space>
            </Col>

            {/* 操作按钮区域 */}
            <Col md={12}>
              <Space
                size="large"
                style={{ display: "flex", justifyContent: "end" }}
              >
              <Dropdown {...pricingProps}>
                <Typography.Link className="nav-link">
                  <Space>
                      {t("header.pricing")}
                    <CaretDownOutlined />
                  </Space>
                </Typography.Link>
              </Dropdown>

                {/* <Link
                  className={`${
                    currentPath === "/contact" ? "mg-active" : "mg-primary"
                  }`}
                  to="/contact"
                >
                  {t("header.contact")}
                </Link> */}
                
                <Link
                  to="/personal/scan"
                >
                  {t("header.scan")}
                </Link>
                
                <Dropdown {...langProps}>
                  <Link type="text">
                    <Space>
                      <GlobalOutlined />
                      <span>{currentLng.toUpperCase()}</span>
                    </Space>
                  </Link>
                </Dropdown>

                {!isLoggedIn ? (
                  <Link
                    className="header-btn"
                    onClick={() => setShow(true)}
                  >
                    {t("header.sign_in")}
                  </Link>
                ) : (
                  <Dropdown {...personalProps}><UserOutlined /></Dropdown>
                )}
              </Space>
            </Col>
          </Row>
        </div>
      </header>
      <LoginModal
        visible={show}
        setShow={setShow}
        onCancel={() => setShow(false)}
      />
      <Spin spinning={spinning} fullscreen />
    </>
  );
};

export default Header;
