import Paginate from "@/components/common/Pagination";
import ProductsSlider from "@/components/common/ProductsSlider";
import Section from "@/components/common/Section";
import Sidebar from "@/components/common/Sidebar";
import ProductGrid from "@/components/product/ProductGrid";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useGetProductsByCategoryQuery } from "@/store/api/categoryApi";
import { useGetProductsQuery } from "@/store/api/productApi";
import { useState } from "react";
import { useParams } from "react-router-dom";

const Product = () => {
  const { pageNumber } = useParams();
  const currentPage = pageNumber ? parseInt(pageNumber) : 1;
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebouncedValue(searchQuery, 1000);

  // Fetch data
  const { data: products, isLoading } = useGetProductsQuery({
    page: currentPage,
    productName: debouncedQuery || undefined,
  });

  const { data: productImages } = useGetProductsByCategoryQuery({
    id: 4,
    limit: 4,
  });

  // Extract data
  const totalPages = products?.data?.pages ?? 1;
  const currentPageNum = products?.data?.page ?? currentPage ?? 1;
  const productList = products?.data?.data ?? [];
  return (
    <>
      {/* Slider Section */}
      <Section py="py-6">
        <ProductsSlider sliderImages={productImages} />
      </Section>
      {/* products section */}
      <Section py="py-6">
        <div className="flex flex-col lg:flex-row gap-7.5">
          <aside className="sticky top-5 h-screen hidden lg:block">
            <Sidebar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          </aside>

          <ProductGrid
            products={productList}
            isLoading={isLoading}
            searchQuery={searchQuery}
          />
        </div>
      </Section>
      {/* Pagination */}
      <Section py="py-6">
        <Paginate pages={totalPages} page={currentPageNum} />
      </Section>
    </>
  );
};

export default Product;
