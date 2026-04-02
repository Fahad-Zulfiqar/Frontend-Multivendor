import { BASE_URL } from "@/constants/apiRoutes";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "../store";

const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as RootState;
    const token = state?.persistedState.auth.userInfo?.accessToken;

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

export const api = createApi({
  baseQuery,
  tagTypes: [
    "User",
    "Shop",
    "Product",
    "Order",
    "Category",
    "Cart",
    "Dashboard",
  ],
  endpoints: () => ({}),
});
