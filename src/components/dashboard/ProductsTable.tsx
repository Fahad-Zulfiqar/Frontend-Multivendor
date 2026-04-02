import CommonDataTable from "@/components/common/DataTable";
import { DataTableColumn } from "mantine-datatable";
import {
  useDeleteProductMutation,
  useGetProductsByShopQuery,
} from "@/store/api/productApi";
import { useProfileQuery } from "@/store/api/userApi";
import { Group, Tooltip } from "@mantine/core";
import { Edit, Trash } from "lucide-react";
import AddProductForm from "../forms/AddProductForm";
import { Product } from "@/types/Products";
import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Loader from "../common/Loader";
// import { Link } from "react-router-dom";

const ProductsTable = () => {
  const navigate = useNavigate();
  const { data: profileData } = useProfileQuery({});
  const shopId = profileData?.data?.shop?.id;

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const { data, isLoading, refetch } = useGetProductsByShopQuery(
    { id: shopId, limit: pageSize, page: page },
    { skip: !shopId, refetchOnMountOrArgChange: true },
  );

  const products: Product[] = data?.data?.data ?? [];

  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [loadedImages, setLoadedImages] = useState<{ [id: number]: boolean }>(
    {},
  );

  const [deleteProduct] = useDeleteProductMutation();

  const handleOpenForm = () => {
    setEditingProduct(null);
    setShowProductForm(true);
  };

  const handleCloseForm = () => {
    setShowProductForm(false);
    setEditingProduct(null);
  };

  const handleEditProduct = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingProduct(product);
    setShowProductForm(true);
  };

  const handleDeleteProduct = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation();

    if (deletingId === id) return; // prevent double click

    try {
      setDeletingId(id);

      await deleteProduct(id).unwrap();

      toast.success("Product deleted successfully");

      refetch(); // keep this
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    } finally {
      setDeletingId(null);
    }
  };

  const columns: DataTableColumn<Product>[] = [
    {
      accessor: "productName",
      title: "Name",
      sortable: true,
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
      sortable: true,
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
      sortable: true,
      render: ({ originalPrice }) => `Rs.${originalPrice}`,
    },
    {
      accessor: "countInStock",
      title: "Stock",
      sortable: true,
      render: ({ countInStock }) => (
        <span className={+countInStock > 0 ? "text-black" : "text-red-600"}>
          {countInStock}
        </span>
      ),
    },
    {
      accessor: "actions",
      title: "Actions",
      render: (product) => (
        <Group gap="sm" justify="center">
          <Tooltip label="Edit">
            <button onClick={(e) => handleEditProduct(product, e)}>
              <Edit
                className="text-black hover:text-blue-700 cursor-pointer"
                size={16}
              />
            </button>
          </Tooltip>

          <Tooltip label="Delete">
            <button
              disabled={deletingId === product.id}
              onClick={(e) => handleDeleteProduct(product.id, e)}
            >
              <Trash
                className="text-black hover:text-red-700 cursor-pointer"
                size={16}
              />
            </button>
          </Tooltip>
        </Group>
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
          button="+ Add Product"
          onAddClick={handleOpenForm}
          page={page}
          onPageChange={setPage}
          pageSize={pageSize}
          onPageSizeChange={setPageSize}
          totalRecords={data?.data?.total || 0}
        />
      </div>

      {showProductForm && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <AddProductForm
            onClose={handleCloseForm}
            editingProduct={editingProduct ?? undefined}
          />
        </div>
      )}
    </>
  );
};

export default ProductsTable;
