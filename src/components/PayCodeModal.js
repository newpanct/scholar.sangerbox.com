import { useEffect, useState, useCallback, useRef } from "react";
import { useTranslation } from "react-i18next";
import {
  Modal,
  message,
  Button,
  Flex,
  Descriptions,
  Statistic,
  Tag,
} from "antd";
import serverApi from "../api/server";

const { Timer } = Statistic;
const POLL_INTERVAL = 1200; // 轮询间隔(ms)
const TIMEOUT_MS = 2 * 60 * 1000; // 2min

export default function PayCodeModal({ open, onCancel, codeInfo, onSuccess }) {
  const { t } = useTranslation();
  const [payInfo, setPayInfo] = useState({});
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pollInterval, setPollInterval] = useState(null);
  const [count, setCount] = useState(null);
  const pollRef = useRef(null);
  const timeoutRef = useRef(null);

  // 清除轮询定时器
  useEffect(() => {
    return () => {
      pollInterval && clearInterval(pollInterval);
    };
  }, [pollInterval]);

  // 统一错误处理
  const handleApiError = (response) => {
    const errorMsg = response.data?.message || t("msg.error");
    if ([400, 401, 500].includes(response.data?.code)) {
      message.warning(errorMsg);
      return true;
    }
    return false;
  };

  // 关闭支付弹窗和清理状态
  const handleCountdownFinish = () => {
    stopPolling(); // 停止轮询、停止超时定时器
    setShow(false);
    setPayInfo({});
    setCount(null);
  };

  // 处理支付结果确认
  const handleConfirmCheck = useCallback(
    async (orderId) => {
      try {
        const params = { orderNo: orderId, email: codeInfo.email };
        const apiMethod = serverApi.isPaySuccess;
        const response = await apiMethod(orderId);
        if (response?.code === 200 && response.data.paySuccess === 1) {
          message.success(t("payment.success"));
          stopPolling();
          setShow(false);
          setPayInfo({});
          // 清理状态
          setCount(null);
          setPollInterval(null);
          setShow(false);
          setPayInfo({});
          if (onSuccess) onSuccess();
        }
      } catch (error) {
        console.error(error);
      }
    },
    [codeInfo.email]
  );

  // 开始轮询
  const startPolling = useCallback(
    (orderId) => {
      stopPolling(); // 防止重复

      pollRef.current = setInterval(() => {
        handleConfirmCheck(orderId);
      }, POLL_INTERVAL);
    },
    [handleConfirmCheck]
  );

  // 停止轮询
  const stopPolling = () => {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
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

      if (response?.code === 200 && response.data.orderId) {
        handleWechatPayQrCode(response.data.orderId);
      } else {
        message.warning(response.message || t("msg.error"));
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
    handleCheckSubmit(serverApi.createDedupOrder);
  };

  // 获取支付微信二维码
  const handleWechatPayQrCode = async (orderId) => {
    try {
      const response = await serverApi.getWeChatPayQrCode(orderId);
  
      // 二维码成功
      if (response) {
        const payData = {
          title: codeInfo.title,
          orderNo: orderId,
          imgUrl: URL.createObjectURL(response),
          price: codeInfo.amount,
        };
  
        setPayInfo(payData);
        onCancel(); 
        setShow(true);
  
        startPolling(orderId);
  
        // 超时关闭
        timeoutRef.current = setTimeout(() => {
          console.warn("支付超时：自动关闭窗口并停止轮询");
          handleCountdownFinish(); 
        }, TIMEOUT_MS);
  
        return; // ← 直接结束
      }
  
      // 二维码失败，不轮询
      message.error(t("msg.admin_error"));
      const payData = {
        title: codeInfo.title,
        orderNo: orderId,
        imgUrl: "", // 不展示二维码
        price: codeInfo.amount,
      };
  
      setPayInfo(payData);
      onCancel();
      setShow(true);
  
    } catch (error) {
      message.error(t("msg.network_error"));
    }
  };
  

  // 订单信息配置
  const orderItems = [
    {
      key: "1",
      label: t("table.title"),
      children: payInfo.title,
      span: "filled",
    },
    {
      key: "2",
      label: t("table.price"),
      children: <Tag color="success">{`${payInfo.price}RMB`}</Tag>,
      span: "filled",
    },
    {
      key: "3",
      label: t("table.orderNo"),
      children: payInfo.orderNo,
      span: "filled",
    },
    {
      key: "4",
      label: t("table.weChat_pay"),
      span: "filled",
      children: payInfo.imgUrl && (
        <div style={{ textAlign: "center" }}>
          <img
            alt="payInfo_imgUrl"
            src={payInfo.imgUrl}
            style={{ width: "200px", display: "inline-block" }}
          />
        </div>
      ),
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
        <Descriptions
          title={t("table.order_info")}
          bordered
          items={orderItems}
        />
        <div style={{ textAlign: "center", marginTop: 16 }}>
          {t("payment.tip")}
        </div>
      </Modal>

      {/* 确认支付模态框 */}
      <Modal
        open={open}
        onCancel={onCancel}
        maskClosable={false}
        title={t("pricing.warm_tip_title")}
        width={300}
        footer={[
          <Flex justify="space-evenly" key="flex">
            <Button onClick={onCancel}>{t("go_back")}</Button>
            <Button type="primary" loading={loading} onClick={handleSubmit}>
              {t("login.confirm")}
            </Button>
          </Flex>,
        ]}
        centered
        destroyOnHidden
      >
        <div style={{ textAlign: "center" }}>
          {t("payment.waiting_tip")}
          <br />
          {t("payment.refund_tip")}
        </div>
      </Modal>
    </>
  );
}
