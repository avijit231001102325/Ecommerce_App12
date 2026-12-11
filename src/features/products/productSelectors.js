
import { createSelector } from "@reduxjs/toolkit";
import { selectAllProducts } from "./productSlice";

export const selectFilteredProducts = createSelector(
  [
    selectAllProducts,
    (state) => state.products.search,
    (state) => state.products.category,
    (state) => state.products.sort,
  ],
  (products, search, category, sort) => {
    let result = [...products];

    if (search) {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(
          search.toLowerCase()
        )
      );
    }

    if (category !== "All") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort(
        (a, b) => b.rating.rate - a.rating.rate
      );
    } else if (sort === "name") {
      result.sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }

    return result;
  }
);
