
import { describe, it, expect, vi } from "vitest";
import axios from "axios";

import productReducer, {
  fetchProducts,
} from "./productSlice";

vi.mock("axios");

describe("Product Async Thunk", () => {
  it("should handle successful product fetching", async () => {
    const mockProducts = [
      {
        id: 1,
        title: "Test Product",
        price: 100,
        category: "electronics",
      },
    ];

    axios.get.mockResolvedValue({
      data: mockProducts,
    });

    const dispatch = vi.fn();

    const thunk = fetchProducts();

    const result = await thunk(
      dispatch,
      () => ({}),
      undefined
    );

    expect(result.type).toBe("products/fetchProducts/fulfilled");
    expect(result.payload).toEqual(mockProducts);
  });

  it("should handle API failure", async () => {
    axios.get.mockRejectedValue(
      new Error("Network Error")
    );

    const dispatch = vi.fn();

    const thunk = fetchProducts();

    const result = await thunk(
      dispatch,
      () => ({}),
      undefined
    );

    expect(result.type).toBe("products/fetchProducts/rejected");
  });

  it("should update loading state", () => {
    const state = productReducer(
      undefined,
      fetchProducts.pending("request-id")
    );

    expect(state.loading).toBe(true);
    expect(state.error).toBe(null);
  });
});
