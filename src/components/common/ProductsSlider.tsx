import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { Autoplay } from "swiper/modules";
import "@/styles/landing/globals.css";
import { useRef } from "react";
import { Link } from "react-router-dom";

interface Props {
  sliderImages: {
    data: {
      products: {
        id: string;
        productImages: {
          productImage: string;
        }[];
      }[];
    };
  };
}

export default function ProductsSlider({ sliderImages }: Props) {
  const images = sliderImages;
  const swiperRef = useRef(null);

  return (
    <div className="relative w-full h-115 bg-[#F2F2F2] rounded-3xl">
      {" "}
      {/* ✅ Add fixed height */}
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
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        spaceBetween={20}
        slidesPerView={1}
        className="rounded-3xl h-full w-full"
      >
        {images?.data?.products.map((image, idx) => (
          <SwiperSlide key={idx} className="h-full w-full">
            <Link to={`/product/${image.id}`}>
              <img
                src={image.productImages[0].productImage}
                alt={`Slide ${idx + 1}`}
                className="w-full h-full object-contain"
              />
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="absolute  bottom-10  flex gap-1 justify-center custom-pagination z-10"></div>
      {/* Custom styles */}
      <style>{`
        .custom-bullet {
          display: inline-block;
          height: 8px;
          border-radius: 9999px;
          background-color: white;
          transition: width 0.3s ease, background-color 0.3s ease;
          width: 8px;
          cursor: pointer;
        }

        .swiper-pagination-bullet-active.custom-bullet {
          width: 30px;
          background-color: white;
        }
      `}</style>
    </div>
  );
}
