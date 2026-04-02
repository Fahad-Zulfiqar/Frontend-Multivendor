import React from "react";
import CommonDataTable from "@/components/common/DataTable";
import { DataTableColumn } from "mantine-datatable";
import { Group, Tooltip } from "@mantine/core";
import { Edit } from "lucide-react";
import { useGetVendorsQuery } from "@/store/api/dashboardApi";
import Loader from "../../common/Loader";

type Vendor = {
  id: number;
  name: string;
  email: string;
  role: string;
  createdAt: string;
};

const VendorsTable = () => {
  const { data: vendorsData, isLoading } = useGetVendorsQuery(
    {},
    { refetchOnMountOrArgChange: true },
  );

  const vendors = vendorsData?.data || [];
  console.log("vendors", vendors);

  const columns: DataTableColumn<Vendor>[] = [
    {
      accessor: "id",
      title: "Vendor ID",
      sortable: true,
      render: ({ id }) => id,
    },
    {
      accessor: "name",
      title: "Name",
      sortable: true,
      render: ({ name, email }) => (
        <>
          <p>{name}</p>
          <p className="text-gray-500">{email}</p>
        </>
      ),
    },
    {
      accessor: "createdAt",
      title: "Date",
      sortable: true,
      render: ({ createdAt }) => new Date(createdAt).toLocaleDateString(),
    },
    // {
    //   accessor: "role",
    //   title: "Role",
    //   sortable: true,
    //   render: ({ role }) => role || "N/A",
    // },
    {
      accessor: "actions",
      title: "Action",
      render: ({ id }) => (
        <Group gap="xs" justify="center">
          <Tooltip label={"Edit Status"}>
            <button
              // onClick={(e) => {
              //   e.stopPropagation();
              //   setEditingOrderId(editingOrderId === id ? null : id);
              // }}
              onClick={() => console.log(id)}
            >
              <Edit
                size={16}
                className={"text-black hover:text-blue-700 cursor-pointer"}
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
    <div className="bg-white rounded-2xl border border-[#DEDEDE] shadow-sm p-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 pb-4 border-b border-gray-100">
        <div>
          <h2 className="text-2xl font-zeroBold">Vendors</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            Track and manage your vendors
          </p>
        </div>
      </div>

      <CommonDataTable<Vendor>
        records={vendors}
        columns={columns}
        // loading={isLoading}
        searchKeys={["id", "name"]}
        recordLabel="Vendors"
      />
    </div>
  );
};

export default VendorsTable;
