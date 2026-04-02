import CommonDataTable from "@/components/common/DataTable";
import { DataTableColumn } from "mantine-datatable";
import { useGetProductsQuery } from "@/store/api/productApi";
import { Product } from "@/types/Products";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "@/components/common/Loader";
// import { Link } from "react-router-dom";

const ProductsTable = () => {
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  // const [search, setSearch] = useState("");

  const { data, isLoading } = useGetProductsQuery({
    page,
    limit: pageSize,
    // productName: search,
  });

  const [loadedImages, setLoadedImages] = useState<{ [id: number]: boolean }>(
    {},
  );

  const products: Product[] = data?.data?.data ?? [];

  const columns: DataTableColumn<Product>[] = [
    {
      accessor: "productName",
      title: "Name",
      // sortable: true,
      render: ({ productImages, productName, brand, id }) => {
        const image =
          productImages?.[0]?.productImage || "/images/no_poster.jpg";
        return (
          // <Link to={`/product/${id}`}>
          <div className="flex items-center gap-3">
            <div
              className={`relative w-12 h-12 rounded-lg overflow-hidden ${
                loadedImages[id] ? "bg-transparent" : "bg-gray-300"
              }`}
            >
              <img
                src={image}
                alt={productName}
                className={`w-full h-full object-contain transition-opacity duration-300 ${
                  loadedImages[id] ? "opacity-100" : "opacity-0 bg-gray-300"
                }`}
                onLoad={() =>
                  setLoadedImages((prev) => ({ ...prev, [id]: true }))
                }
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/images/no_poster.jpg";
                  setLoadedImages((prev) => ({ ...prev, [id]: true }));
                }}
              />
            </div>

            <div>
              <div className="font-medium text-sm">{productName}</div>
              <div className="text-xs text-gray-500">{brand}</div>
            </div>
          </div>
          // </Link>
        );
      },
    },
    {
      accessor: "categories",
      title: "Category",
      // sortable: true,
      render: ({ categories }) => (
        <>
          {categories?.map((category) => (
            <div key={category.id} className="text-sm py-1">
              {category.categoryName}
            </div>
          ))}
        </>
      ),
    },
    {
      accessor: "originalPrice",
      title: "Price",
      // sortable: true,
      render: ({ originalPrice }) => `Rs.${originalPrice}`,
    },
    {
      accessor: "countInStock",
      title: "Stock",
      // sortable: true,
      render: ({ countInStock }) => (
        <span className={+countInStock > 0 ? "text-black" : "text-red-600"}>
          {countInStock}
        </span>
      ),
    },
  ];

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader />
      </div>
    );

  return (
    <>
      <div className="bg-white rounded-2xl border border-[#DEDEDE] shadow-sm p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 pb-4 border-b border-gray-100">
          <div>
            <h2 className="text-2xl font-zeroBold">My Products</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              Track and manage your products
            </p>
          </div>
        </div>
        <CommonDataTable<Product>
          records={products}
          columns={columns}
          // loading={isLoading}
          searchKeys={["productName", "categories"]}
          onRowClick={(product: Product) =>
            navigate(`/product/${product.id}`, { state: { product } })
          }
          recordLabel="products"
          page={page}
          onPageChange={setPage}
          pageSize={pageSize}
          onPageSizeChange={setPageSize}
          totalRecords={data?.data?.total || 0}
         
        />
      </div>
    </>
  );
};

export default ProductsTable;
