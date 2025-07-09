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
import scanApi from "../api/scan";
const { TextArea } = Input;
const { Dragger } = Upload;

export default function ThesisScan() {
  const { t } = useTranslation();
  const { isLoggedIn } = useAuth();
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  const [selectedType, setSelectedType] = useState(1); // 1:文件上传，4:文本粘贴
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [show,setShow] = useState(false);//未登录
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [codeInfo, setCodeInfo] = useState({});

  // 优化文件验证逻辑
  const validateFile = (file) => {
    const allowedExts = ["pdf", "doc", "docx"];
    const ext = (file.name.toLowerCase().split(".").pop() || "").trim();
    if (!allowedExts.includes(ext)) {
      message.error(`不支持的文件格式: ${ext}，仅支持pdf、doc、docx`);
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
    multiple: true,
    accept: ".pdf,.doc,.docx",
    showUploadList: false,
    beforeUpload: (file) => {
      if (!validateFile(file)) return false;

      // 物理文件重复判断（文件名+大小）
      const isDuplicate = fileList.some(
        (f) => f.name === file.name && f.size === file.size
      );
      if (isDuplicate) {
        message.warn(`文件 ${file.name} 已存在，请勿重复上传`);
        return false;
      }

      setFileList((prev) => [...prev, file]);
      return false; // 阻止自动上传
    },
    onRemove: (file) => {
      handleRemove(file);
      return true;
    },
    fileList, // 显式传递fileList控制状态
  };

  const onFinish = async (values) => {
    // console.log("value", values);
    if (!isLoggedIn) {
      // 使用全局状态判断
      message.warning("请先登录");
      // setShowLoginModal(true); 做废
      setShow(true);
      return;
    }

    if (selectedType === 1 && fileList.length === 0) {
      message.error("请选择至少一个文件");
      return;
    }
    if (selectedType === 4 && !values.text) {
      message.error("请输入粘贴内容");
      return;
    }

    // console.log("提交数据：", {
    //   ...values,
    //   fileList: selectedType === 1 ? fileList : [],
    // });

    const obj = {
      checkCode:12,
      goodsName:"UK",
      title:values.title,
      txtContent:values.text,
      type:0,
      file:undefined,
    }

    try {
      const response = await scanApi.askSubmission(obj);
      // console.log('response',response);
      if(response.code === 200){
        message.success("提交论文成功！");
        setShowCodeModal(true);
        setCodeInfo({ ...response, originalObj: obj });
      }else{
        message.warning(response.msg);
      }
    } catch (error) {
      
    } finally{
      
    }
  };

  const handleRemove = (file) => {
    setFileList((prev) => prev.filter((f) => f.uid !== file.uid));
    message.success(`已删除：${file.name}`);
  };

  const handleRadioChange = (e) => {
    const newType = e.target.value;
    // console.log('value',newType);
    setSelectedType(newType);

    // 切换时清空非当前类型的输入
    // if (newType === 1) {
    //   form.setFieldsValue({ text: '' }); // 清空文本粘贴内容
    // } else {
    //   setFileList([]); // 清空文件列表
    // }
  };

  const handleReset = () => {
    form.resetFields(); // 重置表单所有字段（标题、姓、名、文本粘贴内容等）
    setFileList([]); // 清空文件列表
    // setSelectedType(1); // 重置为默认的"文本上传"类型
  };

  return (
    <App>
      <LoginModal
        visible={showLoginModal}
        setShow={setShowLoginModal}
        onCancel={() => setShowLoginModal(false)} // 关闭弹窗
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
            { value: 1, label: t('personal.file_upload') },
            { value: 4, label: t('personal.text_paste') },
          ]}
          style={{ marginBottom: "16px" }}
        />

        {/* 文本粘贴区域（仅当选择4时显示） */}
        {selectedType === 4 && (
          <Form.Item
            name="text"
            label={t('personal.text_paste')}
            rules={[{ required: true, message: t('personal.input_paste_content_hint') }]}
          >
            <TextArea rows={8} placeholder={t('personal.paste_text_content_hint')} />
          </Form.Item>
        )}

        {/* 文件上传区域（仅当选择1时显示） */}
        {selectedType === 1 && (
          <Form.Item
            name="upload"
            label={t('personal.file_upload')}
            rules={[{ required: true, message: t('personal.select_file_hint') }]}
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
              </div>
              <Dragger {...uploadProps}>
                <p className="ant-upload-drag-icon">
                  <InboxOutlined />
                </p>
                <p className="ant-upload-text" style={{ fontSize: "16px" }}>
                  {t('personal.upload_hint')}
                </p>
                <p
                  className="ant-upload-hint"
                  style={{ color: "#666", marginTop: "8px" }}
                >
                  {t('personal.file_restriction_1')}
                  <br />
                  {t('personal.file_restriction_2')}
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
