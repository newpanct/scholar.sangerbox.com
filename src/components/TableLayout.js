import {
  Input,
  Space,
  Table,
  Tag,
  Button,
  Flex,
  message,
  Image,
  Modal,
} from "antd";
import {
  DeleteOutlined,
  RedoOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import viewImg from "../assets/history.png";
const generateTitles = (count) => {
  const titles = [];
  for (let i = 1; i <= count; i++) {
    titles.push(`图片${i}`);
  }
  return titles.join(",") + ",";
};
function getRandomDate(startYear = 2020, endYear = new Date().getFullYear()) {
  const start = new Date(startYear, 0, 1);
  const end = new Date(endYear, 11, 31);
  const randomTime = start.getTime() + Math.random() * (end.getTime() - start.getTime());
  const randomDate = new Date(randomTime);
  return `${randomDate.getFullYear()}-${randomDate.getMonth() + 1}-${randomDate.getDate()}`;
}
export default function TableLayout({ props }) {
  const { t } = useTranslation();
  const [searchTitle, setSearchTitle] = useState("");
  const [data, setData] = useState([]);
  useEffect(() => {
    if (props === "img") {
      setData(
        Array.from({ length: 21 }, (_, index) => ({
          nid: String(index + 1),
          key: String(index + 1),
          title: generateTitles(index + 1),
          time: getRandomDate(2000,2010),
        }))
      );
    } else if (props === "txt") {
      setData(
        Array.from({ length: 30 }, (_, index) => ({
          nid: String(index + 1),
          key: String(index + 1),
          title: `标题${index + 1}`,
          time: getRandomDate(2011,2025),
          result: `这是论文${index + 1}的详细结果内容...`,
        }))
      );
    }
  }, [props]);
  const filteredData = data.filter((item) => {
    const titleMatch =
      item.title.includes(searchTitle) || item.time.includes(searchTitle);
    return titleMatch;
  });
  const columns = [
    {
      title: t("personal.serial_number"),
      dataIndex: "nid",
      key: "nid",
      align: "center",
    },
    {
      title: t("personal.title"),
      dataIndex: "title",
      key: "title",
      align: "center",
      ellipsis: true,
      render: (text) => {
        const titleList = text.slice(0, -1).split(",");
        return (
          <>
            {titleList.map((title, index) => (
              <Tag
                key={index}
                onClick={() => handleTitleClick(titleList)}
              >
                {title}
              </Tag>
            ))}
          </>
        );
      },
    },
    {
      title: t("personal.date"),
      dataIndex: "time",
      key: "time",
      align: "center",
      sorter: (a, b) => new Date(a.time) - new Date(b.time),
      sortDirections: ["ascend", "descend"],
    },
    {
      title: t("personal.operation"),
      key: "tags",
      dataIndex: "tags",
      align: "center",
      render: (_, record) => (
        <>
          {props === "txt" ? (
            <>
              <Tag
                color="rgb(66,133,244)"
                onClick={() => handleViewResult(record)}
              >
                <a>{t("personal.view_result")}</a>
              </Tag>
              <Tag onClick={() => message.success("待实现")}>
                <a>{t("personal.other")}</a>
              </Tag>
            </>
          ) : props === "img" ? (
            <>
              <Tag
                color="rgb(255,107,0)"
                style={{ marginBottom: "6px" }}
                onClick={() => message.success("待实现iw报告")}
              >
                <a>{t("personal.iw_report")}</a>
              </Tag>
              <Tag
                color="rgb(66,133,244)"
                onClick={() => message.success("待实现桑格查重报告")}
              >
                <a>{t("personal.sanger_check_report")}</a>
              </Tag>
            </>
          ) : (
            ""
          )}
        </>
      ),
    },
    {
      title: t("personal.delete"),
      key: "is_dle",
      dataIndex: "is_dle",
      align: "center",
      render: (_, record) => (
        <Button type="link" danger>
          <DeleteOutlined onClick={() => handleDel(record)} />
        </Button>
      ),
    },
  ];
  const handleTitleClick = (titles) => {
    Modal.confirm({
      title: "标题详情",
      width: 500,
      icon: null,
      closable: true,
      maskClosable: true,
      content: (
        <>
          <Flex justify="space-evenly" wrap>
            {titles.map((title, index) => (
              <Tag key={index} style={{ margin: "2px", cursor: "pointer" }}>
                {title}
              </Tag>
            ))}
          </Flex>
        </>
      ),
      footer: null,
    });
  };
  const handleDel = (record) => {
    Modal.confirm({
      title: "确定删除",
      icon: null,
      closable: true,
      maskClosable: true,
      content: `删除${record.title}之后数据不可恢复`,
      okText: t("login.confirm"),
      cancelText: t("login.cancel"),
      footer: (_, { OkBtn, CancelBtn }) => (
        <Flex justify="space-evenly">
          <CancelBtn />
          <OkBtn />
        </Flex>
      ),
      onOk: () => {
        const newData = data.filter((item) => item.key !== record.key);
        setData(newData);
        message.success(`删除成功${record.title}`);
      },
      onCancel: () => {
        message.warning("取消删除");
      },
    });
  };
  const handleViewResult = (record) => {
    Modal.confirm({
      title: t("personal.paper_result_detail") + record.title,
      icon: null,
      closable: true,
      maskClosable: true,
      width: 800,
      content: (
        <>
          <p>{t("personal.temp_link_hint")}</p>
          <Image src={viewImg} alt="viewImg" />
        </>
      ),
      footer: null,
    });
  };
  return (
    <div className="page-content">
      <Space direction="vertical">
        <Input
          placeholder="搜索标题或者日期"
          variant="filled"
          size="large"
          addonBefore={
            <a>
              {searchTitle ? (
                <RedoOutlined onClick={() => setSearchTitle("")} />
              ) : (
                <SearchOutlined />
              )}
            </a>
          }
          value={searchTitle}
          onChange={(e) => setSearchTitle(e.target.value)}
        />
        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="key"
          showSorterTooltip={{ target: "sorter-icon" }}
          bordered
          pagination={{
            pageSize: 8,
            defaultCurrent: 1,
          }}
        />
      </Space>
    </div>
  );
}
