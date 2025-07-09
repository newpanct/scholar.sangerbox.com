import { Input, Space, Table, Tag, Button, message, Modal } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { useState } from "react";
import { useTranslation } from 'react-i18next';

export default function ImgsTable() {
  const { t } = useTranslation();
  // 弹窗状态
  const [visible, setVisible] = useState(false);
  // 存储当前选中的标题列表
  const [selectedTitles, setSelectedTitles] = useState([]);

  // 处理标题点击事件
  const handleTitleClick = (titles) => {
    console.log('value',titles);
    setSelectedTitles(titles);
    setVisible(true);
  };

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
      ellipsis: true,
      render: (text) => {
        // 处理标题数据（去除末尾逗号并分割）
        const titleList = text.slice(0, -1).split(",");
        return (
          <>
            {titleList.map((title, index) => (
              <Tag
                key={index}
                style={{ margin: "2px", cursor: "pointer" }}
                onClick={() => handleTitleClick(titleList)} // 点击时传递完整标题列表
              >
                {title}
              </Tag>
            ))}
          </>
        );
      },
    },
    {
      title: t('personal.date'),
      dataIndex: "time",
      key: "time",
      align: "center",
      sorter: (a, b) => new Date(a.time) - new Date(b.time),
      sortDirections: ["ascend", "descend"],
    },
    {
      title: t('personal.operation'),
      key: "tags",
      dataIndex: "tags",
      align: "center",
      render: (_, record) => (
        <>
          <Tag color="rgb(255,107,0)"
          style={{marginBottom:"6px"}}
          onClick={() => message.success("待实现iw报告")}>
            <a>{t('personal.iw_report')}</a>
          </Tag>
          <Tag
            color="rgb(66,133,244)"
            onClick={() => message.success("待实现桑格查重报告")}
          >
            <a>{t('personal.sanger_check_report')}</a>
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
          <DeleteOutlined
            onClick={() => {
              message.success("删除功能");
            }}
          />
        </Button>
      ),
    },
  ];

  const generateTitles = (count) => {
    count = count + 1;
    if (typeof count !== "number" || count < 1 || !Number.isInteger(count)) {
      throw new Error("count 必须为正整数");
    }

    const titles = [];
    for (let i = 1; i <= count; i++) {
      titles.push(`标题${i}`);
    }

    return titles.join(",") + ",";
  };

  const data = Array.from({ length: 21 }, (_, index) => ({
    nid: String(index + 1),
    key: String(index + 1),
    title: generateTitles(index),
    time: `2025-5-${index + 1}`,
  }));

  return (
    <div className="page-content">
      <Space direction="vertical">
        <Input.Search placeholder={t('personal.search_image_name')} variant="filled" />
        <Table
          columns={columns}
          dataSource={data}
          rowKey="key"
          showSorterTooltip={{ target: "sorter-icon" }}
          bordered
          pagination={{
            pageSize: 8,
            defaultCurrent: 1,
          }}
        />
      </Space>

      {/* 标题详情弹窗 */}
      <Modal
        title="标题详情"
        visible={visible}
        onOk={() => setVisible(false)}
        onCancel={() => setVisible(false)}
        width={500}
      >
        <div style={{ lineHeight: "1.8" }}>
          全部标题：
          <br />
          {selectedTitles.map((title, index) => (
            <Tag key={index} style={{ margin: "2px", cursor: "pointer" }}>
              {title}
            </Tag>
          ))}
        </div>
      </Modal>
    </div>
  );
}
