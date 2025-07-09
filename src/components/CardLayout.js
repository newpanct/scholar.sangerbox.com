import { Typography, Flex, Space, Image } from "antd";
import { RightOutlined } from "@ant-design/icons";
import { memo } from "react";

const { Title, Text, Paragraph } = Typography;

const styles = {
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "24px",
  },
  imageWrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "50%",
    height: "380px",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0px 0px 10px 0px rgba(0, 0, 0, 0.2)",
    background:
      "radial-gradient(at bottom left,rgba(66,133,244,0.2) 50%, rgb(66,133,244) 100%)",
  },
  contentWrapper: {
    width: "46%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  title: {
    marginBottom: "16px",
    color: "#1d2129",
    fontWeight: 600,
  },
  description: {
    marginBottom: "24px",
    color: "#4e5969",
    fontSize: "18px",
    lineHeight: 1.5,
  },
  textItem: {
    marginBottom: "12px",
    color: "#636e72",
    fontSize: "16px",
  },
  img: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "90%",
    height: "auto",
    borderRadius: "8px",
    objectFit: "cover",
    boxShadow: "0px 0px 10px 0px rgba(0, 0, 0, 0.2)",
  },
};

// 图片容器组件
const ImageWrapper = ({ src, alt }) => (
  <div style={styles.imageWrapper}>
    <img src={src} alt={alt || "Card layout image"} style={styles.img} />
  </div>
);

// 内容区域组件
const CardContent = ({ item }) => (
  <div style={styles.contentWrapper}>
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <Title level={3} style={styles.title}>
        {item.title}
      </Title>
      {item.desc && (
        <Title level={4} style={{ ...styles.description, ...styles.title }}>
          {item.desc}
        </Title>
      )}
      {item.text.map((text, idx) => (
        <Paragraph key={idx} style={{ marginBottom: 0 }}>
          <Space align="center">
            <RightOutlined style={{ color: "#1890ff", marginRight: 8 }} />
            <Text style={styles.textItem}>{text}</Text>
          </Space>
        </Paragraph>
      ))}
    </Space>
  </div>
);

// 卡片布局组件
const CardLayout = memo(({ cardList, title }) => {
  return (
    <div style={styles.container}>
      {title && (
        <Title className="mg-txt-content" level={2} style={styles.title}>
          {title}
        </Title>
      )}
      <Space direction="vertical" size={48} style={{ width: "100%" }}>
        {cardList.map((item, index) => {
          const isEven = index % 2 === 0;
          const cardKey = item.id || `card-${index}`;
          return (
            <Flex
              gap="large"
              key={cardKey}
              align="center"
              style={{
                backgroundColor: "#fff",
                padding: "24px",
                borderRadius: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              }}
            >
              {isEven ? (
                <>
                  <CardContent item={item} />
                  <ImageWrapper src={item.img} alt={item.title} />
                </>
              ) : (
                <>
                  <ImageWrapper src={item.img} alt={item.title} />
                  <CardContent item={item} />
                </>
              )}
            </Flex>
          );
        })}
      </Space>
    </div>
  );
});

export default CardLayout;
