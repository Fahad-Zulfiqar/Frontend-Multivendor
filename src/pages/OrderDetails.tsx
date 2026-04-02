import { useLocation, useNavigate } from "react-router-dom";
import { formatDateMonthYear, formatPrice } from "@/utils/helper";
import { Badge } from "@mantine/core";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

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

const OrderDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state?.order as Order;

  if (!order) {
    return <div className="p-8">Order not found</div>;
  }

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

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-328 mx-auto px-4 py-8">
        {/* Header */}
        <Button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-white  mb-6"
        >
          <ArrowLeft size={20} />
          Back to Orders
        </Button>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-zeroBold mb-2">Order #{order.id}</h1>
            <p className="text-gray-600">
              {formatDateMonthYear(order.createdAt)}
            </p>
          </div>
          <Badge
            color={getStatusColor(order.orderStatus)}
            variant="light"
            size="lg"
          >
            {order.orderStatus}
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Items */}
          <div className="lg:col-span-2">
            <div className="bg-[#f1f1f1] rounded-lg p-8">
              <h2 className="text-xl font-zeroBold mb-6">Order Items</h2>

              <div className="space-y-6">
                {order.orderItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start justify-between gap-4 pb-6 border-b border-[#dedede] last:border-0"
                  >
                    <div className="flex items-start gap-4">
                      <div className="relative">
                        <div className="flex p-1  h-20 w-20 items-center justify-center rounded-xl  border border-[#d9d9d9] bg-white">
                          <img
                            src={item.product.productImages[0]?.productImage}
                            alt={item.product.productName}
                            className="h-17 w-17 bg-[#f1f1f1]  object-contain rounded-sm"
                          />
                        </div>
                        <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-black px-1 text-xs text-white font-medium">
                          {item.quantity}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-lg font-medium">
                          {item.product.productName}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          Qty: {item.quantity}
                        </p>
                      </div>
                    </div>

                    <p className="text-lg font-zeroBold">
                      Rs {formatPrice(item.priceAtPurchase * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Summary */}
          <div className="bg-[#f1f1f1] rounded-lg p-8 h-fit">
            <h2 className="text-xl font-zeroBold mb-6">Order Summary</h2>

            <div className="space-y-4 border-b border-[#dedede] pb-4 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span>Subtotal</span>
                <span>Rs {formatPrice(order.totalPrice)}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span>Shipping</span>
                <span className="font-medium">FREE</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span>Tax</span>
                <span>Rs 0</span>
              </div>
            </div>

            <div className="flex items-end justify-between mb-6">
              <span className="text-lg font-zeroBold">Total</span>
              <div className="text-right">
                <p className="text-lg font-zeroBold">
                  Rs {formatPrice(order.totalPrice)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
