export type Order = {
  id: number;
  totalItems: number;
  totalPrice: number;
  orderStatus: "pending" | "completed" | "cancelled";
  createdAt: string;
  user: { name: string; email: string };
};
