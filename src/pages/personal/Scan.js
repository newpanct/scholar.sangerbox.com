import React from "react";
import {
  ArrowLeftOutlined,
  ReadOutlined,
  PictureOutlined,
} from "@ant-design/icons";
import { message, Button, Collapse, Space, Image,Tabs, Flex, Card, Row, Col } from "antd";
import ImgsScan from "../../views/ImgsScan";
import ThesisScan from "../../views/ThesisScan";
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import iThenticate from '../../assets/home/iThenticate.png';
import imagetwin from "../../assets/login.svg";
import sangerbox from "../../assets/SangerboxLogo.png";
import step1 from "../../assets/iThenticate/step1.avif";
import step2 from "../../assets/iThenticate/step2.avif";
import step3 from "../../assets/iThenticate/step3.avif";
import step4 from "../../assets/iThenticate/step4.avif";
import step5 from "../../assets/iThenticate/step5.avif";
import "../../css/scan.css";
const { Meta } = Card;
export default function Scan() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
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
      children: <>
      <p>
        {t('personal.instruction_detail')}
      </p>
      <Space direction="vertical" size={30}>
        <Image src={step1}/>
        <Image src={step2}/>
        <Image src={step3}/>
        <Image src={step4}/>
        <Image src={step5}/>
      </Space>
      </>,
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
  const OperationsSlot = {
    left: <Button className="go-back" type="link"
    onClick={()=>setShowCards(true)}><ArrowLeftOutlined />{t("go_back")}</Button>,
  };
  // 处理Tab切换事件（更新state和URL）
  const handleTabChange = (newTabKey) => {
    setActiveTab(newTabKey);
    setSearchParams({ tab: newTabKey });
  };
  const tabs = [
    {
      key: "1",
      label: t('personal.paper_plagiarism_check'),
      children: <ThesisScan />,
      icon: <ReadOutlined />,
    },
    {
      key: "2",
      label: t('personal.image_plagiarism_check'),
      children: <ImgsScan />,
      icon: <PictureOutlined />,
    },
  ];
  return (
    <div className="page-content">
      <Flex justify="center" className="mg-w-100">
        <Space
          direction="vertical"
          style={{ width: "1240px", marginTop: "10px", paddingBottom: "20px" }}
        >
          
          {showCards && (
            <Row gutter={[16,16]}>
              <Col span={12} style={{ display: "flex" }}>
                <Card 
                  hoverable
                  style={{ width: "100%", flex: '1',padding:"20px" }}
                  onClick={() => handleCardClick('1')}
                >
                  <div className="dom-img">
                    <img alt="iThenticate" style={{ width: 260 }} src={iThenticate} />
                  </div>
                  <p style={{fontSize:"30px"}}>
                    {t('iThenticate_home')}
                  </p>
                  <Flex justify="center">
                    <Button type="primary" size="large">{t('thesis')}</Button>
                  </Flex>
                </Card>
              </Col>
              <Col span={12} style={{ display: "flex" }}>
                <Card 
                  hoverable
                  style={{ width: "100%", flex: "1",padding:"20px" }}
                  onClick={() => handleCardClick('2')}
                >
                  <div className="dom-img">
                    <img alt="iThenticate" style={{ width: 260 }} src={imagetwin} />
                    {/* <img alt="sangerbox" style={{ width: 260 }} src={sangerbox} /> */}
                  </div>
                  <p style={{fontSize:"30px"}}>
                    {t('imagetwin_sangerbox')}
                  </p>
                  <Flex justify="center">
                    <Button type="primary" size="large">{t('img')}</Button>
                  </Flex>
                </Card>
              </Col>
              {/* <Col span={12} style={{ display: "flex" }}>
                <Card 
                  hoverable
                  style={{ width: "100%", flex: "1",padding:"20px" }}
                >
                  <div className="dom-img">
                    {t("artificial")}
                  </div>
                  <p style={{fontSize:"30px"}}>
                    {t("code")}
                  </p>
                </Card>
              </Col> */}
            </Row>
          )}
          
          {!showCards && (
            <>
            <Tabs 
              items={tabs} 
              activeKey={activeTab} 
              onChange={handleTabChange} 
              tabBarExtraContent={OperationsSlot}
            />
            {activeTab === '1'? <>
              <Collapse style={{ fontSize: "16px" }} items={items} />
            </>:""}
          </>
          )}

        </Space>
      </Flex>
    </div>
  );
}  