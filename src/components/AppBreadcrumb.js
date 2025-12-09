import { Breadcrumb } from "antd";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";

export default function AppBreadcrumb() {
  const { t } = useTranslation();
  const location = useLocation();
  const pathSnippets = location.pathname.split("/").filter(i => i);

  // 判断是否来自个人中心
  const isFromPersonal = location.pathname.startsWith("/personal");

  const breadcrumbNameMap = {
    scan: t("plagiarism_check"),
    paper: t("personal.paper_plagiarism_check"),
    image: t("personal.image_plagiarism_check"),
    history: t("header.history"),
    personal: t("header.personal"),
    records: t("check_records"),
  };

  // items 数组
  const items = [];

  // 非个人中心，添加首页
  if (!isFromPersonal) {
    items.push({
      title: <Link to="/">{t("home")}</Link>,
    });
  }

  // 动态生成其余 Breadcrumb 项
  pathSnippets.forEach((segment, index) => {
    const url = `/${pathSnippets.slice(0, index + 1).join("/")}`;
    items.push({
      key: url,
      title: <Link to={url}>{breadcrumbNameMap[segment]}</Link>,
    });
  });

  return <Breadcrumb items={items} />;
}
