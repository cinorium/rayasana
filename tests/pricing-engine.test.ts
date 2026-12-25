import { describe, expect, it } from "vitest";
import { calculateQuote } from "@/lib/pricing/calculate-quote";
import type { BundleTierRule } from "@/types/database";

const seededTiers: BundleTierRule[] = [
  {
    id: "tier-2",
    minQuantity: 2,
    maxQuantity: 2,
    discountType: "percent",
    discountValue: 5,
    isActive: true,
  },
  {
    id: "tier-3",
    minQuantity: 3,
    maxQuantity: null,
    discountType: "percent",
    discountValue: 10,
    isActive: true,
  },
];

describe("Server-Authoritative Pricing & Discount Engine", () => {
  it("applies 0% for 1 product and preserves exact seeded price", () => {
    const quote = calculateQuote({
      items: [
        {
          productId: "mortgage",
          categoryId: "finance",
          title: "US Mortgage Calculator",
          unitPriceCents: 100000,
          quantity: 1,
        },
      ],
      bundleTiers: seededTiers,
      stackingPolicy: "stack_with_cap",
      maxTotalDiscountPercent: 30,
    });

    expect(quote.subtotalCents).toBe(100000);
    expect(quote.bundleDiscountCents).toBe(0);
    expect(quote.finalTotalCents).toBe(100000);
  });

  it("applies 5% cross-category bundle discount for 2 products", () => {
    const quote = calculateQuote({
      items: [
        {
          productId: "mortgage",
          categoryId: "finance",
          title: "US Mortgage Calculator",
          unitPriceCents: 100000,
          quantity: 1,
        },
        {
          productId: "legal",
          categoryId: "legal",
          title: "Legal Fee Calculator",
          unitPriceCents: 95000,
          quantity: 1,
        },
      ],
      bundleTiers: seededTiers,
      stackingPolicy: "stack_with_cap",
      maxTotalDiscountPercent: 30,
    });

    expect(quote.subtotalCents).toBe(195000);
    expect(quote.bundleDiscountCents).toBe(9750); // 5% of $1,950
    expect(quote.finalTotalCents).toBe(185250);
  });

  it("applies 10% bundle discount for 3+ products across categories", () => {
    const quote = calculateQuote({
      items: [
        { productId: "mortgage", categoryId: "finance", title: "Mortgage", unitPriceCents: 100000, quantity: 1 },
        { productId: "property", categoryId: "property", title: "Property", unitPriceCents: 115000, quantity: 1 },
        { productId: "legal", categoryId: "legal", title: "Legal", unitPriceCents: 95000, quantity: 1 },
      ],
      bundleTiers: seededTiers,
      stackingPolicy: "stack_with_cap",
      maxTotalDiscountPercent: 30,
    });

    expect(quote.subtotalCents).toBe(310000);
    expect(quote.bundleDiscountCents).toBe(31000); // 10% of $3,100
    expect(quote.finalTotalCents).toBe(279000);
  });

  it("supports best_discount_only stacking policy without requiring a cap", () => {
    const quote = calculateQuote({
      items: [
        { productId: "mortgage", categoryId: "finance", title: "Mortgage", unitPriceCents: 100000, quantity: 1 },
        { productId: "property", categoryId: "property", title: "Property", unitPriceCents: 115000, quantity: 1 },
      ],
      bundleTiers: seededTiers,
      coupon: {
        id: "cpn-1",
        code: "WELCOME200",
        discountType: "fixed",
        discountValue: 20000, // $200 > 5% ($107.50)
        appliesTo: "all",
        isActive: true,
      },
      stackingPolicy: "best_discount_only",
    });

    expect(quote.bundleDiscountCents).toBe(0);
    expect(quote.couponDiscountCents).toBe(20000);
    expect(quote.finalTotalCents).toBe(195000);
  });

  it("caps stacked discounts under stack_with_cap policy", () => {
    const quote = calculateQuote({
      items: [
        { productId: "mortgage", categoryId: "finance", title: "Mortgage", unitPriceCents: 100000, quantity: 1 },
        { productId: "property", categoryId: "property", title: "Property", unitPriceCents: 100000, quantity: 1 },
      ],
      bundleTiers: seededTiers, // 5% = $100
      discountRules: [
        {
          id: "cust-1",
          scope: "returning_customer",
          label: "Returning Customer 10%",
          discountType: "percent",
          discountValue: 10, // $200
          isActive: true,
        },
      ],
      coupon: {
        id: "cpn-2",
        code: "PROMO10",
        discountType: "percent",
        discountValue: 10, // $200
        appliesTo: "all",
        isActive: true,
      },
      stackingPolicy: "stack_with_cap",
      maxTotalDiscountPercent: 20, // Cap = $400 of $2,000
    });

    expect(quote.totalDiscountCents).toBe(40000);
    expect(quote.finalTotalCents).toBe(160000);
  });

  it("allows an explicit 0% cap (no discounts applied)", () => {
    const quote = calculateQuote({
      items: [
        { productId: "mortgage", categoryId: "finance", title: "Mortgage", unitPriceCents: 100000, quantity: 1 },
        { productId: "legal", categoryId: "legal", title: "Legal", unitPriceCents: 95000, quantity: 1 },
      ],
      bundleTiers: seededTiers,
      stackingPolicy: "stack_with_cap",
      maxTotalDiscountPercent: 0,
    });

    expect(quote.totalDiscountCents).toBe(0);
    expect(quote.finalTotalCents).toBe(195000);
  });

  it("rejects omitted or invalid maxTotalDiscountPercent when stackingPolicy is stack_with_cap", () => {
    const baseItems = [
      { productId: "mortgage", categoryId: "finance", title: "Mortgage", unitPriceCents: 100000, quantity: 1 },
    ];

    // Omitted
    expect(() =>
      calculateQuote({ items: baseItems, stackingPolicy: "stack_with_cap" })
    ).toThrow(/maxTotalDiscountPercent/);

    // Negative
    expect(() =>
      calculateQuote({
        items: baseItems,
        stackingPolicy: "stack_with_cap",
        maxTotalDiscountPercent: -5,
      })
    ).toThrow(/maxTotalDiscountPercent/);

    // Above 100
    expect(() =>
      calculateQuote({
        items: baseItems,
        stackingPolicy: "stack_with_cap",
        maxTotalDiscountPercent: 105,
      })
    ).toThrow(/maxTotalDiscountPercent/);

    // NaN / Infinity
    expect(() =>
      calculateQuote({
        items: baseItems,
        stackingPolicy: "stack_with_cap",
        maxTotalDiscountPercent: Number.NaN,
      })
    ).toThrow(/maxTotalDiscountPercent/);
  });
});
