import { Typography,Flex,Row,Col,Space,Button,Image,Card } from 'antd';
import viewImg from '../../assets/product/view.webp';
import FeatureLayout from '../../views/FeatureLayout';
import ViewLayout from '../../views/ViewLayout';
import SwiperLayout from '../../views/SwiperLayout';
import { useTranslation } from "react-i18next";
import { useNavigate} from "react-router-dom";
import SectionLayout from '../../components/SectionLayout';
const { Title,Paragraph } = Typography;
const CardLayout = () => {
    const { t } = useTranslation();
    const cardContents = ['content_1', 'content_2', 'content_3', 'content_4'];
    
    return (
        <Flex style={{ flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
            {cardContents.map((contentKey) => (
                <Card key={contentKey} style={{ width: 260,boxShadow:"0 0 5px 0 rgba(0,0,0,0.5)" }}>
                    <Title 
                        level={4} 
                        style={{ textAlign: "center" }}
                    >
                        {t(`iThenticate.${contentKey}`)}
                    </Title>
                    <Paragraph 
                        style={{ textAlign: "center", fontSize: "16px" }}
                    >
                        {t(`iThenticate.${contentKey}_desc`)}
                    </Paragraph>
                </Card>
            ))}
        </Flex>
    );
};

export default function IThenticate() {
    const { t } = useTranslation();
    const navigate = useNavigate();
  return (
    <div className="page-content">
        <SectionLayout ele={{
            title:t('iThenticate.detection'),
            txt:t('iThenticate.system'),
            btnTxt:t('header.get_started'),
            img:viewImg
        }}
        onBtnOnClick={()=>{navigate('/personal/scan')}}
        />
        <Flex justify='center' className='mg-w-100'>
            <Row className='mg-container'>
                <Col span={24}>
                    <Title style={{textAlign:"center"}}>{t('iThenticate.about')}</Title>
                    <Paragraph style={{textAlign:"center",fontSize: "16px"}}>
                    {t('iThenticate.content')}</Paragraph>
                    <CardLayout/>
                </Col>
            </Row>
        </Flex>
        <Flex justify='center' className='mg-w-100 mg-bg'>
            <Row className='mg-container'>
                <Col span={24}>
                    <SwiperLayout/>
                </Col>
            </Row>
        </Flex>
        <Flex justify='center' className='mg-w-100'>
            <Row className='mg-container'>
                <Col span={24}>
                    <ViewLayout/>
                </Col>
            </Row>
        </Flex>
    </div>
  );
}