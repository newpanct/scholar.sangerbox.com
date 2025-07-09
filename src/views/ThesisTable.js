import { Input, Space, Table, Tag, Button, Modal,Image, message } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { useState } from "react";
import viewImg from "../assets/history.png";
import { useTranslation } from 'react-i18next';
export default function ThesisTable() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const [selectedResult, setSelectedResult] = useState("");
  const columns = [
    {
      title: t('personal.serial_number'),
      dataIndex: "nid",
      key: "nid",
      align: "center",
    },
    {
      title: t('personal.title'),
      dataIndex: "title",
      key: "title",
      align: "center",
      render: (text) => (
        <>
          <Tag>{text}</Tag>
        </>
      ),
    },
    {
      title: t('personal.date'),
      dataIndex: "time",
      key: "time",
      align: "center",
      sorter: (a, b) => new Date(a.time) - new Date(b.time),
      sortDirections: ['ascend', 'descend'], 
    },
    {
      title: t('personal.operation'),
      key: "tags",
      dataIndex: "tags",
      align: "center",
      render: (_, record) => (
        <>
          <Tag color="rgb(255,107,0)" onClick={() => handleViewResult(record)}>
            <a>{t('personal.view_result')}</a>
          </Tag>
          <Tag color="rgb(66,133,244)" onClick={() => message.success('待实现')}>
            <a>{t('personal.other')}</a>
          </Tag>
        </>
      ),
    },
    {
      title: t('personal.delete'),
      key: "is_dle",
      dataIndex: "is_dle",
      align: "center",
      render: (_, record) => (
        <Button type="link" style={{ color: "red" }}>
          <DeleteOutlined />
        </Button>
      ),
    },
  ];
  const data = Array.from({ length: 15 }, (_, index) => ({
    nid: String(index + 1), // 生成1-9的唯一key
    key: String(index + 1), // 生成1-9的唯一key
    title: `论文标题${index + 1}`,
    time: `2025-5-${index + 1}`,
    result: `这是论文${index + 1}的详细结果内容...`,
  }));
  const handleViewResult = (record) => {
    setVisible(true);
    setSelectedResult(record.result); // 存储当前选中的结果内容
  };
  return (
    <div className="page-content">
      <Space direction="vertical">
        <Input.Search placeholder={t('personal.search_paper_title')} variant="filled" />
        <Table
          columns={columns}
          dataSource={data}
          rowKey="key"
          showSorterTooltip={{ target: 'sorter-icon' }}
          bordered
          // loading 加载该表格
          pagination={{
            pageSize: 8, // 数值类型
            defaultCurrent: 1, // 可选：默认当前页
          }}
        />
      </Space>
      <Modal
        title={t('personal.paper_result_detail')}
        visible={visible}
        onOk={() => setVisible(false)}
        onCancel={() => setVisible(false)}
        width={800}
        // footer={null}
      >
        <p>{t('personal.temp_link_hint')}</p>
        <Image src={viewImg} alt="viewImg"/>
      </Modal>
    </div>
  );
}
