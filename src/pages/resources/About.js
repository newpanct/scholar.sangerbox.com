import { Typography, Flex, Row, Col, Image, Space } from 'antd';
import { MailFilled, LinkedinFilled } from '@ant-design/icons';
import markusImg from "../../assets/team/markus.webp";
import aliceImg from "../../assets/team/markus.webp";
import bobImg from "../../assets/team/markus.webp";
import claraImg from "../../assets/team/markus.webp";
import davidImg from "../../assets/team/markus.webp";
import emilyImg from "../../assets/team/markus.webp";
import frankImg from "../../assets/team/markus.webp";

const { Title, Text } = Typography;

const teamMembers = [
  {
    avatar: markusImg,
    name: "Markus Zlabinger",
    title: "CTO (Co-founder)",
    bio: "Markus received his Ph.D. in computer science from the Technical University of Vienna (TU Wien). He is an expert in image processing and machine learning.",
    social: [
      { icon: MailFilled, link: "mailto:markus@example.com" },
      { icon: LinkedinFilled, link: "https://linkedin.com/markus" }
    ]
  },
  {
    avatar: aliceImg,
    name: "Alice Chen",
    title: "CEO (Co-founder)",
    bio: "Alice has 10+ years experience in tech startup management. She leads business strategy and corporate development.",
    social: [
      { icon: MailFilled, link: "mailto:alice@example.com" },
      { icon: LinkedinFilled, link: "https://linkedin.com/alice" }
    ]
  },
  {
    avatar: bobImg,
    name: "Bob Li",
    title: "Lead Engineer",
    bio: "Bob is a full-stack expert with 8 years experience in SaaS development. He heads the core product engineering team.",
    social: [
      { icon: MailFilled, link: "mailto:bob@example.com" },
      { icon: LinkedinFilled, link: "https://linkedin.com/bob" }
    ]
  },
  {
    avatar: claraImg,
    name: "Clara Wang",
    title: "Design Director",
    bio: "Clara holds a master's degree in HCI from Zhejiang University. She leads product design and user experience.",
    social: [
      { icon: MailFilled, link: "mailto:clara@example.com" },
      { icon: LinkedinFilled, link: "https://linkedin.com/clara" }
    ]
  },
  {
    avatar: davidImg,
    name: "David Zhang",
    title: "QA Manager",
    bio: "David has 7 years experience in software testing. He ensures product quality through strict testing protocols.",
    social: [
      { icon: MailFilled, link: "mailto:david@example.com" },
      { icon: LinkedinFilled, link: "https://linkedin.com/david" }
    ]
  },
  {
    avatar: emilyImg,
    name: "Emily Liu",
    title: "Marketing Head",
    bio: "Emily specializes in digital marketing and brand strategy. She leads our global market expansion.",
    social: [
      { icon: MailFilled, link: "mailto:emily@example.com" },
      { icon: LinkedinFilled, link: "https://linkedin.com/emily" }
    ]
  },
  {
    avatar: frankImg,
    name: "Frank Wu",
    title: "Finance Director",
    bio: "Frank is a CPA with 12 years experience in financial management. He oversees company finance and operations.",
    social: [
      { icon: MailFilled, link: "mailto:frank@example.com" },
      { icon: LinkedinFilled, link: "https://linkedin.com/frank" }
    ]
  }
];

export default function About() {
  return (
    <div className="page-content" style={{ padding: '48px 16px' }}>
      <Flex justify="center">
        <Row className="mg-container" justify="center" gutter={[32, 48]}>
          <Col span={24}>
            <Title level={1} style={{ textAlign: 'center', marginBottom: '32px', }}>
              Meet the Team
            </Title>
            <Title level={4} style={{textAlign:"center"}}>
              We are a tech startup based in Hangzhou, China. Come and meet the team behind our company.
            </Title>
          </Col>

          {/* 团队成员卡片循环渲染 */}
          {teamMembers.map((member, index) => (
            <Col 
              key={index}
              span={12}
            >
              <div 
                style={{
                  padding: '32px 24px',
                  backgroundColor: '#fff',
                  borderRadius: '16px',
                  boxShadow: '0 4px 24px rgba(0, 0, 0, 0.08)',
                  transition: 'transform 0.2s ease',
                  height: '100%'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <Space direction="vertical" align='center' size={20} style={{ width: '100%' }}>
                  {/* 头像 */}
                  <Image
                    src={member.avatar}
                    width={160}
                    alt={member.name}
                    style={{
                      borderRadius: '50%',
                      border: '4px solid #F0F2F5',
                      margin: '0 auto'
                    }}
                    preview={false}
                  />

                  {/* 姓名 */}
                  <Title 
                    level={3} 
                    style={{ 
                      textAlign: 'center', 
                      margin: 0, 
                    }}
                  >
                    {member.name}
                  </Title>

                  {/* 职位 */}
                  <Text 
                    style={{ 
                      textAlign: 'center', 
                      color: '#667085', 
                      fontSize: '16px', 
                      fontWeight: 500,
                      display: 'block'
                    }}
                  >
                    {member.title}
                  </Text>

                  {/* 简介 */}
                  <Text 
                    style={{ 
                      textAlign: 'center', 
                      color: '#505050', 
                      lineHeight: '1.6',
                      fontSize: '14px'
                    }}
                  >
                    {member.bio}
                  </Text>

                  {/* 社交图标 */}
                  <div style={{ textAlign: 'center', marginTop: '8px' }}>
                    <Space size={16}>
                      {member.social.map((social, sIndex) => (
                        <a 
                          key={sIndex}
                          href={social.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ 
                            color: '#667085',
                            transition: 'color 0.2s ease'
                          }}
                          onMouseOver={(e) => e.currentTarget.style.color = '#1890ff'}
                          onMouseOut={(e) => e.currentTarget.style.color = '#667085'}
                        >
                          <social.icon style={{ fontSize: '20px' }} />
                        </a>
                      ))}
                    </Space>
                  </div>
                </Space>
              </div>
            </Col>
          ))}
        </Row>
      </Flex>
    </div>
  );
}
