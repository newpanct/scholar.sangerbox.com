import { Space, Collapse, Image } from "antd";
import ImgsScan from "../../views/ImgsScan";
import { useTranslation } from "react-i18next";
import AppBreadcrumb from "../../components/AppBreadcrumb";
import step1 from "../../assets/imagetwin/view1.png";
import step2 from "../../assets/imagetwin/view2.png";
import step3 from "../../assets/imagetwin/view3.png";

export default function ImageScan() {
  const { t } = useTranslation();
  const items = [
    {
      key: "1",
      label: t("imagetwin.example"),
      children: (
        <>
          <Space
            direction="vertical"
            size={30}
            style={{ width: "100%", textAlign: "center" }}
          >
            <Image src={step1} width={600} />
            <Image src={step2} width={600} />
            <Image src={step3} width={600} />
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
      <ImgsScan />
      <Collapse items={items} />
    </Space>
  );
}
