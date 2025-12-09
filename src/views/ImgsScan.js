import { useState, useEffect, useRef } from "react";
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
import LoginModal from "../components/LoginModal";
import { useTranslation } from "react-i18next";
import TemporaryModal from "./TemporaryModal";
import sangerbox from "../assets/SangerboxLogo.png";
import iThenticate from "../assets/home/iThenticate.png";
import imagetwin from "../assets/login.svg";
import serverApi from "../api/server";
import newAuthApi from "../api/newAuth";
import CodeModal from "../components/PayCodeModal";
import { Spin } from "antd";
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
  const [statInfo, setStatInfo] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  const statTimerRef = useRef(null);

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
      console.error(error);
    }
  }, [form]); // 依赖form实例

  // PDF统计接口调用
  const onStatPdf = async (file) => {
    try {
      setSpinning(true);
      setStatInfo(null);
      const result = await serverApi.statPdf(file);
      if (result && result.code === 200) {
        message.success(
          result.message ||
            t("msg.pages_words", {
              pages: result.data.pages,
              amount: result.data.amount,
            })
        );
        setStatInfo({
          pages: result.data.pages,
          amount: result.data.amount,
          file: [result.data.file],
        });
        setFile(file);
        form.setFieldsValue({ file: file });
      } else {
        message.warning(result?.message || t("msg.file_error"));
      }
    } catch (error) {
      message.error(t("msg.error"));
      console.error(error);
    } finally {
      setSpinning(false);
    }
  };
  // 统计图片接口调用
  // const onStatImgs = async (files) => {
  //   try {
  //     setSpinning(true);
  //     setStatInfo(null);
  //     const result = await serverApi.statImage(files);
  //     if (result && result.code === 200) {
  //       message.success(
  //         result.message ||
  //           t("msg.count_words", {
  //             count: result.data.count || 0,
  //             amount: result.data.amount,
  //           })
  //       );
  //       setStatInfo({
  //         amount: result.data.amount,
  //         file: result.data.fileUrls,
  //       });
  //     }
  //   } catch (error) {
  //     console.error(error);
  //   } finally {
  //     setSpinning(false);
  //   }
  // };

  // 统计图片接口调用（自动分批）
  
  const onStatImgs = async (files) => {
    try {
      setSpinning(true);
      setStatInfo(null);

      const BATCH_SIZE = 5;
      const fileArr = Array.from(files);
      const total = fileArr.length;

      let finalCount = 0;
      let finalAmount = 0;
      let allFileUrls = [];
      if(fileArr.length === 0) {
        return
      }

      // 按 5 张一组上传
      for (let i = 0; i < total; i += BATCH_SIZE) {
        const batch = fileArr.slice(i, i + BATCH_SIZE);

        const result = await serverApi.statImage(batch);

        if (result.code !== 200) {
          message.error(result.message || t("msg.images_failed"));
          continue;
        }

        // 累加统计数据
        finalAmount = result.data.amount || 0;
        allFileUrls = [...allFileUrls, ...(result.data.fileUrls || [])];
      }

      message.success(t("msg.stat_all_img_success",{imgs:allFileUrls.length}));
      // const fileUrlArray = allFileUrls.map(item => item.fileUrl);
      // 设置组件状态
      setStatInfo({
        amount: finalAmount,
        file: allFileUrls,
      });
    } catch (error) {
      console.error(error);
    } finally {
      setSpinning(false);
    }
  };

  // 优化文件验证逻辑
  const validateFile = (file) => {
    const allowedExts = ["pdf"];
    const ext = (file.name.toLowerCase().split(".").pop() || "").trim();
    if (!allowedExts.includes(ext)) {
      message.error(
        t("msg.file_ext", {
          ext: ext,
          allowed: ".pdf",
        })
      );
      return false;
    }
    if (file.size > 30 * 1024 * 1024) {
      message.error(t("msg.file_size_limit", { size: "30" }));
      return false;
    }
    return true;
  };
  // 上传组件属性
  const uploadProps = {
    name: "file",
    maxCount: 1,
    accept: ".pdf",
    showUploadList: false,
    beforeUpload: (newFile) => {
      if (!validateFile(newFile)) return false;
      onStatPdf(newFile);
      return false;
    },
    onRemove: () => {
      handleFileRemove();
      return true;
    },
    fileList: file ? [file] : [],
  };
  // 处理图片上传变化
  // ---- 新增一个微任务锁 ----
  const handleChange = (info) => {
    const newList = info.fileList.map((f) => ({
      ...f,
      status: "done",
    }));

    setImgs(newList);

    // ---- 统一节流统计 ----
    if (statTimerRef.current) clearTimeout(statTimerRef.current);

    statTimerRef.current = setTimeout(() => {
      const fileArray = newList.map((item) => item.originFileObj);
      onStatImgs(fileArray); // 批量统计一次
    }, 200); // 延迟一点点，让一次选择多个文件时只触发一次
  };

  // 删除已上传文件
  const handleFileRemove = () => {
    if (file) {
      message.success(`${t("msg.del")} -- ${file.name}`);
      setFile(null);
      form.setFieldsValue({ file: null });
    }
  };

  // 删除已上传图片
  const handleRemove = (file) => {
    setImgs(prev => {
      const newList = prev.filter(f => f.uid !== file.uid);
  
      // 删除 statInfo 中的对应文件
      setStatInfo(prevInfo => {
        if (!prevInfo) return null;
        return {
          ...prevInfo,
          file: prevInfo.file.filter(i => i.fileName !== file.name)
        }
      });
  
      return newList;
    });

    message.success(`${t("msg.del")} -- ${file.name}`);
  };

  // 表单提交处理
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
      if (selectedType === 2) {
        message.warning(t("msg.select_two_img"));
      } else if (selectedType === 1) {
        message.warning(t("msg.select_pdf_format"));
      }
      return;
    }

    if (selectedType === 2 && (!imgs || imgs.length < 2)) {
      message.warning(t("msg.select_two_img"));
      return;
    }
    try {
      // type:0 文档 1 pdf 2 图片
      const checkInfo = {
        amount: statInfo.amount,
        description: "description",
        email: values.email,
        files:selectedType === 1 ? statInfo.file : statInfo.file.map(item => item.fileUrl),
        title: values.title,
        count: statInfo.pages,
        type: selectedType,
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
    } catch (error) {
      console.error(error);
    }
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

  // 单选框变化处理
  const handleRadioChange = (e) => {
    setSelectedType(e.target.value);
    setImgs([]);
    setStatInfo(null);
    setFile(null);
  };

  // 重置表单
  const handleReset = () => {
    setFile(null);
    setStatInfo(null);
    setImgs([]);
    setCodeInfo({});
    form.resetFields();
  };

  return (
    <>
      <LoginModal
        show={showLoginModal}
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
            <Spin spinning={spinning} tip={t("msg.counting_file")}>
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
                        onClick={handleFileRemove}
                        style={{
                          marginRight: "5px",
                          color: "#ff4d4f",
                          transition: "color 0.3s ease",
                        }}
                      />
                    </div>
                    {statInfo && (
                      <div className="mg-count-info">
                        <span>
                          {t("pages")}: <b>{statInfo.pages}</b>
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
                      {t("pricing.limits_paper")}
                      <br />
                      {t("personal.file_restriction_3")}
                    </p>
                  </Dragger>
                )}
              </div>
            </Spin>
          </Form.Item>
        )}

        {/* 图片上传 */}
        {selectedType === 2 && (
          <Form.Item
            name="img"
            label={t("personal.upload_image")}
            rules={[
              {
                validator: () => {
                  if (statInfo) return Promise.resolve();
                  if (imgs.length > 0) return Promise.resolve();
                  return Promise.reject(t("personal.select_file_hint"));
                },
              },
            ]}
            style={{ marginBottom: "10px" }}
          >
            <div style={{textAlign:"center",marginBottom:"10px"}}>{t("upload_imgs_tip")}</div>
            <Spin spinning={spinning} tip={t("msg.counting_file")}>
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
                {statInfo && (
                  <div className="mg-count-info">
                    <span>
                      {t("images")}: <b>{imgs.length}</b>
                    </span>
                    <span style={{ marginLeft: 12 }}>
                      {t("amount")}: <b>{statInfo.amount}</b>
                    </span>
                  </div>
                )}
                <div className="mg-upload">
                  {imgs.length < 25 && (
                    <Upload
                      multiple // 支持多选
                      maxCount={25}
                      fileList={imgs} // 受控文件列表
                      onChange={handleChange}
                      // 文件上传前的验证
                      beforeUpload={(file) => {
                        const maxSize = 20 * 1024 * 1024;

                        if (file.size > maxSize) {
                          message.error(
                            t("msg.file_size_limit", { size: "20" })
                          );
                          return Upload.LIST_IGNORE;
                        }

                        if (imgs.some((item) => item.name === file.name)) {
                          message.warning(
                            t("msg.file_name_duplicate", { name: file.name })
                          );
                          return Upload.LIST_IGNORE;
                        }

                        return false;
                      }}
                      accept=".jpg, .jpeg, .png, .gif, .jfif, .bmp, .tif, .tiff, .svg., .webp"
                      showUploadList={false}
                    >
                      <Button
                        type="dashed"
                        style={{ height: "40px", width: "100%" }}
                      >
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
                      </Button>
                    </Upload>
                  )}
                </div>
              </div>
            </Spin>
          </Form.Item>
        )}

        <Form.Item>
          <Flex justify="space-between">
            <Button
              type="primary"
              htmlType="submit"
              className="mg-btn"
              loading={btnLoading}
            >
              {t("personal.submit_image")}
            </Button>
            <Button className="mg-btn" onClick={handleReset}>
              {t("personal.reset")}
            </Button>
          </Flex>
        </Form.Item>
      </Form>

      {/* 未注册临时弹出 */}
      <TemporaryModal
        show={show}
        setShow={setShow}
        fileInfo={codeInfo}
        type="imgs"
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
