import { Typography,Flex,Row,Col,Form,Input,Button,Image, Space,Select} from 'antd';
import { useTranslation } from "react-i18next";
import img from "../assets/contact/contactus-stock.webp";
const { Title } = Typography;

export default function Contact() {
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const handleFinish = (values) => {
    form.resetFields();
  };
  return (
    <div className="page-content">
        <Flex justify='center'  className='mg-w-100'>
          <Row className='mg-container'>
            <Col span={24}>
              <Title level={2}>联系我们</Title>
              <Row justify="space-between">
                <Col span={11}>
                  <Form
                    name="contact-form"
                    layout="vertical"
                    form={form}
                    onFinish={handleFinish}
                  >
                    <Form.Item
                      name="name"
                      label="Name"
                      rules={[{ required: true, message: "Please input Name" }]}
                    >
                      <Input placeholder="What's your name"/>
                    </Form.Item>
                    <Form.Item
                      name="email"
                      label="Email"
                      rules={[{ required: true, message: "Please input E-mail" }]}
                    >
                      <Input placeholder="How can we reach you" />
                    </Form.Item>
                    <Form.Item
                      name="organization"
                      label="Organization"
                      rules={[]}
                    >
                      <Input placeholder="Representing an organization" />
                    </Form.Item>
                    <Form.Item
                      name="topic"
                      label="Topic"
                      rules={[]}
                    >
                      <Select
                        showSearch
                        placeholder="Select a person"
                        filterOption={(input, option) => {
                          var _a;
                          return (
                            (_a = option === null || option === void 0 ? void 0 : option.label) !== null &&
                            _a !== void 0
                              ? _a
                              : ''
                          )
                            .toLowerCase()
                            .includes(input.toLowerCase());
                        }}
                        options={[
                          { value: '1', label: 'Product' },
                          { value: '2', label: 'Lucy' },
                          { value: '3', label: 'Tom' },
                          { value: '4', label: 'Others' },
                        ]}
                      />
                    </Form.Item>
                    <Form.Item
                      name="intro"
                      label="Intro"
                      rules={[]}
                    >
                      <Input.TextArea showCount maxLength={1000} 
                        style={{ height: 180, resize: 'none' }}/>
                    </Form.Item>
                    <div style={{ display: "flex", justifyContent: "space-evenly", marginTop: '16px' }}>
                      <Button type="primary" className='mg-'
                      htmlType="submit">
                        Submit
                      </Button>
                    </div>
                  </Form>
                </Col>
                <Col span={11}>
                  <Image src={img} alt='contactus-stock' preview={false} 
                  style={{borderRadius:"10px"}}/>
                </Col>
              </Row>
            </Col>
          </Row>
        </Flex>
    </div>
  );
}