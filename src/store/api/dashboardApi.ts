import { DASHBOARD_URL } from "@/constants/apiRoutes";
import { api } from "./api";

export const dashboardApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardStats: builder.query({
      query: () => ({
        url: `${DASHBOARD_URL}/stats`,
      }),
      providesTags: ["Dashboard"],
    }),
    getVendorRevenue: builder.query({
      query: (type = "monthly") => ({
        url: `${DASHBOARD_URL}/revenue?type=${type}`,
      }),
      providesTags: ["Dashboard"],
    }),
    getCategorySales: builder.query({
      query: () => ({
        url: `${DASHBOARD_URL}/category-sales`,
      }),
      providesTags: ["Dashboard"],
    }),
    getVendors: builder.query({
      query: () => ({
        url: `${DASHBOARD_URL}/vendors`,
      }),
      providesTags: ["Dashboard"],
    }),
    getUsers: builder.query({
      query: () => ({
        url: `${DASHBOARD_URL}/users`,
      }),
      providesTags: ["Dashboard"],
    }),
    getAllOrders: builder.query({
      query: () => ({
        url: `${DASHBOARD_URL}/orders`,
      }),
      providesTags: ["Dashboard"],
    }),
    getAdminDashboardStats: builder.query({
      query: () => ({
        url: `${DASHBOARD_URL}/revenue-categories-sales`,
      }),
      providesTags: ["Dashboard"],
    }),
  }),
});

export const {
  useGetDashboardStatsQuery,
  useGetVendorRevenueQuery,
  useGetCategorySalesQuery,
  useGetVendorsQuery,
  useGetUsersQuery,
  useGetAllOrdersQuery,
  useGetAdminDashboardStatsQuery,
} = dashboardApi;
