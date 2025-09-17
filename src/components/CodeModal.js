import { Modal, message, Button, Flex, Descriptions, Statistic, Tag } from "antd";
import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import scanApi from "../api/scan";

const { Timer } = Statistic;
// 常量定义
// const COUNT_DOWN_TIME = 40 * 1000; // 倒计时时间(ms)
const COUNT_DOWN_TIME = 5 * 60 * 1000; // 倒计时时间(ms)
const POLL_INTERVAL = 1200; // 轮询间隔(ms)

export default function CodeModal({ open, onCancel, codeInfo, type }) {
  const { t } = useTranslation();
  const [payInfo, setPayInfo] = useState({});
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pollInterval, setPollInterval] = useState(null);
  const [count, setCount] = useState(null);

  // 清除轮询定时器
  useEffect(() => {
    return () => {
      pollInterval && clearInterval(pollInterval);
    };
  }, [pollInterval]);

  // 统一错误处理
  const handleApiError = (response) => {
    const errorMsg = response.data?.message || t('msg.error');
    if ([400, 401, 500].includes(response.data?.code)) {
      message.warning(errorMsg);
      return true;
    }
    return false;
  };

  // 关闭支付弹窗和清理状态
  const handleCountdownFinish = () => {
    stopPolling();
    setShow(false);
    setPayInfo({});
    setCount(null);
  };

  // 处理支付结果确认
  const handleConfirmCheck = useCallback(async (orderId) => {
    try {
      const params = { orderNo: orderId, email: codeInfo.email };
      const apiMethod = type === "imgs" 
        ? scanApi.imgConfirmCheck 
        : scanApi.textOrDocConfirmCheck;

      const response = await apiMethod(params);
      if (response?.code === 200) {
        message.success(t('payment.success'));
        // 清理状态
        setCount(null);
        setPollInterval(null);
        setShow(false);
        setPayInfo({});
      }
    } catch (error) {
      console.error(error);
    }
  }, [type, codeInfo.email, t]);

  // 开始轮询
  const startPolling = useCallback((orderId) => {
    if (pollInterval) clearInterval(pollInterval);
    
    const interval = setInterval(() => {
      handleConfirmCheck(orderId);
    }, POLL_INTERVAL);
    
    setPollInterval(interval);
  }, [pollInterval, handleConfirmCheck]);

  // 停止轮询
  const stopPolling = () => {
    if (pollInterval) {
      clearInterval(pollInterval);
      setPollInterval(null);
    }
  };

  // 通用提交处理
  const handleCheckSubmit = async (apiMethod) => {
    try {
      setLoading(true);
      const response = await apiMethod(codeInfo);

      // 统一错误处理
      if (handleApiError(response)) {
        return;
      }

      if (response?.code === 200 && response.data !== '') {
        // 处理订单信息
        const jsonOrder = JSON.parse(response.msg);
        const payData = {
          title: codeInfo.title,
          fileType: codeInfo.fileType,
          taskId: response.data.taskId,
          orderNo: response.data.orderNo,
          price: response.data.price,
          imgUrl: `data:image/jpeg;base64,${jsonOrder.toImgBase}`,
        };

        setPayInfo(payData);
        setCount(Date.now() + COUNT_DOWN_TIME);
        setShow(true);
        onCancel();

        // 启动轮询
        if (payData.orderNo) {
          startPolling(payData.orderNo);
        }
      } else {
        message.warning(response.msg || t('msg.error'));
      }
    } catch (error) {
      console.error(error);
      // message.error(t('msg.network_error'));
    } finally {
      setLoading(false);
    }
  };

  // 提交处理分发
  const handleSubmit = () => {
    const apiMap = {
      paper: scanApi.textOrDocCheckSubmit,
      imgs: scanApi.imgCheckSubmit
    };
    const apiMethod = apiMap[type];
    if (apiMethod) {
      handleCheckSubmit(apiMethod);
    }
  };

  // 订单信息配置
  const orderItems = [
    { key: "1", label: t("table.title"), children: payInfo.title,
    span: "filled", },
    // { key: "2", label: t("table.fileType"), children: payInfo.fileType, span: "filled" },
    { 
      key: "6", 
      label: t("table.price"), 
      children: <Tag color="success">{`${payInfo.price}RMB`}</Tag> ,
    },
    { key: "4", label: t("table.orderNo"), children: payInfo.orderNo, span: "filled" },
    // { 
    //   key: "3", 
    //   label: t("table.taskId"), 
    //   children: payInfo.taskId || "not data", 
    //   span: "filled" 
    // },
    {
      key: "7",
      label: t("table.weChat_pay"),
      span: "filled",
      children: payInfo.imgUrl && <img alt="payInfo_imgUrl" src={payInfo.imgUrl}/>
    },
    {
      key: "8",
      label: t("table.countdown"),
      span: "filled",
      children: count && (
        <Timer
          style={{ textAlign: "center" }}
          type="countdown"
          value={count}
          onFinish={handleCountdownFinish}
        />
      )
    },
  ];

  return (
    <>
      {/* 支付详情模态框 */}
      <Modal
        open={show}
        onCancel={handleCountdownFinish}
        footer={[]}
        maskClosable={false}
        width={600}
        destroyOnHidden
      >
        <Descriptions title={t("table.order_info")} bordered items={orderItems} />
        <div style={{ textAlign: "center", marginTop: 16 }}>
          {t('payment.tip')}
        </div>
      </Modal>

      {/* 确认支付模态框 */}
      <Modal
        open={open}
        onCancel={onCancel}
        maskClosable={false}
        title={t('pricing.warm_tip_title')}
        width={300}
        footer={[
          <Flex justify="space-evenly" key="flex">
            <Button onClick={onCancel}>{t("go_back")}</Button>
            <Button
              type="primary"
              loading={loading}
              onClick={handleSubmit}
            >
              {t("login.confirm")}
            </Button>
          </Flex>,
        ]}
        destroyOnHidden
      >
        <div style={{ textAlign: "center" }}>
          {t('payment.waiting_tip')}
          <br />
          {t('payment.refund_tip')}
        </div>
      </Modal>
    </>
  );
}