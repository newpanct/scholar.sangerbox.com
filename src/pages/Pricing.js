import { Typography, Flex, Row, Col, Space, Button,Collapse  } from 'antd';
import { CheckCircleFilled } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import {  useNavigate } from "react-router-dom";
const { Title, Paragraph, Text } = Typography;

const PricingCard = ({ 
  key,
  title, 
  price, 
  priceSubtext, 
  features, 
}) => {
  const { t } = useTranslation();  
  const navigate = useNavigate();
  return (
  <Flex vertical='vertical' className='mg-pricing-card' style={{  display: 'flex', flexDirection: 'column' }}>
    <Title level={2} style={{ margin: "0" }}>{title}</Title>
    <div>
      <Title style={{ fontSize: "0.6rem", margin: "0" }}>{price}</Title>
      <Title level={3} style={{ margin: "0" }}>
        <Paragraph>{priceSubtext}</Paragraph>
      </Title>
    </div>
    <Title level={3} style={{ textAlign: "center" }}>
      {features.map((feature, index) => (
        <Paragraph key={index}><CheckCircleFilled /> {feature}</Paragraph>
      ))}
    </Title>
    <Button className='mg-btn' type="primary"
      onClick={()=>{
        price !== "￥49"?navigate("/personal/scan?tab=1"):navigate("/personal/scan?tab=2")
      }}
    >{t('header.get_started')}</Button>
  </Flex>
  )
};


export default function Pricing() {
  
  const { t } = useTranslation();
  const items = [
    {
      key: t('pricing.Q_1'),
      label: t('pricing.Q_1'),
      children: <p>{t('pricing.back_1')}</p>,
    },
    {
      key: t('pricing.Q_2'),
      label: t('pricing.Q_2'),
      children: <p>{t('pricing.back_2')}</p>,
    },
    {
      key: t('pricing.Q_3'),
      label: t('pricing.Q_3'),
      children: <p>{t('pricing.back_3')}</p>,
    },
  ]


  const imgsCards = [
    {
      key:1,
      title: t('pricing.images'),
      price: '￥49',
      priceSubtext: t('pricing.per_scan'),
      features: [
        t('pricing.up_to_25_imgs'),
      ]
    },
  ];

  const paperCards = [
    {
      key:2,
      title: t('pricing.paper'),
      price: '￥24',
      priceSubtext: t('pricing.per_scan'),
      features: [
        t('pricing.within'),
      ]
    }
  ]


  return (
    <div className="page-content">
      <Flex justify='center'  className='mg-w-100' >
        <Row className='mg-container'>
          <Col span={24}>
            <Space direction='vertical' style={{width:"100%", textAlign: "center" }}>
              <Title>{t('pricing.top')}</Title>
              <Title level={3}>
              {t('pricing.top_desc')}
              </Title>
            </Space>
          </Col>
        </Row>
      </Flex>

      <Flex justify='center' className='mg-w-100' style={{ background: "#f5f5f5" }}>
        <Row className='mg-container'>
          
          <Col span={24}>
            <Flex vertical>
              <Title style={{textAlign:"center"}}>{t('pricing.purchases')}</Title>
                <Space direction='vertical' style={{width:"100%"}}>
                  <Flex vertical>
                    <Title level={2}>{t('personal.paper_plagiarism_check')}</Title>
                    <Flex justify="space-evenly" gap="50px">
                      {paperCards.map((card, index) => (
                        <div key={index} style={{width:"35%"}}>
                          <PricingCard {...card}/>
                        </div>
                      ))}
                      <div style={{fontSize:"16px",width:"30%"}}>
                        <Paragraph style={{fontSize:"16px"}}>
                          {t('pricing.limits_paper')}
                        </Paragraph>
                        <Paragraph>
                          <Text strong>{t('pricing.applicable_groups_title')}</Text>{t('pricing.applicable_groups_list')}
                        </Paragraph>
                        <Paragraph>
                          <Text strong>{t('pricing.warm_tip_title')}</Text>{t('pricing.warm_tip_content_pepar')}
                        </Paragraph>
                      </div>
                    </Flex>
                  </Flex>
                </Space>
                <Space direction='vertical' style={{width:"100%"}}>
                  <Flex vertical>
                    <Title level={2}>{t('personal.image_plagiarism_check')}</Title>
                    <Flex justify="space-evenly" gap="50px">
                      {imgsCards.map((card, index) => (
                        <div key={index} style={{width:"35%"}}>
                          <PricingCard {...card}/>
                        </div>
                      ))}
                      <div style={{fontSize:"16px",width:"30%"}}>
                        <Paragraph style={{fontSize:"16px"}}>
                          {t('pricing.limits_imgs')}
                        </Paragraph>
                        <Paragraph>
                          <Text strong>{t('pricing.applicable_groups_title')}</Text>{t('pricing.applicable_groups_list')}
                        </Paragraph>
                        <Paragraph>
                          <Text strong>{t('pricing.warm_tip_title')}</Text>{t('pricing.warm_tip_content_img')}
                        </Paragraph>
                      </div>
                    </Flex>
                  </Flex>
                </Space>
            </Flex>
          </Col>

        </Row>
      </Flex>

      <Flex justify='center' className='mg-w-100'>
        <Row className='mg-container'>
          <Col span={24}>
            <Title style={{textAlign:"center"}}>
                {t('pricing.FAQS')}
            </Title>
            <Collapse style={{fontSize:"16px"}} items={items}/> 
          </Col>
        </Row>
      </Flex>
    </div>
  );
}
