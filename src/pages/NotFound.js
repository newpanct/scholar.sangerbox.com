import React from'react';
import { Button, Result } from 'antd';
import { useNavigate } from'react-router-dom';
import { SmileOutlined } from '@ant-design/icons';
import { useTranslation } from "react-i18next";

const NotFound = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  return (
    <div className="not-found-container">
      <Result
        status="404"
        title="404"
        subTitle={t("header.not_found")}
        extra={
          <Button 
            type="primary" 
            onClick={() => navigate('/')}
            size="large"
            className="back-home-btn"
          >
            {t("header.back_home")}
          </Button>
        }
      />
    </div>
  );
};

export default NotFound;    