
import { createSlice } from "@reduxjs/toolkit";

const loadOrders = () => {
  try {
    return JSON.parse(localStorage.getItem("orders") || "[]");
  } catch {
    return [];
  }
};

const orderSlice = createSlice({
  name: "orders",

  initialState: {
    items: loadOrders(),
  },

  reducers: {
    placeOrder: (state, action) => {
      state.items.unshift(action.payload);
    },
  },
});

export const { placeOrder } = orderSlice.actions;

export default orderSlice.reducer;
