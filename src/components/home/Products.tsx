import React, { useEffect, useRef, useState } from "react";
import Card from "../common/Card";
import { useGetProductsQuery } from "@/store/api/productApi";
import Loader from "../common/Loader";

const Products = ({ limit }: { limit?: number }) => {
  const { data: products, isLoading } = useGetProductsQuery({ limit });
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || isPaused) return;

    const scrollHandler = () => {
      const cardWidthWithGap = 304; // w-72 (288px) + gap-4 (16px)

      if (
        container.scrollLeft + container.clientWidth >=
        container.scrollWidth - 10
      ) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        container.scrollBy({ left: cardWidthWithGap, behavior: "smooth" });
      }
    };

    const intervalId = setInterval(scrollHandler, 2000);
    return () => clearInterval(intervalId);
  }, [products, isPaused]);

  if (isLoading) return <Loader />;

  return (
    <div
      ref={scrollContainerRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="flex gap-4 overflow-x-auto scroll-smooth"
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
    >
      {products?.data?.data.map((product) => (
        <div key={product.id} className="shrink-0 min-w-0 w-72">
          <Card {...product} />
        </div>
      ))}
    </div>
  );
};

export default Products;
