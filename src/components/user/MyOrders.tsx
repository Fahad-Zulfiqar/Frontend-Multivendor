import CommonDataTable from "@/components/common/DataTable";
import { Badge } from "@mantine/core";
import { useGetUserOrdersQuery } from "@/store/api/orderApi";
import { DataTableColumn } from "mantine-datatable";
import { useNavigate } from "react-router-dom";

type Order = {
  id: string;
  createdAt: string;
  totalItems: number;
  totalPrice: number;
  orderStatus: "pending" | "completed" | "cancelled";
  orderItems: {
    product: {
      productName: string;
      productImages: {
        productImage: string;
      }[];
    };
    quantity: number;
    priceAtPurchase: number;
  }[];
};

const MyOrders = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useGetUserOrdersQuery(
    {},
    { refetchOnMountOrArgChange: true, refetchOnFocus: true },
  );

  const orders: Order[] = data?.data || [];

  const getStatusColor = (status: Order["orderStatus"]) => {
    switch (status) {
      case "pending":
        return "yellow";
      case "completed":
        return "green";
      case "cancelled":
        return "red";
      default:
        return "gray";
    }
  };

  const columns: DataTableColumn<Order>[] = [
    { accessor: "id", title: "Order ID", sortable: true },
    {
      accessor: "productName",
      title: "Name",
      render: ({ orderItems }) => (
        <div className="flex items-center gap-2">
          <img
            className="w-12 h-12 rounded-lg object-contain hidden md:block"
            src={orderItems[0]?.product.productImages[0]?.productImage}
            alt="product"
          />
          <div>
            <div className="text-sm ">{orderItems[0]?.product.productName}</div>
            {orderItems.length > 1 && (
              <div className="text-xs text-gray-500">
                +{orderItems.length - 1} more items
              </div>
            )}
          </div>
        </div>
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
      render: ({ orderStatus }) => (
        <Badge color={getStatusColor(orderStatus)} variant="light">
          {orderStatus}
        </Badge>
      ),
    },
  ];

  return (
    <CommonDataTable<Order>
      records={orders}
      columns={columns}
      loading={isLoading}
      searchKeys={["id", "orderStatus"]}
      onRowClick={(order: Order) =>
        navigate(`/orders/${order.id}`, { state: { order } })
      }
    />
  );
};

export default MyOrders;
