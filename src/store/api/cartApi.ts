import { CARTS_URL } from "@/constants/apiRoutes";
import { api } from "../api/api";

// /api/v1/carts  POST
// /api/v1/carts All GET
// /api/v1/carts/:productId PUT
// /api/v1/carts/clear Delete
// /api/v1/carts/:productId  Delete single product

export const cartApi = api.injectEndpoints({
  endpoints: (builder) => ({
    createCart: builder.mutation({
      query: (data) => ({
        url: `${CARTS_URL}`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Cart"],
    }),
    getCarts: builder.query({
      query: () => ({
        url: CARTS_URL,
      }),
      providesTags: ["Cart"],
    }),
    updateCart: builder.mutation({
      query: (productId) => ({
        url: `${CARTS_URL}/${productId}`,
        method: "PUT",
      }),
      invalidatesTags: ["Cart"],
    }),
    deleteItemFromCart: builder.mutation({
      query: (productId) => ({
        url: `${CARTS_URL}/${productId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Cart"],
    }),
    clearCart: builder.mutation({
      query: () => ({
        url: `${CARTS_URL}/clear`,
        method: "DELETE",
      }),
      invalidatesTags: ["Cart"],
    }),
  }),
});

export const {
  useCreateCartMutation,
  useGetCartsQuery,
  useDeleteItemFromCartMutation,
  useClearCartMutation,
  useUpdateCartMutation,
} = cartApi;
