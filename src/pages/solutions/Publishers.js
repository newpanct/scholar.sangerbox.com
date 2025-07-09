import { Typography ,Flex,Row,Col,Button,Space,Image,Collapse} from 'antd';
import viewImg from '../../assets/solutions/hero-banner-publishers-small.jpg';
import FeatureLayout from '../../views/FeatureLayout';
import { useTranslation } from "react-i18next";
import { useNavigate} from "react-router-dom";
import { RightOutlined } from '@ant-design/icons';
import SectionLayout from '../../components/SectionLayout';
const { Title ,Text} = Typography;
export default function Publishers() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const items = [
      {
        key: t('publishers.Q_1'),
        label: t('publishers.Q_1'),
        children: <p>{t('publishers.back_1')}</p>,
      },
      {
        key: t('publishers.Q_2'),
        label: t('publishers.Q_2'),
        children: <p>{t('publishers.back_2')}</p>,
      },
      {
        key: t('publishers.Q_3'),
        label: t('publishers.Q_3'),
        children: <p>{t('publishers.back_3')}</p>,
      },
      {
        key: t('publishers.Q_4'),
        label: t('publishers.Q_4'),
        children: <p>{t('publishers.back_4')}</p>,
      },
      {
        key: t('publishers.Q_5'),
        label: t('publishers.Q_5'),
        children: <p>{t('publishers.back_5')}</p>,
      },
    ]
  return (
    <div className="page-content">
    <SectionLayout ele={{
      title:t('publishers.tools'),
      txt:t('publishers.platform'),
      btnTxt:t('header.contact'),
      img:viewImg,
    }} onBtnOnClick={()=>{navigate('/contact')}}
    />

      <Flex justify='center' className='mg-w-100'>
          <Row className='mg-container' gutter={10}>
              <Col span={24}>
                <Title style={{textAlign:"center"}}>
                {t('publishers.solution')}
                </Title>
                <Row justify="space-between">
                  <Col span={11}>
                    <div className='right-img'>
                      <Image alt='viewImg' preview={false}
                      src={viewImg}/>
                    </div>
                  </Col>
                  <Col span={11}>
                    <Space direction="vertical">
                      <Text style={{fontSize:"16px"}}>{t('publishers.solution_desc')}</Text>
                      {[1,2,3,4].map((index) => (
                        <Space key={index}>
                          <RightOutlined />
                          <Text style={{ fontSize: "16px" }}>
                              {t(`publishers.solution_${index}`)}
                          </Text>
                        </Space>
                      ))}
                    </Space>
                  </Col>
                </Row>
              </Col>
          </Row>
      </Flex>

      <Flex justify='center' className='mg-w-100 mg-bg'>
          <Row className='mg-container'>
              <Col span={24}>
                <Title style={{textAlign:"center"}}>
                {t('publishers.background')}
                </Title>
                <Text style={{ fontSize: "16px" }}>
                {t('publishers.desc')}
                </Text>
              </Col>
          </Row>
      </Flex>

      <Flex justify='center' className='mg-w-100'>
        <Row className='mg-container'>
          <Col span={24}>
            <Title style={{textAlign:"center"}}>
                {t('publishers.FAQS')}
            </Title>
            <Collapse style={{fontSize:"16px"}} items={items}/> 
          </Col>
        </Row>
      </Flex>
      {/* <Flex justify='center' className='mg-w-100'>
          <Row className='mg-container' style={{padding:"60px 0"}}>
              <Col span={24}>
                  <FeatureLayout/>
              </Col>
          </Row>
      </Flex> */}
    </div>
  );
}