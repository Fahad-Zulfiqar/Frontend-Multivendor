import React, { useState } from "react";
import CommonDataTable from "@/components/common/DataTable";
import { DataTableColumn } from "mantine-datatable";
import {
  useGetVendorOrdersQuery,
  useChangeOrderStatusMutation,
} from "@/store/api/orderApi";
import { Group, Select, Tooltip } from "@mantine/core";
import { Edit } from "lucide-react";
import { getStatusColor } from "@/utils/helper";
import { Order } from "@/types/Orders";
import { useNavigate } from "react-router-dom";
import Loader from "../common/Loader";

const OrdersTable = () => {
  const navigate = useNavigate();
  const { data: ordersData, isLoading } = useGetVendorOrdersQuery(
    {},
    { refetchOnMountOrArgChange: true, refetchOnFocus: true },
  );

  const [changeOrderStatus, { isLoading: isUpdatingStatus }] =
    useChangeOrderStatusMutation();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [editingOrderId, setEditingOrderId] = useState<number | null>(null);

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
          {editingOrderId === order.id ? (
            <div
              onClick={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
            >
              <Select
                size="xs"
                w={130}
                value={order.orderStatus}
                data={[
                  { value: "pending", label: "Pending" },
                  { value: "completed", label: "Completed" },
                  { value: "cancelled", label: "Cancelled" },
                ]}
                onChange={async (value) => {
                  if (!value || value === order.orderStatus) return;

                  try {
                    await changeOrderStatus({
                      id: order.id,
                      orderStatus: value as Order["orderStatus"],
                    }).unwrap();
                    setEditingOrderId(null);
                  } catch (err) {
                    console.error("Failed to update status", err);
                  }
                }}
                disabled={isUpdatingStatus}
              />
            </div>
          ) : (
            <p
              className={`text-xs px-2  text-center rounded-md font-medium w-fit ${getStatusColor(order.orderStatus)}`}
            >
              {order.orderStatus.toUpperCase()}
            </p>
          )}
        </Group>
      ),
    },

    {
      accessor: "actions",
      title: "Action",
      render: ({ id }) => (
        <Group gap="xs" justify="center">
          <Tooltip label={"Edit Status"}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setEditingOrderId(editingOrderId === id ? null : id);
              }}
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
