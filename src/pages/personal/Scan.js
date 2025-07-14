import React from "react";
import {
  ArrowLeftOutlined,
  ReadOutlined,
  PictureOutlined,
} from "@ant-design/icons";
import { message, Button, Collapse, Space, Tabs, Flex, Card, Row, Col } from "antd";
import ImgsScan from "../../views/ImgsScan";
import ThesisScan from "../../views/ThesisScan";
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import iThenticate from '../../assets/home/iThenticate.png';
import imagetwin from "../../assets/login.svg";
import sangerbox from "../../assets/SangerboxLogo.png";
import "../../css/scan.css";

const { Meta } = Card;

export default function Scan() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || '1';
  const [activeTab, setActiveTab] = React.useState(initialTab);
  // 根据URL参数初始化showCards
  const [showCards, setShowCards] = React.useState(!searchParams.has('tab'));

  const handleCardClick = (tabKey) => {
    setActiveTab(tabKey);
    setShowCards(false);
  };

  // 折叠内容
  const items = [
    {
      key: "1",
      label: t('personal.instruction_title'),
      children: <p>{t('personal.instruction_detail')}</p>,
    },
  ];

  // 返回按钮处理函数
  const handleGoBack = () => {
    setShowCards(true);
    // 清除URL中的tab参数
    const params = new URLSearchParams([...searchParams.entries()]);
    params.delete('tab');
    window.history.replaceState({}, '', `?${params.toString()}`);
  };

  return (
    <div className="page-content">
      <Flex justify="center" className="mg-w-100">
        <Space
          direction="vertical"
          style={{ width: "1240px", marginTop: "10px", paddingBottom: "20px" }}
        >
          <Collapse style={{ fontSize: "16px" }} items={items} />
          
          {showCards && (
            <Row gutter={16}>
              <Col span={12} style={{ display: "flex" }}>
                <Card 
                  hoverable
                  style={{ width: "100%", flex: '1' }}
                  onClick={() => handleCardClick('1')}
                >
                  <div className="dom-img">
                    <img alt="iThenticate" style={{ width: 260 }} src={iThenticate} />
                  </div>
                  <p>
                    {t('iThenticate_home')}
                  </p>
                  <Flex justify="center">
                    <Button type="primary">{t('thesis')}</Button>
                  </Flex>
                </Card>
              </Col>
              <Col span={12} style={{ display: "flex" }}>
                <Card 
                  hoverable
                  style={{ width: "100%", flex: "1" }}
                  onClick={() => handleCardClick('2')}
                >
                  <div className="dom-img">
                    <img alt="iThenticate" style={{ width: 260 }} src={imagetwin} />
                    <img alt="iThenticate" style={{ width: 260 }} src={sangerbox} />
                  </div>
                  <p>
                    {t('imagetwin_sangerbox')}
                  </p>
                  <Flex justify="center">
                    <Button type="primary">{t('img')}</Button>
                  </Flex>
                </Card>
              </Col>
            </Row>
          )}
          
          {!showCards && (
            <>
              <Button 
                type="link" 
                icon={<ArrowLeftOutlined />}
                onClick={handleGoBack}
              > 
                {t('go_back')}
              </Button>
              {activeTab === '2' ? (
                <>
                <Card 
                  hoverable
                  style={{ width: "100%" ,flex:"1"}}
                >
                  <div className="dom-img">
                    <img alt="iThenticate" style={{ width: 260 }} src={imagetwin} />
                    <img alt="iThenticate" style={{ width: 260 }} src={sangerbox} />
                  </div>
                  <p>
                    {t('imagetwin_sangerbox')}
                  </p>
                </Card>
                  <ImgsScan/>
                </>
              ) : (
                <>
                <Card 
                  hoverable
                  style={{ width: "100%",flex:'1' }}
                >
                  <div className="dom-img">
                    <img alt="iThenticate" style={{ width: 260 }} src={iThenticate} />
                  </div>
                  <p>
                    {t('iThenticate_home')}
                  </p>
                </Card>
                <ThesisScan/>
                </>
              )}
            </>
          )}
        </Space>
      </Flex>
    </div>
  );
}  