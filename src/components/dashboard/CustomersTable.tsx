import React, { useState } from "react";
import CommonDataTable from "@/components/common/DataTable";
import { DataTableColumn } from "mantine-datatable";
import { useGetVendorCustomersQuery } from "@/store/api/orderApi";
import Loader from "../common/Loader";

type Customer = {
  id: number;
  name: string;
  email: string;
  role: "user" | "vendor" | "admin";
};

const CustomersTable = () => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const { data, isLoading } = useGetVendorCustomersQuery(
    {},
    { refetchOnMountOrArgChange: true, refetchOnFocus: true },
  );

  const customers = data?.data || [];

  const columns: DataTableColumn<Customer>[] = [
    {
      accessor: "id",
      title: "Customer ID",
      sortable: true,
      render: ({ id }) => id,
    },
    {
      accessor: "name",
      title: "Name",
      sortable: true,
      render: ({ name }) => name || "N/A",
    },
    {
      accessor: "email",
      title: "Email",
      sortable: true,
      render: ({ email }) => email || "N/A",
    },
  ];

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader />
      </div>
    );

  return (
    <div className="bg-white rounded-2xl border border-[#DEDEDE] shadow-sm p-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 pb-4 border-b border-gray-100">
        <div>
          <h2 className="text-2xl font-zeroBold">My Customers</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            Track and manage your customers
          </p>
        </div>
      </div>

      {/* Data Table */}
      <CommonDataTable<Customer>
        records={customers}
        columns={columns}
        // loading={isLoading}
        searchKeys={["id", "name"]}
        recordLabel="Customers"
        page={page}
        onPageChange={setPage}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
      />
    </div>
  );
};

export default CustomersTable;
