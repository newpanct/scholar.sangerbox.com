import { ArrowLeftOutlined } from "@ant-design/icons";
import { Button, Tabs, Collapse, Space, Image } from "antd";
import { useNavigate } from "react-router-dom";
import ThesisScan from "../../views/ThesisScan";
import step1 from "../../assets/iThenticate/step1.avif";
import step2 from "../../assets/iThenticate/step2.avif";
import step3 from "../../assets/iThenticate/step3.avif";
import step4 from "../../assets/iThenticate/step4.avif";
import step5 from "../../assets/iThenticate/step5.avif";
import { useTranslation } from "react-i18next";
import AppBreadcrumb from "../../components/AppBreadcrumb";

export default function PaperScan() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const Ops = {
    left: (
      <Button type="link" onClick={() => navigate("/scan")}>
        <ArrowLeftOutlined /> {t("go_back")}
      </Button>
    ),
  };

  const items = [
    {
      key: "1",
      label: t("personal.instruction_title"),
      children: (
        <>
          <p>{t("personal.instruction_detail")}</p>
          <Space direction="vertical" size={30}>
            <Image src={step1} />
            <Image src={step2} />
            <Image src={step3} />
            <Image src={step4} />
            <Image src={step5} />
          </Space>
        </>
      ),
    },
  ];

  return (
    <Space
      direction="vertical"
      style={{ width: "1240px", marginTop: "10px", paddingBottom: "20px" }}
    >
    <AppBreadcrumb />
      {/* <Tabs
        tabBarExtraContent={Ops}
        items={[
          {
            key: "1",
            label: t("personal.paper_plagiarism_check"),
            children: <ThesisScan />,
          },
        ]}
      /> */}
      <ThesisScan />
      <Collapse items={items} />
    </Space>
  );
}
