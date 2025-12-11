import { useEffect, useState } from "react";
import {
  Form,
  Upload,
  Input,
  Button,
  Row,
  Col,
  Radio,
  message,
  Card,
  Flex,
  Spin,
} from "antd";
import { DeleteOutlined, InboxOutlined } from "@ant-design/icons";
import LoginModal from "../components/LoginModal";
import { useTranslation } from "react-i18next";
import TemporaryModal from "./TemporaryModal";
import CodeModal from "../components/PayCodeModal";
import iThenticate from "../assets/home/iThenticate.png";
import serverApi from "../api/server";
import newAuthApi from "../api/newAuth";
const { TextArea } = Input;
const { Dragger } = Upload;
export default function ThesisScan() {
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [file, setFile] = useState(null);
  const [selectedType, setSelectedType] = useState(1); // 1:文件上传，0:文本粘贴
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [show, setShow] = useState(false); //未登录
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [codeInfo, setCodeInfo] = useState({});
  const [loading, setLoading] = useState(false); //选择文件时的加载状态
  const [btnLoading, setBtnLoading] = useState(false);
  const [statInfo, setStatInfo] = useState(null); // 文件统计信息
  // 生成随机字符串
  const randomStr = (len = 6) => {
    return Math.random()
      .toString(36)
      .substring(2, 2 + len);
  };

  // 组件挂载时检查并设置默认邮箱
  useEffect(() => {
    try {
      const userInfoStr = localStorage.getItem("userInfo");
      if (userInfoStr) {
        const userInfo = JSON.parse(userInfoStr);
        // 若存在邮箱信息，设置到表单
        if (userInfo?.email) {
          form.setFieldsValue({ email: userInfo.email });
        }
      }
    } catch (error) {
      console.error("解析用户信息失败:", error);
    }
  }, [form]);

  // 文件验证逻辑
  const validateFile = (docx) => {
    const allowedExts = ["docx"];
    const ext = (docx.name.toLowerCase().split(".").pop() || "").trim();
    if (!allowedExts.includes(ext)) {
      message.error(
        t("msg.file_ext", {
          ext: ext,
          allowed: ".docx",
        })
      );
      return false;
    }
    // const maxSize = 30 * 1024 * 1024;
    // if (docx.size > maxSize) {
    //   message.error(t("msg.file_size_limit", { size: "30" }));
    //   return false;
    // }
    return true;
  };

  // 文档统计 是否正确返回
  const onStatDocument = async (docx) => {
    try {
      setLoading(true); // 开始加载

      const result = await serverApi.statDocument(docx);

      if (result.code === 200) {
        message.success(
          result.message ||
            t("msg.count_words", {
              count: result.data.words,
              amount: result.data.amount,
            })
        );
        setStatInfo({
          count: result.data.words,
          amount: result.data.amount,
          file: result.data.file,
        });
        setFile(docx);
        form.setFieldsValue({ file: docx });
      } else {
        message.warning(result?.message || t("msg.file_error"));
      }
    } catch (error) {
      message.error(t("msg.error"));
      console.error(error);
    } finally {
      setLoading(false); // 结束加载
    }
  };

  // 上传组件属性  ====  统计文档字数
  const uploadProps = {
    name: "files",
    maxCount: 1,
    accept: ".docx",
    showUploadList: false,
    beforeUpload: (newFile) => {
      if (!validateFile(newFile)) return false;
      onStatDocument(newFile);
      return false;
    },
    onRemove: () => {
      handleRemove();
      return true;
    },
    fileList: file ? [file] : [],
  };

  // 字符串转txt文件
  const stringToTxtFile = (filename, text) => {
    return new File([text], filename, {
      type: "text/plain",
    });
  };

  // 提交表单
  const onFinish = async (values) => {
    let needUpdate = false;
    const newValues = { ...values };

    // 自动生成姓
    if (!values.last) {
      newValues.last = "Last-" + randomStr();
      message.info(t("msg.auto_last_generated", { value: newValues.last }));
      needUpdate = true;
    }

    // 自动生成名
    if (!values.first) {
      newValues.first = "First-" + randomStr();
      message.info(t("msg.auto_first_generated", { value: newValues.first }));
      needUpdate = true;
    }

    // 自动生成标题
    if (!values.title) {
      newValues.title = "Title-" + randomStr(4);
      message.info(t("msg.auto_title_generated", { value: newValues.title }));
      needUpdate = true;
    }

    // 更新输入框，让用户看到自动填充的内容
    if (needUpdate) {
      form.setFieldsValue({
        last: newValues.last,
        first: newValues.first,
        title: newValues.title,
      });
    }

    // 之后用 newValues 替换原值提交
    values = newValues;

    if (!statInfo) {
      message.warning(t("msg.input_current_docx"));
      return;
    }

    if (statInfo.count > 8000) {
      message.warning("字数不能大于8000字");
      return;
    }

    // type:0 文档 1 pdf 2 图片
    const checkInfo = {
      amount: statInfo.amount,
      description: "description",
      email: values.email,
      files: [statInfo.file],
      title: values.title,
      count: statInfo.count,
      type: 0,
      firstName: values.first,
      lastName: values.last,
    };

    setCodeInfo(checkInfo);
    const status = await isRegister(values.email);
    if (status) {
      // 已注册 打开二维码弹出框
      setShowCodeModal(true);
    } else {
      // 未注册 打开临时用户弹出框
      setShow(true);
    }
  };

  const handleCheckText = async () => {
    const values = form.getFieldsValue(); // 获取 textarea 内容
    if (!values.text) {
      message.warning(t("personal.input_paste_content_hint"));
      return;
    }

    const txtFile = stringToTxtFile("data.txt", values.text);

    await onStatDocument(txtFile);
  };

  // 用户是否注册
  const isRegister = async (email) => {
    try {
      setBtnLoading(true);
      const response = await newAuthApi.isRegister(email);
      if (
        response &&
        response.code === 200 &&
        response.data.authCode !== null
      ) {
        return true;
      } else {
        return false;
      }
    } catch (error) {
      message.error(t("msg.error"));
      return false;
    } finally {
      setBtnLoading(false);
    }
  };

  // 移除文件
  const handleRemove = () => {
    if (file) {
      message.success(`${t("msg.del")} -- ${file.name}`);
      setFile(null);
      setStatInfo(null);
      form.setFieldsValue({ file: null });
    }
  };

  // 切换上传类型
  const handleRadioChange = (e) => {
    setSelectedType(e.target.value);
    setFile(null);
    setStatInfo(null);
    form.setFieldsValue({ text: "" });
  };

  // 重置表单
  const handleReset = () => {
    form.resetFields();
    setFile(null);
    setCodeInfo({});
    setStatInfo(null);
  };

  return (
    <>
      <LoginModal
        show={showLoginModal}
        setShow={setShowLoginModal}
        onCancel={() => setShowLoginModal(false)}
      />

      <Card style={{ width: "100%", flex: "1", marginBottom: "10px" }}>
        <div className="dom-img">
          <img alt="iThenticate" style={{ width: 260 }} src={iThenticate} />
        </div>
        <p>{t("iThenticate_home")}</p>
      </Card>

      <div>
        <h2>{t("read_first_use")}</h2>
        <ul style={{ lineHeight: "2", fontSize: "16px", textAlign: "justify" }}>
          <li>{t("iThenticate.li_1")}</li>
          <li>{t("iThenticate.li_2")}</li>
          <li>{t("iThenticate.li_3")}</li>
          <li>{t("iThenticate.li_4")}</li>
          <li>{t("iThenticate.li_5")}</li>
          <li>{t("iThenticate.li_6")}</li>
        </ul>
      </div>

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
              label={t("personal.surname")}
              rules={[]}
              style={{ marginBottom: "10px" }}
            >
              <Input placeholder={t("personal.input_surname_hint")} />
            </Form.Item>
          </Col>
          <Col span={11}>
            <Form.Item
              name="first"
              label={t("personal.given_name")}
              rules={[]}
              style={{ marginBottom: "10px" }}
            >
              <Input placeholder={t("personal.input_given_name_hint")} />
            </Form.Item>
          </Col>
        </Row>
        <Row justify="space-between">
          <Col span={11}>
            <Form.Item
              name="email"
              label={t("login.email")}
              rules={[
                {
                  required: true,
                  type: "email",
                  message: t("login.ple_email"),
                },
              ]}
              style={{ marginBottom: "10px" }}
            >
              <Input placeholder={t("login.ple_email")} />
            </Form.Item>
          </Col>
          <Col span={11}>
            <Form.Item
              name="title"
              label={t("personal.title")}
              rules={[]}
              style={{ marginBottom: "10px" }}
            >
              <Input placeholder={t("personal.input_title_hint")} />
            </Form.Item>
          </Col>
        </Row>
        <Radio.Group
          name="radiogroup"
          defaultValue={1}
          onChange={handleRadioChange}
          options={[
            { value: 1, label: t("personal.file_upload") },
            { value: 0, label: t("personal.text_paste") },
          ]}
          style={{ marginBottom: "16px" }}
        />

        {/* 文本粘贴 */}
        {selectedType === 0 && (
          <>
            <Form.Item
              name="text"
              label={t("personal.text_paste")}
              rules={[
                {
                  required: true,
                  message: t("personal.input_paste_content_hint"),
                },
              ]}
            >
              <Spin spinning={loading} tip={t("msg.counting_file")}>
                <TextArea
                  rows={8}
                  placeholder={t("personal.paste_text_content_hint")}
                  onChange={() => {
                    setStatInfo(null);
                    setFile(null);
                  }}
                />

                {statInfo && (
                  <div
                    className="mg-count-info"
                    style={{
                      marginTop: "10px",
                    }}
                  >
                    <span>
                      {t("count")}: <b>{statInfo.count}</b>
                    </span>
                    <span style={{ marginLeft: 12 }}>
                      {t("amount")}: <b>{statInfo.amount}</b>
                    </span>
                  </div>
                )}
              </Spin>
            </Form.Item>
          </>
        )}

        {/* 文件上传 */}
        {selectedType === 1 && (
          <Form.Item
            name="file"
            label={t("personal.file_upload")}
            rules={[
              { required: true, message: t("personal.select_file_hint") },
            ]}
          >
            <Spin spinning={loading} tip={t("msg.counting_file")}>
              <div>
                {file && (
                  <>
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

                    {/* 统计信息显示区域 */}
                    {statInfo && (
                      <div className="mg-count-info">
                        <span>
                          {t("count")}: <b>{statInfo.count}</b>
                        </span>
                        <span style={{ marginLeft: 12 }}>
                          {t("amount")}: <b>{statInfo.amount}</b>
                        </span>
                      </div>
                    )}
                  </>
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
                      {t("pricing.limits_docx_tip")}
                      <br />
                      {t("personal.file_restriction_3")}
                    </p>
                  </Dragger>
                )}
              </div>
            </Spin>
          </Form.Item>
        )}

        <Form.Item>
          <Flex justify="space-between">
            <>
              {selectedType === 0 && !statInfo && (
                <Button
                  type="primary"
                  className="mg-btn"
                  onClick={handleCheckText}
                >
                  {t("detect_text")}
                </Button>
              )}

              {(selectedType === 1 || (selectedType === 0 && statInfo)) && (
                <Button
                  type="primary"
                  htmlType="submit"
                  className="mg-btn"
                  loading={btnLoading}
                >
                  {t("personal.submit_paper")}
                </Button>
              )}
            </>

            <Button className="mg-btn" onClick={handleReset}>
              {t("personal.reset")}
            </Button>
          </Flex>
        </Form.Item>
      </Form>

      {/* 未注册弹出 */}
      <TemporaryModal
        show={show}
        setShow={setShow}
        fileInfo={codeInfo}
        type="paper"
      />

      {/* 二维码 */}
      <CodeModal
        open={showCodeModal}
        onCancel={() => setShowCodeModal(false)}
        codeInfo={codeInfo}
        onSuccess={handleReset}
      />
    </>
  );
}
