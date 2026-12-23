import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

export default function ImageSlider({ images, delay = 4000 }) {
  return (
    <Swiper
      dir="rtl"
      modules={[Autoplay, EffectFade, Pagination]}
      effect="fade"
      loop={images.length > 1}
      autoplay={{ delay, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      className="h-full w-full [--swiper-pagination-color:#fff] [--swiper-pagination-bullet-inactive-color:#fff]"
    >
      {images.map((src, i) => (
        <SwiperSlide key={i}>
          <img
            src={src}
            alt={`بنر ${i + 1}`}
            className="h-full w-full object-cover"
            loading={i === 0 ? "eager" : "lazy"}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}