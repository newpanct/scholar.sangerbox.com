import { Typography, Flex, Row, Col, Divider, Affix } from "antd";
import React, { useState, useEffect } from "react";
import img from "../../assets/manual/upload-interface.webp";
const { Title, Text } = Typography;

const steps = [
  { id: "step1", title: "Log into the Imagetwin app at https://app.imagetwin.ai/" , img:img},
  { id: "step2", title:"Drag and drop your file(s) into the dedicated area or click the area and choose a file through a file selection dialog.", img:img },
  { id: "step3", title:"After reviewing the selected files, click “Scan” at the bottom of the page. There, you can also choose to save the scan for 30 days in the history tab (on top). Saved scans are only accessible and visible to you.", img:img },
  { id: "step4", title:"Congratulations! The scan has been successfully completed. Here is what the result page will look like:", img:img },
  { id: "step5", title:"This is where you can review each page. The app will show you where it has detected duplicates within the paper you have uploaded or across other publications. By clicking on a finding, the detail view opens. The details view allows you to investigate the finding further and offers a forensic toolbox.", img:img },
];

export default function Manual() {
  const [activeStepId, setActiveStepId] = useState(steps[0].id);

  // 处理目录项点击事件
  const handleStepClick = (targetId) => {
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      // 平滑滚动到目标位置
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "nearest"
      });
    }
  };

  // 滚动监听（使用IntersectionObserver实现更高效的视口检测）
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveStepId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-50px 0px -50% 0px", // 调整触发区域（顶部预留50px，底部触发区域在50%位置）
        threshold: 0.1 // 元素进入10%视口时触发
      }
    );

    // 观察所有步骤元素
    steps.forEach((step) => {
      const element = document.getElementById(step.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [steps]);

  return (
    <div className="page-content">
      <Flex justify="center" className="mg-w-100">
        <Row className="mg-container bg">
          <Row>
            {/* 目录导航 */}
            <Col span={6}>
              <Affix offsetTop={40}>
                <div style={{
                  padding: 24,
                  backgroundColor: '#f5f5f5',
                  borderRadius: 8,
                }}>
                  <Text strong style={{ 
                    fontSize: 16, 
                    marginBottom: 12, 
                    display: 'block',
                  }}>
                    Table of Contents
                  </Text>
                  {steps.map(step => (
                    <div 
                      className={`mg-step ${step.id === activeStepId ? "mg-step-active" : ""}`}
                      key={step.id}
                      onClick={() => handleStepClick(step.id)}
                      style={{backgroundColor: step.id === activeStepId ? '#3B444D' : 'transparent',}}
                    >
                      <Text style={{
                        fontSize: 14,
                      }}>
                        {step.id} {step.title.split(' ').slice(0, 3).join(' ')}...
                      </Text>
                    </div>
                  ))}
                </div>
              </Affix>
            </Col>

            <Col span={18} style={{ paddingLeft: 32 }}>
              <Title style={{ textAlign: "center", marginBottom: 40 }}>
                Your Guide to Using Product...
              </Title>
              {steps.map((step, index) => (
                <div 
                  key={step.id} 
                  id={step.id}  // 添加id用于锚点定位
                  style={{ marginBottom: 60 }}
                >
                  <Divider orientation="left" style={{ 
                    borderColor: "#3B444D", 
                    fontSize: "26px",
                  }}>
                    {step.id}
                  </Divider>
                  <Text style={{ 
                    fontSize: "18px", 
                    lineHeight: '1.6',
                    display: 'block',
                    marginBottom: step.img ? 20 : 0
                  }}>{step.title}</Text>
                  {step.img && (
                    <img 
                      alt={`step-${index}`} 
                      src={step.img} 
                      style={{ 
                        width: '100%', 
                        borderRadius: 8,
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                        marginBottom: 20
                      }}
                    />
                  )}
                </div>
              ))}
            </Col>
          </Row>
        </Row>
      </Flex>
    </div>
  );
}