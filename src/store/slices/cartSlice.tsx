import { addDecimal } from "@/utils/cartUtils";
import { createSlice } from "@reduxjs/toolkit";

export interface CartItem {
  data: {
    id: number;
    productId: number;
    originalPrice: number;
    salePrice: number;
    quantity: number;
    productName: string;
    countInStock: string;
    productImages: {
      id: number;
      productImage: string;
      cloudinaryPublicId: string;
    };
  };
}

 interface CartState {
  cartItem: CartItem[];
  totalPrice: string;
}

const initialState: CartState = {
  cartItem: [],
  totalPrice: "0",
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, { payload }) => {
      const item = payload.data ? payload : { data: payload };
      const existItem = state.cartItem.find((x) => x.data.id === item.data.id);
      if (existItem) {
        state.cartItem = state.cartItem.map((x) =>
          x.data.id === existItem.data.id ? item : x,
        );
      } else {
        state.cartItem = [...state.cartItem, item];
      }

      //calculate items total price
      state.totalPrice = addDecimal(
        state.cartItem.reduce(
          (acc, item) => acc + item.data.salePrice * item.data.quantity,
          0,
        ),
      );
    },
    removeFromCart: (state, { payload }) => {
      const item = payload.data ? payload : { data: payload };
      state.cartItem = state.cartItem.filter((x) => x.data.id !== item.data.id);
      //calculate items total price
      state.totalPrice = addDecimal(
        state.cartItem.reduce(
          (acc, item) => acc + item.data.salePrice * item.data.quantity,
          0,
        ),
      );
    },
  },
});

export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
