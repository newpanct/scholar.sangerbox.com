import { Row, Col, Card, Button,Typography, Space } from 'antd';
import { 
  VideoCameraOutlined, 
  ClockCircleOutlined, 
  ApiOutlined, 
  SearchOutlined, 
  DatabaseOutlined, 
  LockOutlined 
} from '@ant-design/icons';
import { useTranslation } from "react-i18next";
const { Title} = Typography;

const ViewLayout = () => {
  const { t } = useTranslation();
  const features = [
    {
      icon: VideoCameraOutlined,
      title: t('iThenticate.database'),
      desc: t('iThenticate.database_desc'),
    },
    {
      icon: ClockCircleOutlined,
      title: t('iThenticate.journals'),
      desc: t('iThenticate.journals_desc'),
    },
    {
      icon: ApiOutlined,
      title: t('iThenticate.report'),
      desc: t('iThenticate.report_desc'),
    },
  ];

  return (
    <div className="feature-container">
        <Row gutter={[30, 60]} style={{ padding: '40px'}}>
            {features.map((item, index) => (
            <Col key={index} span={8}>
                <Card
                className='mg-card-shadow'
                cover={
                    <div style={{ padding: '24px 0 0',}}>
                    <item.icon style={{ 
                        fontSize: '32px', 
                        marginBottom: '16px',
                    }} />
                    </div>
                }
                >
                <Card.Meta
                    title={<h3 style={{ fontSize: '18px', color: '#333', marginBottom: '12px' }}>{item.title}</h3>}
                    description={
                    <p style={{ 
                        fontSize: '16px', 
                        lineHeight: '1.6', 
                        color: '#666',
                        minHeight: '80px'  // 保持描述区域高度一致
                    }}>
                        {item.desc}
                    </p>
                    }
                />
                </Card>
            </Col>
            ))}
        </Row>
    </div>
  );
};

export default ViewLayout;
