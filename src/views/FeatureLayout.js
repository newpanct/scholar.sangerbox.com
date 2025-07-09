import { Row, Col, Card, Button,Typography, Space } from 'antd';
import { 
  VideoCameraOutlined, 
  ClockCircleOutlined, 
  ApiOutlined, 
  SearchOutlined, 
  DatabaseOutlined, 
  LockOutlined 
} from '@ant-design/icons';
const { Title} = Typography;

const FeatureLayout = () => {
  const features = [
    {
      icon: VideoCameraOutlined,
      title: 'Extensive Database',
      desc: 'Leverage a vast database of over 75 million published figures to detect plagiarism.'
    },
    {
      icon: ClockCircleOutlined,
      title: 'Confidence Scores',
      desc: 'Toggle with confidence scores for each analysis to make informed decisions.'
    },
    {
      icon: ApiOutlined,
      title: 'API Access',
      desc: 'Integrate Imagetwin into peer review, publishing, and institutional workflows.'
    },
    {
      icon: SearchOutlined,
      title: 'Forensic Toolbox',
      desc: 'Use image analysis tools such as matched keypoints and filters for detailed evaluations.'
    },
    {
      icon: DatabaseOutlined,
      title: 'Private Repository',
      desc: 'Build an article database and auto-check new submissions for image duplicates.'
    },
    {
      icon: LockOutlined,
      title: 'Data Encryption',
      desc: 'Your data is protected with industry-standard encryption and security best practices.'
    }
  ];

  return (
    <div className="feature-container">
        <Title style={{textAlign:"center"}}>Powerful Features for Comprehensive Image Analysis</Title>
        <Title style={{textAlign:"center"}} level={3}>
            Imagetwin combines advanced AI with user-friendly tools to ensure research integrity at every step.
        </Title>
        <Row gutter={[30, 60]} style={{ padding: '40px'}}>
            {features.map((item, index) => (
            <Col key={index} span={8}>
                <Card
                className='mg-card-shadow'
                cover={
                    <div style={{ padding: '24px 0 0',}}>
                    <item.icon style={{ 
                        fontSize: '32px', 
                        color: '#7c4dff',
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

        <div style={{ textAlign: 'center', margin: '40px 0' }}>
            <Button
            type="primary"
            className='mg-btn mg-btn-der'
            >
            Learn More
            </Button>
        </div>

    </div>
  );
};

export default FeatureLayout;
