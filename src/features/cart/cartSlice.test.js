
import { describe, it, expect } from "vitest";

import cartReducer, {
  addToCart,
  removeFromCart,
  updateQuantity,
} from "./cartSlice";

describe("Cart Reducer", () => {
  const product = {
    id: 1,
    title: "Test Product",
    price: 100,
    quantity: 1,
  };

  it("should add a product to cart", () => {
    const state = cartReducer(
      { items: [] },
      addToCart(product)
    );

    expect(state.items).toHaveLength(1);
    expect(state.items[0].id).toBe(1);
  });

  it("should increase quantity for an existing product", () => {
    const initialState = {
      items: [{ ...product, quantity: 1 }],
    };

    const state = cartReducer(
      initialState,
      addToCart(product)
    );

    expect(state.items[0].quantity).toBe(2);
  });

  it("should update product quantity", () => {
    const state = cartReducer(
      { items: [{ ...product, quantity: 1 }] },
      updateQuantity({ id: 1, quantity: 3 })
    );

    expect(state.items[0].quantity).toBe(3);
  });

  it("should remove a product", () => {
    const state = cartReducer(
      { items: [{ ...product }] },
      removeFromCart(1)
    );

    expect(state.items).toHaveLength(0);
  });
});
