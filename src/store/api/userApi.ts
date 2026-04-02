import { USERS_URL } from "@/constants/apiRoutes";
import { api } from "../api/api";

// /api/v1/auth/login   POST
// /api/v1/auth/signup  POST
// /api/v1/auth/me      GET
// /api/v1/auth/updateProfile  PUT
// /api/v1/auth/updatePassword PUT
// /api/v1/auth/forgot-password POST
// /api/v1/auth/reset-password/:resettoken  PUT
// /api/v1/auth/refresh-token  POST

export const userApi = api.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (data) => ({
        url: `${USERS_URL}/login`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),
    register: builder.mutation({
      query: (data) => ({
        url: `${USERS_URL}/signup`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),
    refreshToken: builder.mutation({
      query: (data) => ({
        url: `${USERS_URL}/refresh-token`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),
    forgetPassword: builder.mutation({
      query: (data) => ({
        url: `${USERS_URL}/forgot-password`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),
    resetPassword: builder.mutation({
      query: (data) => ({
        url: `${USERS_URL}/reset-password/${data.token.trim()}`,
        method: "PUT",
        body: { password: data.password },
      }),
      invalidatesTags: ["User"],
    }),
    profile: builder.query({
      query: () => ({
        url: `${USERS_URL}/me`,
      }),
      providesTags: ["User"],
    }),
    updateProfile: builder.mutation({
      query: (data) => ({
        url: `${USERS_URL}/updateProfile`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),
    updateProfilePassword: builder.mutation({
      query: (data) => ({
        url: `${USERS_URL}/updatePassword`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useRefreshTokenMutation,
  useForgetPasswordMutation,
  useResetPasswordMutation,
  useProfileQuery,
  useUpdateProfileMutation,
  useUpdateProfilePasswordMutation,
} = userApi;
