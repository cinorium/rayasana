import { describe, expect, it } from "vitest";
import { parseCartItems, quoteCart, INSTALL_PRICE } from "../src/config/pricing";

describe("cart quote", () => {
  it("ignores unknown products, duplicates and client-sent prices", () => {
    const items = parseCartItems([
      { kind: "product", slugOrId: "hvac-estimator", billing: "monthly", price: 1 },
      { kind: "product", slugOrId: "hvac-estimator", billing: "monthly" },
      { kind: "product", slugOrId: "nope", billing: "monthly" },
      null,
    ]);
    expect(items).toHaveLength(1);
    expect(quoteCart(items).monthly).toBe(59);
  });

  it("separates monthly and one-time charges with a two-tool discount", () => {
    const quote = quoteCart(
      parseCartItems([
        { kind: "product", slugOrId: "hvac-estimator", billing: "monthly", install: true },
        { kind: "product", slugOrId: "roofing-estimator", billing: "lifetime" },
      ])
    );
    expect(quote.monthly).toBe(56);
    expect(quote.oneTime).toBe(855 + INSTALL_PRICE);
  });
});
