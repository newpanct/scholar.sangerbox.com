import { Row, Col,Image, Card, Button,Typography, Flex,Space } from 'antd';
import card1 from '../assets/home/1.webp';
const { Title} = Typography;
export default function SolutionLayout  ()  {
    const solution = [];
    return (
        <div className='solution-container'>
            <Title style={{textAlign:"center"}}>Your Solution to Preserve Image Integrity</Title>
            <Title style={{textAlign:"center"}} level={3}>
                Imagetwin is your complete solution for image integrity. Preserve trust in scientific visuals with advanced AI-powered detection. Our Image Analysis AI detects and addresses the most pressing challenges in research publishing, helping to ensure accurate and credible research.
            </Title>
            <Space direction='vertical'>
                <Flex justify="space-between">
                    <Flex style={{width:"45%"}} align="center" vertical justify="center"> 
                        <Title level={4}>AI-Generated Image Detection</Title>
                        <Title level={5}>
                        Identify AI-generated images in scientific figures and ensure the authenticity of visuals in manuscripts. Our AI-generated image detection is currently in beta.
                        </Title>
                    </Flex>
                    <Flex align="center" justify='center'
                    className='bg1'
                    style={{width:"45%",borderRadius:"25px"}}>
                        <Image src={card1} preview={false}/>
                    </Flex>
                </Flex>
                <Flex justify="space-between">
                    <Flex align="center" justify='center'
                    className='bg1'
                    style={{width:"45%",borderRadius:"25px"}}>
                        <Image src={card1} preview={false}/>
                    </Flex>
                    <Flex style={{width:"45%"}} align="center" vertical justify="center"> 
                        <Title level={4}>AI-Generated Image Detection</Title>
                        <Title level={5}>
                        Identify AI-generated images in scientific figures and ensure the authenticity of visuals in manuscripts. Our AI-generated image detection is currently in beta.
                        </Title>
                    </Flex>
                </Flex>
                <Flex justify="space-between">
                    <Flex style={{width:"45%"}} align="center" vertical justify="center"> 
                        <Title level={4}>AI-Generated Image Detection</Title>
                        <Title level={5}>
                        Identify AI-generated images in scientific figures and ensure the authenticity of visuals in manuscripts. Our AI-generated image detection is currently in beta.
                        </Title>
                    </Flex>
                    <Flex align="center" justify='center'
                    className='bg1'
                    style={{width:"45%",borderRadius:"25px"}}>
                        <Image src={card1} preview={false}/>
                    </Flex>
                </Flex>
                <Flex justify="space-between">
                    <Flex align="center" justify='center'
                    className='bg1'
                    style={{width:"45%",borderRadius:"25px"}}>
                        <Image src={card1} preview={false}/>
                    </Flex>
                    <Flex style={{width:"45%"}} align="center" vertical justify="center"> 
                        <Title level={4}>AI-Generated Image Detection</Title>
                        <Title level={5}>
                        Identify AI-generated images in scientific figures and ensure the authenticity of visuals in manuscripts. Our AI-generated image detection is currently in beta.
                        </Title>
                    </Flex>
                </Flex>
                <Flex justify="center" align="center">
                    <Button  type="primary" className='mg-btn mg-btn-der'>Learn more</Button>
                </Flex>
            </Space>
        </div>
    )
}