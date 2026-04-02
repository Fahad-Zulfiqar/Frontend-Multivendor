import React, { useEffect, useRef, useState } from "react";
import Card from "../common/Card";
import { useGetProductsByCategoryQuery } from "@/store/api/categoryApi";
import Loader from "../common/Loader";

interface ProductsLimit {
  id: number;
  limit?: number;
}

const BestSellersProducts = ({ id, limit }: ProductsLimit) => {
  const { data: products, isLoading } = useGetProductsByCategoryQuery({
    id,
    limit,
  });
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollHandler = () => {
      if (isPaused) return;
      const containerWidthWithGap = 304;
      if (
        container.scrollLeft + container.clientWidth >=
        container.scrollWidth - 10
      ) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        container.scrollBy({ left: containerWidthWithGap, behavior: "smooth" });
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
      {products?.data?.products.map((product) => (
        <div key={product.id} className="shrink-0 min-w-0 w-72 ">
          <Card {...product} />
        </div>
      ))}
    </div>
  );
};

export default BestSellersProducts;
