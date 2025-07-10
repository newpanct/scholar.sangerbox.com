import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ConfigProvider } from 'antd';
import 'antd/dist/reset.css';
import "./i18n";

const root = ReactDOM.createRoot(document.getElementById('root')); 
root.render(
    <ConfigProvider>
      <App />
    </ConfigProvider>
);