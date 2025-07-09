import { Typography,Flex,Row,Col,Space,Card,Button,Image} from 'antd';
import viewImg from '../../assets/product/view.webp';
import FeatureLayout from '../../views/FeatureLayout';
import img1 from '../../assets/check/1.webp';
import img2 from '../../assets/check/2.webp';
import CardLayout from '../../components/CardLayout';
import { 
    VideoCameraOutlined, 
    ClockCircleOutlined, 
    ApiOutlined, 
    SearchOutlined, 
    DatabaseOutlined, 
    LockOutlined 
  } from '@ant-design/icons';
import ViewLayout from '../../views/ViewLayout';
import { useTranslation } from "react-i18next";
import { useNavigate} from "react-router-dom";
import SectionLayout from '../../components/SectionLayout';
const { Title,Paragraph } = Typography;

export default function Check() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const features = [
        {
          icon: VideoCameraOutlined,
          title: t('check.ai_Enhanced'),
          desc: t('check.ai_Enhanced_desc'),
        },
        {
          icon: ClockCircleOutlined,
          title: t('check.recognition'),
          desc: t('check.recognition_desc'),
        },
        {
          icon: ApiOutlined,
          title: t('check.visualization'),
          desc: t('check.visualization_desc'),
        },
    ];
    const cardList = [
        {
            title: t('check.duplications'),
            img: img1,
            id: 12,
            text: [
                t('check.duplications_1'),
                t('check.duplications_2'),
                t('check.duplications_3'),
            ],
        },
        {
            title: t('check.ai_powered'),
            img: img2,
            id: 11,
            text: [
                t('check.ai_powered_1'),
            ],
        },
    ];
  return (
    <div className="page-content">
        <SectionLayout ele={{
            title:t('check.tools'),
            txt:t('check.tools_desc'),
            btnTxt:t('header.get_started'),
            img:img2,
        }} onBtnOnClick={()=>{navigate('/personal/scan')}}/>
      
        <Flex justify='center' className='mg-w-100'>
            <Row className='mg-container'>
                <Col span={24}>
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
                </Col>
            </Row>
        </Flex>        
        <Flex justify='center' className='mg-w-100 mg-bg'>
            <Row className='mg-container'>
                <Col span={24}>
                    <CardLayout 
                        cardList={cardList}
                        title={t('check.img_detection')}/>
                </Col>
            </Row>
        </Flex>
    </div>
  );
}