import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import HttpApi from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(HttpApi)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'zh', // 默认语言
    detection: {
      order: ['querystring', 'cookie'], // 检测语言的顺序
      cache: ['cookie'] 
    },
    interpolation: {
      escapeValue: false 
    },
    backend: {
      loadPath: '/locales/{{lng}}/translation.json' // 语言文件的加载路径
    }
  });

  const titleMap = {
    zh: "桑格学术诚信平台",
    en: "sangerbox scholar",
  };
  
  // 当语言变化时自动更新 title
  i18n.on("languageChanged", (lng) => {
    document.title = titleMap[lng] || "Sanger Platform";
  });
  
  // 初始化时立即设置一次 title（防止刷新不生效）
  document.title = titleMap[i18n.language] || "Sanger Platform";
  
export default i18n;