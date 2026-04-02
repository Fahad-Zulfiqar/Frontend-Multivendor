import {
  LayoutDashboard,
  Package,
  NotepadText,
  Users,
  Store,
  Settings,
  // FileUser,
} from "lucide-react";
import { ROUTES } from "@/constants/routes";

const getMenuItems = (role: "admin" | "vendor" | null) => {
  const commonItems = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      path: role === "admin" ? ROUTES.ADMIN_DASHBOARD : ROUTES.VENDOR_DASHBOARD,
    },
  ];

  const vendorItems = [
    {
      label: "Products",
      icon: Package,
      path: ROUTES.VENDOR_PRODUCTS_TABLE,
    },
    {
      label: "Orders",
      icon: NotepadText,
      path: ROUTES.VENDOR_ORDERS_TABLE,
    },
    {
      label: "Customers",
      icon: Users,
      path: ROUTES.VENDOR_CUSTOMERS_TABLE,
    },
    {
      label: "Shope Info",
      icon: Store,
      path: ROUTES.VENDOR_SHOP_INFO,
    },
  ];

  const adminItems = [
    {
      label: "Products",
      icon: Package,
      path: ROUTES.ADMIN_ALL_PRODUCTS_TABLE,
    },
    {
      label: "Orders",
      icon: NotepadText,
      path: ROUTES.ADMIN_ALL_ORDERS_TABLE,
    },
    // {
    //   label: "Customers",
    //   icon: Users,
    //   path: ROUTES.ADMIN_CUSTOMERS_TABLE,
    // },
    {
      label: "Users",
      // icon: BookUser,
      icon: Users,
      path: ROUTES.ADMIN_USERS_TABLE,
    },
    {
      label: "Settings",
      // icon: Store,
      icon: Settings,
      path: ROUTES.ADMIN_SETTINGS,
    },
    // {
    //   label: "Categories",
    //   icon: ChartColumnStacked,
    //   path: ROUTES.ADMIN_CATEGORIES_TABLE,
    // },
    // {
    //   label: "Vendors",
    //   icon: FileUser,
    //   path: ROUTES.ADMIN_VENDORS_TABLE,
    // },

    // {
    //   label: "Vendors",
    //   icon: BarChart3,
    //   path: ROUTES.ADMIN_VENDORS_TABLE,
    // },
    // {
    //   label: "Settings",
    //   icon: Settings,
    //   path: ROUTES.ADMIN_SETTINGS,
    // },
  ];

  const roleItems = role === "admin" ? adminItems : vendorItems;

  return [...commonItems, ...roleItems];
};

export default getMenuItems;
