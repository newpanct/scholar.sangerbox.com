import { Modal, Space, Image } from "antd";
import { useTranslation } from "react-i18next";
import step1 from "../assets/iThenticate/step1.avif";
import step2 from "../assets/iThenticate/step2.avif";
import step3 from "../assets/iThenticate/step3.avif";
import step4 from "../assets/iThenticate/step4.avif";
import step5 from "../assets/iThenticate/step5.avif";
export default function ViewResport({ open, onClose }) {
  const { t } = useTranslation();
  return (
    <Modal
      className="mg-modal"
      open={open}
      onCancel={onClose}
      footer={null}
      width={800}
      title={t("how_view_report")}
    >
      <Space direction="vertical" size={30}>
        <h3>{t("iThenticate.step_1")}</h3>
        <Image src={step1} />
        <h3>{t("iThenticate.step_2")}</h3>
        <Image src={step2} />
        <h3>{t("iThenticate.step_3")}</h3>
        <Image src={step3} />
        <h3>{t("iThenticate.step_4")}</h3>
        <Image src={step4} />
        <h3>{t("iThenticate.step_5")}</h3>
        <Image src={step5} />
      </Space>
    </Modal>
  );
}
