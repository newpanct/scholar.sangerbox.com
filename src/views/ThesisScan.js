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
  message,
  Card,
  Flex,
} from "antd";
import {
  UploadOutlined,
  DeleteOutlined,
  InboxOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";
import LoginModal from "../views/Login";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from 'react-i18next';
import TemporaryModal from "./TemporaryModal";
import CodeModal from "../components/CodeModal";
import iThenticate from "../assets/home/iThenticate.png";
import scanApi from "../api/scan";
const { TextArea } = Input;
const { Dragger } = Upload;
export default function ThesisScan() {
  const { t } = useTranslation();
  const { isLoggedIn } = useAuth();
  const [form] = Form.useForm();
  const [file, setFile] = useState(null);
  const [selectedType, setSelectedType] = useState(1); // 1:文件上传，4:文本粘贴
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [show,setShow] = useState(false); //未登录
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [codeInfo, setCodeInfo] = useState({});

  // 组件挂载时检查并设置默认邮箱
  useEffect(() => {
    try {
      const userInfoStr = localStorage.getItem('userInfo');
      if (userInfoStr) {
        const userInfo = JSON.parse(userInfoStr);
        // 若存在邮箱信息，设置到表单
        if (userInfo?.email) {
          form.setFieldsValue({ email: userInfo.email });
        }
      }
    } catch (error) {
      console.error('解析用户信息失败:', error);
    }
  }, [form]); // 依赖form实例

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
    accept: ".docx",
    showUploadList: false,
    beforeUpload: (newFile) => {
      if (!validateFile(newFile)) return false;
      setFile(newFile);
      form.setFieldsValue({ file: newFile });
      message.success(`${t("msg.file")} -- ${newFile.name}`);
      return false;
    },
    onRemove: () => {
      handleRemove();
      return true;
    },
    fileList: file ? [file] : [],
  };

  const onFinish = async (values) => {
    const fileType = selectedType === 1 ? "document" : 
    selectedType === 4 ? "text" : 
    null;

    if (selectedType === 1 && !file) {
      message.error("请选择文件");
      return;
    }

    if (selectedType === 4 && !values.text) {
      message.error("请输入粘贴内容");
      return;
    }

    const obj = {
      fileType:fileType,
      title:values.title,
      email:values.email,
      authorFirst:values.first,
      authorLast:values.last,
      text:selectedType === 4 ? values.text : null,
      wordFile:selectedType === 1 ? file : null,
      code:null,
    }
    setCodeInfo(obj);
    const status = await isEmail(values.email);
    if(status){
      setShowCodeModal(true);
    }else{
      setShow(true);
    }
  };
  // 用户是否注册
  const isEmail = async (email) => {
    try {
      const response = await scanApi.isEmail(email);
      if (response && response.code === 200) {
        return true;
      } else {
        return false;
      }
    } catch (error) {
      message.error(t('msg.error'));
      console.error(error);
      return false;
    }
  };

  const handleRemove = () => {
    if (file) {
      message.success(`${t("msg.del")} -- ${file.name}`);
      setFile(null);
      form.setFieldsValue({ file: null });
    }
  };

  const handleRadioChange = (e) => {
    const newType = e.target.value;
    setSelectedType(newType);

    if (newType === 1) {
      form.setFieldsValue({ text: '' });
    } else {
      setFile(null);
    }
  };

  const handleReset = () => {
    form.resetFields();
    setFile(null); 
  };

  return (
    <>
      <LoginModal
        visible={showLoginModal}
        setShow={setShowLoginModal}
        onCancel={() => setShowLoginModal(false)}
      />
      
      <Card 
        style={{ width: "100%",flex:'1',marginBottom:"10px" }}
      >
        <div className="dom-img">
          <img alt="iThenticate" style={{ width: 260 }} src={iThenticate} />
        </div>
        <p>
          {t('iThenticate_home')}
        </p>
      </Card>
      
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        autoComplete="off"
        colon={false}
      >
        <Row justify="space-between">
          <Col span={11}>
            <Form.Item
              name="last"
              label={t('personal.surname')}
              rules={[{ required: true, message: t('personal.input_surname_hint') }]}
              style={{ marginBottom: "10px" }}
            >
              <Input placeholder={t('personal.input_surname_hint')} />
            </Form.Item>
          </Col>
          <Col span={11}>
            <Form.Item
              name="first"
              label={t('personal.given_name')}
              rules={[{ required: true, message: t('personal.input_given_name_hint') }]}
              style={{ marginBottom: "10px" }}
            >
              <Input placeholder={t('personal.input_given_name_hint')} />
            </Form.Item>
          </Col>
        </Row>
        <Row justify="space-between">
          <Col span={11}>
            <Form.Item
              name="email"
              label={t("login.email")}
              rules={[{ required: true,type: 'email', message: t('login.ple_email') }]}
              style={{ marginBottom: "10px" }}
            >
              <Input placeholder={t('login.ple_email')} />
            </Form.Item>
          </Col>
          <Col span={11}>
            <Form.Item
              name="title"
              label={t('personal.title')}
              rules={[{ required: true, message: t('personal.input_title_hint') }]}
              style={{ marginBottom: "10px" }}
            >
              <Input placeholder={t('personal.input_title_hint')} />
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
            <TextArea rows={8} placeholder={t('personal.paste_text_content_hint')}/>
          </Form.Item>
        )}

        {selectedType === 1 && (
          <Form.Item
            name="file"
            label={t('personal.file_upload')}
            rules={[{ required: true, message: t('personal.select_file_hint') }]}
          >
            <div>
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
              {
              !file &&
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
                  {t("pricing.limits_word")}
                  <br />
                  {t('personal.file_restriction_3')}
                </p>
              </Dragger>
              }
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
        fileInfo={codeInfo}
        type="paper"
      />
      
      <CodeModal 
        open={showCodeModal} 
        onCancel={() => setShowCodeModal(false)} 
        codeInfo={codeInfo}
        type="paper"
      />
    </>
  );
}