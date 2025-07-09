import { Typography,Row,Col,Image,Carousel, Space, Button ,Flex  } from 'antd';
import { useNavigate } from 'react-router-dom';
import img from '../assets/home/1.webp';
import thesis from '../assets/home/thesis.png';
import { useTranslation } from 'react-i18next';
import FeatureLayout from '../views/FeatureLayout';
import SolutionLayout from '../views/SolutionLayout';
import SwiperLayout from '../views/SwiperLayout';
import iThenticate from '../assets/home/iThenticate.png';
import imagetwin from "../assets/login.svg";
import sangerbox from "../assets/SangerboxLogo.png";
const { Title, Paragraph, Text, Link} = Typography;

export default function Home() {
    const { t } = useTranslation();
    const navigator = useNavigate();
  return (
    <div className="page-content">
        <Flex justify='center' className='top-view'>
            <Row className='mg-container top-view' justify="space-between">
                <Col span={11}>
                    <Space className='mg-home-space' 
                    direction='vertical' size="small">
                        <Image width={260} src={iThenticate} alt='iThenticate' preview={false}/>
                        <Title level={2} >Publish With Confidence</Title>
                        <Paragraph className='mg-size'>
                        {t('iThenticate_home')}
                        </Paragraph>
                        <Flex justify="center">
                            <Button type="primary" block 
                            onClick={()=>{navigator('/personal/scan?tab=1')}}
                            className='mg-btn'>
                            {t('personal.submit_paper')}
                            </Button>
                        </Flex>
                    </Space>
                </Col>
                <Col span={11}>
                    <div className='left-img'>
                        <Image src={img} preview={false}/>
                    </div>
                </Col>
            </Row>
        </Flex>
        <Flex justify='center' >
            <Row className='mg-container' justify="space-between">
                <Col span={11}>
                    <div className='right-img'>
                        <Image src={thesis} height={250} preview={false}/>
                    </div>
                </Col>
                <Col span={11}>
                    <Space className='mg-home-space' direction='vertical' align="start" size="small">
                        <Space>
                            <Image width={260} src={imagetwin} alt='imagetwin' preview={false}/>
                            <Image width={260} src={sangerbox} alt='sangerbox' preview={false}/>
                        </Space>
                        <Title level={2}>
                            Imagetwin & {t('sangerbox')}
                        </Title>
                        <Paragraph style={{fontSize: "16px" }}>
                        {t('imagetwin_sangerbox')}
                        </Paragraph>
                        <Flex>
                            <Button block type="primary"  onClick={()=>{navigator('/personal/scan?tab=2')}}
                            className='mg-btn'>{t('personal.submit_image')}</Button>
                        </Flex>
                    </Space>
                </Col>
            </Row>
        </Flex>
    </div>
  );
}