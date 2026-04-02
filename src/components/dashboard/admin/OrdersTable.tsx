import React, { useState } from "react";
import CommonDataTable from "@/components/common/DataTable";
import { DataTableColumn } from "mantine-datatable";
import { Group } from "@mantine/core";
import { getStatusColor } from "@/utils/helper";
import { Order } from "@/types/Orders";
import { useNavigate } from "react-router-dom";

import { useGetAllOrdersQuery } from "@/store/api/dashboardApi";
import Loader from "@/components/common/Loader";

const OrdersTable = () => {
  const navigate = useNavigate();
  const { data: ordersData, isLoading } = useGetAllOrdersQuery(
    {},
    { refetchOnMountOrArgChange: true, refetchOnFocus: true },
  );

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const orders = ordersData?.data || [];

  const columns: DataTableColumn<Order>[] = [
    { accessor: "id", title: "Order ID", sortable: true },
    {
      accessor: "user",
      title: "Customer",
      sortable: true,
      render: ({ user }) => (
        <>
          <p>{user.name}</p>
          <p className="text-gray-500">{user.email}</p>
        </>
      ),
    },
    {
      accessor: "createdAt",
      title: "Date",
      sortable: true,
      render: ({ createdAt }) => new Date(createdAt).toLocaleDateString(),
    },
    { accessor: "totalItems", title: "Items", sortable: true },
    {
      accessor: "totalPrice",
      title: "Total",
      sortable: true,
      render: ({ totalPrice }) => `Rs.${totalPrice}`,
    },
    {
      accessor: "orderStatus",
      title: "Status",
      sortable: true,
      render: (order) => (
        <Group gap="xs" wrap="nowrap">
          <p
            className={`text-xs px-2  text-center rounded-md font-medium w-fit ${getStatusColor(order.orderStatus)}`}
          >
            {order.orderStatus.toUpperCase()}
          </p>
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 pb-4 border-b border-gray-100">
        <div>
          <h2 className="text-2xl font-zeroBold">My Orders</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            Track and manage customer orders
          </p>
        </div>
      </div>

      <CommonDataTable<Order>
        records={orders}
        columns={columns}
        // loading={isLoading}
        searchKeys={["id", "orderStatus"]}
        onRowClick={(order: Order) =>
          navigate(`/orders/${order.id}`, { state: { order } })
        }
        recordLabel="Orders"
        page={page}
        onPageChange={setPage}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
      />
    </div>
  );
};

export default OrdersTable;
