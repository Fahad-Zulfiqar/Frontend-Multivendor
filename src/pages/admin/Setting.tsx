import React, { useState } from "react";
import {
  ChartColumnStacked,
  ChartNoAxesColumn,
  NotepadText,
  Package,
  Store,
  Users,
} from "lucide-react";
import ShopInfo from "@/components/dashboard/ShopInfo";
import ProductsTable from "@/components/dashboard/ProductsTable";
import OrdersTable from "@/components/dashboard/OrdersTable";
import CategoriesTable from "@/components/dashboard/admin/CategoriesTable";
import CustomersTable from "@/components/dashboard/CustomersTable";
import Charts from "@/components/dashboard/components/Charts";

const Setting = () => {
  const [menuTab, setMenuTab] = useState("shop-info");
  const renderTabButton = (
    tabId: string,
    icon: React.ReactNode,
    label: string,
  ) => (
    <button
      onClick={() => setMenuTab(tabId)}
      className={`flex ${
        menuTab === tabId
          ? "text-sm text-black pb-1 border-b border-gray-500 cursor-pointer"
          : "text-gray-400 hover:text-black cursor-pointer"
      }`}
    >
      {icon}
      <span className="text-sm font-zeroBold ml-1">{label}</span>
    </button>
  );
  return (
    <>
      <div className="max-w-190  mb-6 bg-white rounded-2xl border border-[#DEDEDE] shadow-sm p-5">
        <div className="flex items-center justify-between">
          <>
            {renderTabButton(
              "shop-info",
              <Store className="h-5 w-5" />,
              "Shop info",
            )}
            {renderTabButton(
              "product",
              <Package className="h-5 w-5" />,
              "Products",
            )}
            {renderTabButton(
              "order",
              <NotepadText className="h-5 w-5" />,
              "Orders",
            )}
            {renderTabButton(
              "customer",
              <Users className="h-5 w-5" />,
              "Customers",
            )}
            {renderTabButton(
              "category",
              <ChartColumnStacked className="h-5 w-5" />,
              "Categories",
            )}
            {renderTabButton(
              "analysis",
              <ChartNoAxesColumn className="h-5 w-5" />,
              "Analytics",
            )}
          </>
        </div>
      </div>
      {menuTab === "shop-info" && <ShopInfo />}
      {menuTab === "product" && <ProductsTable />}
      {menuTab === "order" && <OrdersTable />}
      {menuTab === "customer" && <CustomersTable />}
      {menuTab === "category" && <CategoriesTable />}
      {menuTab === "analysis" && <Charts />}
    </>
  );
};

export default Setting;
