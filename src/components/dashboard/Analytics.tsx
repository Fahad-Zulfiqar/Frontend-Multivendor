import React from "react";
import { useGetDashboardStatsQuery } from "@/store/api/dashboardApi";
import { useGetVendorOrdersQuery } from "@/store/api/orderApi";
import { useProfileQuery } from "@/store/api/userApi";
import { useGetProductsByShopQuery } from "@/store/api/productApi";
import Loader from "@/components/common/Loader";
import { Link } from "react-router-dom";
import { getStatsData, getStatusColor } from "@/utils/helper";
import Charts from "./components/Charts";
import AdminDashboardCharts from "./admin/AdminDashboardCharts";

const Analytics = () => {
  const productsPage = 1;

  //API's

  const { data: response, isLoading } = useGetDashboardStatsQuery(
    {},
    { refetchOnMountOrArgChange: true },
  );

  const { data: ordersResponse, isLoading: ordersIsLoading } =
    useGetVendorOrdersQuery({ limit: 4 }, { refetchOnMountOrArgChange: true });

  const { data: profileData } = useProfileQuery({});
  const shopId = profileData?.data?.shop?.id;

  const { data: Products, isLoading: productIsLoading } =
    useGetProductsByShopQuery(
      { id: shopId, limit: 4, page: productsPage },
      { refetchOnMountOrArgChange: true },
    );

  const stats = getStatsData(response);

  if (isLoading) return <Loader />;

  if (!stats || stats.length === 0) {
    return (
      <div className="text-black text-center py-10">
        <p>No data available</p>
      </div>
    );
  }

  const lastOrders = ordersResponse?.data || [];
  const lastProducts = Products?.data?.data || [];

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* LEFT SIDE */}
      <div className="lg:col-span-2 space-y-6">
        {/* Stats */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;

            return (
              <div
                key={idx}
                className="bg-white rounded-md border border-gray-200 shadow-sm p-4 text-black"
              >
                <div className="flex  gap-3">
                  {Icon && (
                    <div
                      className="p-2 w-fit rounded-md"
                      style={{ backgroundColor: stat.bgColor }}
                    >
                      <Icon size={35} color="white" />
                    </div>
                  )}

                  <div>
                    <p className="text-sm font-zeroLight">{stat.label}</p>
                    <p className="text-xl font-zeroBold ">
                      {typeof stat.value === "number"
                        ? stat.value.toLocaleString()
                        : 0}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Revenue / Category Analutics */}
        {profileData?.data.role === "vendor" ? (
          <Charts />
        ) : (
          // <div className="bg-white rounded-md border border-gray-200 shadow-sm  p-5 text-black h-75">
          //   <div className="flex justify-between mb-4 border-b border-gray-200 pb-2">
          //     <h5 className="font-zeroBold text-lg">Revenue Analytics</h5>
          //   </div>

          //   <div className="h-full flex items-center justify-center text-gray-500">
          //     Chart Coming Soon
          //   </div>
          // </div>
          <AdminDashboardCharts />
        )}
      </div>

      {/* RIGHT SIDE */}
      <div className="space-y-6">
        {/* Latest Orders */}
        <div className="bg-white rounded-md border border-gray-200 shadow-sm p-5 text-black">
          <div className="flex justify-between items-center mb-5 pb-3 border-b border-gray-200">
            <h5 className="font-zeroBold text-lg">Latest Orders</h5>
            <Link
              to={
                profileData?.data?.role === "admin"
                  ? "/admin/settings"
                  : "/vendor/orders"
              }
              className="text-black font-zeroLight hover:font-zeroBold text-sm"
            >
              View all
            </Link>
          </div>

          <div className="space-y-4">
            {ordersIsLoading
              ? [1, 2, 3, 4].map((_, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    {/* Image Skeleton */}
                    <div className="w-12 h-12 shrink-0 rounded-md overflow-hidden border border-gray-200 bg-gray-300 animate-pulse" />

                    {/* Name & Items Skeleton */}
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="h-4 w-24 bg-gray-300 rounded animate-pulse" />
                      <div className="h-3 w-16 bg-gray-300 rounded animate-pulse" />
                    </div>

                    {/* Price Skeleton */}
                    <div className="h-4 w-12 bg-gray-300 rounded animate-pulse" />
                  </div>
                ))
              : lastOrders.map((order) => (
                  <div key={order.id} className="flex items-center gap-3">
                    {/* Product Image */}
                    <div className="w-12 h-12 shrink-0 rounded-md overflow-hidden border border-gray-200">
                      {order.orderItems[0]?.product?.productImages[0] && (
                        <img
                          src={
                            order.orderItems[0].product.productImages[0]
                              .productImage
                          }
                          className="w-full h-full object-contain"
                        />
                      )}
                    </div>

                    {/* Product Name & Items */}
                    <div className="flex-1 min-w-0 ">
                      <p className="text-sm truncate">
                        {order.orderItems[0]?.product?.productName}
                      </p>
                      <p className="text-xs text-gray-400">
                        items: {order.totalItems}
                      </p>
                    </div>

                    {/* Total Price & Status */}
                    <div className="text-right shrink-0">
                      <p className="text-sm font-zeroBold ">
                        Rs.{order.totalPrice.toLocaleString()}
                      </p>
                      <p
                        className={`text-xs px-2 pb-1 text-center rounded-md font-medium   ${getStatusColor(
                          order.orderStatus,
                        )}`}
                      >
                        {order.orderStatus}
                      </p>
                    </div>
                  </div>
                ))}
          </div>
        </div>

        {/* Latest Products */}

        <div className="bg-white rounded-md border border-gray-200 shadow-sm p-5 text-black">
          <div className="flex justify-between items-center mb-5 pb-3 border-b border-gray-200">
            <h5 className="font-zeroBold text-lg">Latest Products</h5>
            <Link
              to={
                profileData?.data?.role === "admin"
                  ? "/admin/settings"
                  : "/vendor/products"
              }
              className="text-black font-zeroLight hover:font-zeroBold text-sm"
            >
              View all
            </Link>
          </div>

          <div className="space-y-4">
            {productIsLoading
              ? [1, 2, 3, 4].map((_, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    {/* Image skeleton */}
                    <div className="w-12 h-12 shrink-0 rounded-md overflow-hidden border border-gray-200 bg-gray-300 animate-pulse" />

                    {/* Name skeleton */}
                    <div className="flex-1 min-w-0">
                      <div className="h-4 w-24 bg-gray-300 rounded animate-pulse" />
                    </div>

                    {/* Price skeleton */}
                    <div className="h-4 w-12 bg-gray-300 rounded animate-pulse" />
                  </div>
                ))
              : lastProducts.map((product) => (
                  <div key={product.id} className="flex items-center gap-3">
                    {/* Product Image */}
                    <div className="w-12 h-12 shrink-0 rounded-md overflow-hidden border border-gray-200">
                      <img
                        src={product.productImages?.[0]?.productImage}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    {/* Product Name */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm truncate">{product.productName}</p>
                    </div>

                    {/* Price */}
                    <p className="text-sm font-zeroBold shrink-0">
                      Rs.{product.originalPrice}
                    </p>
                  </div>
                ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
