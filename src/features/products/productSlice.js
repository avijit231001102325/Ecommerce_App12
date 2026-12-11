
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  category: "all",
  searchQuery: "",
};

const productSlice = createSlice({
  name: "products",
  initialState,

  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload;
    },

    setCategory: (state, action) => {
      state.category = action.payload;
    },

    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
  },
});

export const {
  setProducts,
  setCategory,
  setSearchQuery,
} = productSlice.actions;

// Selector
export const selectProductById = (state, productId) =>
  state.products.products.find(
    (product) => String(product.id) === String(productId)
  );

export default productSlice.reducer;
