import { createBrowserRouter } from "react-router-dom";

import { routes } from "./routes";
import AuthLayout from "@/components/layouts/AuthLayout";
import DefaultLayout from "@/components/layouts/DefaultLayout";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import CheckoutLayout from "@/components/layouts/CheckoutLayout";

const finalRoutes = routes.map((route) => {
  return {
    ...route,
    element:
      route.layout === "auth" ? (
        <AuthLayout>{route.element}</AuthLayout>
      ) : route.layout === "dashboard" ? (
        <DashboardLayout>{route.element}</DashboardLayout>
      ) : route.layout === "checkout" ? (
        <CheckoutLayout>{route.element}</CheckoutLayout>
      ) : (
        <DefaultLayout>{route.element}</DefaultLayout>
      ),
  };
});

const router = createBrowserRouter(finalRoutes);

export default router;
