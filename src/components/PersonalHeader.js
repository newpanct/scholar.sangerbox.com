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
import { Link, useNavigate,useLocation  } from "react-router-dom";
import { DownOutlined, GlobalOutlined,UserOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";
import LoginModal from "../views/Login";
import logo from "../assets/SangerboxLogo.png";
import authApi from "../api/auth";

const PersonalHeader = ({ currentLng, handleLanguageChange }) => {
  const [spinning, setSpinning] = useState(false);
  const [show, setShow] = useState();
  const { isLoggedIn,setIsLoggedIn } = useAuth(); // 获取全局登录状态
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;
  const handleLogout = async () => {
    try {
      setSpinning(true);
      const response = await authApi.loginout();
      if(response.code === 200){
        message.success(t('msg.logout_success'));
        navigate('/');
        setIsLoggedIn(false);
      }else{
        message.warning(response.msg || t('msg.error'));
      }
    } catch (error) {
      message.error(t('msg.error'));
      console.error(error);
    } finally{
      setSpinning(false);
    }
  }

  const langProps = {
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

  const personalProps = {
    arrow:true,
    placement:"bottom",
    className:"header-btn",
    menu:{
      items: [
        {
          key: "scan",
          label: t("submit"),
          align:"center",
          onClick: () => {navigate('/personal/scan')},
        },
        {
          key: "history",
          label: t("header.history"),
          onClick: () => {navigate('/personal/history')},
        },
        {
          key: "personal",
          label: t("header.personal"),
          onClick: () => {navigate('/personal')},
        },
        {
          key: "logout",
          label: t("header.logout"),
          align:"center",
          onClick: () => {handleLogout()},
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
            <a href="/" className="logo-link">
              {/* <img src={logo} alt="Imagetwin Logo" style={{ height: "44px" }} /> */}
              <h1 style={{color:""}}>桑格查重平台</h1>
            </a>
          </Col>

          {/* 导航菜单区域 */}
          <Col md={8}>
            <Space size="middle" style={{ marginLeft: "16px" }}>
              {/* 提交按钮 */}
                <Link to="/personal/scan"
                className={`${currentPath === '/personal/scan' ? 'mg-active' : 'mg-primary'}`}>{t('header.scan')}</Link>
              {/* 历史记录按钮 */}
                <Link to="/personal/history"
                className={`${currentPath === '/personal/history' ? 'mg-active' : 'mg-primary'}`}>{t('header.history')}</Link>
              {/* 个人中心按钮 */}
                <Link to="/personal"
                className={`${currentPath === '/personal' ? 'mg-active' : 'mg-primary'}`}>{t('header.personal')}</Link>
            </Space>
          </Col>

          {/* 操作按钮区域 */}
          <Col md={12}>
            <Space style={{display:"flex",justifyContent:"end"}}>
              <Dropdown {...langProps}>
                <Button type="text" icon={<GlobalOutlined />}>
                  {currentLng.toUpperCase()}
                </Button>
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

export default PersonalHeader;
