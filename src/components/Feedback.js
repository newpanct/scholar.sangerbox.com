import { useState } from "react";
import { Modal, Descriptions, Input, Button, message } from "antd";
import serverApi from "../api/server";
import { useTranslation } from "react-i18next";
export default function Feedback({ open, onClose, record }) {
  const { t } = useTranslation();
  const [content, setContent] = useState("");
  const userInfo = JSON.parse(localStorage.getItem("userInfo")) || JSON.parse(localStorage.getItem("tempInfo"));
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const obj = {
        email: userInfo?.email,
        orderNo: record?.orderNo,
        content,
      };
      const response = await serverApi.feedback(obj);
      if (response.code === 200) {
        message.success(t('msg.success'));
        setContent("");
        onClose();
      } else {
        message.error(t('msg.error'));
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      title={t('table.feedback_info')}
      maskClosable={false}
      keyboard={false}
    >
      <Descriptions bordered column={1} size="small">
        <Descriptions.Item label={t('login.email')}>
          {userInfo?.email || "-"}
        </Descriptions.Item>

        <Descriptions.Item label={t('table.title')}>
          {record?.title || "-"}
        </Descriptions.Item>

        <Descriptions.Item label={t('table.order_number')}>
          {record?.orderNo || "-"}
        </Descriptions.Item>
      </Descriptions>

      <div style={{ marginTop: 20 }}>
        <div style={{ marginBottom: 8, fontWeight: 500 }}>{t('table.feedback_content')}</div>
        <Input
          placeholder={t("table.please_feedback")}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      <Button
        type="primary"
        block
        style={{ marginTop: 16 }}
        onClick={handleSubmit}
        loading={loading}
      >
        {t('submit')}
      </Button>
    </Modal>
  );
}
