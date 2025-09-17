import { useState,useEffect } from "react";
import {
  Form,
  Upload,
  Input,
  Space,
  Button,
  Radio,
  Card,
  Flex,
  Col,
  Row,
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
import scanApi from "../api/scan";
import CodeModal from "../components/CodeModal";
const { Dragger } = Upload;
export default function ImgsScan() {
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  const [file, setFile] = useState(null);
  const [imgs, setImgs] = useState([]);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [selectedType, setSelectedType] = useState(1); // 单选框 文件 或图片
  const [show, setShow] = useState(false); //未登录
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
      console.error(error);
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
    if (file.size > 30 * 1024 * 1024) {
      // size限制
      message.error(`文件大小超过限制，最大支持30MB`);
      return false;
    }
    return true;
  };
  const uploadProps = {
    name: "file",
    maxCount: 1,
    accept: ".pdf,.docx",
    showUploadList: false,
    beforeUpload: (newFile) => {
      if (!validateFile(newFile)) return false;
      setFile(newFile);
      form.setFieldsValue({ file: newFile })
      message.success(`${t("msg.file")} -- ${newFile.name}`);
      return false;
    },
    onRemove: () => {
      handleFileRemove();
      return true;
    },
    fileList: file ? [file] : [],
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
    const newList = 
    mergedList.map((f) => ({
      ...f,
      status: "done", // 强制显示为完成状态（非上传中）
    }))
    const fileArray = newList.map(item => item.originFileObj);
    setImgs(newList);
  };
  const handleFileRemove = () => {
    if (file) {
      message.success(`已删除：${file.name}`);
      setFile(null);
      form.setFieldsValue({ file: null });
    }
  };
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

  const onFinish = async (values) => {
    if (selectedType === 1 && !file) {
      message.warning("请选择文件");
      return;
    }
    if (selectedType === 2 && (!imgs || imgs.length < 2)) {
      message.warning("请至少选择两张图片");
      return;
    }
    let fileType;
    if(selectedType === 1){
      const suffix = file.name.split('.').pop().toLowerCase();
      fileType = suffix;
    }else if (selectedType === 2){
      fileType = "images";
    }

    try {
      const obj = {
        fileType:fileType,
        title:values.title,
        email:values.email,
        authorFirst:values.first,
        authorLast:values.last,
        imgfiles: selectedType === 2 ? imgs: null,
        file: selectedType === 1 ? file: null,
        code:null,
      }
      setCodeInfo(obj);
      const status = await isEmail(values.email);
      if(status){
        setShowCodeModal(true);
      }else{
        setShow(true);
      }
    } catch (error) {
      console.error(error);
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
  const handleReset = () => {
    message.success("重置");
    setFile(null);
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
          <img alt="imagetwin" style={{ width: 260 }} src={imagetwin} />
          {/* <img alt="sangerbox" style={{ width: 260 }} src={sangerbox} /> */}
        </div>
        <p>{t("imagetwin_sangerbox")}</p>
      </Card>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        // onFinishFailed={onFinishFailed}
        autoComplete="off"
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
            { value: 1, label: t("personal.upload_document") },
            { value: 2, label: t("personal.upload_image") },
          ]}
          style={{ marginBottom: "16px" }}
        />
        {/* 文档上传 */}
        {selectedType === 1 && (
          <Form.Item
            name="file"
            label={t("personal.upload_document")}
            rules={[
              { required: true, message: t("personal.select_file_hint") },
            ]}
          >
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
                      onClick={handleFileRemove}
                      style={{
                        marginRight: "5px",
                        color: "#ff4d4f",
                        transition: "color 0.3s ease",
                      }}
                    />
                  </div>
                )}
                {!file && (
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
                )}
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
                  maxCount={25}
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
      <TemporaryModal show={show} setShow={setShow} 
        fileInfo={codeInfo}
        type="imgs"/>
      <CodeModal 
        open={showCodeModal} 
        onCancel={() => setShowCodeModal(false)} 
        codeInfo={codeInfo}
        type="imgs"
      />
    </>
  );
}
