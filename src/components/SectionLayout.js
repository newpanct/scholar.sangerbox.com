import { Flex,Row,Col,Space,Button,Image,Typography } from "antd"
const { Title, Paragraph} = Typography;
export default function SectionLayout ({ele,onBtnOnClick}) {
    return (
        <>
        <Flex justify='center'className='top-view'>
            <Row className='mg-container' justify="space-between">
                <Col span={11}>
                    <Space className='mg-home-space' 
                    direction='vertical' size="small">
                        <Title level={2}>{ele.title}</Title>
                        <Paragraph className='mg-size'>
                        {ele.txt}
                        </Paragraph>
                        <Flex justify="center">
                            <Button type="primary" block 
                            onClick={onBtnOnClick}
                            className='mg-btn'>
                            {ele.btnTxt}
                            </Button>
                        </Flex>
                    </Space>
                </Col>
                <Col span={11}>
                    {ele.img &&
                        <div className='left-img'>
                            <Image src={ele.img} height={250} preview={false}/>
                        </div>
                    }
                </Col>
            </Row>
        </Flex>
        </>
    )
}
