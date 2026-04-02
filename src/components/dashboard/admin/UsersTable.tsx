import React, { useState } from "react";
import CommonDataTable from "@/components/common/DataTable";
import { DataTableColumn } from "mantine-datatable";
import { Group, Tooltip } from "@mantine/core";
import { Edit } from "lucide-react";
import { useGetUsersQuery } from "@/store/api/dashboardApi";
import Loader from "../../common/Loader";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  createdAt: string;
};

const UsersTable = () => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const { data: userData, isLoading } = useGetUsersQuery(
    {},
    { refetchOnMountOrArgChange: true },
  );
  const users = userData?.data || [];

  const columns: DataTableColumn<User>[] = [
    {
      accessor: "id",
      title: "User ID",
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
    {
      accessor: "role",
      title: "Role",
      sortable: true,
      render: ({ role }) => role || "N/A",
    },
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
          <h2 className="text-2xl font-zeroBold">My Users</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            Track and manage your users
          </p>
        </div>
      </div>

      <CommonDataTable<User>
        records={users}
        columns={columns}
        // loading={isLoading}
        searchKeys={["id", "name", "role"]}
        recordLabel="Users"
        page={page}
        onPageChange={setPage}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
      />
    </div>
  );
};

export default UsersTable;
