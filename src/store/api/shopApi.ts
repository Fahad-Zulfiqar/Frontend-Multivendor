import { SHOPS_URL } from "@/constants/apiRoutes";
import { api } from "../api/api";

// /api/v1/shops/:id   GET
// /api/v1/shops       POST
// /api/v1/shops/:id   PUT
// /api/v1/shops/:id/image PUT
// /api/v1/shops/:id   DELETE by admin

export const shopApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getShop: builder.query({
      query: (data) => ({
        url: `${SHOPS_URL}/${data.id}`,
      }),
      providesTags: ["Shop"],
    }),
    createShop: builder.mutation({
      query: (data) => ({
        url: SHOPS_URL,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Shop"],
    }),
    updateShop: builder.mutation({
      query: (data) => ({
        url: `${SHOPS_URL}/${data.id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Shop"],
    }),
    updateShopImage: builder.mutation({
      query: (data) => ({
        url: `${SHOPS_URL}/${data.id}/image`,
        method: "PUT",
        body: data.imageFormData,
      }),
      invalidatesTags: ["Shop"],
    }),
    deleteShopByAdmin: builder.mutation({
      query: (data) => ({
        url: `${SHOPS_URL}/${data.id}`,
        method: "DELETE",
        body: data,
      }),
      invalidatesTags: ["Shop"],
    }),
  }),
});

export const {
  useGetShopQuery,
  useCreateShopMutation,
  useUpdateShopMutation,
  useUpdateShopImageMutation,
  useDeleteShopByAdminMutation,
} = shopApi;
