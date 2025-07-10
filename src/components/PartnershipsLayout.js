import { Typography, Flex, Row, Col, Space, Button, Card, Image } from "antd";
import { useTranslation } from "react-i18next";
import logo1 from "../assets/imagetwin/logo1.webp";
import logo2 from "../assets/imagetwin/logo2.webp";
import logo3 from "../assets/imagetwin/logo3.webp";
import logo4 from "../assets/imagetwin/logo4.webp";

import cate1 from "../assets/iThenticate/1.webp";
import cate2 from "../assets/iThenticate/2.webp";
import cate3 from "../assets/iThenticate/3.webp";
import cate4 from "../assets/iThenticate/4.webp";
import "../css/imagetwin.css";
import { useEffect, useState } from "react";
const { Title, Paragraph } = Typography;
export default function PartnershipsLayout ({status}) {
    const {t} = useTranslation();
    const [list,setList] = useState([]);
    const [txt,setTxt] = useState({});
    const partnerships = [
      {
        logo: logo1,
        url: "https://www.morressier.com/post/morressier-partners-with-imagetwin-to-provide-ai-based-image-analysis-to-protect-research-integrity",
        name: "Morressier",
        desc: t("partnerships.Morressier"),
      },
      {
        logo: logo2,
        url: "https://tnqtech.com/tnqtech-partners-with-imagetwin-to-screen-images-for-asm/",
        name: "TNQ Tech",
        desc: t("partnerships.TNQ"),
      },
      {
        logo: logo3,
        url: "https://www.kriyadocs.com/news/promoting-research-integrity-at-scale-kriyadocs-joins-forces-with-imagetwin-for-advanced-image-screening",
        name: "Kriyadocs",
        desc: t("partnerships.Kriyadocs"),
      },
      {
        logo: logo4,
        url: "https://rivervalley.io/",
        name: "River Valley",
        desc: t("partnerships.River"),
      },
    ]
    const cate = [
      {
        logo:cate1,
      },
      {
        logo:cate2,
      },
      {
        logo:cate3,
      },
      {
        logo:cate4,
      },
    ]
    useEffect(()=>{
      if(status === 'ith'){
        setList(cate);
        setTxt({
          title:t("coverage.title"),
          info:t("coverage.desc")
        });
      }else if(status === 'win'){
        setList(partnerships);
        setTxt({
          title:t("partnerships.our"),
          info:t("partnerships.our_info")
        });
      }
    },[status])
    return (
      <Flex justify="center" className="mg-w-100">
        <Row className="mg-container">
          <Col span={24}>
            <div>
              <Title
                level={2}
                style={{ textAlign: "center", marginBottom: 24 }}
              >
                {txt.title}
              </Title>
              <Paragraph
                style={{
                  textAlign: "center",
                  maxWidth: 800,
                  margin: "0 auto",
                  fontSize: 16,
                  lineHeight: 1.8,
                }}
              >
                {txt.info}
              </Paragraph>
            </div>
            <Row gutter={16}>
              {list.map((partner, index) => (
                <Col key={index} span={6} className="partner-col">
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="partner-link"
                  >
                    <Card
                      className="partner-card"
                      hoverable
                    >
                      <div className="partner-logo-container">
                        <img
                          src={partner.logo}
                          alt={`${partner.name} logo`} 
                          className="partner-logo"
                        />
                      </div>
                      <div className="partner-info">
                        <h3 className="partner-name">{partner.name}</h3>
                        <Paragraph className="partner-desc">
                          {partner.desc}
                        </Paragraph>
                      </div>
                    </Card>
                  </a>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Flex>);
}
