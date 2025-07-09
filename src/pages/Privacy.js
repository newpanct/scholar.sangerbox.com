import { Typography, Flex, Row, Col, Space,  } from 'antd';
import { CheckCircleFilled } from "@ant-design/icons";
const { Title} = Typography;

export default function Privacy() {

  return (
    <div className="page-content">
      <Flex justify='center'>
        <Row className='mg-home-center'>
          <Col >
            <Space direction='vertical'>
              <Title level={2}>隐私政策</Title>
            </Space>
          </Col>
        </Row>
      </Flex>
    </div>
  );
}
