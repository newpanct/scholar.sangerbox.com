import React from "react";
import {
  InboxOutlined,
  ReadOutlined,
  PictureOutlined,
} from "@ant-design/icons";
import { message, Button, Collapse, Space, Tabs, Flex, Form, Input } from "antd";
import ImgsScan from "../../views/ImgsScan";
import ThesisScan from "../../views/ThesisScan";
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';

export default function Scan() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();

  // 新增：从URL中获取tab参数（默认值为"1"）
  const initialTab = searchParams.get('tab') || '1';
  // 新增：使用state管理当前选中的Tab
  const [activeTab, setActiveTab] = React.useState(initialTab);

  // 新增：处理Tab切换事件（更新state和URL）
  const handleTabChange = (newTabKey) => {
    setActiveTab(newTabKey);
    // 更新URL参数（例如切换到tab=2时，地址栏变为?tab=2）
    setSearchParams({ tab: newTabKey });
  };

  const items = [
    {
      key: "1",
      label: t('personal.instruction_title'),
      children: <p>{t('personal.instruction_detail')}</p>,
    },
  ];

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
          style={{ width: "1240px", marginTop: "10px" }}
        >
          <Collapse style={{fontSize:"16px"}} items={items} />
          {/* 修改：添加activeKey和onChange属性 */}
          <Tabs 
            items={tabs} 
            activeKey={activeTab} 
            onChange={handleTabChange} 
          />
        </Space>
      </Flex>
    </div>
  );
}
