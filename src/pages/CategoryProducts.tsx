import { useParams } from "react-router-dom";
import ProductsSlider from "@/components/common/ProductsSlider";
import Sidebar from "@/components/common/Sidebar";
import Section from "@/components/common/Section";
import ProductGrid from "@/components/product/ProductGrid";
import { getCategoryIdFromSlug } from "@/constants/categories";
import { useGetProductsByCategoryQuery } from "@/store/api/categoryApi";
import { useState } from "react";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

const CategoryProducts = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebouncedValue(searchQuery, 1000);
  console.log(debouncedQuery);

  // Get category ID & Name from slug
  const categoryId = getCategoryIdFromSlug(categorySlug || "");

  // Fetch products
  const { data: productsImages } = useGetProductsByCategoryQuery({
    id: categoryId,
    limit: 4,
  });

  const { data: products, isLoading } = useGetProductsByCategoryQuery({
    id: categoryId,
    productName: debouncedQuery || undefined,
  });

  const productList = products?.data?.products ?? [];

  return (
    <>
      {/* Slider Section */}
      <Section py="py-6">
        <ProductsSlider sliderImages={productsImages} />
      </Section>

      {/* Products Section */}
      <Section py="py-6">
        <div className="flex flex-col lg:flex-row gap-7.5">
          {/* Sidebar */}
          <aside className="sticky top-5 h-screen hidden lg:block">
            <Sidebar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          </aside>

          {/* Products Grid */}
          <ProductGrid
            products={productList}
            isLoading={isLoading}
            searchQuery={searchQuery}
          />
        </div>
      </Section>
    </>
  );
};

export default CategoryProducts;
