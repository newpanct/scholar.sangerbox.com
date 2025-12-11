import { Flex, Space } from "antd";
import TableLayout from "../../components/TableLayout";
import AppBreadcrumb from "../../components/AppBreadcrumb";

export default function ImageHistory() {

  return (
    <div className="page-content">
      <Flex justify="center" className="mg-w-100">
        <Space
          direction="vertical"
          style={{ width: "1240px", marginTop: "10px", paddingBottom: "20px" }}
        >
          <AppBreadcrumb />
          <div style={{ width: "1240px" }}>
            <TableLayout props="iw" />
          </div>
        </Space>
      </Flex>
    </div>
  );
}
