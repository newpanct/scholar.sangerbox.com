import { useState } from "react";
import {
  Form,
  Upload,
  Input,
  Space,
  Button,
  Radio,
  Card,
  Flex,
  message,
} from "antd";
import {
  UploadOutlined,
  DeleteOutlined,
  InboxOutlined,
} from "@ant-design/icons";
import { useAuth } from "../context/AuthContext";
import LoginModal from "../views/Login";
import { useTranslation } from "react-i18next";
import TemporaryModal from "./TemporaryModal";
import sangerbox from "../assets/SangerboxLogo.png";
import iThenticate from "../assets/home/iThenticate.png";
import imagetwin from "../assets/login.svg";
const { Dragger } = Upload;
export default function ImgsScan() {
  const { t } = useTranslation();
  const { isLoggedIn } = useAuth(); // 获取全局登录状态
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  const [imgs, setImgs] = useState([]);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [selectedType, setSelectedType] = useState(1); // 单选框
  const [show, setShow] = useState(false); //未登录
  // 优化文件验证逻辑
  const validateFile = (file) => {
    const allowedExts = ["pdf", "docx"];
    const ext = (file.name.toLowerCase().split(".").pop() || "").trim();
    if (!allowedExts.includes(ext)) {
      message.error(`不支持的文件格式: ${ext}，仅支持pdf、docx`);
      return false;
    }
    if (file.size > 10 * 1024 * 1024) {
      // 10MB限制
      message.error(`文件大小超过限制，最大支持10MB`);
      return false;
    }
    return true;
  };
  const uploadProps = {
    name: "files",
    maxCount: 1,
    accept: ".pdf,.docx",
    showUploadList: false,
    beforeUpload: (file) => {
      setFileList([file]);
      return false;
    },
    onRemove: (file) => {
      handleFileRemove(file);
      return true;
    },
    fileList,
  };
  const handleChange = (info) => {
    const { fileList: newFileList } = info;
    const mergedList = [
      ...imgs,
      ...newFileList.filter(
        (newFile) =>
          !imgs.some(
            (existFile) =>
              existFile.name === newFile.name && existFile.size === newFile.size
          )
      ),
    ];
    setImgs(
      mergedList.map((f) => ({
        ...f,
        status: "done", // 强制显示为完成状态（非上传中）
      }))
    );
  };
  const handleFileRemove = (file) => {
    setFileList((prev) => prev.filter((f) => f.uid !== file.uid));
    message.success(`已删除文档：${file.name}`);
  };

  // 删除文件处理
  const handleRemove = (file) => {
    setImgs((prev) => prev.filter((f) => f.uid !== file.uid));
    message.success(`已删除图片：${file.name}`);
  };

  const uploadButton = (
    <div
      style={{
        width: "100%",
        height: "40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <span>
        {imgs.length === 0
          ? t("personal.select_file")
          : t("personal.continue_select")}
      </span>
      <UploadOutlined className="text-lg" />
    </div>
  );
  const onFinish = (value) => {
    console.log("img-value", value);
    if (!isLoggedIn) {
      // 使用全局状态判断
      // setShowLoginModal(true); 作废
      setShow(true);
      message.warning("请先登录");
      return;
    }
    message.success("Submit success!");
  };
  const onFinishFailed = () => {
    message.error("Submit failed!");
  };

  const handleReset = () => {
    message.success("重置");
    setFileList([]);
    setImgs([]);
    form.resetFields();
  };

  const handleRadioChange = (e) => {
    setSelectedType(e.target.value);
  };

  return (
    <>
      <LoginModal
        visible={showLoginModal}
        setShow={setShowLoginModal}
        onCancel={() => setShowLoginModal(false)} // 关闭弹窗
      />
      <Card style={{ width: "100%", flex: "1", marginBottom: "10px" }}>
        <div className="dom-img">
          <img alt="iThenticate" style={{ width: 260 }} src={imagetwin} />
          <img alt="iThenticate" style={{ width: 260 }} src={sangerbox} />
        </div>
        <p>{t("iThenticate_home")}</p>
      </Card>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Radio.Group
          name="radiogroup"
          defaultValue={1}
          onChange={handleRadioChange}
          options={[
            { value: 1, label: t("personal.upload_document") },
            { value: 2, label: t("personal.upload_image") },
          ]}
          style={{ marginBottom: "16px" }}
        />
        {/* 文档上传 */}
        {selectedType === 1 && (
          <Form.Item
            // name="upload"
            label={t("personal.upload_document")}
            rules={[
              { required: true, message: t("personal.select_file_hint") },
            ]}
          >
            <div>
              {/* 自定义文件列表展示 */}
              <div>
                {fileList.map((file) => (
                  <div key={file.uid}>
                    <div className="mg-upload-list">
                      <span
                        style={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {file.name}
                      </span>
                      <Button
                        type="text"
                        icon={<DeleteOutlined />}
                        onClick={() => handleFileRemove(file)}
                        style={{
                          marginRight: "5px",
                          color: "#ff4d4f",
                          transition: "color 0.3s ease",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <Dragger {...uploadProps}>
                <p className="ant-upload-drag-icon">
                  <InboxOutlined />
                </p>
                <p className="ant-upload-text" style={{ fontSize: "16px" }}>
                  {t("personal.upload_hint")}
                </p>
                <p
                  className="ant-upload-hint"
                  style={{ color: "#666", marginTop: "8px" }}
                >
                  {t("pricing.limits_paper")}
                  <br />
                  {t("personal.file_restriction_3")}
                </p>
              </Dragger>
            </div>
          </Form.Item>
        )}

        {/* 图片上传 */}
        {selectedType === 2 && (
          <Form.Item
            name="img"
            label={t("personal.upload_image")}
            rules={[
              { required: true, message: t("personal.select_file_hint") },
            ]}
            style={{ marginBottom: "10px" }}
          >
            <div>
              {imgs.map((file) => (
                <div key={file.uid}>
                  <div className="mg-upload-list">
                    <span
                      style={{
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        maxWidth: "280px",
                      }}
                    >
                      {file.name}
                    </span>
                    <Button
                      type="text"
                      icon={<DeleteOutlined />}
                      onClick={() => handleRemove(file)}
                      style={{
                        marginRight: "5px",
                        color: "#ff4d4f",
                        transition: "color 0.3s ease",
                      }}
                    />
                  </div>
                </div>
              ))}
              <div className="mg-upload">
                <Upload
                  multiple // 支持多选
                  fileList={imgs} // 受控文件列表
                  onChange={handleChange}
                  beforeUpload={() => false} // 禁用自动上传（仅本地展示）
                  accept=".jpg,.jpeg,.png,.bmp,.tif,.tiff"
                  showUploadList={false} // 禁用默认文件列表
                >
                  <Button
                    type="dashed"
                    style={{ height: "40px", width: "100%" }}
                  >
                    {uploadButton}
                  </Button>
                </Upload>
              </div>
              {t("pricing.limits_imgs")}
            </div>
          </Form.Item>
        )}

        <Form.Item>
          <Space align="center">
            <Button type="primary" htmlType="submit" className="mg-btn">
              {t("personal.submit_image")}
            </Button>
            <Button type="primary" className="mg-btn" onClick={handleReset}>
              {t("personal.reset")}
            </Button>
          </Space>
        </Form.Item>
      </Form>
      <TemporaryModal show={show} setShow={setShow} />
    </>
  );
}
