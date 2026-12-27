import { describe, expect, it } from "vitest";
import { ESTIMATORS, defaultValues, refinanceEstimator, affordabilityEstimator } from "../src/lib/estimators/definitions";

describe("estimators", () => {
  for (const [slug, def] of Object.entries(ESTIMATORS)) {
    it(`${slug} returns finite values for defaults and zeros`, () => {
      const zeros = Object.fromEntries(def.fields.map((f) => [f.key, f.type === "number" ? 0 : f.default]));
      for (const values of [defaultValues(def), zeros]) {
        const r = def.compute(values);
        expect(r.headline).not.toMatch(/NaN|Infinity/);
        for (const b of r.breakdown) expect(Number.isFinite(b.value) && b.value >= 0).toBe(true);
      }
    });
  }

  it("refinance reports no break-even when the payment rises", () => {
    const r = refinanceEstimator.compute(defaultValues(refinanceEstimator, { newRate: 9 }));
    expect(r.headlineLabel).toContain("increase");
    expect(r.sublabel).toContain("No monthly break-even");
  });

  it("affordability monthly costs match the budget", () => {
    const r = affordabilityEstimator.compute(defaultValues(affordabilityEstimator));
    const total = r.breakdown.reduce((a, b) => a + b.value, 0);
    expect(total).toBeCloseTo(110000 / 12 * 0.36 - 450, 4);
  });
});
