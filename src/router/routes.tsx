import { ROUTES } from "@/constants/routes";

import { lazy } from "react";
// const App = lazy(() => import("@/App"));
// const Home = lazy(() => import("@/pages/Home"));
import App from "@/App";
import Home from "@/pages/Home";
//user
const UserProfile = lazy(() => import("@/pages/user/MyProfile"));
const OrderDetails = lazy(() => import("@/pages/OrderDetails"));
const Products = lazy(() => import("@/pages/Product"));
const CreateShop = lazy(() => import("@/pages/CreateShop"));
const ProductCategory = lazy(() => import("@/pages/CategoryProducts"));
const ProductDetail = lazy(() => import("@/pages/ProductDetail"));
const CheckOut = lazy(() => import("@/pages/Checkout"));
const Contact = lazy(() => import("@/pages/Contact"));
//auth
const SignIn = lazy(() => import("@/pages/Auth/SignIn"));
const SignUp = lazy(() => import("@/pages/Auth/SignUp"));
const ForgotPassword = lazy(() => import("@/pages/Auth/ForgotPassword"));
const ResetPassword = lazy(() => import("@/pages/Auth/ResetPassword"));
//admin & vendor
const AdminDashboard = lazy(() => import("@/pages/admin/AdminDashboard"));
const VendorDashboard = lazy(() => import("@/pages/vendor/VendorDashoard"));
const ProductsTable = lazy(
  () => import("@/components/dashboard/ProductsTable"),
);
const AllProductsTable = lazy(
  () => import("@/components/dashboard/admin/ProductsTable"),
);
const OrdersTable = lazy(() => import("@/components/dashboard/OrdersTable"));
const AllOrdersTable = lazy(
  () => import("@/components/dashboard/admin/OrdersTable"),
);
const CustomersTable = lazy(
  () => import("@/components/dashboard/CustomersTable"),
);
const UsersTable = lazy(
  () => import("@/components/dashboard/admin/UsersTable"),
);
const VendorsTable = lazy(
  () => import("@/components/dashboard/admin/VendorsTable"),
);
const Setting = lazy(() => import("@/pages/admin/Setting"));
const ShopInfo = lazy(() => import("@/components/dashboard/ShopInfo"));

//protected routes
const ProtectedRoute = lazy(() => import("@/components/auth/ProtectedRoute"));

export const routes = [
  {
    path: ROUTES.HOME,
    element: <App />,
  },
  {
    index: true,
    element: <Home />,
  },
  {
    path: ROUTES.CONTACT,
    element: <Contact />,
  },
  {
    path: ROUTES.CHECKOUT,
    element: <CheckOut />,
    layout: "checkout",
  },
  {
    path: ROUTES.PRODUCT_DETAIL,
    element: <ProductDetail />,
  },
  {
    path: ROUTES.PRODUCTS,
    element: <Products />,
  },
  {
    path: "/orders/:id",
    element: <OrderDetails />,
  },
  {
    path: ROUTES.CREATE_SHOP,
    element: (
      <ProtectedRoute requiredRole="user">
        <CreateShop />
      </ProtectedRoute>
    ),
  },
  {
    path: `/products/page/:pageNumber`,
    element: <Products />,
  },
  {
    path: ROUTES.PRODUCT_CATEGORY,
    element: <ProductCategory />,
  },
  {
    path: ROUTES.ADMIN_DASHBOARD,
    element: (
      <ProtectedRoute requiredRole="admin">
        <AdminDashboard />
      </ProtectedRoute>
    ),
    layout: "dashboard",
  },
  {
    path: ROUTES.ADMIN_ALL_PRODUCTS_TABLE,
    element: (
      <ProtectedRoute requiredRole="admin">
        <AllProductsTable />
      </ProtectedRoute>
    ),
    layout: "dashboard",
  },
  {
    path: ROUTES.ADMIN_ALL_ORDERS_TABLE,
    element: (
      <ProtectedRoute requiredRole="admin">
        <AllOrdersTable />
      </ProtectedRoute>
    ),
    layout: "dashboard",
  },

  {
    path: ROUTES.ADMIN_SETTINGS,
    element: (
      <ProtectedRoute requiredRole="admin">
        <Setting />
      </ProtectedRoute>
    ),
    layout: "dashboard",
  },

  {
    path: ROUTES.ADMIN_USERS_TABLE,
    element: (
      <ProtectedRoute requiredRole="admin">
        <UsersTable />
      </ProtectedRoute>
    ),
    layout: "dashboard",
  },
  {
    path: ROUTES.ADMIN_VENDORS_TABLE,
    element: (
      <ProtectedRoute requiredRole="admin">
        <VendorsTable />
      </ProtectedRoute>
    ),
    layout: "dashboard",
  },
  {
    path: ROUTES.VENDOR_DASHBOARD,
    element: (
      <ProtectedRoute requiredRole="vendor">
        <VendorDashboard />
      </ProtectedRoute>
    ),
    layout: "dashboard",
  },
  {
    path: ROUTES.VENDOR_PRODUCTS_TABLE,
    element: (
      <ProtectedRoute requiredRole="vendor">
        <ProductsTable />
      </ProtectedRoute>
    ),
    layout: "dashboard",
  },
  {
    path: ROUTES.VENDOR_ORDERS_TABLE,
    element: (
      <ProtectedRoute requiredRole="vendor">
        <OrdersTable />
      </ProtectedRoute>
    ),
    layout: "dashboard",
  },
  {
    path: ROUTES.VENDOR_CUSTOMERS_TABLE,
    element: (
      <ProtectedRoute requiredRole="vendor">
        <CustomersTable />
      </ProtectedRoute>
    ),
    layout: "dashboard",
  },
  {
    path: ROUTES.VENDOR_SHOP_INFO,
    element: (
      <ProtectedRoute requiredRole="vendor">
        <ShopInfo />
      </ProtectedRoute>
    ),
    layout: "dashboard",
  },
  {
    path: ROUTES.USER_PROFILE,
    element: <UserProfile />,
  },
  { path: ROUTES.SIGN_IN, element: <SignIn />, layout: "auth" },
  { path: ROUTES.SIGN_UP, element: <SignUp />, layout: "auth" },
  { path: ROUTES.FORGOT_PASSWORD, element: <ForgotPassword />, layout: "auth" },
  { path: ROUTES.RESET_PASSWORD, element: <ResetPassword />, layout: "auth" },
];
