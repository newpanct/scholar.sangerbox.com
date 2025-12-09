import React, { useMemo, useState } from "react";
import { Flex, Space, Tabs, Button } from "antd";
import {
  ReadOutlined,
  PictureOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import TableLayout from "./TableLayout";
import { useTranslation } from "react-i18next";
import AppBreadcrumb from "./AppBreadcrumb";

export default function History({
  autoLoad = true,
  refreshKey,
  onCheckOtherEmail,
}) {
  const { t } = useTranslation();
  const [position, setPosition] = useState(["left", "right"]);
  const tempInfo = JSON.parse(localStorage.getItem("tempInfo"));
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const OperationsSlot = {
    right: (
      <>
        <Button type="link">
          {t("now_email_records", { email: tempInfo?.email })}
        </Button>
        <Button onClick={onCheckOtherEmail}>{t("check_other_email")}</Button>
      </>
    ),
  };
  const tabs = [
    {
      key: "1",
      label: t("personal.paper_check_history"),
      children: (
        <>
          <div style={{ width: "1240px" }}>
            <TableLayout
              refreshKey={refreshKey}
              autoLoad={autoLoad}
              props="ith"
            />
          </div>
        </>
      ),
      icon: <ReadOutlined />,
    },
    {
      key: "2",
      label: t("personal.image_check_history"),
      children: (
        <>
          <div style={{ width: "1240px" }}>
            <TableLayout
              refreshKey={refreshKey}
              autoLoad={autoLoad}
              props="iw"
            />
          </div>
        </>
      ),
      icon: <PictureOutlined />,
    },
  ];
  return (
    <div className="page-content">
      <Flex justify="center" className="mg-w-100">
        <Space
          direction="vertical"
          style={{ width: "1240px", marginTop: "10px", paddingBottom: "20px" }}
        >
          <AppBreadcrumb />
          <Tabs
            tabBarExtraContent={
              (tempInfo && OperationsSlot) ||
              (!userInfo?.email && OperationsSlot)
            }
            items={tabs}
          />
        </Space>
      </Flex>
    </div>
  );
}
