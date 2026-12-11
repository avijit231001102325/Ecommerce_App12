
import { describe, it, expect } from "vitest";

import { selectCartTotals } from "./cartSelectors";

describe("Cart Selectors", () => {
  it("should calculate subtotal, discount, tax and total", () => {
    const state = {
      cart: {
        items: [
          {
            id: 1,
            price: 600,
            quantity: 2,
          },
        ],
      },
    };

    const result = selectCartTotals(state);

    expect(result.subtotal).toBe(1200);
    expect(result.discount).toBe(120);
    expect(result.tax).toBe(54);
    expect(result.total).toBe(1134);
  });

  it("should not apply discount below $1000", () => {
    const state = {
      cart: {
        items: [
          {
            id: 2,
            price: 100,
            quantity: 2,
          },
        ],
      },
    };

    const result = selectCartTotals(state);

    expect(result.subtotal).toBe(200);
    expect(result.discount).toBe(0);
    expect(result.tax).toBe(10);
    expect(result.total).toBe(210);
  });
});
