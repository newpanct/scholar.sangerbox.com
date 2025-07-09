import { Carousel, Space, Typography, Image } from "antd";
import swiper1 from "../assets/iThenticate/1.webp";
import swiper2 from "../assets/iThenticate/2.webp";
import swiper3 from "../assets/iThenticate/3.webp";
import { useTranslation } from "react-i18next";
const { Title } = Typography;
const contentStyle = {
  height: "200px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};
export default function SwiperLayout() {
  const { t } = useTranslation();
  return (
    <div className="mg-swiper" style={{ padding: "60px 0" }}>
      <Title style={{ textAlign: "center" }}>
        {t('international_publishing_institutions')}
      </Title>
      <Carousel arrows autoplay adaptiveHeight draggable>
        <div>
          <h3 style={contentStyle}>
            <Image src={swiper1} preview={false} />
          </h3>
        </div>
        <div>
          <h3 style={contentStyle}>
            <Image src={swiper2} preview={false} />
          </h3>
        </div>
        <div>
          <h3 style={contentStyle}>
            <Image src={swiper3} preview={false} />
          </h3>
        </div>
      </Carousel>
    </div>
  );
}
