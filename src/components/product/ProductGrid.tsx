import Card from "@/components/common/Card";
import Loader from "@/components/common/Loader";
import { useLocation } from "react-router-dom";

const ProductGrid = ({ products, isLoading, searchQuery }) => {
  const { pathname } = useLocation();

  const Heading =
    pathname === "/products/category/smart-watches"
      ? "Smart Watches"
      : pathname === "/products/category/earbuds"
        ? "Earbuds"
        : pathname === "/products/category/headphones"
          ? "Headphones"
          : pathname === "/products"
            ? "All Products"
            : "All Products";

  if (isLoading) return <Loader />;

  return (
    <div className="lg:flex-1">
      <h1 className="text-3xl font-zeroBold mb-6">
        {searchQuery ? `Search Results for "${searchQuery}"` : `${Heading}`}
      </h1>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4">
        {products.map((product) => (
          <Card key={product.id} {...product} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
