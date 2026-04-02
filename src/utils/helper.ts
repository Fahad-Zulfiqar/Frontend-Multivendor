import { CheckoutItem } from "@/components/checkout/LeftSide";
import { CartItem } from "@/store/slices/cartSlice";
import { CategoryFormValues } from "@/types/Categories";
import { Product, ProductFormValues } from "@/types/Products";
import { NotepadText, Package, UsersRound } from "lucide-react";

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-PK").format(value);

export const formatDateMonthYear = (value: string): string => {
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const getOldPrice = (item: CartItem) =>
  Number(item?.data?.originalPrice || item?.data?.salePrice || 0);

export const getItemPrice = (item: CheckoutItem) =>
  Number(item?.data?.salePrice ?? item?.data?.originalPrice ?? 0);

export const getComparePrice = (item: CheckoutItem) =>
  Number(item?.data?.originalPrice ?? 0);

export const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case "pending":
      return "bg-yellow-500/20 text-yellow-400";
    case "completed":
      return "bg-green-500/20 text-green-400";
    case "cancelled":
      return "bg-red-500/20 text-red-400";
    default:
      return "bg-gray-500/20 text-gray-400";
  }
};

export const getDefaultValues = (product?: Product): ProductFormValues => ({
  productName: product?.productName || "",
  description: product?.description || "",
  brand: product?.brand || "",
  originalPrice: product?.originalPrice || "",
  salePrice: product?.salePrice,
  countInStock: product?.countInStock || "",
  onSale: product?.onSale || false,
  categories: product?.categories?.map((c) => c.id) || [],
  productImages: [],
});

export const buildFormData = (data: ProductFormValues) => {
  const formData = new FormData();

  formData.append("productName", data.productName);
  formData.append("description", data.description);
  formData.append("brand", data.brand || "");
  formData.append("price", data.originalPrice);
  formData.append("countInStock", data.countInStock);
  formData.append("onSale", String(data.onSale));

  if (data.salePrice) {
    formData.append("salePrice", data.salePrice);
  }

  formData.append("categoryIds", JSON.stringify(data.categories));

  data.productImages?.forEach((file) => {
    formData.append("productImages", file);
  });

  return formData;
};

export const CategoryFormData = (data: CategoryFormValues) => ({
  categoryName: data.categoryName,
});

export const getStatsData = (data) => {
  if (!data?.data) return [];

  const isAdmin = data.data.users;

  if (isAdmin) {
    return [
      {
        label: "Users",
        icon: UsersRound,
        bgColor: "#8B5CF6",
        value: data.data?.users?.total || 0,
      },
      {
        label: "Orders",
        icon: NotepadText,
        bgColor: "#3B82F6",
        value: data.data?.orders?.total || 0,
      },
      {
        label: "Products",
        icon: Package,
        bgColor: "#F97316",
        value: data.data?.products?.total || 0,
      },
    ];
  } else {
    return [
      {
        label: "Customers",
        icon: UsersRound,
        bgColor: "#8B5CF6",
        value: data.data?.totalCustomers || 0,
      },
      {
        label: "Orders",
        icon: NotepadText,
        bgColor: "#3B82F6",
        value: data.data?.totalOrders || 0,
      },
      {
        label: "Products",
        icon: Package,
        bgColor: "#F97316",
        value: data.data?.totalProducts || 0,
      },
    ];
  }
};

export const numberInputHandlers = {
  onWheel: (e: React.WheelEvent) => {
    (e.target as HTMLInputElement).blur();
  },
  onKeyDown: (e: React.KeyboardEvent) => {
    if (["ArrowUp", "ArrowDown", "e", "E", "-", "+"].includes(e.key)) {
      e.preventDefault();
    }
  },
};
