import { CATEGORIES_URL } from "@/constants/apiRoutes";
import { api } from "../api/api";

// /api/v1/categories  All  GET -
// /api/v1/categories   POST -
// /api/v1/categories/:id PUT -
// /api/v1/categories/:id DELETE -
// /api/v1/categories/:id  Single GET - REMOVE
// /api/v1/categories/4/products GET - products associated with category

export const categoryApi = api.injectEndpoints({
  endpoints: (builder) => ({
    createCategory: builder.mutation({
      query: (formData) => ({
        url: `${CATEGORIES_URL}`,
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Category"],
    }),
    getCategories: builder.query({
      query: () => ({
        url: CATEGORIES_URL,
      }),
      providesTags: ["Category"],
    }),
    getProductsByCategory: builder.query({
      query: ({ id, limit, productName }) => ({
        url: `${CATEGORIES_URL}/${id}/products`,
        params: { limit, productName },
      }),
      providesTags: ["Category"],
    }),
    updateCategory: builder.mutation({
      query: (data) => ({
        url: `${CATEGORIES_URL}/${data.id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Category"],
    }),
    deleteCategory: builder.mutation({
      query: (id) => ({
        url: `${CATEGORIES_URL}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Category"],
    }),
  }),
});

export const {
  useCreateCategoryMutation,
  useGetCategoriesQuery,
  useGetProductsByCategoryQuery,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoryApi;
