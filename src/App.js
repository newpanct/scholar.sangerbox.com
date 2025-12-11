import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "./App.css";
import { message, ConfigProvider } from "antd";
import zhCN from "antd/locale/zh_CN";
import enGB from "antd/locale/en_GB";
import { useTranslation } from "react-i18next";
import { AuthProvider } from "./context/AuthContext";

// layouts
import Header from "./layouts/Header";
import Footer from "./layouts/Footer";
import BackToTop from "./layouts/BackToTop";

// pages
import HomePage from "./pages/Home";
import IThenticate from "./pages/product/IThenticate";
import Imagetwin from "./pages/product/Imagetwin";
import Personal from "./pages/personal/Personal";
import History from "./components/History";
import Contact from "./pages/Contact";
import Publishers from "./pages/solutions/Publishers";
import Institutions from "./pages/solutions/Institutions";
import Researchers from "./pages/solutions/Researchers";
import ImgPricing from "./pages/pricing/ImgPricing";
import ThesisPricing from "./pages/pricing/ThesisPricing";
import LoginModal from "./components/LoginModal";
import ScanHome from "./pages/personal/ScanHome";
import ImageScan from "./pages/personal/ImageScan";
import PaperScan from "./pages/personal/PaperScan";
import ImageHistory from "./pages/personal/ImageHistory";
import PaperHistory from "./pages/personal/PaperHistory";
import RecordsPage from "./pages/RecordsPage";
import NotFound from "./pages/NotFound";

// 受保护路由
const PrivateRoute = ({ children, onLoginRequired }) => {
  const auth = localStorage.getItem("auth");

  if (!auth) {
    onLoginRequired(true);
    message.warning("未登录，请先登录！");
    return <Navigate to="/" replace />;
  }
  return children;
};


const AppContent = () => {
  const { i18n } = useTranslation();
  const [showLoginModal, setShowLoginModal] = useState(false);

  const languageMap = { zh: zhCN, en: enGB };
  const currentLng = i18n.language || "zh";

  useEffect(() => {
    const saved = localStorage.getItem("i18nextLng") || "zh";
    i18n.changeLanguage(saved);
  }, [i18n]);

  const handleLanguageChange = (lng) => {
    i18n.changeLanguage(lng).then(() => {
      localStorage.setItem("i18nextLng", lng);
      message.success(`${i18n.t("msg.Current_language")} ${lng === "zh" ? "中文" : "English"}`);
    });
  };

  return (
    <ConfigProvider locale={languageMap[currentLng]}>
      <LoginModal
        visible={showLoginModal}
        setShow={setShowLoginModal}
        onCancel={() => setShowLoginModal(false)}
      />

      <div className="App">
        <Header currentLng={currentLng} handleLanguageChange={handleLanguageChange} />

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />

            {/* Products */}
            <Route path="/product/iThenticate" element={<IThenticate />} />
            <Route path="/product/Imagetwin" element={<Imagetwin />} />

            {/* Solutions */}
            <Route path="/solutions/publishers" element={<Publishers />} />
            <Route path="/solutions/researchers" element={<Researchers />} />
            <Route path="/solutions/institutions" element={<Institutions />} />

            {/* Pricing */}
            <Route path="/pricing/img" element={<ImgPricing />} />
            <Route path="/pricing/paper" element={<ThesisPricing />} />

            {/* Other pages */}
            <Route path="/records" element={<RecordsPage />} />
            <Route path="/contact" element={<Contact />} />

            {/* Scan (无需登录版本） */}
            <Route path="/paper" element={<PaperScan />} />
            <Route path="/image" element={<ImageScan />} />

            {/* Personal Protected Routes */}
            {[
              { path: "/personal", element: <Personal /> },
              { path: "/personal/history", element: <History /> },
              { path: "/personal/scan", element: <ScanHome /> },
              { path: "/personal/scan/paper", element: <PaperScan /> },
              { path: "/personal/scan/image", element: <ImageScan /> },
              { path: "/personal/history/paper", element: <PaperHistory /> },
              { path: "/personal/history/image", element: <ImageHistory /> },
            ].map(({ path, element }) => (
              <Route
                key={path}
                path={path}
                element={
                  <PrivateRoute onLoginRequired={setShowLoginModal}>
                    {element}
                  </PrivateRoute>
                }
              />
            ))}

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
        <BackToTop />
      </div>
    </ConfigProvider>
  );
};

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
