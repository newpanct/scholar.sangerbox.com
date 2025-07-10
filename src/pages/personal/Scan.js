import React from "react";
import {
  ArrowLeftOutlined,
  ReadOutlined,
  PictureOutlined,
} from "@ant-design/icons";
import { message, Button, Collapse, Space, Tabs, Flex,Card,Row,Col  } from "antd";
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
  const [searchParams, setSearchParams] = useSearchParams();

  // 从URL中获取tab参数（默认值为"1"）
  const initialTab = searchParams.get('tab') || '1';
  // 使用state管理当前选中的Tab
  const [activeTab, setActiveTab] = React.useState(initialTab);
  // 控制卡片区域和标签页的显示状态
  const [showCards, setShowCards] = React.useState(true);

  // 处理Tab切换事件（更新state和URL）
  const handleTabChange = (newTabKey) => {
    setActiveTab(newTabKey);
    // 更新URL参数（例如切换到tab=2时，地址栏变为?tab=2）
    setSearchParams({ tab: newTabKey });
  };
  // 处理卡片点击事件，显示对应标签页并隐藏卡片区域
  const handleCardClick = (tabKey) => {
    setActiveTab(tabKey);
    setSearchParams({ tab: tabKey });
    setShowCards(false);
  };

  const OperationsSlot = {
    left: <Button className="go-back"
    onClick={()=>setShowCards(true)}><ArrowLeftOutlined />{t("go_back")}</Button>,
  };
  // 折叠内容
  const items = [
    {
      key: "1",
      label: t('personal.instruction_title'),
      children: <p>{t('personal.instruction_detail')}</p>,
    },
  ];
  // 显示标签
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
          style={{ width: "1240px", marginTop: "10px",paddingBottom:"20px" }}
        >
          <Collapse style={{fontSize:"16px"}} items={items} />
          { showCards && 
          <Row gutter={16}>
            <Col span={12} style={{display:"flex"}}>
              <Card 
                hoverable
                style={{ width: "100%",flex:'1' }}
                onClick={()=>handleCardClick('1')}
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
            <Col span={12} style={{display:"flex"}}>
              <Card 
                hoverable
                style={{ width: "100%" ,flex:"1"}}
                onClick={()=>handleCardClick('2')}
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
          }
          {!showCards && (
            <>
              <Tabs 
                items={tabs} 
                activeKey={activeTab} 
                onChange={handleTabChange} 
                tabBarExtraContent={OperationsSlot}
              />
            </>
          )}
        </Space>
      </Flex>
    </div>
  );
}
