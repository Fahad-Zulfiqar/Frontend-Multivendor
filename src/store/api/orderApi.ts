import { ORDERS_URL } from "@/constants/apiRoutes";
import { api } from "../api/api";

// /api/v1/orders  POST
// /api/v1/orders All GET
// /api/v1/orders/:id GET
// /api/v1/orders/:id/cancel PUT
// /api/v1/orders/:id/status  PATCH

export const orderApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getUserOrders: builder.query({
      query: () => ({
        url: ORDERS_URL,
      }),
      providesTags: ["Order"],
    }),
    getOrder: builder.query({
      query: (data) => ({
        url: `${ORDERS_URL}/${data.id}`,
      }),
      providesTags: ["Order"],
    }),
    getVendorOrders: builder.query({
      query: ({ limit }) => ({
        url: "/api/v1/orders/vendor-orders",
        params: { limit },
      }),
      providesTags: ["Order"],
    }),
    getVendorCustomers: builder.query({
      query: () => ({
        url: "/api/v1/orders/vendor/customers",
      }),
      providesTags: ["Order"],
    }),
    getAdminOrders: builder.query({
      query: () => ({
        url: "/api/v1/admin-orders",
      }),
      providesTags: ["Order"],
    }),
    createOrder: builder.mutation({
      query: (data) => ({
        url: `${ORDERS_URL}`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Order"],
    }),
    cancelOrder: builder.mutation({
      query: (data) => ({
        url: `${ORDERS_URL}/${data.id}/cancel`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Order"],
    }),
    changeOrderStatus: builder.mutation({
      query: (data) => ({
        url: `${ORDERS_URL}/${data.id}/status`,
        method: "PATCH",
        body: { orderStatus: data.orderStatus },
      }),
      invalidatesTags: ["Order"],
    }),
  }),
});

export const {
  useCreateOrderMutation,
  useGetUserOrdersQuery,
  useGetVendorOrdersQuery,
  useGetVendorCustomersQuery,
  useGetOrderQuery,
  useCancelOrderMutation,
  useChangeOrderStatusMutation,
} = orderApi;
