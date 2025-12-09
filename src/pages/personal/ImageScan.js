import { ArrowLeftOutlined } from "@ant-design/icons";
import { Button, Tabs, Space } from "antd";
import { useNavigate } from "react-router-dom";
import ImgsScan from "../../views/ImgsScan";
import { useTranslation } from "react-i18next";
import AppBreadcrumb from "../../components/AppBreadcrumb";

export default function ImageScan() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const Ops = {
    left: (
      <Button type="link" onClick={() => navigate("/scan")}>
        <ArrowLeftOutlined /> {t("go_back")}
      </Button>
    ),
  };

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
            key: "2",
            label: t("personal.image_plagiarism_check"),
            children: <ImgsScan />,
          },
        ]}
      /> */}
      <ImgsScan />
    </Space>
  );
}
