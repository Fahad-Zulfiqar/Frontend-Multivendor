import Heading from "@/components/common/Heading";
import HeroSection from "@/components/home/HeroSection";
import Products from "@/components/home/Products";
import Services from "@/components/home/Services";
import Section from "@/components/common/Section";
import { useEffect, useState } from "react";
import sliderImages from "@/_data/zeroSlider.json";
import Categories from "@/components/home/Category";

import BestSellersProducts from "@/components/home/BestSellersProducts";
import Banner from "@/components/home/Banner";

const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % sliderImages.length);
    }, 3300);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const currentGradient = sliderImages[currentIndex].gradient;

  return (
    <>
      {/* Hero section */}
      <Section bgGradient={currentGradient} py="pt-18">
        <HeroSection currentIndex={currentIndex} />
      </Section>

      {/* Categories section */}
      <Section py="pt-18">
        <Categories />
      </Section>

      {/* First banner section */}
      <Section py="py-8">
        <Banner
          image={
            "https://cdn.shopify.com/s/files/1/0722/8106/3702/files/best-seller_1.webp?v=1768568429"
          }
        />
      </Section>

      {/* Latest Product List section */}
      <Section py="pb-4">
        <div className="pb-4">
          <Heading>Latest Products</Heading>
        </div>
        <Products limit={6} />
      </Section>

      {/* Second banner section */}
      <Section py="py-8">
        <Banner
          image={
            "https://zerolifestyle.co/cdn/shop/files/website-pubg_1.webp?v=1767858307&width=3000"
          }
        />
      </Section>

      {/* Best seller Product List section */}
      <Section py="pb-4">
        <div className="pb-4">
          <Heading>Best Sellers</Heading>
        </div>
        <BestSellersProducts id={4} limit={6} />
      </Section>

      {/* Services section */}
      <Section py="py-18">
        <Services />
      </Section>
    </>
  );
};

export default Home;
