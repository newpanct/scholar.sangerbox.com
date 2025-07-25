import {
  Input,
  Space,
  Table,
  Tag,
  Button,
  Flex,
  message,
  Image,
  Descriptions,
  Alert,
  Modal,
  Spin,
  Typography ,
  Dropdown,
  Radio,
} from "antd";
import {
  DeleteOutlined,
  RedoOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import viewImg from "../assets/history.png";
import historyApi from "../api/history";
const { Paragraph } = Typography;
export default function TableLayout({ props }) {
  const [spinning, setSpinning] = useState(false);
  const { t } = useTranslation();
  const [searchTitle, setSearchTitle] = useState("");
  const [data, setData] = useState([]);
  const [dataIw, setDataIw] = useState([]);
  const [dataIth, setDataIth] = useState([]);
  const [loadingTaskId, setLoadingTaskId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);// 获取心链接的加载状态
  useEffect(()=>{
    init();
  },[])
  const filteredData = data.filter((item) => {
    const titleMatch =
      item.title.includes(searchTitle) || item.update_time.includes(searchTitle);
    return titleMatch;
  });
  const init = async () => {
    try {
      const email = JSON.parse(localStorage.getItem("userInfo")).email;
      const response = await historyApi.findCheckRecordsByemail(email);
      if(response && response.code === 200){
        const sortIth = response.data.ith
        .slice()
        .sort((a,b)=> new Date(b.update_time) - new Date(a.update_time));

        const sortIw = response.data.iw
        .slice()
        .sort((a,b)=> new Date(b.update_time) - new Date(a.update_time));

        setDataIth(sortIth);
        setDataIw(sortIw);
        if(props === "iw"){
          setData(sortIw);
        }else if (props === "ith"){
          setData(sortIth);
        }
      }else{
        message.warning(response.msg || t('msg.error'));
      }
    } catch (error) {
      console.error(error);
      message.error(t("msg.error"));
    }
  }
  const allColumns   = [
    {
      title: t("personal.title"),
      dataIndex: "title",
      key: "title",
      align: "center",
      ellipsis: true,
      render: (title) => {
        return (
          <>
            {title}
          </>
        );
      },
    },
    {
      title: t("table.file_name"),
      dataIndex: "file_names",
      key: "file_names",
      align: "center",
      ellipsis: true,
      render: (file_names) => {
        const newList = JSON.parse(file_names);
        return (
          <>
            {newList &&  newList.map((title, index) => (
              <Tag
                key={index}
                style={{ margin: "2px", cursor: "pointer" }}
                onClick={() => handleTitleClick(newList)} 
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
      dataIndex: "update_time",
      key: "update_time",
      align: "center",
      sorter: (a, b) => new Date(a.update_time) - new Date(b.update_time),
      sortDirections: ["ascend", "descend"],
    },
    {
      title: t("table.status"),
      dataIndex: "status",
      key: "status",
      align: "center",
      sortDirections: ["ascend", "descend"],
      render:(status) => (
        <>
          {status === "SUCCESS" ?
          <Tag color="success">{status}</Tag>:
          <Tag>{status}</Tag>
        }
        </>
      ),
    },
    {
      title: t("table.orderNo"),
      dataIndex: "order_no",
      key: "order_no",
      align: "center",
      sortDirections: ["ascend", "descend"],
      render:(order_no) => {
        return <Paragraph copyable style={{margin:"0"}}>{order_no}</Paragraph>
      },
    },
    {
      title: t("personal.operation"),
      key: "tags",
      dataIndex: "tags",
      align: "center",
      render: (_, record) => (
        <>
          {props === "ith" ? (
            <Space>
              <Button size="small"
                // disabled={!record.view_url || record.view_url.trim() === ''}
                >
                <a 
    href={record.view_url || 'javascript:;'} 
    target={record.view_url ? "_blank" : undefined}>{t("table.res")}</a>
              </Button>
              <Button size="small" 
              disabled={record.status === "SUCCESS"}
              onClick={() => handleViewResult(record)}
              >
                {t("table.get_link")}
              </Button>
              <Button onClick={()=>handleIthCheck(record)} size="small"
               disabled={record.status === "SUCCESS"}
                loading={loadingTaskId === record.task_id}>
                  <RedoOutlined/>
              </Button>
            <Button  size="small" danger onClick={() => handleDel(record)}>
                <DeleteOutlined/>
            </Button>
            </Space>

          ) : props === "iw" ? (
            <>
            <Space>
              <Button size="small" >
                <a 
                href={record.view_url || 'javascript:;'} 
                target={record.view_url ? "_blank" : undefined}>{t("table.res")}</a>
              </Button>
              <Button onClick={()=>handleIwCheck(record)} size="small"
               disabled={record.status === "SUBMITTED"}
                loading={loadingTaskId === record.task_id}><RedoOutlined/>
              </Button>
              <Button size="small" danger onClick={() => handleDel(record)}>
              <DeleteOutlined/>
              </Button>
            </Space>
            <Space>
            </Space>
            </>
          ) : ("")}
        </>
      ),
    },
  ];

  const columns = props === "ith" 
  ? allColumns.filter(col => col.key !== "file_names") 
  : allColumns;
  
  const handleTitleClick = (item) => {
    Modal.confirm({
      title: t("table.file_name"),
      icon: null,
      closable: true,
      footer:null,
      maskClosable: true,
      content:<> 
        {
          item.map((_,index) => (
            <Tag key={index} style={{margin:"2px"}}>{_}</Tag>
          ))
        }
      </>
    });
  }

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
          <CancelBtn/>
          <OkBtn className="del-btn"/>
        </Flex>
      ),
      onOk: async () => {
        try {
          setSpinning(true);
          const response = await historyApi.deleteByOrderNo(record.order_no);
          if(response && response.code === 200){
            const newData = data.filter((item) => item.order_no !== record.order_no);
            setData(newData);
            message.success(`${t("msg.del")} -- ${record.order_no}`);
          }else{
            message.warning(response.msg || t('msg.error'));
          }
        } catch (error) {
          console.error(error);
        } finally{
          setSpinning(false);
        }
      },
    });
  };
  const handleViewResult =  (record) => {
    const getReport = async () => {
      try {
        setSpinning(true);
        const response = await historyApi.ithCheckGetReport(record.task_id);
        if (response.data.code === 400) {
          message.warning(response.data.message || t("msg.error"));
          return
        }
        if (response.data.code === 401) {
          message.warning(response.data.message || t("msg.error"));
          return
        }
        if (response && response.code === 200 && response.data) {
          alertModal.destroy();
          openPaperResultModal();
        }
      } catch (error) {
        console.error(error);
        message.error(t("msg.error"));
      } finally{
        setSpinning(false);
      }
    };
    const alertModal = Modal.confirm({
      title: t('pricing.warm_tip_title'),
      width: 400,
      icon: null,
      closable: true,
      maskClosable: true,
      footer: null,
      content: (
        <Space direction="vertical">
          <Alert description={
            <div style={{
              fontSize: '14px',
              color: '#333',
            }}>
              <ul style={{ 
                listStyleType: 'disc', 
                margin: 0,
                paddingLeft: "10px", 
              }}>
                <li style={{ marginBottom: '8px' }}>{t("table.number")} {record.view_url_count || 0}</li>
                <li style={{ marginBottom: '8px' }}>{t("table.link_tip")}</li>
                <li style={{ marginBottom: '8px' }}>{t("table.get_link_tip")}</li>
              </ul>
            </div>
          }/>
          <Flex justify="space-around">
            <Button 
              onClick={() => {
                alertModal.destroy();
              }}
            >
              {t("login.cancel")}
            </Button>
            <Button 
              type="primary" 
              onClick={async () => {getReport()}}
            >
            {t("table.get_link")}
            </Button>
          </Flex>
        </Space>
      ),
    });
    const openPaperResultModal = () => {
      return Modal.confirm({
        title: t("personal.paper_result_detail") + record.title,
        icon: null,
        closable: true,
        maskClosable: true,
        width: 800,
        footer: null,
        content: (
          <>
            <p>{t("personal.temp_link_hint")}</p>
            <Image src={viewImg} alt="viewImg" />
          </>
        ),
      });
    };
  };

  // 查看图片查重状态
  const handleIwCheck = async (record) => {
    const obj = {
      taskId:record.task_id,
      title:record.title
    }
    try {
      setLoadingTaskId(record.task_id);
      const response = await historyApi.iwImgCheckCallBack(obj);
      if(response.data.code === 400){
        message.success(response.data.message || t('msg.error'));
        return
      }
      if(response && response.code === 200){
        message.success(response.data.message || t('msg.success'));
        IwModal(response.data.data);
      }else{
        message.warning(response.message || t('msg.error'));
      }
    } catch (error) {
      console.error(error);
      message.error(t('msg.error'));
    } finally{
      setLoadingTaskId(null);
    }
  }

  // 查看论文查重状态
  const handleIthCheck = async (record) => {
    const obj = {
      taskId:record.task_id,
      title:record.title
    }
    try {
      setLoadingTaskId(record.task_id);
      const response = await historyApi.ithTextCheckCallBack(obj);
      if(response.data.code === 400){
        message.success(response.data.message || t('msg.error'));
        return
      }
      if(response && response.code === 200 && response.data){
        message.success(response.data.message || t('msg.success'));
        IwModal(response.data.data);
      }else{
        message.warning(response.message || t('msg.error'));
      }
    } catch (error) {
      console.error(error);
      message.error("查看失败");
    } finally{
      setLoadingTaskId(null);
    }
  }

  const IwModal = (item) => {
    const iwItems = [
      {
        key: "1",
        label: t("table.taskId"),
        children: item.task_id,
        span: "filled",
      },
      {
        key: "2",
        label: t("table.status"),
        children: item.status,
        span: "filled",
      },
      {
        key: "3",
        label:  t("table.result"),
        children: <a href={item.iw_result_url}
        target="_blank">{item.iw_result_url?item.iw_result_url:"Not link"}</a>,
        span: "filled",
      },
      {
        key: "4",
        label:  t("table.pdf_report"),
        children: <a href={item.iw_pdf_report_url}
        target="_blank">{item.iw_pdf_report_url?item.iw_pdf_report_url:"Not link"}</a>,
        span: "filled",
      },
    ]
    const iwModal = Modal.confirm({
      width: 500,
      icon:null,
      footer:null,
      closable: true,
      maskClosable: true,
      content:<Descriptions title={t("table.status")}
      bordered items={iwItems}
      />,
    });
  }

  const handleFindDetail = (item) => {
    const baseItems = [
      {
        key: 'task_id',
        label: t("table.taskId"),
        children: item.task_id,
        span: "filled",
      },
      {
        key: 'id',
        label: "id",
        children: item.id,
      },
      {
        key: 'title',
        label: t("table.title"),
        children: item.title,
        span: "filled",
      },
      {
        key: 'author_last',
        label: t("personal.surname"),
        children: item.author_last,
      },
      {
        key: 'author_first',
        label: t("personal.given_name"),
        children: item.author_first,
      },
      {
        key: 'is_pay',
        label: t("table.pay"),
        children: (
          <>
            {item.is_pay === "1" ? (
              <Tag color="success">{t("table.paid")}</Tag>
            ) : (
              <Tag>{t("table.unpaid")}</Tag>
            )}
          </>
        ),
      },
      {
        key: 'price',
        label: t("table.price"),
        children: (<>
        <Tag color="success">{item.price+"RMB"}</Tag>
        </>),
      },
      {
        key: 'status',
        label: t("table.status"),
        children: item.status,
      },
      {
        key: 'order_no',
        label: t("table.orderNo"),
        children: item.order_no,
        span: "filled",
      },
      {
        key: 'type',
        label:t("table.fileType"),
        children: item.type,
      },
      {
        key: 'update_time',
        label: t("table.update_time"),
        children: item.update_time,
      },
      {
        key: 'word_count',
        label: t("table.word_count"),
        children: item.word_count,
      },
      {
        key: 'view_url_count',
        label: t("table.number"),
        children: <>
        {
          item.view_url_count?
          item.view_url_count:
          0
        }
        </>,
      },
      {
        key: 'view_url',
        label:t("table.link"),
        children: <>
        {
          item.view_url?
          <a href={item.view_url}>{item.view_url}</a>:
          t("table.not_link")
        }
        </>,
      },
    ];

    const items = props === "ith"
    ? baseItems
    : baseItems.filter(item => !['word_count', 'view_url_count'].includes(item.key));;
    
    const iwModal = Modal.confirm({
      width: 800,
      icon: null,
      closable: true,
      maskClosable: true,
      footer: null,
      content: (
        <Descriptions 
          title={`${item.order_no} ${t("table.details")}`} 
          bordered 
          items={items} 
          column={2}
        />
      ),
    });
  };

  return (
    <div className="page-content">
      <Space direction="vertical">
        <Input
          placeholder={t("table.search")}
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
          showHeader={false}
          columns={columns}
          dataSource={filteredData}
          rowKey="order_no"
          showSorterTooltip={{ target: "sorter-icon" }}
          pagination={{
            pageSize: 8,
            defaultCurrent: 1,
          }}
        />
      </Space>
      <Spin spinning={spinning} fullscreen />
    </div>
  );
}
