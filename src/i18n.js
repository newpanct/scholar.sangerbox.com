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
    // debug: true, // 开启调试模式，方便开发时查看信息
    detection: {
      order: ['querystring', 'cookie'], // 检测语言的顺序
      cache: ['cookie'] // 缓存语言设置
    },
    interpolation: {
      escapeValue: false // 不转义变量值
    },
    backend: {
      loadPath: '/locales/{{lng}}/translation.json' // 语言文件的加载路径
    }
  });

export default i18n;