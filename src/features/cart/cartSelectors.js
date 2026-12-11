
import { createSelector } from "@reduxjs/toolkit";

export const selectCartItems = (state) => state.cart.items;

export const selectCartSubtotal = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    )
);

export const selectCartTotals = createSelector(
  [selectCartSubtotal],
  (subtotal) => {
    const discount = subtotal >= 1000
      ? subtotal * 0.10
      : 0;

    const taxableAmount = subtotal - discount;
    const tax = taxableAmount * 0.05;

    return {
      subtotal,
      discount,
      tax,
      total: taxableAmount + tax,
    };
  }
);
