import { Flex, Space,Tabs } from 'antd';
import {
  ReadOutlined,
  PictureOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import TableLayout from '../../components/TableLayout';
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
              <TableLayout props="txt"/>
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
              <TableLayout props="img"/>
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