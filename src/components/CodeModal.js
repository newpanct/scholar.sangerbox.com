import { Modal } from "antd";
import { useEffect, useState } from "react";
import scanApi from "../api/scan";
import { message, Button, Spin, Flex, Badge, Descriptions, Statistic } from "antd";
import { useTranslation } from "react-i18next";
const { Timer } = Statistic;

export default function CodeModal({ open, onCancel, codeInfo }) {
  const { t } = useTranslation();
  const [payInfo, setPayInfo] = useState({});
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [polling, setPolling] = useState(false);
  const [pollInterval, setPollInterval] = useState(null);

  useEffect(() => {
    // 清除轮询定时器
    return () => {
      if (pollInterval) {
        clearInterval(pollInterval);
      }
    };
  }, [pollInterval]);

  // 倒计时结束回调
  const handleCountdownFinish = () => {
    stopPolling();
    setShow(false);
    setPayInfo({});
    message.warning("支付超时，请重新提交论文发起支付");
  };

  const askSubmission = async (obj) => {
    try {
      setLoading(true);
      const response = await scanApi.askSubmission(obj);
      if (response && response.data !== '' && response.code === 200) {
        setShow(true);
        message.success("生成订单成功");
        onCancel();
        const jsonOrder = JSON.parse(response.msg);
        const url = `data:image/jpeg;base64,${jsonOrder.toImgBase}`;
        const orderId = response.data.data.orderId;
        const obj = {
          title: codeInfo.title,
          goodsName: codeInfo.goodsName,
          agentOrderId: response.data.data.agentOrderId,
          orderNo: jsonOrder.orderNo,
          wordCount: response.data.data.wordCount,
          price: response.data.data.price,
          imgUrl: url,
        };
        setPayInfo(obj);
        if (orderId) {
          // 执行轮询
          startPolling(orderId);
        }
      } else {
        message.warning(response.msg || "失败");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const pollGetPayStatus = async (orderId) => {
    if (!orderId) {
      message.warning("订单号错误");
      stopPolling();
      return;
    }
    try {
      const response = await scanApi.startTurniCheck(orderId);
      if (response && response.code === 200) {
        message.success("支付成功");
        stopPolling();
      } else {
        // message.warning('请支付');
      }
    } catch (error) {
      console.error("error", error);
    }
  };

  const startPolling = (orderId) => {
    if (pollInterval) clearInterval(pollInterval);
    setPolling(true);
    const interval = setInterval(async () => {
      await pollGetPayStatus(orderId);
    }, 1200);
    setPollInterval(interval);
  };

  // 停止轮询
  const stopPolling = () => {
    setPolling(false);
    if (pollInterval) {
      clearInterval(pollInterval);
      setPollInterval(null);
    }
  };

  const items = [
    {
      key: "1",
      label: "文章标题",
      children: payInfo.title,
    },
    {
      key: "2",
      label: "类别系列",
      children: payInfo.goodsName,
      span: "filled",
    },
    {
      key: "5",
      label: "字数",
      children: payInfo.wordCount,
    },
    {
      key: "6",
      label: "支付金额",
      span: "filled",
      children: payInfo.price + "RMB",
    },
    {
      key: "3",
      label: "论文编号",
      span: "filled",
      children: payInfo.agentOrderId,
    },
    {
      key: "4",
      label: "订单编号",
      span: "filled",
      children: payInfo.orderNo,
    },
    {
      key: "7",
      label: "微信支付",
      span: "filled",
      children: (
        <>
          <img alt="二维码" src={payInfo.imgUrl} />
        </>
      ),
    },
    {
      key: "8",
      label: "倒计时",
      span: "filled",
      children: (
        <>
          <Timer
            style={{ textAlign: "center" }}
            type="countdown"
            // value={Date.now() + 5 * 60 * 1000}
            value={Date.now() + 20 * 1000}
            onFinish={handleCountdownFinish}
          />
        </>
      ),
    },
  ];

  return (
    <>
      <Modal
        open={show}
        onOk={() => setShow(false)}
        onCancel={handleCountdownFinish}
        footer={[]}
        maskClosable={false}
      >
        {loading ? (
          <div className="flex justify-center items-center py-10">
            <Spin size="large" />
            <span className="ml-3">正在生成订单，请稍候...</span>
          </div>
        ) : (
          <>
            <Descriptions title="订单信息" bordered items={items} />
            <div style={{ textAlign: "center" }}>提示：未完成支付前，请勿关闭此窗口</div>
          </>
        )}
      </Modal>
      <Modal
        open={open}
        onOk={onCancel}
        onCancel={onCancel}
        maskClosable={false}
        title="重要提示"
        width={300}
        footer={[
          <Flex justify="space-evenly" key="flex">
            <Button key="back" onClick={onCancel}>
              {t("go_back")}
            </Button>
            <Button
              key="submit"
              type="primary"
              onClick={() => askSubmission(codeInfo)}
            >
              {t("login.confirm")}
            </Button>
          </Flex>,
        ]}
      >
        <div style={{ textAlign: "center" }}>
          支付成功后将进入排队等待
          <br />
          检测一旦支付,暂不接受退款,敬请谅解
        </div>
      </Modal>
    </>
  );
}