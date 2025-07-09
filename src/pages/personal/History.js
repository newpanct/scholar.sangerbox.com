import { Flex, Space,Tabs } from 'antd';
import {
  ReadOutlined,
  PictureOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import ThesisTable from "../../views/ThesisTable";
import ImgsTable from "../../views/ImgsTable";
import { useTranslation } from 'react-i18next';

export default function History() {
  const { t } = useTranslation();
    const tabs = [
      {
        key: "1",
        label: t('personal.paper_check_history'),
        children: (
          <>
            <div style={{ width: "1240px"}}>
              <ThesisTable/>
            </div>
          </>
        ),
        icon: <ReadOutlined />,
      },
      {
        key: "2",
        label: t('personal.image_check_history'),
        children: (
          <>
            <div style={{ width: "1240px"}}>
              <ImgsTable/>
            </div>
          </>
        ),
        icon: <PictureOutlined />,
      },
    ];
    return (
    <div className="page-content">
      <Flex justify='center' className='mg-w-100'>
        <Space direction='vertical'>
            <Tabs items={tabs} />
        </Space>
      </Flex>
    </div>
    );
}