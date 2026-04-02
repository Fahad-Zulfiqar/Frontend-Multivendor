import React, { useState } from "react";
import CommonDataTable from "@/components/common/DataTable";
import { DataTableColumn } from "mantine-datatable";
import {
  useDeleteCategoryMutation,
  useGetCategoriesQuery,
} from "@/store/api/categoryApi";
import { Group, Tooltip } from "@mantine/core";
import { Edit, Trash } from "lucide-react";
import { toast } from "react-toastify";
import AddCategoryForm from "../../forms/AddCategoryForm";
import Loader from "../../common/Loader";

type Category = {
  id: number;
  categoryName: string;
  createdAt: string;
};

const CategoriesTable = () => {
  const {
    data: CategoryData,
    isLoading,
    refetch,
  } = useGetCategoriesQuery({}, { refetchOnMountOrArgChange: true });
  const [deleteCategory] = useDeleteCategoryMutation();

  const categories = CategoryData?.data || [];
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const handleOpenForm = () => {
    setEditingCategory(null);
    setShowCategoryForm(true);
  };

  const handleCloseForm = () => {
    setShowCategoryForm(false);
    setEditingCategory(null);
  };

  const handleEditProduct = (category: Category, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingCategory(category);
    setShowCategoryForm(true);
  };

  const handleDeleteProduct = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation();

    if (deletingId === id) return;

    try {
      setDeletingId(id);

      await deleteCategory(id).unwrap();

      toast.success("Category deleted successfully");

      refetch();
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    } finally {
      setDeletingId(null);
    }
  };

  const columns: DataTableColumn<Category>[] = [
    {
      accessor: "id",
      title: "Category ID",
      sortable: true,
      render: ({ id }) => id,
    },
    {
      accessor: "categoryName",
      title: "Name",
      sortable: true,
      render: ({ categoryName }) => categoryName || "N/A",
    },
    {
      accessor: "createdAt",
      title: "Date",
      sortable: true,
      render: ({ createdAt }) => new Date(createdAt).toLocaleDateString(),
    },
    {
      accessor: "actions",
      title: "Action",
      render: (category) => (
        <Group gap="xs" justify="center">
          <Tooltip label={"Edit Status"}>
            <button onClick={(e) => handleEditProduct(category, e)}>
              <Edit
                className="text-black hover:text-blue-700 cursor-pointer"
                size={16}
              />
            </button>
          </Tooltip>
          <Tooltip label="Delete">
            <button
              disabled={deletingId === category.id}
              onClick={(e) => handleDeleteProduct(category.id, e)}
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
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 pb-4 border-b border-gray-100">
          <div>
            <h2 className="text-2xl font-zeroBold">My Categories</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              Track and manage your categories
            </p>
          </div>
        </div>

        {/* Data Table */}
        <CommonDataTable<Category>
          records={categories}
          columns={columns}
          // loading={isLoading}
          searchKeys={["id", "categoryName"]}
          recordLabel="Customers"
          button="+ Add Category"
          onAddClick={handleOpenForm}
          page={page}
          onPageChange={setPage}
          pageSize={pageSize}
          onPageSizeChange={setPageSize}
        />
      </div>
      {showCategoryForm && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <AddCategoryForm
            onClose={handleCloseForm}
            editingCategory={editingCategory ?? undefined}
          />
        </div>
      )}
    </>
  );
};

export default CategoriesTable;
