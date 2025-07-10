import { useEffect, useState } from "react";
import {
  Form,
  Upload,
  Input,
  Space,
  Button,
  Row,
  Col,
  Radio,
  Image,
  App,
  message,
} from "antd";
import {
  UploadOutlined,
  DeleteOutlined,
  InboxOutlined,
} from "@ant-design/icons";
import LoginModal from "../views/Login";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from 'react-i18next';
import TemporaryModal from "./TemporaryModal";
import CodeModal from "../components/CodeModal";
const { TextArea } = Input;
const { Dragger } = Upload;
export default function ThesisScan() {
  const { t } = useTranslation();
  const { isLoggedIn } = useAuth();
  const [form] = Form.useForm();
  // 修改1：将fileList从数组改为单个文件对象（初始为null）
  const [file, setFile] = useState(null);
  const [selectedType, setSelectedType] = useState(1); // 1:文件上传，4:文本粘贴
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [show,setShow] = useState(false);//未登录
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [codeInfo, setCodeInfo] = useState({});
  // 优化文件验证逻辑
  const validateFile = (file) => {
    const allowedExts = ["pdf", "docx"];
    const ext = (file.name.toLowerCase().split(".").pop() || "").trim();
    if (!allowedExts.includes(ext)) {
      message.error(`不支持的文件格式: ${ext}，仅支持pdf、docx`);
      return false;
    }
    return true;
  };

  const uploadProps = {
    name: "files",
    accept: ".pdf,.docx",
    showUploadList: false,
    beforeUpload: (newFile) => {
      if (!validateFile(newFile)) return false;
      setFile(newFile);
      message.success(`文件：${newFile.name}`);
      return false; // 阻止自动上传
    },
    onRemove: () => {
      handleRemove();
      return true;
    },
    fileList: file ? [file] : [],
  };

  const onFinish = async (values) => {
    if (!isLoggedIn) {
      message.warning("请先登录");
      setShow(true);
      return;
    }

    // 修改4：检查文件是否存在（单文件判断）
    if (selectedType === 1 && !file) {
      message.error("请选择文件");
      return;
    }
    if (selectedType === 4 && !values.text) {
      message.error("请输入粘贴内容");
      return;
    }

    const obj = {
      checkCode:12,
      goodsName:"UK",
      title:values.title,
      txtContent:values.text,
      type:0,
      file:file, // 修改5：传递单文件
    }
    if(!obj) {
      message.warning('请输入完整信息');
    }
    setShowCodeModal(true);
    setCodeInfo(obj);
  };

  // 修改6：移除文件时设置为null
  const handleRemove = () => {
    if (file) {
      message.success(`已删除：${file.name}`);
      setFile(null);
    }
  };

  const handleRadioChange = (e) => {
    const newType = e.target.value;
    setSelectedType(newType);

    // 切换时清空非当前类型的输入
    if (newType === 1) {
      form.setFieldsValue({ text: '' });
    } else {
      setFile(null); // 切换到文本时清空文件
    }
  };

  const handleReset = () => {
    form.resetFields();
    setFile(null); // 修改7：重置时清空文件
  };

  return (
    <App>
      <LoginModal
        visible={showLoginModal}
        setShow={setShowLoginModal}
        onCancel={() => setShowLoginModal(false)}
      />

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        autoComplete="off"
        colon={false}
      >
        <Row justify="space-between">
          <Col span={7}>
            <Form.Item
              name="title"
              label={t('personal.title')}
              rules={[{ required: true, message: t('personal.input_title_hint') }]}
              style={{ marginBottom: "10px" }}
            >
              <Input placeholder={t('personal.input_title_hint')} />
            </Form.Item>
          </Col>
          <Col span={7}>
            <Form.Item
              name="last"
              label={t('personal.surname')}
              rules={[{ required: true, message: t('personal.input_surname_hint') }]}
              style={{ marginBottom: "10px" }}
            >
              <Input placeholder={t('personal.input_surname_hint')} />
            </Form.Item>
          </Col>
          <Col span={7}>
            <Form.Item
              name="first"
              label={t('personal.given_name')}
              rules={[{ required: true, message:t('personal.input_given_name_hint') }]}
              style={{ marginBottom: "10px" }}
            >
              <Input placeholder={t('personal.input_given_name_hint')} />
            </Form.Item>
          </Col>
        </Row>

        <Radio.Group
          name="radiogroup"
          defaultValue={1}
          onChange={handleRadioChange}
          options={[
            { value: 1, label: t('pricing.up_txt') },
            { value: 4, label: t('personal.text_paste') },
          ]}
          style={{ marginBottom: "16px" }}
        />

        {selectedType === 4 && (
          <Form.Item
            name="text"
            label={t('personal.text_paste')}
            rules={[{ required: true, message: t('personal.input_paste_content_hint') }]}
          >
            <TextArea rows={8} placeholder={t('personal.paste_text_content_hint')} showCount maxLength={10000}/>
          </Form.Item>
        )}

        {selectedType === 1 && (
          <Form.Item
            // name="upload"
            label={t('personal.file_upload')}
            rules={[{ required: true, message: t('personal.select_file_hint') }]}
          >
            <div>
              {/* 修改8：展示单个文件 */}
              {file && (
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
                    onClick={handleRemove}
                    style={{
                      marginRight: "5px",
                      color: "#ff4d4f",
                      transition: "color 0.3s ease",
                    }}
                  />
                </div>
              )}
              <Dragger {...uploadProps}>
                <p className="ant-upload-drag-icon">
                  <InboxOutlined />
                </p>
                <p className="ant-upload-text" style={{ fontSize: "16px" }}>
                  {file ? "点击或拖拽新文件替换当前文件" : t('personal.upload_hint')}
                </p>
                <p
                  className="ant-upload-hint"
                  style={{ color: "#666", marginTop: "8px" }}
                >
                  {t("pricing.limits_word")}
              <br />
              {t('personal.file_restriction_3')}
                </p>
              </Dragger>
            </div>
          </Form.Item>
        )}

        <Form.Item>
          <Space align="center">
            <Button type="primary" htmlType="submit" className="mg-btn">
            {t('personal.submit_paper')}
            </Button>
            <Button type="primary" className="mg-btn" onClick={handleReset}>
            {t('personal.reset')}
            </Button>
          </Space>
        </Form.Item>
      </Form>
      <TemporaryModal 
        show={show}
        setShow={setShow}
      />
      <CodeModal 
        open={showCodeModal} 
        onCancel={() => setShowCodeModal(false)} 
        codeInfo={codeInfo}
      />
    </App>
  );
}