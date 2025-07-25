import React, { useState, useEffect } from'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate, Navigate } from'react-router-dom';
import './App.css';
import { message ,ConfigProvider,App } from 'antd';
import zhCN from 'antd/locale/zh_CN'; // antd 中文语言包
import enGB from 'antd/locale/en_GB'; // antd 英文语言包
import { useTranslation } from'react-i18next';
import { AuthProvider } from "./context/AuthContext";

import Header from './components/Header';
import PersonalHeader from './components/PersonalHeader';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import HomePage from './pages/Home';

import Check from './pages/product/Check';
import IThenticate from './pages/product/IThenticate';
import Imagetwin from './pages/product/Imagetwin';

import Personal from './pages/personal/Personal';
import History from './pages/personal/History';
import Scan from './pages/personal/Scan';
import Contact from './pages/Contact';
// solutions
import Publishers from './pages/solutions/Publishers';
import Institutions from './pages/solutions/Institutions';
import Researchers from './pages/solutions/Researchers';
// resources
import About from './pages/resources/About';
import Manual from './pages/resources/Manual';
// prining
import ImgPricing from './pages/pricing/ImgPricing';
import ThesisPricing from './pages/pricing/ThesisPricing';
import LoginModal from './views/Login';
// 404
import NotFound from './pages/NotFound';

const theme = {
  token: {
    colorPrimary: 'rgb(66,133,244)',
    colorSuccess: '#52c41a',
    colorWarning: '#faad14',
    colorError: '#ff4d4f',
    colorInfo: '#1677ff',
  },
};

// 受保护路由组件（优化后）
const PrivateRoute = ({ children , onLoginRequired}) => {
    const navigate = useNavigate();
    const userInfo = localStorage.getItem('userInfo');

    // 将副作用逻辑移到useEffect中
    useEffect(() => {
        if (!userInfo) {
            onLoginRequired(true);
            message.warning('未登录');
            // 延迟导航避免同步更新问题（可选优化）
            // setTimeout(() => navigate(`/`, { replace: true }), 0);
        }
    }, [navigate, userInfo]);

    // 仅当用户已登录时渲染子组件
    return userInfo ? children : null;
};

// 自定义路由信息hook（保持不变）
const useRouteInfo = () => {
    const location = useLocation();
    return { 
        isPersonalRoute: location.pathname.startsWith('/personal') 
    };
};

// 内部组件（保持主体结构，仅调整无关警告部分）
const AppContent = () => {
    const { t, i18n } = useTranslation();
    const [currentLng, setCurrentLng] = useState(i18n.language);
    const [antdLocale, setAntdLocale] = useState(zhCN); // 新增：antd 语言状态
    const { isPersonalRoute } = useRouteInfo();
    const [showLoginModal, setShowLoginModal] = useState(false); 

    useEffect(() => {
        const savedLanguage = localStorage.getItem('selectedLanguage') || 'zh';
        i18n.changeLanguage(savedLanguage);
        setCurrentLng(savedLanguage);
        setAntdLocale(savedLanguage === 'zh' ? zhCN : enGB); // 初始化 antd 语言
    }, [i18n]);

    useEffect(() => {
        setCurrentLng(i18n.language);
        setAntdLocale(i18n.language === 'zh' ? zhCN : enGB); // 动态更新 antd 语言
    }, [i18n.language]);

    const handleLanguageChange = (lng) => {
        i18n.changeLanguage(lng);
        localStorage.setItem('selectedLanguage', lng);
        message.success(`当前语言: ${lng}`);
    };

    return (
        <ConfigProvider
        // theme={theme} 
        locale={antdLocale}>
        <LoginModal
            visible={showLoginModal}
            setShow={setShowLoginModal}
            onCancel={() => setShowLoginModal(false)} // 关闭弹窗
          />
        <div className="App">
            {isPersonalRoute ? (
                <PersonalHeader 
                    currentLng={currentLng} 
                    handleLanguageChange={handleLanguageChange} 
                />
            ) : (
                <Header 
                    currentLng={currentLng} 
                    handleLanguageChange={handleLanguageChange} 
                />
            )}

            <main>
                <Routes>
                    <Route path="/" element={<HomePage />} />         
                    <Route path="/iThenticate" element={<IThenticate />} /> 
                    <Route path="/Imagetwin" element={<Imagetwin />} /> 
                    <Route path="/check" element={<Check />} /> 
                    <Route path="/publishers" element={<Publishers />} />
                    <Route path="/researchers" element={<Researchers />} />
                    <Route path="/institutions" element={<Institutions />} />
                    {/* <Route path="/about" element={<About />} />
                    <Route path="/manual" element={<Manual />} /> */}
                    <Route path="/pricing/img" element={<ImgPricing />} />
                    <Route path="/pricing/thesis" element={<ThesisPricing />} />
                    {/* <Route path="/contact" element={<Contact />} /> */}
                    <Route path="/personal/scan" element={<Scan />} />
                    {/* 要授权 */}
                    <Route path="/personal/history" element={<PrivateRoute onLoginRequired={setShowLoginModal}><History /></PrivateRoute>} />
                    <Route path="/personal" element={<PrivateRoute onLoginRequired={setShowLoginModal}><Personal /></PrivateRoute>} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>

            <Footer />
            <BackToTop />
        </div>

        </ConfigProvider>
    );
};

// 根组件保持不变
function AppDom() {
    return (
        <Router>
            <AuthProvider>
                <AppContent />
            </AuthProvider>
        </Router>
    );
}

export default AppDom;
