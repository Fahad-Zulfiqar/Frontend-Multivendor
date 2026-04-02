import { PRODUCTS_URL, SHOPS_URL } from "@/constants/apiRoutes";
import { api } from "../api/api";

// /api/v1/products  POST   -
// /api/v1/products  GET   -
// /api/v1/products/:id  DELETE -
// /api/v1/products/:id  PUT -
// /api/v1/shops/:id/products  GET -
// /api/v1/products/:id    GET -
// /api/v1/products/:id/images  PUT   -
// /api/v1/products/:id/images/:imageId  DELETE  -
// /api/v1/products/:id/categories  PUT  -

export const productApi = api.injectEndpoints({
  endpoints: (builder) => ({
    createProduct: builder.mutation({
      query: ({ shopId, formData }) => ({
        url: `/api/v1/shops/${shopId}/products`,
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Product"],
    }),
    getProducts: builder.query({
      query: ({ limit, productName, page }) => ({
        url: PRODUCTS_URL,
        params: { limit, productName, page },
      }),
      providesTags: ["Product"],
    }),
    getProductsByShop: builder.query({
      query: (data) => ({
        url: `${SHOPS_URL}/${data.id}/products`,
        params: {
          limit: data.limit,
          page: data.page,
        },
      }),
      providesTags: ["Product"],
    }),
    getProduct: builder.query({
      query: (productId) => ({
        url: `${PRODUCTS_URL}/${productId}`,
      }),
      providesTags: ["Product"],
    }),
    updateProduct: builder.mutation({
      query: ({ id, formData }) => ({
        url: `${PRODUCTS_URL}/${id}`,
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: ["Product"],
    }),
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `${PRODUCTS_URL}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Product"],
    }),
    updateProductImage: builder.mutation({
      query: (data) => ({
        url: `${PRODUCTS_URL}/${data.id}/images`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Product"],
    }),
    deleteProductImage: builder.mutation({
      query: (data) => ({
        url: `${PRODUCTS_URL}/${data.id}/images/${data.imageId}`,
        method: "DELETE",
        body: data,
      }),
      invalidatesTags: ["Product"],
    }),
    updateProductCategories: builder.mutation({
      query: (data) => ({
        url: `${PRODUCTS_URL}/${data.productId}/categories`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Product"],
    }),
  }),
});

export const {
  useCreateProductMutation,
  useGetProductsQuery,
  useGetProductsByShopQuery,
  useGetProductQuery,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useUpdateProductImageMutation,
  useDeleteProductImageMutation,
  useUpdateProductCategoriesMutation,
} = productApi;
