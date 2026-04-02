import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { Autoplay } from "swiper/modules";
import "@/styles/landing/globals.css";

import sliderImages from "@/_data/zeroSlider.json";
import { useEffect, useRef } from "react";

interface Props {
  currentIndex: number;
}

export default function ImageSlideshow({ currentIndex }: Props) {
  const images = sliderImages;
  const swiperRef = useRef(null);

  useEffect(() => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slideTo(currentIndex, 0);
    }
  }, [currentIndex]);
  return (
    <div className="w-full h-[80vh] relative">
      {/* Added relative positioning for overlay */}
      <Swiper
        ref={swiperRef}
        modules={[Pagination, Autoplay]}
        pagination={{
          el: ".custom-pagination",
          clickable: true,
          renderBullet: (index, className) => {
            return `<span class="${className} custom-bullet "></span>`;
          },
        }}
        spaceBetween={20}
        slidesPerView={1}
        className="rounded-3xl h-full"
      >
        {images.map((image, idx) => (
          <SwiperSlide key={idx}>
            <img
              src={image.fallbackImage}
              alt={`Slide ${idx + 1}`}
              className="w-full h-full object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="absolute  bottom-10  flex gap-1 justify-center custom-pagination z-10"></div>
    </div>
  );
}
