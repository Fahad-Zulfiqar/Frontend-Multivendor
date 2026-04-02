// type Product = {
//   id: number;
//   productName: string;
//   brand: string;
//   originalPrice: number;
//   countInStock: number;
//   productImages?: {
//     id: string;
//     productImage: string;
//   }[];
//   shopId?: string;
//   categories?: {
//     id: string;
//     categoryName: string;
//   }[];
// };

export type Product = {
  id: number;
  productName: string;
  brand: string;
  originalPrice: string;
  salePrice?: string;
  countInStock: string;
  onSale?: boolean;
  description?: string;
  productImages?: {
    id: number;
    productImage: string;
  }[];
  categories?: {
    id: number;
    categoryName: string;
  }[];
  shopId?: string;
};

export type ProductImages = {
  id: number;
  productImage: string;
};

export type ProductFormValues = {
  id?: number;
  productName: string;
  description: string;
  brand: string;
  originalPrice: string;
  salePrice?: string;
  countInStock: string;
  onSale: boolean;
  categories: number[];
  productImages?: File[];
};
