import { useState, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import historyApi from "../api/history";
import {
  Input,
  Space,
  Table,
  Tag,
  Button,
  Flex,
  message,
  Modal,
  Typography,
  Tooltip,
} from "antd";
import {
  DeleteOutlined,
  VerticalAlignBottomOutlined,
  LinkOutlined,
  ReloadOutlined,
  MessageOutlined,
  QuestionCircleOutlined,
} from "@ant-design/icons";
import Feedback from "./Feedback";
import ViewResport from "./ViewResport";
export default function TableLayout({ props, autoLoad, refreshKey }) {
  const [spinning, setSpinning] = useState(false);
  const { t } = useTranslation();
  const [searchTitle, setSearchTitle] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [openView, setOpenView] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [feedbackRecord, setFeedbackRecord] = useState(null);
  const [pageNum, setPageNum] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [total, setTotal] = useState(0);

  // 获取分页数据
  const handleFindPageList = useCallback(
    async (pageNum, pageSize, keyword = searchTitle) => {
      try {
        setSpinning(true);

        const email =
          JSON.parse(localStorage.getItem("userInfo"))?.email ||
          JSON.parse(localStorage.getItem("tempInfo"))?.email ||
          "";

        if (!email) return;

        const obj = {
          pageNum,
          pageSize,
          title: keyword,
          email,
          type: props === "ith" ? 0 : null,
        };

        const auth = localStorage.getItem("auth");
        const tempToken = JSON.parse(
          localStorage.getItem("tempInfo")
        )?.tempToken;

        let result = null;

        if (auth) {
          result = await historyApi.findPageList(obj);
        } else if (tempToken) {
          result = await historyApi.findRecordsPageList(obj);
        }

        if (result?.code === 200) {
          setFilteredData(result.data.records);
          setTotal(result.data.total);
        } else {
          message.warning(result.message || t("msg.error"));
        }
      } catch (error) {
        console.error(error);
        message.error(t("msg.error"));
      } finally {
        setSpinning(false);
      }
    },
    [searchTitle, props, t]
  );

  useEffect(() => {
    if (autoLoad) {
      handleFindPageList(1, 10);
    }
  }, [autoLoad, handleFindPageList]);

  useEffect(() => {
    if (!autoLoad && refreshKey > 0) {
      handleFindPageList(1, 10);
    }
  }, [autoLoad, refreshKey, handleFindPageList]);

  // search搜索
  const handleSearch = () => {
    handleFindPageList(1, 10, searchTitle);
  };

  // 删除记录
  const handleDel = (record) => {
    Modal.confirm({
      title: t("table.confirm_del"),
      icon: null,
      closable: true,
      okType: "danger",
      maskClosable: true,
      content: t("table.del_tip"),
      okText: t("login.confirm"),
      cancelText: t("login.cancel"),
      footer: (_, { OkBtn, CancelBtn }) => (
        <Flex justify="space-evenly">
          <CancelBtn />
          <OkBtn className="del-btn" />
        </Flex>
      ),
      onOk: async () => {
        try {
          setSpinning(true);
          if (!localStorage.getItem("auth")) {
            message.info(t("msg.del_tip"));
            return;
          }
          const response = await historyApi.deleteById(record.id);
          if (response && response.code === 200) {
            const newData = filteredData.filter(
              (item) => item.id !== record.id
            );
            setFilteredData(newData);
            message.success(`${t("msg.del")} -- ${record.orderNo}`);
          } else {
            message.warning(response.message || t("msg.error"));
          }
        } catch (error) {
          console.error(error);
        } finally {
          setSpinning(false);
        }
      },
    });
  };

  //获取查看结果链接
  const getNewUrl = async (record) => {
    try {
      setSpinning(true);
      const response = await historyApi.getReportLink(record.id);

      if (response && response.code === 200 && response.data) {
        const newUrl = response.data.newUrl;

        if (!newUrl) {
          message.warning(t("msg.error"));
          return;
        }

        // 更新对应 id 的 resultUrl
        const newData = filteredData.map((item) =>
          item.id === record.id ? { ...item, resultUrl: newUrl } : item
        );

        setFilteredData(newData);

        message.success(t("table.get_link_success"));
      } else {
        message.warning(response.message || t("msg.error"));
      }
    } catch (error) {
      console.error(error);
      message.error(t("msg.error"));
    } finally {
      setSpinning(false);
    }
  };
  // 判断过期
  const isExpired = (expireTime) => {
    if (!expireTime) return true; // 没有时间也视为过期

    // expireTime 格式：2025-12-02 16:26:03
    const expire = new Date(expireTime.replace(/-/g, "/"));
    const now = new Date();

    return expire < now; // true = 已过期
  };

  // 数据表格列配置
  const allColumns = [
    {
      title: t("personal.title"),
      dataIndex: "title",
      key: "title",
      align: "center",
      ellipsis: true,
      render: (_, record) => <>{record.title}</>,
    },
    {
      title: t("table.fileType"),
      dataIndex: "type",
      key: "type",
      align: "center",
      ellipsis: true,
      render: (_, record) => {
        const typeMap = {
          0: { label: "DOCX" },
          1: { label: "PDF" },
          2: { label: `IMG: ${record.count}` },
        };

        return <Tag>{typeMap[record.type]?.label || "OTHER"}</Tag>;
      },
    },
    {
      title: t("table.create_time"),
      dataIndex: "type",
      key: "type",
      align: "center",
      ellipsis: true,
      render: (_, record) => <>{record.createTime}</>,
    },
    {
      title: t("table.order_number"),
      dataIndex: "orderNo",
      key: "orderNo",
      align: "center",
      ellipsis: true,
      render: (orderNo) => {
        return (
          <Typography.Paragraph copyable style={{ margin: "0" }}>
            {orderNo}
          </Typography.Paragraph>
        );
      },
    },
    {
      title: t("table.status"),
      dataIndex: "status",
      key: "status",
      align: "center",
      sortDirections: ["ascend", "descend"],
      render: (status) => {
        const statusMap = {
          1: { text: t("msg.paid"), color: "default" },
          2: { text: t("msg.success"), color: "success" },
          3: { text: t("msg.error"), color: "error" },
        };
        const { text, color } = statusMap[status] || {
          text: status,
          color: "default",
        };
        return <Tag color={color}>{text}</Tag>;
      },
    },
    {
      title: t("table.update_time"),
      dataIndex: "updateTime",
      key: "updateTime",
      align: "center",
      sortDirections: ["ascend", "descend"],
      render: (updateTime) => {
        return <>{updateTime}</>;
      },
    },
    {
      title: t("personal.operation"),
      key: "id",
      align: "center",
      render: (_, record) => {
        const isActive = record.status === 2;
        const disabledProps = { disabled: !isActive };

        // 点击“查看结果”按钮的包装函数（只在 ith 下生效）
        const handleViewResult = () => {
          if (!record.resultUrl) {
            message.warning(t("msg.need_get_link"));
            return;
          }
          if (isExpired(record.expireTime)) {
            message.warning(t("msg.need_get_link"));
            return;
          }
          window.open(record.resultUrl, "_blank");
        };

        return (
          <>
            {props === "ith" ? (
              <Space>
                {/* 查看结果 */}
                <Tooltip title={t("table.res")}>
                  <Button
                    size="small"
                    {...disabledProps}
                    icon={<LinkOutlined />}
                    onClick={handleViewResult}
                  />
                </Tooltip>

                {/* 获取新链接 （只有 status !== 2 才能点击） */}
                <Tooltip title={t("table.get_link")}>
                  <Button
                    size="small"
                    {...disabledProps}
                    icon={<ReloadOutlined />}
                    onClick={isActive ? () => getNewUrl(record) : undefined}
                  />
                </Tooltip>

                {/* 反馈按钮，永远可点击 */}
                <Tooltip title={t("feedback")}>
                  <Button
                    size="small"
                    onClick={() => {
                      setOpenModal(true);
                      setFeedbackRecord(record);
                    }}
                  >
                    <MessageOutlined />
                  </Button>
                </Tooltip>

                {/* 删除 */}
                <Tooltip title={t("personal.delete")}>
                  <Button size="small" danger onClick={() => handleDel(record)}>
                    <DeleteOutlined />
                  </Button>
                </Tooltip>

                <Tooltip title={t("how_view_report")}>
                  <Button size="small" onClick={() => setOpenView(true)}>
                    <QuestionCircleOutlined />
                  </Button>
                </Tooltip>
              </Space>
            ) : props === "iw" ? (
              <Space>
                {/* 查看结果 */}
                <Tooltip title={t("table.res")}>
                  <Button
                    size="small"
                    href={record.resultUrl || undefined}
                    target="_blank"
                    disabled={!record.resultUrl}
                    icon={<LinkOutlined />}
                  />
                </Tooltip>

                {/* 下载 */}
                <Tooltip title={t("download")}>
                  <Button
                    size="small"
                    href={record.localFileUrl || undefined}
                    target="_blank"
                    disabled={!record.localFileUrl}
                    icon={<VerticalAlignBottomOutlined />}
                  />
                </Tooltip>

                {/* 反馈 */}
                <Tooltip title={t("feedback")}>
                  <Button
                    size="small"
                    onClick={() => {
                      setOpenModal(true);
                      setFeedbackRecord(record);
                    }}
                  >
                    <MessageOutlined />
                  </Button>
                </Tooltip>

                {/* 删除 */}
                <Tooltip title={t("personal.delete")}>
                  <Button size="small" danger onClick={() => handleDel(record)}>
                    <DeleteOutlined />
                  </Button>
                </Tooltip>
              </Space>
            ) : null}
          </>
        );
      },
    },
  ];

  return (
    <div className="page-content">
      <Space direction="vertical">
        <Input.Search
          placeholder={t("table.search")}
          variant="filled"
          size="large"
          allowClear
          enterButton={false}
          value={searchTitle}
          onChange={(e) => setSearchTitle(e.target.value)}
          onSearch={(value) => handleSearch(value)}
        />
        <Table
          columns={allColumns}
          dataSource={filteredData}
          rowKey="id"
          loading={spinning}
          pagination={{
            current: pageNum,
            pageSize: pageSize,
            total: total,
            onChange: (page, size) => {
              setPageNum(page);
              setPageSize(size);
              handleFindPageList(page, size, searchTitle);
            },
          }}
          scroll={{ x: "max-content" }}
        />
      </Space>
      <Feedback
        open={openModal}
        onClose={() => setOpenModal(false)}
        record={feedbackRecord}
      />
      <ViewResport onClose={() => setOpenView(false)} open={openView} />
    </div>
  );
}
